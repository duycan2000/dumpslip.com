// Build step (runs on Workers Builds before `wrangler deploy`, via "build" in wrangler.jsonc).
// Downloads each licensed image listed in src/curated.js from Wikimedia Commons once per deploy and writes
// pre-compressed static assets, so the Worker never touches images (no Cloudflare Images, no R2):
//   public/img/f/<slug>.webp      up to 1200 px wide, 3:2, <=150 KB (first image of a page <=200 KB)
//   public/img/f/<slug>-600.webp  600x400 for small screens (srcset)
//   public/img/f/<slug>-og.jpg    1200x630, first image of each page only (og:image)
// A failed download never fails the deploy; it is listed in public/img/f/_status.json.
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { CURATED } from '../src/curated.js';
import { serviceImagesAll } from '../src/services.js';
import { loadGuides, guideImagesAll } from './build_guides.mjs';
import { pageImagesAll } from './build_pages.mjs';
import { HUB_IMAGES } from '../src/images_hubs.js';
import { imgFrom } from '../src/curated.js';

const OUT = new URL('../public/img/f/', import.meta.url);
const UA = 'DumpSlipBuild/1.0 (https://dumpslip.com; static image build)';
await mkdir(OUT, { recursive: true });

function urls(name, srcW) {
  const n = name.replace(/ /g, '_');
  const h = createHash('md5').update(n).digest('hex');
  const enc = encodeURIComponent(n).replace(/%28/g, '(').replace(/%29/g, ')');
  const base = `https://upload.wikimedia.org/wikipedia/commons`;
  const orig = `${base}/${h[0]}/${h.slice(0, 2)}/${enc}`;
  const list = [];
  if (srcW > 1280) list.push(`${base}/thumb/${h[0]}/${h.slice(0, 2)}/${enc}/1280px-${enc}`, `${base}/thumb/${h[0]}/${h.slice(0, 2)}/${enc}/1920px-${enc}`);
  list.push(orig);
  return list;
}

const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
// Polite to Wikimedia: one download at a time, a pause between files, back off on 429/5xx,
// and check the bytes decode before using them (a cut-off download is retried).
async function get(list) {
  let last;
  for (const u of list) {
    for (let t = 0; t < 6; t++) {
      try {
        const r = await fetch(u, { headers: { 'user-agent': UA } });
        if (r.ok) {
          const buf = Buffer.from(await r.arrayBuffer());
          const len = Number(r.headers.get('content-length') || 0);
          if (len && buf.length !== len) throw new Error(`short read ${buf.length}/${len}`);
          await sharp(buf).stats(); // throws if the file is truncated or not an image
          return buf;
        }
        last = `${r.status} ${u}`;
        if (r.status === 404 || r.status === 400) break;
        const ra = Number(r.headers.get('retry-after'));
        await sleep(ra > 0 ? Math.min(ra, 60) * 1000 : 3000 * 2 ** t);
        continue;
      } catch (e) { last = `${e.message} ${u}`; }
      await sleep(2000 * (t + 1));
    }
  }
  throw new Error(last);
}

// Lower the quality first; if a busy photo is still too heavy, shrink it (same 3:2 shape, so the
// width/height in the HTML still give the right aspect ratio).
async function webp(buf, w, h, maxKB) {
  let out;
  for (const scale of [1, 0.8, 0.65, 0.5]) {
    const sw = Math.round(w * scale), sh = Math.round(h * scale);
    for (const q of [78, 70, 62, 54, 46]) {
      out = await sharp(buf).rotate().resize(sw, sh, { fit: 'cover', position: 'attention' }).webp({ quality: q, effort: 5 }).toBuffer();
      if (out.length <= maxKB * 1024) return out;
    }
  }
  return out;
}

const jobs = [];
for (const [id, c] of Object.entries(CURATED)) (c.images || []).forEach((im, i) => jobs.push({ id, im, first: i === 0 }));
for (const [id, list] of serviceImagesAll()) list.forEach((im, i) => jobs.push({ id, im, first: i === 0 }));
for (const [id, list] of guideImagesAll(await loadGuides())) list.forEach((im, i) => jobs.push({ id, im, first: i === 0 }));
for (const [id, list] of pageImagesAll()) list.forEach((im, i) => jobs.push({ id, im, first: i === 0 }));
for (const [id, rows] of Object.entries(HUB_IMAGES)) rows.map(imgFrom).forEach((im, i) => jobs.push({ id: 'hub:' + id, im, first: i === 0 }));
const status = { at: new Date().toISOString(), ok: [], failed: [] };
let next = 0;
async function worker() {
  while (next < jobs.length) {
    const { id, im, first } = jobs[next++];
    try {
      const buf = await get(urls(im.commons, im.srcW || 1280));
      const big = await webp(buf, im.w, im.h, first ? 200 : 150);
      await writeFile(new URL(im.slug + '.webp', OUT), big);
      await writeFile(new URL(im.slug + '-600.webp', OUT), await webp(buf, 600, 400, 60));
      if (first) await writeFile(new URL(im.slug + '-og.jpg', OUT), await sharp(buf).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 78, mozjpeg: true }).toBuffer());
      status.ok.push({ id, slug: im.slug, kb: Math.round(big.length / 1024) });
      await sleep(1200);
    } catch (e) {
      status.failed.push({ id, slug: im.slug, error: String(e.message || e).slice(0, 300) });
    }
  }
}
await worker();
await writeFile(new URL('_status.json', OUT), JSON.stringify(status, null, 1));
console.log(`images: ${status.ok.length} ok, ${status.failed.length} failed`);
for (const f of status.failed) console.log('  failed', f.slug, f.error);
