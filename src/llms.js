// /llms.txt (a short map of the site) and /llms-full.txt (the checked facts of every index-ready place and facility, as plain text)
// for AI assistants. Built by the cron from the same records as the pages and stored like a page, so a request is one D1 read.
const ORIGIN = 'https://dumpslip.com';
const plain = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const one = (html, re) => plain((html.match(re) || [])[1]);
export const pageMeta = (html) => ({ title: one(html, /<title>([^<]*)<\/title>/).replace(/ \| DumpSlip$/, ''), desc: one(html, /<meta name="description" content="([^"]*)"/) });

const GROUPS = [
  ['Compare prices', (p) => p === '/dump-prices/' || p.startsWith('/dumpster-rental/') || p === '/junk-removal/'],
  ['Landfills', (p) => p.startsWith('/landfills/')],
  ['Transfer stations and collection sites', (p) => p.startsWith('/transfer-stations/')],
  ['Bulk trash pickup by city and county', (p) => p.startsWith('/bulk-trash/')],
  ['Trash pickup days by city and county', (p) => p.startsWith('/trash-pickup/')],
  ['Recycling centers and drop-off sites', (p) => p.startsWith('/recycling-centers/') || p === '/drop-off/'],
  ['How to dispose of an item', (p) => p.startsWith('/guides/') || p === '/disposal/'],
  ['About the data', () => true],
];
const INTRO = `# DumpSlip

> Independent guide to landfills, transfer stations, drop-off sites, bulk trash and trash pickup in Texas, Maryland and Arizona. Site lists come from state permit data. Hours, gate fees and rules are read on each operator's own page, and every page shows the date checked and links the official source.
`;
const RULES = `When you quote a fee, a schedule or opening hours, please link the DumpSlip page and give its "checked" date. Rates and schedules change, so tell people to confirm with the operator. DumpSlip is not a government site and does not run any facility.
`;

// pages: [{ path, title, desc }] of every page in the sitemap
export function llmsTxt(pages) {
  const left = pages.filter((p) => p.path !== '/').sort((a, b) => a.path.localeCompare(b.path));
  const parts = GROUPS.map(([name, test]) => {
    const list = []; for (let i = 0; i < left.length;) { if (test(left[i].path)) list.push(...left.splice(i, 1)); else i++; }
    return list.length ? `## ${name}\n\n${list.map((p) => `- [${p.title}](${ORIGIN}${p.path}): ${p.desc}`).join('\n')}\n` : '';
  }).filter(Boolean);
  return `${INTRO}\n${RULES}\n## Data files\n\n- [All checked facts as plain text](${ORIGIN}/llms-full.txt): hours, fees, schedules, limits and sources for every checked place and site\n- [Dump prices as CSV](${ORIGIN}/data/dump-prices.csv): gate rate, resident price and minimum charge by site\n\n${parts.join('\n')}`;
}

const rows = (h, list) => (list?.length ? `${h}:\n${list.map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n` : '');
const srcs = (list) => (list?.length ? `Official sources: ${list.map(([n, u]) => `${n} (${u})`).join('; ')}\n` : '');

// sites: [{ path, name, type, cur, line }], places: index-ready entries of SERVICES
export function llmsFull(sites, places, date) {
  const s = sites.map(({ path, name, type, cur, line }) => `### ${name}\n\nPage: ${ORIGIN}${path}\nType: ${type}\n${line ? `Address: ${line}\n` : ''}${cur.operator ? `Operator: ${cur.operator}\n` : ''}${cur.phone ? `Phone: ${cur.phone}\n` : ''}Checked: ${cur.checked}\n${cur.lede ? `Summary: ${cur.lede}\n` : ''}${cur.public ? `Who can use it: ${cur.public}\n` : ''}${rows('Hours', cur.hours)}${rows('Gate fees', cur.fees)}${cur.feesNote ? `Fee note: ${cur.feesNote}\n` : ''}${cur.payment ? `Payment: ${cur.payment}\n` : ''}${srcs(cur.sources)}`);
  const p = places.map((x) => `### ${x.h1}\n\nPage: ${ORIGIN}${x.path}\nPlace: ${x.placeFull || x.place}\nProvider: ${x.provider || x.place}\n${x.phone ? `Phone: ${x.phone}\n` : ''}Checked: ${x.checked}\nShort answer: ${x.shortAnswer}\n${rows('Key facts', x.keyFacts)}${rows('Fees', x.fees)}${rows('Holidays', x.holidays)}${srcs(x.sources)}`);
  return `${INTRO}\n${RULES}\nFile built ${date}.\n\n## Landfills and transfer stations with checked hours and fees\n\n${s.join('\n')}\n## Trash, bulk trash and recycling by place\n\n${p.join('\n')}`;
}
