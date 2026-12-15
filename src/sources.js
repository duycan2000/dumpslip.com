import { readRows, pick, sha1, slugify } from './sheet.js';

export const TCEQ_URL = 'https://www.tceq.texas.gov/assets/public/permitting/waste/msw/msw-facilities-texas.xls';
export const LMOP_PAGE = 'https://www.epa.gov/lmop/landfill-technical-data';
const UA = { 'user-agent': 'DumpSlip data refresh (weekly; contact via dumpslip.com)' };

// TCEQ physical types we publish, per GI-613 (30 TAC 330.5).
export const KIND = {
  '1': 'landfill', '1AE': 'landfill', '4': 'landfill', '4AE': 'landfill',
  '5TS': 'transfer', '5LV': 'transfer', '5CC': 'collection',
};

const meta = async (env, k) => (await env.DB.prepare('SELECT v FROM meta WHERE k=?').bind(k).first())?.v ?? null;
const setMeta = (env, k, v) => env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, v);
export { meta, setMeta };

const clean = (v) => (v === null || v === undefined ? null : String(v).replace(/\s+/g, ' ').trim() || null);
const num = (v) => { const n = Number(v); return Number.isFinite(n) && n !== 0 ? n : null; };
const title = (s) => s && s === s.toUpperCase()
  ? s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase())
      .replace(/\b(Of|And|The|At|On|In|For)\b/g, (m) => m.toLowerCase()).replace(/^./, (m) => m.toUpperCase())
      .replace(/\b(Tx|Llc|Lp|Inc|Rdf|Ntmwd|Usa|Msw|Ii|Iii|Iv|Ae)\b/gi, (m) => m.toUpperCase())
      .replace(/\bMc([a-z])/g, (m, c) => 'Mc' + c.toUpperCase())
  : s;

// Conditional GET: returns null when the source has not changed since last time.
async function getIfChanged(env, key, url) {
  const etag = await meta(env, key + ':etag');
  const lm = await meta(env, key + ':lm');
  const h = { ...UA };
  if (etag) h['if-none-match'] = etag;
  if (lm) h['if-modified-since'] = lm;
  const r = await fetch(url, { headers: h, signal: AbortSignal.timeout(90000) });
  if (r.status === 304) return null;
  if (!r.ok) throw new Error(`${url} HTTP ${r.status}`);
  const buf = await r.arrayBuffer();
  const bodyHash = await sha1(String(buf.byteLength) + ':' + [...new Uint8Array(buf, 0, Math.min(buf.byteLength, 4096))].join(','))
    + (await sha1(new TextDecoder('latin1').decode(new Uint8Array(buf).subarray(-65536))));
  if (bodyHash === (await meta(env, key + ':body'))) return null; // same file, no validators
  return { buf, etag: r.headers.get('etag'), lm: r.headers.get('last-modified'), bodyHash };
}

async function saveValidators(env, key, got) {
  await env.DB.batch([
    setMeta(env, key + ':etag', got.etag || ''),
    setMeta(env, key + ':lm', got.lm || ''),
    setMeta(env, key + ':body', got.bodyHash),
  ]);
}

export async function refreshTceq(env, now) {
  const got = await getIfChanged(env, 'tceq', TCEQ_URL);
  if (!got) return { changed: 0, note: 'not modified' };
  const { headers: H, rows } = readRows(got.buf, 'sitename');
  const c = {
    program: pick(H, 'program'), name: pick(H, 'sitename'), id: pick(H, 'additionalid'),
    ptype: pick(H, 'physicaltype'), legal: pick(H, 'legalstatus'), phys: pick(H, 'physicalsitestatus', /physicalstatus/),
    rn: pick(H, 'rn'), county: pick(H, 'county'), region: pick(H, 'region'),
    a1: pick(H, 'physaddrline1', /addrline1/), a2: pick(H, 'physaddrline2', /addrline2/),
    city: pick(H, 'physaddrcity', /addrcity/, 'city'), zip: pick(H, 'physaddrzip', /addrzip$/, 'zip'),
    near: pick(H, 'nearphysloctxt', /nearphysloc(txt|text)/), ncity: pick(H, 'nearphysloccity'), nzip: pick(H, 'nearphyslocZip'.toLowerCase()),
    lat: pick(H, 'latitude', /^lat/), lon: pick(H, 'longitude', /^lon/),
  };
  if (!c.name || !c.id || !c.ptype) throw new Error('TCEQ columns changed: ' + H.join('|'));

  const keep = [];
  for (const r of rows) {
    const ptype = clean(r[c.ptype])?.toUpperCase();
    const kind = KIND[ptype];
    if (!kind) continue;
    if (!/issued|acknowledged/i.test(clean(r[c.legal]) || '')) continue;
    if (!/^active/i.test(clean(r[c.phys]) || '')) continue;
    const id = clean(r[c.id]);
    if (!id) continue;
    const f = {
      id: 'tx-' + id.toLowerCase(), state: 'TX', auth_id: id, program: clean(r[c.program]),
      name: title(clean(r[c.name])), ptype, legal: clean(r[c.legal]), phys: title(clean(r[c.phys])),
      rn: clean(r[c.rn]), county: title(clean(r[c.county])), region: title(clean(r[c.region])),
      addr1: title(clean(r[c.a1])), addr2: title(clean(r[c.a2])), city: title(clean(r[c.city])), zip: clean(r[c.zip]),
      near_txt: clean(r[c.near]), near_city: title(clean(r[c.ncity])), near_zip: clean(r[c.nzip]),
      lat: num(r[c.lat]), lon: num(r[c.lon]), kind,
    };
    if (f.lon && f.lon > 0) f.lon = -f.lon; // Texas is west of Greenwich
    keep.push(f);
  }
  if (keep.length < 50) throw new Error('TCEQ: only ' + keep.length + ' active rows, refusing to update');

  const n = await upsertState(env, 'TX', keep, now);
  await saveValidators(env, 'tceq', got);
  // The date the state last refreshed the file, for the pages' "data as of" line.
  if (n) await setMeta(env, 'tceq:at', got.lm ? new Date(got.lm).toISOString() : now.toISOString()).run();
  return { changed: n, note: `${keep.length} active TX sites` };
}

export async function refreshLmop(env, now) {
  // Find the current landfill-level file on EPA's page (EPA changes the file path when it publishes new data).
  const page = await fetch(LMOP_PAGE, { headers: UA, signal: AbortSignal.timeout(60000) });
  if (!page.ok) throw new Error('LMOP page HTTP ' + page.status);
  const html = await page.text();
  const m = html.match(/href="([^"]*landfilllmopdata[^"]*\.xlsx)"/i) || html.match(/href="([^"]*lmop[^"]*\.xlsx)"/i);
  if (!m) throw new Error('LMOP file link not found');
  const url = new URL(m[1], LMOP_PAGE).toString();
  if (url === (await meta(env, 'lmop:url')) && (await meta(env, 'lmop:body'))) return { changed: 0, note: 'same file ' + url };
  const got = await getIfChanged(env, 'lmop', url);
  if (!got) { await setMeta(env, 'lmop:url', url).run(); return { changed: 0, note: 'not modified' }; }
  const { headers: H, rows } = readRows(got.buf, 'landfillname');
  const c = {
    id: pick(H, 'landfillid', /^landfillid/), name: pick(H, 'landfillname'), state: pick(H, 'state'),
    city: pick(H, 'city', /physicalcity/), county: pick(H, 'county'), lat: pick(H, 'latitude'), lon: pick(H, 'longitude'),
    addr: pick(H, 'physicaladdress', /address/), zip: pick(H, 'zipcode', /zip/),
    owner: pick(H, /owner/), ownType: pick(H, 'ownershiptype', /ownershiptype/),
    status: pick(H, 'currentlandfillstatus', /landfillstatus/), opened: pick(H, 'yearlandfillopened', /opened/),
    closed: pick(H, 'landfillclosureyear', /closureyear/), wip: pick(H, 'wasteinplacetons', /wasteinplace(tons)?$/),
    wipYear: pick(H, 'wasteinplaceyear', /wasteinplaceyear/), area: pick(H, /designlandfillarea/, /landfillarea/),
    capacity: pick(H, /designlandfillcapacity/, /capacity/), lfg: pick(H, /lfgcollectionsystem/), lfgFlow: pick(H, /lfgcollected/),
    ghgrp: pick(H, /ghgrp/), flaring: pick(H, /flar/),
  };
  if (!c.id || !c.name || !c.state) throw new Error('LMOP columns changed: ' + H.join('|'));
  const old = new Map((await env.DB.prepare('SELECT id, hash FROM lmop').all()).results.map((x) => [x.id, x.hash]));
  const stmts = []; const ts = now.toISOString(); let n = 0;
  for (const r of rows) {
    const id = clean(r[c.id]); if (!id) continue; n++;
    const d = {};
    for (const k of ['addr', 'zip', 'owner', 'ownType', 'status', 'opened', 'closed', 'wip', 'wipYear', 'area', 'capacity', 'lfg', 'lfgFlow', 'ghgrp', 'flaring'])
      if (c[k] && r[c[k]] !== null && r[c[k]] !== '') d[k] = typeof r[c[k]] === 'number' ? r[c[k]] : clean(r[c[k]]);
    const row = [id, clean(r[c.state]), title(clean(r[c.name])), title(clean(r[c.city])), title(clean(r[c.county])), num(r[c.lat]), num(r[c.lon]), JSON.stringify(d)];
    const hash = await sha1(JSON.stringify(row));
    if (old.get(id) === hash) { old.delete(id); continue; }
    old.delete(id);
    stmts.push(env.DB.prepare(`INSERT INTO lmop (id,state,name,city,county,lat,lon,data,hash,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET state=excluded.state,name=excluded.name,city=excluded.city,county=excluded.county,lat=excluded.lat,lon=excluded.lon,data=excluded.data,hash=excluded.hash,updated_at=excluded.updated_at`)
      .bind(...row, hash, ts));
  }
  if (n < 500) throw new Error('LMOP: only ' + n + ' rows, refusing to update');
  for (let i = 0; i < stmts.length; i += 80) await env.DB.batch(stmts.slice(i, i + 80));
  await saveValidators(env, 'lmop', got);
  await setMeta(env, 'lmop:url', url).run();
  return { changed: stmts.length, note: `${n} LMOP landfills, file ${url}` };
}

// ---- shared: slugs + diff-by-hash upsert for one state's rows ----
async function upsertState(env, st, keep, now, { geocode = false } = {}) {
  const seen = new Map();
  for (const f of keep) {
    let s = slugify(f.name.replace(/^city of /i, '').replace(/\b(msw|municipal solid waste)\b/gi, ''));
    if (seen.has(s)) s = slugify(s + '-' + (f.city || f.near_city || f.county));
    if (seen.has(s)) s = slugify(s + '-' + f.auth_id);
    seen.set(s, 1); f.slug = s;
  }
  const old = new Map((await env.DB.prepare('SELECT id, hash, addr1, city, lat, lon FROM facilities WHERE state=?').bind(st).all()).results.map((x) => [x.id, x]));
  const stmts = []; const ts = now.toISOString(); let geo = 0;
  for (const f of keep) {
    f.hash = await sha1(JSON.stringify(f));
    const o = old.get(f.id); old.delete(f.id);
    if (o && o.hash === f.hash) continue;
    if (geocode && !f.lat) {
      // Source has no coordinates: reuse the old ones if the address is the same, else ask the US Census geocoder (public domain).
      if (o && o.lat && o.addr1 === f.addr1 && o.city === f.city) { f.lat = o.lat; f.lon = o.lon; }
      else if (f.addr1 && geo < 120) { geo++; const g = await censusGeocode(`${f.addr1}, ${f.city || ''}, ${st} ${f.zip || ''}`); if (g) { f.lat = g.lat; f.lon = g.lon; } }
    }
    stmts.push(env.DB.prepare(`INSERT INTO facilities (id,state,auth_id,program,name,ptype,legal,phys,rn,county,region,addr1,addr2,city,zip,near_txt,near_city,near_zip,lat,lon,slug,kind,hash,seen_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET program=excluded.program,name=excluded.name,ptype=excluded.ptype,legal=excluded.legal,phys=excluded.phys,rn=excluded.rn,county=excluded.county,region=excluded.region,addr1=excluded.addr1,addr2=excluded.addr2,city=excluded.city,zip=excluded.zip,near_txt=excluded.near_txt,near_city=excluded.near_city,near_zip=excluded.near_zip,lat=excluded.lat,lon=excluded.lon,slug=excluded.slug,kind=excluded.kind,hash=excluded.hash,seen_at=excluded.seen_at,updated_at=excluded.updated_at`)
      .bind(f.id, st, f.auth_id, f.program ?? null, f.name, f.ptype, f.legal ?? null, f.phys ?? null, f.rn ?? null, f.county ?? null, f.region ?? null, f.addr1 ?? null, f.addr2 ?? null, f.city ?? null, f.zip ?? null, f.near_txt ?? null, f.near_city ?? null, f.near_zip ?? null, f.lat ?? null, f.lon ?? null, f.slug, f.kind, f.hash, ts, ts));
  }
  for (const id of old.keys()) stmts.push(env.DB.prepare('DELETE FROM facilities WHERE id=?').bind(id)); // closed or no longer active
  for (let i = 0; i < stmts.length; i += 80) await env.DB.batch(stmts.slice(i, i + 80));
  return stmts.length;
}

async function censusGeocode(line) {
  try {
    const u = 'https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?benchmark=Public_AR_Current&format=json&address=' + encodeURIComponent(line);
    const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return null;
    const m = (await r.json())?.result?.addressMatches?.[0]?.coordinates;
    return m ? { lat: Math.round(m.y * 1e6) / 1e6, lon: Math.round(m.x * 1e6) / 1e6 } : null;
  } catch { return null; }
}

// Fetch a JSON source and skip everything when its body is the same as last time.
async function jsonIfChanged(env, key, urls) {
  const bodies = [];
  for (const u of urls) {
    const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(60000) });
    if (!r.ok) throw new Error(`${u} HTTP ${r.status}`);
    bodies.push(await r.text());
  }
  const h = await sha1(bodies.join('\n'));
  if (h === (await meta(env, key + ':body'))) return null;
  return { data: bodies.map((b) => JSON.parse(b)), hash: h };
}

// ---- Maryland: MDE Land and Materials Administration, Solid Waste Program permits (Maryland Open Data, Socrata) ----
export const MD_URL = 'https://opendata.maryland.gov/resource/tguj-2rn7.json?permit_category=Refuse%20Disposal&$limit=5000';
const MD_TYPE = { 'municipal landfill': 'ML', 'rubble landfill': 'RL', 'transfer station': 'TS', 'processing facility and transfer station': 'PFTS' };
const MD_RANK = ['ML', 'RL', 'TS', 'PFTS'];
// Medical waste and other special operators hold transfer permits but do not take public trash.
const MD_SKIP = /stericycle|biomedical|sharpsmart|medwaste|medical waste|citron hygiene|triumvirate|curtis bay energy/i;
const MD_COUNTY_FIX = { '1357': 'Howard' }; // Alpha Ridge (Marriottsville) is in Howard County; the permit list says Carroll
// Alpha Ridge is Howard County's municipal landfill (county pages); the open-data list shows only its processing/transfer permit.
const MD_TYPE_FIX = { '1357': 'ML' };
export async function refreshMd(env, now) {
  const got = await jsonIfChanged(env, 'md', [MD_URL]);
  if (!got) return { changed: 0, note: 'not modified' };
  const rows = got.data[0];
  if (!Array.isArray(rows) || rows.length < 30) throw new Error('MD: unexpected response');
  const by = new Map();
  for (const r of rows) {
    if (!/^active/i.test(r.permit_status || '')) continue;
    const ptype = MD_TYPE[String(r.permit_type || '').toLowerCase().trim()];
    if (!ptype || !r.ai_id || MD_SKIP.test(r.site_name || '')) continue;
    if (!by.has(r.ai_id)) by.set(r.ai_id, []);
    by.get(r.ai_id).push({ ...r, ptype });
  }
  const keep = [];
  for (const [ai, list] of by) {
    list.sort((p, q) => MD_RANK.indexOf(p.ptype) - MD_RANK.indexOf(q.ptype));
    const r = list[0];
    if (MD_TYPE_FIX[ai]) r.ptype = MD_TYPE_FIX[ai];
    const csz = String(r.city_state_zip || '').match(/^(.*?),?\s+MD\s+(\d{5})/i);
    let county = title(clean(r.county));
    if (MD_COUNTY_FIX[ai]) county = MD_COUNTY_FIX[ai];
    if (!county || /unknown/i.test(county)) { const m = String(r.site_name).match(/^(\w+(?: \w+)?) County/i); county = m ? title(m[1].toUpperCase()) : 'Unknown'; }
    county = county.replace(/ County$/i, '');
    keep.push({
      id: 'md-' + ai, state: 'MD', auth_id: String(ai), program: 'Refuse Disposal',
      name: title(clean(r.site_name)), ptype: r.ptype, legal: 'Active', phys: 'Active',
      rn: [...new Set(list.map((x) => x.permit_no).filter(Boolean))].join(', ') || null,
      county, region: null, addr1: title(clean(r.street_address)), addr2: null,
      city: csz ? title(clean(csz[1]).toUpperCase()) : null, zip: csz ? csz[2] : null,
      near_txt: null, near_city: null, near_zip: null, lat: null, lon: null,
      kind: r.ptype === 'ML' || r.ptype === 'RL' ? 'landfill' : 'transfer',
    });
  }
  if (keep.length < 20) throw new Error('MD: only ' + keep.length + ' sites, refusing to update');
  const n = await upsertState(env, 'MD', keep, now, { geocode: true });
  await env.DB.batch([setMeta(env, 'md:body', got.hash), ...(n ? [setMeta(env, 'md:at', now.toISOString())] : [])]);
  return { changed: n, note: `${keep.length} active MD sites` };
}

// ---- Arizona: ADEQ solid waste GIS layers (landfills and transfer stations) ----
const AZ_BASE = 'https://services.arcgis.com/SzoH1oFM2apCSkx3/ArcGIS/rest/services/';
export const AZ_URLS = [
  AZ_BASE + "Landfills/FeatureServer/0/query?where=STATUS%3D%27Active%27&outFields=*&returnGeometry=true&outSR=4326&f=json",
  AZ_BASE + "Transfer_Stations/FeatureServer/0/query?where=CODE%3D%27TS%27+AND+STATUS%3D%27ACTIVE%27&outFields=*&returnGeometry=true&outSR=4326&f=json",
];
const g = (a, ...ks) => { for (const k of ks) for (const key of Object.keys(a)) if (key.toUpperCase() === k) return a[key]; return null; };
export async function refreshAz(env, now) {
  const got = await jsonIfChanged(env, 'az', AZ_URLS);
  if (!got) return { changed: 0, note: 'not modified' };
  const keep = []; const ids = new Set();
  got.data.forEach((d, layer) => {
    if (!Array.isArray(d.features)) throw new Error('AZ: no features in layer ' + layer + ' ' + JSON.stringify(d).slice(0, 200));
    for (const ft of d.features) {
      const at = ft.attributes || {};
      const idno = clean(g(at, 'IDNO')) || String(g(at, 'OBJECTID', 'FID'));
      let id = 'az-' + slugify(idno);
      if (ids.has(id)) id += layer ? '-ts' : '-lf';
      for (let k = 2; ids.has(id); k++) id = id.replace(/-\d+$/, '') + '-' + k;
      ids.add(id);
      const lat = num(ft.geometry?.y) || num(g(at, 'LATTITUDE', 'LATITUDE'));
      let lon = num(ft.geometry?.x) || num(g(at, 'NEGATIVE_L', 'LONGITUDE'));
      if (lon && lon > 0) lon = -lon;
      keep.push({
        id, state: 'AZ', auth_id: idno, program: layer ? 'Transfer station' : 'Landfill',
        name: title(clean(g(at, 'NAME'))), ptype: layer ? 'TS' : 'LDF', legal: 'Active', phys: 'Active', rn: null,
        county: title(clean(g(at, 'COUNTY')))?.replace(/ County$/i, '') || 'Unknown', region: null,
        addr1: title(clean(g(at, 'ADDRESS'))), addr2: null, city: title(clean(g(at, 'CITY'))), zip: clean(g(at, 'ZIP', 'ZIP_CODE')),
        near_txt: null, near_city: null, near_zip: null, lat, lon, kind: layer ? 'transfer' : 'landfill',
      });
    }
  });
  if (keep.filter((f) => f.kind === 'landfill').length < 20) throw new Error('AZ: only ' + keep.length + ' sites, refusing to update');
  const n = await upsertState(env, 'AZ', keep, now, { geocode: true });
  await env.DB.batch([setMeta(env, 'az:body', got.hash), ...(n ? [setMeta(env, 'az:at', now.toISOString())] : [])]);
  return { changed: n, note: `${keep.length} active AZ sites` };
}
