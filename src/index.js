// DumpSlip Worker. Static pages are served from ./public without running this script.
// This script only runs for /landfills/* and /transfer-stations/* (see run_worker_first)
// and for the cron. Each page view = at most one D1 read; responses carry a 30-minute cache.
import { refreshTceq, refreshLmop, meta, setMeta } from './sources.js';
import { renderFacility, renderHub, renderNational, matchLmop } from './render.js';

// Bump when the page template changes, so the next cron re-renders every page once.
const RENDER_VERSION = '2026-12-15.10';
const DAY = 864e5;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    let path = url.pathname;
    if (!path.endsWith('/') && !path.includes('.')) return Response.redirect(url.origin + path + '/' + url.search, 301);
    const cache = caches.default;
    const key = new Request(url.origin + path + '?rv=' + RENDER_VERSION); // new render version = fresh cache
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
      'content-type': 'text/html; charset=utf-8',
      'cache-control': fresh ? 'public, max-age=1800, s-maxage=3600' : 'public, max-age=60',
      'x-robots-tag': 'noindex, nofollow', // until launch
      'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin',
    } });
    if (fresh) ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },

  async scheduled(event, env, ctx) {
    const now = new Date(event.scheduledTime || Date.now());
    const m = Object.fromEntries((await env.DB.prepare("SELECT k, v FROM meta WHERE k IN ('tceq:checked','lmop:checked','render:ver','tceq:at')").all()).results.map((r) => [r.k, r.v]));
    const since = (k) => (m[k] ? now - new Date(m[k]) : Infinity);
    const dow = now.getUTCDay(); // TCEQ refreshes its file on Friday mornings (Central time)
    let changed = false;

    // 1) TCEQ: Fri/Sat once a day, otherwise at most weekly. Conditional GET, so usually a 304.
    if (since('tceq:checked') > 7 * DAY || ((dow === 5 || dow === 6) && since('tceq:checked') > 20 * 3600e3)) {
      changed = (await step(env, now, 'tceq', refreshTceq)) || changed;
      await setMeta(env, 'tceq:checked', now.toISOString()).run();
    } else if (since('lmop:checked') > 30 * DAY && m['tceq:at']) {
      // 2) EPA LMOP: monthly, never in the same run as a TCEQ import (keeps CPU per run low).
      changed = (await step(env, now, 'lmop', refreshLmop)) || changed;
      await setMeta(env, 'lmop:checked', now.toISOString()).run();
    }
    // 3) Re-render only when data or the template changed.
    if (m['tceq:at'] || changed) {
      if (changed || m['render:ver'] !== RENDER_VERSION) {
        const ok = await step(env, now, 'render', renderAll, true);
        if (ok) await setMeta(env, 'render:ver', RENDER_VERSION).run();
      }
    }
  },
};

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

async function renderAll(env, now) {
  const all = (await env.DB.prepare("SELECT * FROM facilities WHERE state='TX'").all()).results;
  const lm = (await env.DB.prepare("SELECT * FROM lmop WHERE state='TX'").all()).results;
  const metaObj = { tceqAt: await meta(env, 'tceq:at') || now.toISOString() };
  const out = [];
  for (const f of all) out.push(renderFacility(f, all, f.kind === 'landfill' ? matchLmop(f, lm) : null, metaObj));
  const lfs = all.filter((f) => f.kind === 'landfill');
  out.push(renderHub('landfill', lfs, metaObj), renderHub('transfer', all.filter((f) => f.kind !== 'landfill'), metaObj), renderNational(metaObj, lfs.length));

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
