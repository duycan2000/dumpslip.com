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

  // Stable, unique slugs (name + city on clash). Overrides come from content/slugs.js at render time.
  const seen = new Map();
  for (const f of keep) {
    let s = slugify(f.name.replace(/^city of /i, '').replace(/\b(msw|municipal solid waste)\b/gi, ''));
    if (seen.has(s)) s = slugify(s + '-' + (f.city || f.near_city || f.county));
    if (seen.has(s)) s = slugify(s + '-' + f.auth_id);
    seen.set(s, 1); f.slug = s;
  }

  const old = new Map((await env.DB.prepare("SELECT id, hash FROM facilities WHERE state='TX'").all()).results.map((x) => [x.id, x.hash]));
  const stmts = []; const ts = now.toISOString();
  for (const f of keep) {
    f.hash = await sha1(JSON.stringify(f));
    if (old.get(f.id) === f.hash) { old.delete(f.id); continue; }
    old.delete(f.id);
    stmts.push(env.DB.prepare(`INSERT INTO facilities (id,state,auth_id,program,name,ptype,legal,phys,rn,county,region,addr1,addr2,city,zip,near_txt,near_city,near_zip,lat,lon,slug,kind,hash,seen_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET program=excluded.program,name=excluded.name,ptype=excluded.ptype,legal=excluded.legal,phys=excluded.phys,rn=excluded.rn,county=excluded.county,region=excluded.region,addr1=excluded.addr1,addr2=excluded.addr2,city=excluded.city,zip=excluded.zip,near_txt=excluded.near_txt,near_city=excluded.near_city,near_zip=excluded.near_zip,lat=excluded.lat,lon=excluded.lon,slug=excluded.slug,kind=excluded.kind,hash=excluded.hash,seen_at=excluded.seen_at,updated_at=excluded.updated_at`)
      .bind(f.id, f.state, f.auth_id, f.program, f.name, f.ptype, f.legal, f.phys, f.rn, f.county, f.region, f.addr1, f.addr2, f.city, f.zip, f.near_txt, f.near_city, f.near_zip, f.lat, f.lon, f.slug, f.kind, f.hash, ts, ts));
  }
  for (const id of old.keys()) stmts.push(env.DB.prepare('DELETE FROM facilities WHERE id=?').bind(id)); // closed or no longer active
  for (let i = 0; i < stmts.length; i += 80) await env.DB.batch(stmts.slice(i, i + 80));
  await saveValidators(env, 'tceq', got);
  // The date the state last refreshed the file, for the pages' "data as of" line.
  if (stmts.length) await setMeta(env, 'tceq:at', got.lm ? new Date(got.lm).toISOString() : now.toISOString()).run();
  return { changed: stmts.length, note: `${keep.length} active TX sites` };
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
