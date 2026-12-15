import { read, utils } from 'xlsx';

// Normalise a header: "Phys Addr Line 1" -> "physaddrline1"
export const norm = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');

// Read the first sheet whose header row contains `mustHave` (normalised).
// Returns array of objects keyed by normalised header.
export function readRows(buf, mustHave) {
  const wb = read(new Uint8Array(buf), { type: 'array', cellDates: false, dense: true });
  for (const name of wb.SheetNames) {
    const aoa = utils.sheet_to_json(wb.Sheets[name], { header: 1, raw: true, defval: null, blankrows: false });
    const hi = aoa.findIndex((r, i) => i < 15 && r.some((c) => norm(c) === mustHave || norm(c).includes(mustHave)));
    if (hi < 0) continue;
    const head = aoa[hi].map(norm);
    const out = [];
    for (let i = hi + 1; i < aoa.length; i++) {
      const r = aoa[i]; const o = {};
      let any = false;
      head.forEach((h, j) => { if (h) { const v = r[j]; o[h] = v; if (v !== null && v !== '') any = true; } });
      if (any) out.push(o);
    }
    return { sheet: name, headers: head, rows: out };
  }
  throw new Error('header not found: ' + mustHave + ' in sheets ' + wb.SheetNames.join(','));
}

// Pick the first column whose normalised header matches one of the patterns.
export function pick(headers, ...pats) {
  for (const p of pats) {
    const h = headers.find((x) => (p instanceof RegExp ? p.test(x) : x === p));
    if (h) return h;
  }
  return null;
}

export async function sha1(s) {
  const d = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const slugify = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
