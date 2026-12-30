// DumpSlip Worker. Static pages are served from ./public without running this script.
// This script only runs for the data pages listed in run_worker_first (landfills, transfer stations,
// bulk trash, trash pickup, recycling centers)
// and for the cron. Each page view = at most one D1 read; responses carry a 30-minute cache.
import { refreshTceq, refreshLmop, refreshMd, refreshAz, meta, setMeta } from './sources.js';
import { renderFacility, renderHub, renderNational, matchLmop, kindPath, typeOf } from './render.js';
import { curOf } from './curated.js';
import { SERVICES } from './services_data.js';
import { renderServices } from './services.js';
import { STATE_ORDER, STATES } from './states.js';
import { STATIC_PAGES } from './static_paths.js';
import { llmsTxt, llmsFull, pageMeta } from './llms.js';
import { indexNow } from './indexnow.js';
import { LAUNCHED, hostBlocked } from './launch.js';

// Bump when the page template changes, so the next cron re-renders every page once.
const RENDER_VERSION = '2026-12-30.2';
const DAY = 864e5;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    let path = url.pathname;
    if (path === '/search-index.json') return searchIndex(env, ctx, url);
    if (!path.endsWith('/') && !path.includes('.')) return Response.redirect(url.origin + path + '/' + url.search, 301);
    const cache = caches.default;
    const key = new Request(url.origin + path + '?rv=' + RENDER_VERSION + (LAUNCHED ? '-live' : '')); // new render version or launch = fresh cache
    let res = await cache.match(key);
    if (res) return res;
    // Same single D1 read also returns the version the stored pages were rendered with.
    const row = await env.DB.prepare("SELECT html, (SELECT v FROM meta WHERE k='render:ver') AS rv FROM pages WHERE path=?").bind(path).first();
    if (!row) {
      const nf = await env.ASSETS.fetch(new Request(url.origin + '/404.html'));
      return new Response(nf.body, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=600', 'x-robots-tag': 'noindex, nofollow' } });
    }
    // Cache only once the cron has re-rendered for this code version. Otherwise a visit between
    // a deploy and the next cron would pin the old page in the edge cache for an hour.
    const fresh = row.rv === RENDER_VERSION;
    res = new Response(row.html, { headers: {
      'content-type': path.endsWith('.xml') ? 'application/xml; charset=utf-8' : path.endsWith('.txt') ? 'text/plain; charset=utf-8' : 'text/html; charset=utf-8',
      'cache-control': fresh ? 'public, max-age=1800, s-maxage=3600' : 'public, max-age=60',
      ...(hostBlocked(url.hostname) ? { 'x-robots-tag': 'noindex, nofollow' } : {}),
      'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin',
    } });
    if (fresh) ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },

  async scheduled(event, env, ctx) {
    const now = new Date(event.scheduledTime || Date.now());
    const m = Object.fromEntries((await env.DB.prepare("SELECT k, v FROM meta WHERE k IN ('tceq:checked','lmop:checked','md:checked','az:checked','render:ver','tceq:at','indexnow:at')").all()).results.map((r) => [r.k, r.v]));
    const since = (k) => (m[k] ? now - new Date(m[k]) : Infinity);
    const dow = now.getUTCDay(); // TCEQ refreshes its file on Friday mornings (Central time)
    let changed = false;

    // One source per run at most, so each cron run stays small on the shared plan.
    // 1) TCEQ: Fri/Sat once a day, otherwise at most weekly. Conditional GET, so usually a 304.
    if (since('tceq:checked') > 7 * DAY || ((dow === 5 || dow === 6) && since('tceq:checked') > 20 * 3600e3)) {
      changed = (await step(env, now, 'tceq', refreshTceq)) || changed;
      await setMeta(env, 'tceq:checked', now.toISOString()).run();
    } else if (since('md:checked') > 7 * DAY) {
      // 2) Maryland MDE permit list: weekly; nothing is written unless the list changed.
      changed = (await step(env, now, 'md', refreshMd)) || changed;
      await setMeta(env, 'md:checked', now.toISOString()).run();
    } else if (since('az:checked') > 7 * DAY) {
      // 3) Arizona ADEQ landfill and transfer station layers: weekly, same rule.
      changed = (await step(env, now, 'az', refreshAz)) || changed;
      await setMeta(env, 'az:checked', now.toISOString()).run();
    } else if (since('lmop:checked') > 30 * DAY && m['tceq:at']) {
      // 4) EPA LMOP: monthly.
      changed = (await step(env, now, 'lmop', refreshLmop)) || changed;
      await setMeta(env, 'lmop:checked', now.toISOString()).run();
    }
    // Re-render only when data or the template changed.
    if (m['tceq:at'] || changed) {
      if (changed || m['render:ver'] !== RENDER_VERSION) {
        const ok = await step(env, now, 'render', renderAll, true);
        if (ok) await setMeta(env, 'render:ver', RENDER_VERSION).run();
      }
    }
    // After launch, send new and changed pages to IndexNow: everything the first time, then only pages changed since.
    if (LAUNCHED) {
      const last = m['indexnow:at'] || '';
      const ready = JSON.parse((await meta(env, 'index:ready')) || '[]');
      const upd = last ? new Set((await env.DB.prepare('SELECT path FROM pages WHERE updated_at > ?').bind(last).all()).results.map((r) => r.path)) : null;
      const paths = [...STATIC_PAGES.filter((p) => !upd || (p.mod && p.mod > last.slice(0, 10))).map((p) => p.path), ...ready.filter((p) => !upd || upd.has(p))];
      if (paths.length && (await step(env, now, 'indexnow', () => indexNow(paths), true))) await setMeta(env, 'indexnow:at', now.toISOString()).run();
    }
  },
};

// Search index for the static /search/ page and the homepage search box. Built from the facilities
// table on a cache miss (one D1 read of ~750 short rows), then held in the edge cache for a day.
async function searchIndex(env, ctx, url) {
  const key = new Request(url.origin + '/search-index.json?rv=' + RENDER_VERSION);
  const hit = await caches.default.match(key);
  if (hit) return hit;
  const rows = (await env.DB.prepare('SELECT id, state, name, ptype, kind, slug, county, city, near_city, zip FROM facilities').all()).results;
  const fix = (x) => String(x || '').replace(/\bMc([a-z])/g, (m, c) => 'Mc' + c.toUpperCase());
  const tc = (x) => String(x || '').toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase());
  const f = rows.map((r) => {
    const t = typeOf(r) || {};
    return [curOf(r).name || fix(r.name), t.short || (r.kind === 'landfill' ? 'Landfill' : 'Transfer station'), tc(r.city || r.near_city), r.county || '', r.state, String(r.zip || '').slice(0, 5), kindPath(r)];
  });
  const s = SERVICES.map((x) => [x.h1 || x.title, x.placeFull || x.place || '', x.state || '', x.path]);
  const res = new Response(JSON.stringify({ f, s }), { headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'public, max-age=3600, s-maxage=86400',
    'x-robots-tag': 'noindex, nofollow',
  } });
  ctx.waitUntil(caches.default.put(key, res.clone()));
  return res;
}

async function step(env, now, source, fn, okIsTrue = false) {
  // Log the start first, so a run killed by a limit still leaves a trace.
  const start = await env.DB.prepare('INSERT INTO runs(at,source,status,changed,note) VALUES(?,?,?,?,?)').bind(now.toISOString(), source, 'started', 0, '').run();
  const id = start.meta.last_row_id; const t0 = Date.now();
  try {
    const r = await fn(env, now);
    await env.DB.prepare('UPDATE runs SET status=?, changed=?, note=? WHERE id=?').bind('ok', r.changed, `${r.note} (${Date.now() - t0} ms)`, id).run();
    return okIsTrue ? true : r.changed > 0;
  } catch (e) {
    await env.DB.prepare('UPDATE runs SET status=?, note=? WHERE id=?').bind('error', String(e?.stack || e).slice(0, 900), id).run();
    return false;
  }
}

// The state list puts these sites in the wrong part of Texas (Harlingen near Austin, Waco near Oklahoma), checked Dec 30, 2026
// against their county. Without coordinates they drop out of distances and the map link uses the address instead.
const BAD_COORDS = new Set(['tx-53a', 'tx-120199', 'tx-1646b', 'tx-120196', 'tx-110045', 'tx-40291', 'tx-110013', 'tx-120083', 'tx-40027', 'tx-40248']);
async function renderAll(env, now) {
  const allRows = (await env.DB.prepare('SELECT * FROM facilities').all()).results;
  for (const f of allRows) if (BAD_COORDS.has(f.id)) f.lat = f.lon = null;
  const lmAll = (await env.DB.prepare("SELECT * FROM lmop WHERE state IN ('TX','MD','AZ')").all()).results;
  const at = {};
  for (const st of STATE_ORDER) at[st] = (await meta(env, STATES[st].atKey)) || now.toISOString();
  const metaObj = { at };
  const out = []; const counts = {}; const byType = {}; const checked = []; const sites = [];
  for (const st of STATE_ORDER) {
    const all = allRows.filter((f) => f.state === st);
    if (!all.length) continue;
    const lm = lmAll.filter((l) => l.state === st);
    byType[st] = {};
    for (const f of all) {
      const r = renderFacility(f, all, f.kind === 'landfill' ? matchLmop(f, lm) : null, metaObj);
      out.push(r);
      byType[st][f.ptype] = (byType[st][f.ptype] || 0) + 1;
      if (r.indexable) { const c = curOf(f); checked.push({ name: c.name || r.name || f.name, path: r.path, city: (c.address && c.address.city) || f.city, state: st, type: typeOf(f).short, checked: c.checked, kind: f.kind }); sites.push({ path: r.path, name: r.name, type: `${typeOf(f).label}, ${f.county} County, ${STATES[st].name}`, cur: c, line: r.line }); }
    }
    const lfs = all.filter((f) => f.kind === 'landfill'); const ts = all.filter((f) => f.kind !== 'landfill');
    counts[st] = { landfill: lfs.length, transfer: ts.length };
    out.push(renderHub(st, 'landfill', lfs, metaObj));
    if (ts.length) out.push(renderHub(st, 'transfer', ts, metaObj));
  }
  out.push(renderNational('landfill', counts, { byType, checked, at: Object.values(at) }), renderNational('transfer', counts, { byType, checked, at: Object.values(at) }), ...renderServices(allRows));
  { const seen = new Set(); for (let i = out.length - 1; i >= 0; i--) { if (seen.has(out[i].path)) out.splice(i, 1); else seen.add(out[i].path); } } // later entries (service pages) win on a path clash
  const idx = out.filter((p) => p.indexable).map((p) => p.path);
  await setMeta(env, 'index:ready', JSON.stringify(idx)).run();
  // /sitemap.xml: only pages that pass the index gate (data pages) or carry 3 photos (static pages).
  // Stored like a page, so a crawl is one D1 read. robots.txt blocks crawling until launch (docs/LAUNCH.md).
  // lastmod is the day the facts on the page were last checked, not the day it was rendered.
  const live = [...STATIC_PAGES, ...out.filter((p) => p.indexable).map((p) => ({ path: p.path, mod: p.modified, ...pageMeta(p.html) }))].sort((a, b) => (a.path < b.path ? -1 : 1));
  out.push({ path: '/sitemap.xml', html: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map((p) => `<url><loc>https://dumpslip.com${p.path}</loc>${p.mod ? `<lastmod>${p.mod}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n` });
  const ready = new Set(idx);
  out.push({ path: '/llms.txt', html: llmsTxt(live) }, { path: '/llms-full.txt', html: llmsFull(sites, SERVICES.filter((x) => ready.has(x.path)), live.map((p) => p.mod).filter(Boolean).sort().pop()) });

  const old = new Map((await env.DB.prepare('SELECT path, hash FROM pages').all()).results.map((r) => [r.path, r.hash]));
  const stmts = []; const ts = now.toISOString();
  for (const p of out) {
    const h = await sha(p.html);
    if (old.get(p.path) !== h) stmts.push(env.DB.prepare('INSERT INTO pages(path,html,hash,updated_at) VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET html=excluded.html,hash=excluded.hash,updated_at=excluded.updated_at').bind(p.path, p.html, h, ts));
    old.delete(p.path);
  }
  for (const p of old.keys()) stmts.push(env.DB.prepare('DELETE FROM pages WHERE path=?').bind(p));
  for (let i = 0; i < stmts.length; i += 40) await env.DB.batch(stmts.slice(i, i + 40));
  return { changed: stmts.length, note: `${out.length} pages, ${stmts.length} written or removed` };
}

async function sha(s) {
  const d = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
