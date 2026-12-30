import { HEADER, FOOTER } from './shell.js';
import { CURATED, SLUGS, curOf, imgFrom } from './curated.js';
import { HUB_IMAGES } from './images_hubs.js';
import { STATES, STATE_ORDER, tzLabel } from './states.js';
import { SERVICES } from './services_data.js';
import { dist, closest, servicesNear, servicesIn, guidesFor, recyclingHub } from './links.js';
import { bulkHubPath } from './bulk_states.js';
import { fitTitle, pickTitle, clipDesc, buildDesc, sentencesOf, followOfficial, FACILITY_DESC } from './seo.js';
import { robotsFor } from './launch.js';
import { ORG, SITE_LD } from './entity.js';
import { trashHubPath } from './trash_states.js';
import { PRICE_ROWS, loadPrice } from './price_table.js';
// Sites on /dump-prices/ have hand-checked rates; use those before guessing from the fee lines.
const PRICED = new Map(PRICE_ROWS.map((r) => [CURATED[r.id], r]));

export const ORIGIN = 'https://dumpslip.com';
const LMOP_INFO = 'https://www.epa.gov/lmop/landfill-technical-data';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : '';
const region = (r) => { const m = String(r || '').match(/(\d+)\s*-?\s*(.*)/); return m ? `Region ${Number(m[1])}${m[2] ? ' (' + tc(m[2]) + ')' : ''}` : (r || ''); };
const tc = (x) => String(x || '').toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\bDfw\b/, 'DFW');
const fixName = (x) => String(x || '').replace(/\bMc([a-z])/g, (m, c) => 'Mc' + c.toUpperCase());
const art = (w) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const n0 = (x) => Number(x).toLocaleString('en-US', { maximumFractionDigits: 0 });

export const typeOf = (f) => STATES[f.state].types[f.ptype];

export function kindPath(f) {
  const S = STATES[f.state];
  const base = f.kind === 'landfill' ? `/landfills/${S.slug}/` : `/transfer-stations/${S.slug}/`;
  return base + (curOf(f).slug || SLUGS[f.id] || f.slug) + '/';
}

function page({ path, title: fullTitle, desc: fullDesc, robots, ld, body: rawBody, abar, image }) {
  const title = fitTitle(fullTitle), desc = clipDesc(fullDesc), body = followOfficial(rawBody);
  const url = ORIGIN + path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#F4F2EC" id="tc">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="website"><meta property="og:site_name" content="DumpSlip">
<meta property="og:title" content="${esc(title.replace(/ \| DumpSlip$/, ''))}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">${image ? `\n<meta property="og:image" content="${ORIGIN + image.src}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(image.alt)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/styles.css?v=20261224a">
<script>try{var s=localStorage.getItem('ds-scheme');if(s==='dark'||s==='light')document.documentElement.dataset.scheme=s}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>
</head>
<body${abar ? ' class="has-abar"' : ''}>
${HEADER}<main id="main">
${body}
</main>
${FOOTER}
${abar || ''}
<script src="/assets/site.js?v=20261224a"></script>
</body>
</html>`;
}

// Short chip labels for the hub section ids; a section without one uses its own <h2>.
const TOC_LABELS = { law: 'State law', rates: 'County rates', electronics: 'Electronics', states: 'By state', types: 'Site types', which: 'Which site do I need?', checked: 'Checked sites', before: 'Before you go', more: 'Other guides', places: 'Places covered', compare: 'Compare places', how: 'How it works', refused: 'What is refused', sites: 'Drop-off sites', items: 'What goes where', cost: 'What it costs', free: 'Free drop-offs', extras: 'Extra fees', banned: 'Banned items', cover: 'Cover your load', top: 'Top counties', pickup: 'City pickup', guides: 'Item guides', counties: 'All counties', faq: 'Questions', sources: 'Sources' };
// Hub layout: the sections plus a sticky "On this page" list built from every <section id> with an <h2>.
// Desktop: left column. Up to 960px: a chip bar pinned under the header (.toc in styles.css, active item in site.js).
export function hubDoc(sections, labels = {}) {
  const toc = [...sections.matchAll(/<section id="([^"]+)"[^>]*><h2>([\s\S]*?)<\/h2>/g)].map(([, id, h]) => [id, labels[id] || TOC_LABELS[id] || h.replace(/<[^>]+>/g, '')]);
  return `<div class="wrap doc"><aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ol></aside><div class="body">${sections}</div></div>`;
}

const crumbLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + p })) });
const crumbs = (items) => `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${items.map(([n, p], i) => i === items.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`).join('')}</ol></nav>`;
const faqHtml = (qa) => `<div class="faq">${qa.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>`;
const faqLd = (qa) => ({ '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const fig = (im, first) => `<figure class="fig"><img src="${esc(im.src)}"${im.src600 ? ` srcset="${esc(im.src600)} 600w, ${esc(im.src)} ${im.w}w" sizes="(max-width: 760px) 100vw, 720px"` : ''} width="${im.w || 1200}" height="${im.h || 800}" alt="${esc(im.alt)}"${first ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"><figcaption>${esc(im.caption || '')} <span class="cr">Photo: ${im.page ? `<a href="${esc(im.page)}" rel="nofollow">${esc(im.credit)}</a>` : esc(im.credit)} · <a href="${esc(im.licenseUrl)}" rel="nofollow">${esc(im.license)}</a>${im.page ? ' · Wikimedia Commons' : ''}</span></figcaption></figure>`;


// ---- extra sections (Dec 2026): open-now, cost estimate, visit steps, where-else, county list, map ----
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const toMin = (t) => { const m = String(t).match(/(\d{1,2})(?::(\d\d))?\s*(AM|PM)/i); if (!m) return null; let h = Number(m[1]) % 12; if (/pm/i.test(m[3])) h += 12; return h * 60 + Number(m[2] || 0); };
// [['Monday to Friday','5:00 AM – 8:00 PM'],…] -> 7 slots (Sun..Sat) of [open, close] minutes or 0. null if anything is unclear.
export function parseHours(rows) {
  if (!rows?.length) return null;
  const out = [0, 0, 0, 0, 0, 0, 0]; const seen = new Set();
  for (const [d, h] of rows) {
    const m = String(d).toLowerCase().match(/^(\w+)(?:\s+(?:to|through|-|–)\s+(\w+))?$/);
    if (!m) return null;
    const a = DAYS.indexOf(m[1]), b = m[2] ? DAYS.indexOf(m[2]) : a;
    if (a < 0 || b < 0) return null;
    let slot = 0;
    if (!/^closed/i.test(h)) { const [o, c] = String(h).split(/[–-]/).map(toMin); if (o == null || c == null || c <= o) return null; slot = [o, c]; }
    for (let i = a; ; i = (i + 1) % 7) { out[i] = slot; seen.add(i); if (i === b) break; }
  }
  return seen.size === 7 ? out : null;
}
// The same 7 slots as schema.org opening hours, one entry per set of days that share a time.
const DAY_LD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
function hoursLd(slots) {
  const by = new Map();
  slots.forEach((x, i) => { if (!x) return; const k = x.join('-'); if (!by.has(k)) by.set(k, { x, days: [] }); by.get(k).days.push(DAY_LD[i]); });
  return [...by.values()].map(({ x, days }) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: hhmm(x[0]), closes: hhmm(x[1]) }));
}
// Rows priced per ton, for the cost estimate.
function perTonRows(fees) {
  return (fees || []).map(([w, p]) => { const m = String(p).match(/\$([\d,]+(?:\.\d+)?) per ton/); if (!m) return null; const min = String(p).match(/([\d.]+)-ton minimum/); return { w, rate: Number(m[1].replace(/,/g, '')), min: min ? Number(min[1]) : 0, addon: /\bfee\b/i.test(w) }; }).filter(Boolean);
}
function addr(f, o) {
  const st = STATES[f.state].abbr;
  if (o) return { street: o.street, city: o.city, line: `${o.street}, ${o.city}, ${st} ${o.zip || ''}`.trim() };
  const street = [f.addr1, f.addr2].filter(Boolean).join(', ');
  const city = f.city || f.near_city;
  return { street, city, line: [street, [city, st, f.zip || f.near_zip].filter(Boolean).join(' ')].filter(Boolean).join(', ') };
}

// Hub pages: 3 licensed photos each (src/images_hubs.js), the first one also used as og:image.
export const hubImages = (path) => (HUB_IMAGES[path] || []).map((a) => imgFrom(a));
export const ogOf = (imgs) => (imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null);
// o: { desc, modified, items: [[name, path], ...] }. The list tells search and answer engines which pages the hub covers.
export const hubLd = (name, path, imgs, o = {}) => ({
  '@type': 'CollectionPage', '@id': ORIGIN + path + '#page', name, url: ORIGIN + path, inLanguage: 'en-US', isPartOf: SITE_LD, publisher: ORG,
  ...(o.desc ? { description: o.desc } : {}), ...(o.modified ? { dateModified: day(o.modified) } : {}),
  ...(o.items?.length ? { mainEntity: { '@type': 'ItemList', numberOfItems: o.items.length, itemListElement: o.items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: ORIGIN + p })) } } : {}),
  ...(imgs.length ? { image: imgs.map((im) => ({ '@type': 'ImageObject', contentUrl: ORIGIN + im.src, caption: im.alt, license: im.licenseUrl, creditText: im.credit, acquireLicensePage: im.page })) } : {}),
});
export const day = (iso) => new Date(iso).toISOString().slice(0, 10);
export const newest = (dates) => dates.filter(Boolean).map(day).sort().pop();
// The direct answer at the top of a hub, in one short paragraph.
export const shortAnswer = (html) => `<div class="answer"><b>Short answer</b><p>${html}</p></div>`;
// Hubs are indexable once they carry 3 licensed photos (DUY's rule for every page).
export const hubReady = (imgs) => imgs.length >= 3;

export { page, crumbs, crumbLd, faqHtml, faqLd, fig, esc, fmtDate };

// A facility page can be indexed once it has checked hours, fees, 3 photos and no open gaps.
export function facReady(f) {
  const cur = curOf(f);
  return Boolean(cur.hours && cur.fees && (cur.images || []).length >= 3 && !(cur.blocking || []).length);
}
// State landfill bans, one rule per line.
const rulesList = (S) => (S.neverRules ? `<ul class="src" style="margin-top:12px">${S.neverRules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : '');
const dispName = (f) => curOf(f).name || fixName(f.name);
// One linked row for a facility; d is the distance in miles, if known.
export function facLink(x, d) {
  return `<a href="${kindPath(x)}"><span><b>${esc(dispName(x))}</b><br><small>${esc(typeOf(x).short)} · ${esc([x.addr1, x.city].filter(Boolean).join(', ') || x.county + ' County')}${facReady(x) ? ' · hours and fees checked' : ''}</small></span>${Number.isFinite(d) ? `<span class="d">${d.toFixed(1)} mi</span>` : ''}</a>`;
}

export function renderFacility(f0, all, lmop, meta) {
  const f = { ...f0, raw_name: f0.name, name: curOf(f0).name || fixName(f0.name), phys: tc(f0.phys) };
  const S = STATES[f.state];
  const t = S.types[f.ptype];
  const cur = curOf(f0);
  const at = meta.at[f.state];
  const tz = S.tz(f.county);
  const lfHub = `/landfills/${S.slug}/`, tsHub = `/transfer-stations/${S.slug}/`;
  const path = kindPath(f);
  const a = addr(f, cur.address);
  const where = a.city ? `${a.city}, ${f.county} County` : `${f.county} County`;
  const isLf = f.kind === 'landfill';
  const trail = isLf ? [['Home', '/'], ['Landfills', '/landfills/'], [S.name, lfHub], [f.name, path]] : [['Home', '/'], ['Transfer stations', '/transfer-stations/'], [S.name, tsHub], [f.name, path]];
  const near = all.filter((x) => x.id !== f.id).map((x) => [x, dist(f, x)]).filter(([, d]) => d < 60).sort((p, q) => p[1] - q[1]).slice(0, 6);
  const sameCounty = all.filter((x) => x.id !== f.id && x.county === f.county);
  const maps = f.lat ? `https://www.google.com/maps/search/?api=1&query=${f.lat},${f.lon}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.name + ' ' + a.line)}`;
  const accepts = S.accepts(f, t);
  const L = lmop ? JSON.parse(lmop.data || '{}') : null;
  const checked = cur.checked ? fmtDate(cur.checked) : null;
  const indexable = facReady(f0);
  const plain = f.name.replace(/\s*\([^)]*\)/g, ''); // name without the part in brackets
  const at2 = plain.includes(a.city || f.county) ? S.abbr : `${a.city || f.county + ' County'}, ${S.abbr}`;
  const facts = cur.hours && cur.fees ? 'hours, gate fees and rules' : `${t.short.toLowerCase()} address, permit and rules`;
  const desc = FACILITY_DESC[path] || buildDesc(`${plain}, ${at2}: ${facts}.`, [...sentencesOf(cur.lede), 'See what it takes, how a visit works and nearby sites.', cur.hours && cur.fees ? 'Checked on the operator’s own page.' : 'From state permit data.']);

  const qa = [
    [`What kind of site is ${f.name}?`, `${S.reg} lists it as ${esc(art(t.short))} (${esc(S.permit(f))}), with an active status. That means it is ${esc(t.what)}`],
    [`Where is ${f.name}?`, a.line ? `The address on the state list is ${esc(a.line)}${f.near_txt ? `, described as ${esc(f.near_txt.toLowerCase())}` : ''}.` : `${S.reg} describes the location as ${esc(f.near_txt || 'in ' + f.county + ' County')}.`],
    [`Can I take tires or car batteries to ${f.name}?`, esc(S.banQa)],
    [`Is ${f.name} open to the public?`, cur.public ? esc(cur.public) : `The state list does not say. Many ${S.name} ${isLf ? 'landfills' : 'transfer stations'} take loads from residents, but some take only city or contract trucks. Call the operator before you drive out.`],
  ];
  const hrs = cur.hours && !(cur.blocking || []).some((b) => /hour/i.test(b)) ? parseHours(cur.hours) : null;
  const tonRows = perTonRows(cur.fees);
  const baseRate = tonRows.find((r) => !r.addon);
  if (cur.hours) qa.push([`What are the hours at ${f.name}?`, `${esc(cur.hours.map(([d, h]) => `${d}: ${h}`).join('. '))}.${cur.hoursNote ? ' ' + esc(cur.hoursNote) : ''} We checked the operator’s page on ${esc(checked)}.`]);
  if (hrs && !hrs[0]) qa.push([`Is ${f.name} open on Sunday?`, `No. The operator lists it as closed on Sunday.`]);
  if (baseRate) qa.push([`How much does it cost to dump at ${f.name}?`, `${esc(baseRate.w)}: $${baseRate.rate.toFixed(2)} per ton${baseRate.min ? `, with a ${baseRate.min}-ton minimum` : ''}. ${tonRows.filter((r) => r.addon).map((r) => `${esc(r.w)}: $${r.rate.toFixed(2)} per ton.`).join(' ')} The scale weight decides the final price. See the fee table for other charges.`]);
  qa.push([`Where do I take paint, oil or chemicals instead?`, `To a household hazardous waste program, a used oil collection center or a battery retailer. Landfills do not take these. The section “Where to take what this site won’t” lists the options.`]);
  qa.push([`Is this the official site for ${f.name}?`, `No. DumpSlip is an independent guide. We build these pages from state records${cur.checked ? ' and the operator’s own pages' : ''}, and we link our sources at the bottom. ${cur.phone ? `The operator’s number is ${esc(cur.phone)}.` : 'Call the operator to confirm anything before you go.'}`]);
  if (cur.faq) qa.push(...cur.faq);

  const modified = day(cur.checked || at);
  const ld = [crumbLd(trail), {
    '@type': 'WebPage', '@id': ORIGIN + path + '#page', url: ORIGIN + path, name: f.name, description: desc, inLanguage: 'en-US', dateModified: modified, isPartOf: SITE_LD, publisher: ORG, mainEntity: { '@id': ORIGIN + path + '#place' },
    ...((cur.sources || []).length ? { citation: cur.sources.map(([n, u]) => ({ '@type': 'CreativeWork', name: n, url: u })) } : {}),
  }, {
    '@type': 'Place', '@id': ORIGIN + path + '#place', name: f.name, url: ORIGIN + path, hasMap: maps,
    ...(hrs ? { openingHoursSpecification: hoursLd(hrs) } : {}),
    additionalProperty: [['Site type', t.label], ['Permit', S.permit(f)], ...(cur.closed ? [['Status', `Closed ${fmtDate(cur.closed)}`]] : []), ...((cur.blocking || []).length ? [] : cur.fees || []).slice(0, 15)].map(([n, v]) => ({ '@type': 'PropertyValue', name: n, value: v })), ...(f.lat ? { geo: { '@type': 'GeoCoordinates', latitude: f.lat, longitude: f.lon } } : {}),
    ...(cur.phone ? { telephone: cur.phone } : {}),
    address: { '@type': 'PostalAddress', ...(a.street ? { streetAddress: a.street } : {}), ...(a.city ? { addressLocality: a.city } : {}), addressRegion: S.abbr, ...((cur.address?.zip || f.zip) ? { postalCode: cur.address?.zip || f.zip } : {}), addressCountry: 'US' },
    ...((cur.images || []).length ? { image: cur.images.map((im) => ({ '@type': 'ImageObject', contentUrl: ORIGIN + im.src, caption: im.alt, license: im.licenseUrl, creditText: im.credit })) } : {}),
  }, faqLd(qa)];

  const nearIds = new Set(near.map(([x]) => x.id));
  const countyMore = sameCounty.filter((x) => !nearIds.has(x.id)).sort((p, q) => p.name.localeCompare(q.name)).slice(0, 20);
  const checkedNear = closest(f, all.filter((x) => x.id !== f.id && facReady(x)), 120, 5);
  // Household trash is refused at debris landfills, so point to the closest site that does take it.
  const takesTrash = t.cd ? closest(f, all.filter((x) => x.id !== f.id && !S.types[x.ptype].cd), 60, 1)[0] : null;
  const inCounty = [f, ...sameCounty].reduce((m, x) => { const n = S.types[x.ptype].short; m[n] = (m[n] || 0) + 1; return m; }, {});
  const usdOr = (n) => (n == null ? null : '$' + n.toFixed(2));
  const compareRow = (x, d) => { const c = curOf(x), q = feeSummary(c); return `<tr><td>${d == null ? `<b>${esc(dispName(x))}</b> (this site)` : `<a href="${kindPath(x)}">${esc(dispName(x))}</a>`}</td><td class=n>${d == null ? '0 mi' : `${d.toFixed(0)} mi`}</td><td>${esc((c.hours || []).filter(([, h]) => !/^closed/i.test(h)).map(([k, h]) => `${k}: ${h}`).join('; '))}</td><td>${esc(q.resident || 'No separate rate')}</td><td class=n>${usdOr(q.perTon) || 'See site'}</td><td class=n>${usdOr(q.min) || esc(q.minText || 'Not posted')}</td></tr>`; };
  const compare = checkedNear.length ? `<section id="compare"><h2>${indexable ? 'How it compares with other checked sites' : `Closest sites to ${esc(plain)} with checked hours and fees`}</h2><p>${indexable ? 'Hours and prices at the nearest sites where we have also read the operator’s own page.' : cur.fees ? 'Some details here are not confirmed. These are the nearest sites where we have confirmed both hours and gate fees.' : `We have not found posted hours and gate fees for this site. These are the nearest ${S.name} sites where we have read the operator’s own page, so you can compare before you drive.`} Distances are straight lines, so the drive is longer.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>Site</th><th>Distance</th><th>Open</th><th>Resident price</th><th>Rate per ton</th><th>Minimum</th></tr></thead><tbody>${indexable ? compareRow(f0, null) : ''}${checkedNear.map(([x, d]) => compareRow(x, d)).join('')}</tbody></table></div><p style="margin-top:12px">Some of these sites take only their own residents. Open the site page for who can use it, or see <a href="/dump-prices/">dump prices in all three states</a>.</p></section>` : '';
  const pickup = servicesNear(f, f.state, 40, 3);
  const extra = cur.extra || [];
  const toc = [['glance', 'At a glance'], ['what', 'What this site is'], ...(cur.hours ? [['hours', 'Hours']] : []), ...(cur.fees ? [['fees', 'Gate fees']] : []), ...(baseRate ? [['cost', 'Cost estimate']] : []), ['accepts', 'What it can take'], ['elsewhere', 'Where else to take things'], ['location', 'Location'], ...(L ? [['epa', 'EPA landfill data']] : []), ['visit', 'How a visit works'], ...(extra.length ? [['more', 'More about this site']] : []), ['rules', 'Before you go'], ...(compare ? [['compare', indexable ? 'How it compares' : 'Closest checked sites']] : []), ['nearby', 'Nearby sites'], ...(countyMore.length ? [['county', `${f.county} County sites`]] : []), ['related', 'Prices, pickup and guides'], ['faq', 'Questions'], ['sources', 'Sources']];
  const imgs = cur.images || [];

  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap">
<div><h1>${esc(f.name)}</h1>
<p class="lede">${esc(t.label)} in ${esc(where)}, ${S.name}. ${cur.lede ? esc(cur.lede) : `Listed as active in the ${esc(S.list[0])} (${esc(S.permit(f))}).`}</p>
<div class="badges"><span class="badge">${esc(t.short)}</span><span class="badge">${esc(f.county)} County</span>${f.region ? `<span class="badge">TCEQ ${esc(region(f.region))}</span>` : ''}${L?.lfg && /yes/i.test(L.lfg) ? '<span class="badge">Landfill gas collected</span>' : ''}</div>
<div class="meta"><span class="pill"${hrs ? ` data-open-now='${JSON.stringify(hrs)}' data-tz="${tz}"` : ''}>${cur.closed ? 'Closed' : cur.hours ? 'Hours below' : 'Call ahead for hours'}</span><span><b>Type</b> ${esc(t.label)}</span><span><b>Permit</b> ${esc(S.permitLine(f))}</span></div>
<div class="btns"><a class="btn2 dark" href="${maps}" rel="nofollow noopener" target="_blank">Directions</a><a class="btn2" href="#accepts">What it can take</a><a class="btn2" href="#nearby">Nearby sites</a></div></div>
<aside class="ticket flat" aria-label="At a glance">
<div class="hd"><b>${esc(f.name.toUpperCase())}</b>${esc(a.line || f.near_txt || '')}</div>
<dl>${cur.operator ? `<dt>Operator</dt><dd>${esc(cur.operator)}</dd>` : ''}${cur.phone ? `<dt>Phone</dt><dd><a href="tel:${esc(cur.phone)}">${esc(cur.phone)}</a></dd>` : ''}<dt>County</dt><dd>${esc(f.county)}</dd><dt>Type</dt><dd>${esc(t.short)}</dd><dt>Permit</dt><dd>${esc(S.permit(f))}</dd><dt>Status</dt><dd>${esc(cur.closed ? 'Closed ' + fmtDate(cur.closed) : f.phys || 'Active')}</dd>${f.rn && f.state === 'TX' ? `<dt>TCEQ RN</dt><dd>${esc(f.rn)}</dd>` : ''}</dl>
${L ? `<div class="sub"><dl>${L.opened ? `<dt>Opened</dt><dd>${esc(L.opened)}</dd>` : ''}${L.closed ? `<dt>Planned closure</dt><dd>${esc(L.closed)}</dd>` : ''}${L.wip ? `<dt>Waste in place</dt><dd>${n0(L.wip)} t</dd>` : ''}</dl></div>` : ''}
<div class="foot"><span>State data ${esc(fmtDate(at))}</span><a href="/contact/">Report a change</a></div>
</aside></div></section>
<div class="wrap doc"><aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ol><div class="side"><b>Data</b>${esc(S.list[0])}, ${esc(fmtDate(at))}.${checked ? `<br>Operator’s pages checked ${esc(checked)}.` : ''}<br><a href="/contact/">Report a change</a></div></aside><div class="body">
<section id="glance"><h2>At a glance</h2><div class="answer"><b>Short answer</b><p>${cur.closed ? `${esc(f.name)} closed on ${esc(fmtDate(cur.closed))}. ${esc(cur.public || '')}` : `${esc(f.name)} is ${esc(art(t.label.toLowerCase()))} in ${esc(where)}. ${t.cd ? (f.state === 'TX' ? 'It takes brush and construction debris, not household garbage.' : 'It takes construction and demolition debris, not household garbage.') : isLf ? 'It is built for household and commercial trash.' : 'Trash dropped here is hauled on to a landfill.'} ${cur.hours && cur.fees ? `Hours and gate fees below are from the operator’s own pages, checked ${esc(checked)}.` : cur.checked ? `We checked the operator’s pages on ${esc(checked)}, but ${esc([!cur.hours && 'the hours', !cur.fees && 'the gate fees'].filter(Boolean).join(' and ') || 'some details')} are not complete there, so call before you go.` : 'Hours and gate fees are not on the state list, so call before you go.'}`}</p></div>${cur.blocking?.length || cur.notFound?.length ? `<div class="answer"><b>Not verified yet</b><p>${esc([...(cur.blocking || []), ...(cur.notFound?.length ? ['Not on the operator’s pages: ' + cur.notFound.join(', ') + '.'] : [])].join(' '))}</p></div>` : ''}
<div class="stat3"><div><b>${esc(t.short.replace(/ \(Type V\)/, ''))}</b><span>${S.reg} facility type</span></div><div><b>${sameCounty.length + 1}</b><span>active sites in ${esc(f.county)} County</span></div>${near[0] ? `<div><b>${near[0][1].toFixed(1)} mi</b><span>to the next nearest site</span></div>` : ''}${L?.wip ? `<div><b>${n0(L.wip / 1e6 >= 1 ? L.wip / 1e6 : L.wip)}${L.wip >= 1e6 ? 'M' : ''} t</b><span>waste in place (EPA)</span></div>` : ''}</div>
${imgs[0] ? fig(imgs[0], true) : ''}</section>
<section id="what"><h2>What this site is</h2><p>${esc(f.name)} is ${esc(t.what)}</p><p>${esc(S.typesNote(f))} ${isLf ? (t.cd ? 'If you have kitchen trash or bagged household garbage, look for a Type I landfill or a transfer station nearby instead.' : 'Sites of this type take most of what a household throws away, but some items are banned from every ' + S.name + ' landfill.') : 'A transfer station is often closer to town than the landfill it feeds, which makes it the easier trip for a pickup load.'}</p>${cur.about ? `<p>${esc(cur.about)}</p>` : ''}${takesTrash ? `<p>The closest site on the state list that is not limited to debris is <a href="${kindPath(takesTrash[0])}">${esc(dispName(takesTrash[0]))}</a>, about ${takesTrash[1].toFixed(0)} miles away.</p>` : ''}${f.county === 'Unknown' ? '' : `<p>${esc(f.county)}${/city$/i.test(f.county) ? '' : ' County'} has ${sameCounty.length ? `${sameCounty.length + 1} active sites on the state list: ${esc(Object.entries(inCounty).map(([n, c]) => `${c} ${(c > 1 ? n.replace(/( \(|$)/, (m) => (/stations$/.test(n) ? m : 's' + m)) : n).replace(/^(Transfer|Municipal|Rubble|Citizens)/, (w) => w.toLowerCase())}`).join(', '))}` : 'no other active site on the state list'}.</p>`}</section>
${cur.hours ? `<section id="hours"><h2>Hours</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>Day</th><th>Gate hours</th></tr></thead><tbody>${cur.hours.map(([d, h]) => `<tr><td>${esc(d)}</td><td class=n>${esc(h)}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">${hrs ? `<span class="pill" data-open-now='${JSON.stringify(hrs)}' data-tz="${tz}">Posted hours</span> ` : ''}${cur.hoursNote ? esc(cur.hoursNote) + ' ' : ''}Times are local (${tzLabel(tz)}). Checked ${esc(checked)} against the operator’s own page. Holiday hours can differ.</p></section>` : ''}
${cur.fees ? `<section id="fees"><h2>Gate fees</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>What you bring</th><th>Fee</th></tr></thead><tbody>${cur.fees.map(([w, p]) => `<tr><td>${esc(w)}</td><td class=n>${esc(p)}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">${cur.feesNote ? esc(cur.feesNote) + ' ' : ''}${cur.payment ? `Payment: ${esc(cur.payment.replace(/\.$/, ''))}. ` : ''}Checked ${esc(checked)}.</p></section>` : ''}
${baseRate ? `<section id="cost"><h2>Cost estimate</h2><p>Landfills charge by the weight on their scale, so the price is only known at the gate. Enter a weight to get a rough figure from the rates above.</p><form class="estim box" data-calc onsubmit="return false"><label class="wt">Weight of your load <span><input type="number" inputmode="decimal" min="0" step="50" value="1000" name="lb" aria-label="Weight in pounds"> lb</span></label><fieldset><legend>Rates that apply to you</legend>${tonRows.map((r, i) => `<label class="rate"><input type="checkbox" name="r" value="${r.rate}" data-min="${r.min}"${i === tonRows.indexOf(baseRate) || r.addon ? ' checked' : ''}><span>${esc(r.w)}: $${r.rate.toFixed(2)}/ton${r.min ? `, ${r.min}-ton min.` : ''}</span></label>`).join('')}</fieldset><output class="calc-out" aria-live="polite"></output></form><p style="margin-top:12px">For reference, 2,000 lb is one ton. Flat fees from the table, such as help unloading or an uncovered load, are not in this figure. If a resident or free rate in the table fits you, that rate applies instead.</p></section>` : ''}
<section id="accepts"><h2>What it can take</h2><div class="cols"><div class="box"><h3>${cur.accepts ? 'What the operator lists' : isLf ? 'Allowed at this type of site' : 'Usually accepted'}</h3><ul class="yes">${(cur.accepts || accepts).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="box"><h3>${cur.notAccepted ? 'The operator does not take' : `Banned at ${S.name} landfills`}</h3><ul class="no">${(cur.notAccepted || S.never).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>${cur.notAccepted ? `<div class="box" style="margin-top:12px"><h3>Banned at ${S.name} landfills</h3><ul class="no">${S.never.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}${rulesList(S)}<p style="margin-top:12px">${S.neverNote} ${cur.accepts ? '' : 'Each site can be stricter than its type allows, so check with the operator.'}</p>${imgs[1] ? fig(imgs[1]) : ''}</section>
<section id="elsewhere"><h2>Where to take what this site won’t</h2><p>These items are banned from ${S.name} landfills or have a better place to go.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>Item</th><th>Where it goes</th></tr></thead><tbody>${S.elsewhere.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${v}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">${S.hhwNote(f.county)}</p></section>
<section id="location"><h2>Location</h2><p>${a.line ? `The state list gives the address as <b>${esc(a.line)}</b>.` : ''} ${f.near_txt ? `${S.reg} describes the location as “${esc(f.near_txt.toLowerCase())}”.` : ''}</p>${f.lat ? `<div class="mapbox" data-map="https://maps.google.com/maps?q=${f.lat},${f.lon}&z=13&output=embed"><button type="button" class="btn2">Show map</button><small>Loads Google Maps</small></div>` : ''}<p><a class="btn2" href="${maps}" rel="nofollow noopener" target="_blank">Open in Google Maps</a></p></section>
${L ? `<section id="epa"><h2>EPA landfill data</h2><p>The EPA’s Landfill Methane Outreach Program tracks this landfill as “${esc(lmop.name)}”.</p><div class="scroll"><table class="tbl stack"><tbody>${[['Status', L.status], ['Ownership', L.ownType || L.owner], ['Year opened', L.opened], ['Planned closure year', L.closed], ['Waste in place', L.wip ? n0(L.wip) + ' tons' + (L.wipYear ? ' (' + L.wipYear + ')' : '') : null], ['Landfill gas collection', L.lfg], ['Gas flaring', L.flaring]].filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `<tr><td>${k}</td><td class=n>${esc(v)}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">EPA updates this data a few times a year. Waste in place is the total buried at the site so far.</p></section>` : ''}
<section id="visit"><h2>How a visit works</h2><ol class="steps2">${isLf || cur.fees ? `<li><span><b>Weigh in.</b> Stop at the scale house. Staff weigh your vehicle, ask what you are bringing and may check ID for resident rates.</span></li><li><span><b>Unload where you are sent.</b> Staff direct you to the unloading area${isLf && !f.ptype.startsWith('4') ? ', often near the working face where machines spread and pack the trash' : ''}. Brush, metal or tires may have their own spot.</span></li><li><span><b>Weigh out and pay.</b> You cross the scale again empty, and the difference is what you pay for.</span></li>` : `<li><span><b>Check in.</b> Staff at the gate ask what you are bringing and may check ID or proof of address.</span></li><li><span><b>Unload where you are sent.</b> Household trash, brush, metal and recyclables often go in separate bins or areas.</span></li><li><span><b>Pay if needed.</b> Some sites charge by load or vehicle size, others are free for residents up to a limit.</span></li>`}<li><span><b>Stay safe.</b> Heavy machines move around the unloading area. Follow staff directions and keep children and pets in the vehicle. Some sites require a safety vest and closed shoes.</span></li></ol><p style="margin-top:12px">This is how most ${S.name} ${isLf ? 'landfills' : 'drop-off sites'} work. ${cur.checked ? 'Rules specific to this site are in the sections above.' : 'Ask the operator about anything specific to this site.'}</p></section>
<section id="rules"><h2>Before you go</h2><ol class="steps2"><li><span><b>Call ahead.</b> ${cur.hours && cur.fees ? 'Hours and rates change, and sites close early in bad weather.' : 'The state list has no hours, fees or rules on who can unload.'} ${cur.phone ? `The operator’s number is <a href="tel:${esc(cur.phone)}">${esc(cur.phone)}</a>.` : ''}</span></li><li><span><b>Cover your load.</b> ${S.cover} Many sites charge extra for uncovered loads.</span></li><li><span><b>Sort it first.</b> Keep batteries, oil, paint and tires out of the load. They go to a household hazardous waste event or a retailer take-back.</span></li><li><span><b>${cur.payment ? 'Bring ID and the right payment.' : 'Bring ID and a card or cash.'}</b> ${cur.payment ? `This site takes: ${esc(cur.payment.charAt(0).toLowerCase() + cur.payment.slice(1))}. Residents usually need ID and a utility bill for resident rates.` : 'Many public sites check residency and weigh loads on a scale.'}</span></li></ol>${imgs[2] ? fig(imgs[2]) : ''}</section>
${compare}
<section id="nearby"><h2>Nearby sites</h2>${near.length ? `<div class="near2">${near.map(([x, d]) => facLink(x, d)).join('')}</div>` : '<p>No other active sites within 60 miles on the state list.</p>'}<p style="margin-top:12px">See all <a href="${lfHub}">${S.name} landfills</a> or <a href="${tsHub}">${S.name} transfer stations</a>, or go to <a href="${isLf ? '/landfills/' : '/transfer-stations/'}">${isLf ? 'landfills' : 'transfer stations'} in other states</a>.</p></section>
${countyMore.length ? `<section id="county"><h2>Other sites in ${esc(f.county)} County</h2><div class="near2">${countyMore.map((x) => facLink(x, dist(f, x))).join('')}</div></section>` : ''}
<section id="related"><h2>Prices, pickup and disposal guides</h2><ul style="padding-left:20px">${pickup.map((p) => `<li><a href="${p.path}">${esc(p.h1)}</a></li>`).join('')}<li><a href="/dump-prices/">Dump prices: what a load costs by state</a></li><li><a href="/junk-removal/">Junk removal: when to rent a dumpster or hire someone</a></li><li><a href="/dumpster-rental/">Dumpster rental: sizes, weight limits and prices</a></li>${t.cd ? '<li><a href="/dumpster-rental/concrete-dumpster/">Concrete dumpster: size, weight and price</a></li>' : ''}${bulkHubPath(S, f.state) ? `<li><a href="${bulkHubPath(S, f.state)}">${S.name} bulk trash pickup by city</a></li>` : ''}${trashHubPath(S, f.state) ? `<li><a href="${trashHubPath(S, f.state)}">${S.name} trash pickup by place</a></li>` : ''}<li><a href="${recyclingHub(f.state)[0]}">${recyclingHub(f.state)[1]}</a></li><li><a href="/drop-off/">Drop-off sites for recycling and hazardous waste</a></li>${guidesFor(t.cd ? 'debris' : 'facility').map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></section>
${extra.length ? `<section id="more"><h2>More about this site</h2>${extra.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}</section>` : ''}
<section id="faq"><h2>Questions about ${esc(f.name)}</h2>${faqHtml(qa)}</section>
<section id="sources"><h2>Sources and last check</h2><ul class="src"><li>Name, address, type and permit: <a href="${S.list[1]}" rel="nofollow">${esc(S.list[0])}</a>, data of ${esc(fmtDate(at))}.</li>${S.sources}${L ? `<li>Landfill data: <a href="${LMOP_INFO}" rel="nofollow">EPA LMOP landfill and project database</a>.</li>` : ''}${(cur.sources || []).map(([n, u]) => `<li><a href="${esc(u)}" rel="nofollow">${esc(n)}</a>${checked ? ', checked ' + esc(checked) : ''}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide. It is not affiliated with ${esc(S.regulator?.name || 'the Texas Commission on Environmental Quality')}, the site operator or any government agency.</p><div class="report"><span>Something wrong or out of date?</span><a href="/contact/">Report a change →</a></div></section>
</div></div>`;
  const kindInfo = cur.hours && cur.fees ? 'Hours, Fees and Rules' : (isLf ? 'Landfill' : 'Drop-off') + ' Info';
  const shortInfo = cur.hours && cur.fees ? 'Hours and Fees' : 'Site Info';
  const full = `${f.name}, ${a.city || f.county + ' County'} ${S.abbr}`;
  const facTitle = pickTitle([`${full}: ${kindInfo} | DumpSlip`, `${full}: ${kindInfo}`, `${plain}, ${at2}: ${kindInfo}`, `${plain}, ${at2}: ${shortInfo}`, `${plain}, ${S.abbr}: ${shortInfo}`, `${plain}: ${shortInfo}`, plain]);
  // Two permits can share a name and a city. The permit number tells their titles and descriptions apart.
  const twin = !indexable && all.some((x) => x.id !== f.id && dispName(x) === f.name);
  const title = twin ? fitTitle(pickTitle([`${plain}, ${S.abbr} (Permit ${f.auth_id})`, `${plain.replace(/\b(City of|Facility|Recycling and Solid Waste)\b\s*/g, '').replace(/Municipal Water District/, 'MWD').trim()}, ${S.abbr} (Permit ${f.auth_id})`])) : facTitle;
  const abar = `<nav class="abar" aria-label="Quick actions">${cur.phone ? `<a href="tel:${esc(cur.phone)}">Call</a>` : ''}<a href="${maps}" rel="nofollow noopener" target="_blank">Directions</a><a href="#nearby">Nearby</a></nav>`;
  return { path, indexable, name: f.name, line: a.line, modified, html: page({ path, title, desc: twin ? clipDesc(`${S.reg} permit ${f.auth_id}: ${desc}`) : desc, robots: robotsFor(indexable), ld, body, abar, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null }) };
}


// ---- State hub extras (see docs/THIN_CONTENT.md, 22/12/2026) ----
const money = (t) => { const m = String(t || '').match(/\$\s?([\d,]+(?:\.\d\d)?)/); return m ? Number(m[1].replace(/,/g, '')) : null; };
const usd = (n) => '$' + n.toFixed(2);
const stripTags = (h) => String(h || '').replace(/<[^>]+>/g, '');
// Pull the numbers we need from a checked fee table.
function feeSummary(cur) {
  const row = PRICED.get(cur);
  if (row) {
    const l = loadPrice(row.load[1]); const est = /^\$[\d,.]+$/.test(l || '') ? Number(l.replace(/[$,]/g, '')) : null;
    return { perTon: row.ton, tonLabel: '', resident: row.res || '', min: row.min ?? null, minText: row.min == null ? row.minText || '' : '', est, estText: est == null ? (l === 'Not accepted' ? 'Residents only' : l) : '' };
  }
  const fees = cur.fees || [];
  const isTon = ([, v]) => /per ton|\/ton|a ton/i.test(v);
  const odd = /special|sludge|shingle|concrete|asbestos|department|city hauled|c&d|construction|demolition|brush|yard|green|dirt|tire|mattress|boat|carcass|compactor|adeq fee/i;
  const tonRow = fees.find((r) => isTon(r) && !odd.test(r[0]) && !/\bresident/i.test(r[0])) || fees.find((r) => isTon(r) && !odd.test(r[0])) || fees.find(isTon);
  const resRow = fees.find(([l]) => /resident|citizen/i.test(l) && !/non-?resident|outside|non-/i.test(l));
  const minRow = fees.find(([l, v]) => (/minimum/i.test(l) || /minimum/i.test(v)) && !/special|carcass|animal/i.test(l));
  const perTon = tonRow ? money(tonRow[1]) : null;
  let min = null; if (minRow) { const m = String(minRow[1]).match(/minimum[^$]*\$\s?([\d,.]+)|\$\s?([\d,.]+)[^$]*minimum/i); min = m ? Number((m[1] || m[2]).replace(/,/g, '')) : (/minimum/i.test(minRow[0]) ? money(minRow[1]) : null); }
  const tiered = tonRow && /\d[\d,]*\s*(lbs|pounds)|\bover\b|\bunder\b/i.test(tonRow[0]) || fees.some(([l]) => /under \d|small load|car load|load under/i.test(l));
  const est = perTon && !tiered ? Math.max(perTon * 0.25, min || 0) : null;
  return { perTon, tonLabel: tonRow ? tonRow[0] : '', resident: resRow ? resRow[1] : '', min, est };
}
const HIDDEN = [
  ['Minimum charge per load', ([l, v]) => /minimum/i.test(l) || /minimum/i.test(v)],
  ['Uncovered or loose load', ([l]) => /uncovered|unsecured|untarped|not covered|loose load|tarp/i.test(l)],
  ['Mattresses', ([l]) => /mattress|box spring/i.test(l)],
  ['Tires', ([l]) => /\btires?\b/i.test(l)],
  ['Appliances with refrigerant', ([l]) => /appliance|freon|refrigerant|fridge|refrigerator|air condition/i.test(l)],
  ['Construction debris or shingles', ([l]) => /construction|demolition|c&d|shingle|roofing/i.test(l)],
];
function hubExtras(S, st, isLf, list, byCounty, counties) {
  const checkedSites = list.map((f) => [f, curOf(f)]).filter(([, c]) => c.fees && c.fees.length);
  const rows = checkedSites.map(([f, c]) => ({ f, c, sum: feeSummary(c), path: kindPath(f), name: c.name || fixName(f.name) })).sort((a, b) => a.name.localeCompare(b.name));
  const ests = rows.map((r) => r.sum.est).filter((x) => x != null).sort((a, b) => a - b);
  const midEst = ests.length ? ests[Math.floor(ests.length / 2)] : null;
  const regName = S.regulator?.name || 'the Texas Commission on Environmental Quality (TCEQ)';
  const nf = list.length, nc = counties.length;
  const sections = [];
  // How it works
  sections.push(['how', `How dumping works in ${S.name}`, `<p>${esc(regName[0].toUpperCase() + regName.slice(1))} permits these sites, but it does not run them or set their prices. Cities, counties, regional authorities and private companies do. That is why two landfills an hour apart can have very different rules: one may take anyone who pays at the scale, another only residents of its own county.</p><p>This page lists ${nf} active ${isLf ? 'landfills' : 'sites'} in ${nc} counties. For ${rows.length ? `${rows.length} of them` : 'a few of them'} we have read the operator’s own pages and list hours, gate fees and rules on the site page. For the rest, call before you load the truck.</p><p>Most public sites ask for proof of address for resident rates or free visits: a driver’s license with a local address or a recent utility bill. Many weigh your vehicle on the way in and out and charge by the ton, with a minimum per load.</p>`]);
  // What it costs
  if (rows.length) sections.push(['cost', `What it costs: sites we have checked`, `<p>Gate fees from the operators’ own pages. The last column is our estimate for a pickup load of about 500 pounds (a quarter ton): the site’s flat price where it has one, otherwise the per-ton rate or the minimum charge, whichever is higher. Your load may weigh more or less.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>Site</th><th>Residents</th><th>Per ton (general rate)</th><th>Minimum</th><th>500 lb load, general rate (estimate)</th></tr></thead><tbody>${rows.map((r) => `<tr><td><a href="${r.path}">${esc(r.name)}</a></td><td>${esc(r.sum.resident || '—')}</td><td>${r.sum.perTon ? esc(usd(r.sum.perTon)) : '—'}</td><td>${r.sum.min ? esc(usd(r.sum.min)) : esc(r.sum.minText || '—')}</td><td>${r.sum.est ? esc(usd(r.sum.est)) : r.sum.estText ? esc(r.sum.estText) : (r.sum.perTon ? 'Small-load rate; see site' : '—')}</td></tr>`).join('')}</tbody></table></div><p>See <a href="/dump-prices/">dump prices</a> for every fee line and the date we checked it.</p>`]);
  // Free and resident drop-offs
  const free = []; const seen = new Set();
  for (const x of SERVICES.filter((x) => x.state === st)) for (const d of x.dropoff || []) { const k = d.name.toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').replace(/[^a-z]+/g, ' ').trim(); if (!/\bfree\b/i.test(d.note || '') || seen.has(k)) continue; seen.add(k); free.push({ ...d, place: x.placeFull || x.place, path: x.path }); }
  if (free.length) sections.push(['free', `Free and resident drop-offs in ${S.name}`, `<p>Several cities and counties let residents dump some loads free. These are the ones on the pages we have checked, with their limits.</p><ul>${free.slice(0, 12).map((d) => `<li><b>${esc(d.name)}</b> (<a href="${d.path}">${esc(d.place)}</a>): ${esc(d.note.length > 220 ? d.note.slice(0, d.note.lastIndexOf(' ', 220)) + '…' : d.note)}</li>`).join('')}</ul>`]);
  // Hidden fees
  if (rows.length >= 2) {
    const hid = HIDDEN.map(([label, test]) => { const hits = rows.filter((r) => (r.c.fees || []).some(test)); const amts = hits.map((r) => money((r.c.fees.find(test) || [])[1])).filter((x) => x != null).sort((a, b) => a - b); return [label, hits.length, amts]; }).filter(([, n]) => n);
    if (hid.length) sections.push(['extras', 'Fees that catch people out', `<p>Charges beyond the per-ton rate, counted across the ${rows.length} ${S.name} sites we have checked.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>Charge</th><th>Sites that list it</th><th>Amounts seen</th></tr></thead><tbody>${hid.map(([l, n, a]) => `<tr><td>${esc(l)}</td><td class=n>${n} of ${rows.length}</td><td>${a.length ? esc(a[0] === a[a.length - 1] ? usd(a[0]) : `${usd(a[0])} to ${usd(a[a.length - 1])}`) : 'varies'}</td></tr>`).join('')}</tbody></table></div>`]);
  }
  // Banned items and where they go
  const never = (S.never || []).map((x) => `<li>${esc(x)}</li>`).join('');
  const elsewhere = (S.elsewhere || []).map(([item, html]) => `<tr><td>${esc(item)}</td><td>${html}</td></tr>`).join('');
  if (never) sections.push(['banned', `What you cannot take to ${art(S.name)} landfill`, `<ul class="no">${never}</ul>${rulesList(S)}<p style="font-size:.95em">${S.neverIsHtml ? S.neverNote : esc(S.neverNote || '')}</p>${elsewhere ? `<h3>Where those items go instead</h3><div class="scroll"><table class="tbl stack"><thead><tr><th>Item</th><th>Where to take it</th></tr></thead><tbody>${elsewhere}</tbody></table></div>` : ''}`]);
  // Cover your load
  if (S.cover) sections.push(['cover', 'Cover and tie down your load', `<p>${S.coverIsHtml ? S.cover : esc(S.cover)}</p><p>A tarp with ratchet straps or a cargo net is enough for most pickup loads. Several sites we have checked charge extra when a load arrives uncovered.</p>`]);
  // Counties with the most sites
  const top = counties.map((c) => [c, byCounty.get(c).length]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 6);
  sections.push(['top', 'Counties with the most sites', `<div class="scroll"><table class="tbl"><thead><tr><th>County</th><th>Active sites</th></tr></thead><tbody>${top.map(([c, n]) => `<tr><td><a href="#${String(c).toLowerCase().replace(/[^a-z]+/g, '-')}">${esc(c)}${/county|city$/i.test(c) ? '' : ' County'}</a></td><td class=n>${n}</td></tr>`).join('')}</tbody></table></div>`]);
  // City pickup pages and item guides, so the state page links the whole topic
  const places = servicesIn(st);
  if (places.length) sections.push(['pickup', `City pickup and drop-off pages in ${S.name}`, `<p>One couch or a pile of branches may not need a trip at all. These ${S.name} places have their own pages with pickup schedules, limits and drop-off rules. ${bulkHubPath(S, st) ? `To compare cities, see <a href="${bulkHubPath(S, st)}">${S.name} bulk trash pickup</a>${trashHubPath(S, st) ? ` and <a href="${trashHubPath(S, st)}">${S.name} trash pickup days</a>` : ''}.` : `To compare places, see ${trashHubPath(S, st) ? `<a href="${trashHubPath(S, st)}">${S.name} trash pickup days</a> and ` : ''}<a href="/bulk-trash/">bulk trash pickup by city</a>.`}</p><ul>${places.map((x) => `<li><a href="${x.path}">${esc(x.h1)}</a></li>`).join('')}</ul>`]);
  sections.push(['guides', 'Guides for common items', `<p>Some items cost extra or get turned away at the gate. Check these before you load up.</p><ul>${guidesFor('hub').map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}<li><a href="/drop-off/">Drop-off sites for recycling and hazardous waste</a></li><li><a href="/recycling-centers/">Recycling centers by state</a></li><li><a href="/junk-removal/">Junk removal: when to rent a dumpster or hire someone</a></li><li><a href="/dumpster-rental/">Dumpster rental: sizes and prices</a></li></ul>`]);
  const qa = [
    [`Do I need proof of address to dump in ${S.name}?`, 'For resident rates and free visits, usually yes: a driver’s license with a local address or a recent utility bill. Anyone paying the full gate rate usually does not need it.'],
    ...(ests.length >= 3 ? [[`How much does it cost to dump a pickup load in ${S.name}?`, `At the sites we have checked, our estimate for a 500 pound load runs from ${usd(ests[0])} to ${usd(ests[ests.length - 1])}, with a middle value of ${usd(midEst)}. Residents often pay less or nothing, and some sites use a flat small-load price instead.`]] : []),
    ['What is the cheapest way to get rid of a load?', `Check for a free resident drop-off or your city’s <a href="/bulk-trash/">bulk trash pickup</a> first. If you must pay, a county site with a resident rate is usually cheaper than a private landfill.`],
    [`Do I have to cover my load in ${S.name}?`, `Yes. ${stripTags(S.cover).replace(/\s*\(.*\)\s*$/, '').split('. ')[0]}.`],
  ];
  const tons = rows.map((r) => r.sum.perTon).filter((x) => x != null).sort((a, b) => a - b);
  const answer = `${esc(S.name)} has ${nf} active ${isLf ? 'landfills' : `transfer stations${st === 'TX' ? ' and citizens’ collection stations' : ''}`} on the ${esc(S.reg)} list, in ${nc} counties. ${tons.length > 1 ? `At the ${rows.length} where we have checked the operator’s prices, the general rate runs from ${usd(tons[0])} to ${usd(tons[tons.length - 1])} per ton.` : ''} ${free.length ? 'Some cities and counties let residents drop off household loads free with proof of address.' : ''} Find your county below, then check the site page before you load up.`;
  return { sections, qa, answer };
}

export function renderHub(st, kind, list, meta) {
  const S = STATES[st]; const at = fmtDate(meta.at[st]);
  const isLf = kind === 'landfill';
  const path = isLf ? `/landfills/${S.slug}/` : `/transfer-stations/${S.slug}/`;
  const name = isLf ? `${S.name} landfills` : `${S.name} transfer stations${st === 'TX' ? ' and collection sites' : ''}`;
  const shortName = `${S.name} ${isLf ? 'landfills' : 'transfer stations'}`;
  const byCounty = new Map();
  for (const f of list) { if (!byCounty.has(f.county)) byCounty.set(f.county, []); byCounty.get(f.county).push(f); }
  const counties = [...byCounty.keys()].sort();
  const counts = {}; for (const f of list) counts[f.ptype] = (counts[f.ptype] || 0) + 1;
  const trail = isLf ? [['Home', '/'], ['Landfills', '/landfills/'], [S.name, path]] : [['Home', '/'], ['Transfer stations', '/transfer-stations/'], [name, path]];
  const qa = isLf ? S.hubQa(list, counts, S.types, at) : [
    ['What is a transfer station?', 'A site where trash is unloaded and loaded into larger trailers for the trip to a landfill. It is often closer to town than the landfill.'],
    ...(st === 'TX' ? [['What is a citizens’ collection station?', 'A drop-off site, usually run by a county or city, where residents bring household trash in their own vehicles.']] : []),
    [`How many are there in ${S.name}?`, `The ${S.reg} data of ${at} shows ${list.length} active sites: ${Object.entries(counts).map(([k, v]) => `${v} ${S.types[k].short.toLowerCase()}${/s$/.test(S.types[k].short) ? '' : 's'}`).join(', ')}.`],
  ];
  const X = hubExtras(S, st, isLf, list, byCounty, counties);
  qa.push(...X.qa);
  const imgs = hubImages(path);
  const modified = newest([meta.at[st], ...list.map((f) => curOf(f).checked)]);
  const desc = `${shortName} by county: ${list.length} active sites from the ${S.reg} list, with checked hours and gate fees, banned items and free resident drop-offs.`;
  const otherHub = isLf ? [`/transfer-stations/${S.slug}/`, `${S.name} transfer stations`] : [`/landfills/${S.slug}/`, `${S.name} landfills`];
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(name)}</h1><p class="lede">${list.length} active sites across ${counties.length} counties, from the ${esc(S.list[0])} (data of ${esc(at)}). Pick a county to see each site’s type, address and nearby options.</p></div></div></section>
${hubDoc(`
${shortAnswer(X.answer)}
${imgs[0] ? fig(imgs[0], true) : ''}
<section id="types"><h2>${esc(shortName)} by type</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>Type</th><th>Active sites</th><th>What it takes</th></tr></thead><tbody>${Object.entries(counts).map(([k, v]) => `<tr><td>${esc(S.types[k].short)}</td><td class=n>${v}</td><td>${esc(S.types[k].takes)}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">Also see <a href="${otherHub[0]}">${esc(otherHub[1])}</a>, or <a href="${isLf ? '/landfills/' : '/transfer-stations/'}">${isLf ? 'landfills' : 'transfer stations'} by state</a>.</p>${imgs[1] ? fig(imgs[1]) : ''}</section>
${X.sections.map(([id, h, html]) => `<section id="${id}"><h2>${esc(h)}</h2>${html}</section>`).join('\n')}
<section id="counties"><h2>${esc(shortName)} by county</h2>${counties.map((c) => `<h3 id="${String(c).toLowerCase().replace(/[^a-z]+/g, '-')}">${esc(c)} County</h3><div class="near2">${byCounty.get(c).sort((p, q) => p.name.localeCompare(q.name)).map((f) => `<a href="${kindPath(f)}"><span><b>${esc(fixName(f.name))}</b><br><small>${esc(S.types[f.ptype].short)}${f.addr1 || f.city ? ' · ' + esc([f.addr1, f.city].filter(Boolean).join(', ')) : ''}</small></span></a>`).join('')}</div>`).join('')}</section>
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="sources"><h2>Sources</h2><ul class="src"><li><a href="${S.list[1]}" rel="nofollow">${esc(S.list[0])}</a>, data of ${esc(at)}. Only sites with an active status are shown.</li><li>${S.hubTypes}</li></ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide and is not affiliated with ${esc(S.regulator?.name || 'the Texas Commission on Environmental Quality')} or any government agency.</p></section>`)}`;
  return { path, indexable: hubReady(imgs), modified, html: page({ path, title: `${shortName}: ${list.length} Active Sites by County | DumpSlip`, desc, robots: robotsFor(hubReady(imgs)), ld: [crumbLd(trail), hubLd(name, path, imgs, { desc, modified, items: list.filter(facReady).map((f) => [dispName(f), kindPath(f)]) }), faqLd(qa)], body, image: ogOf(imgs) }) };
}

// /landfills/ and /transfer-stations/: list the states, compare them, explain the site types and link the checked sites.
// extra = { byType: { TX: { '1': n, ... } }, checked: [{ name, path, city, state, type, checked, kind }] }
export function renderNational(kind, counts, extra = { byType: {}, checked: [] }) {
  const isLf = kind === 'landfill';
  const path = isLf ? '/landfills/' : '/transfer-stations/';
  const noun = isLf ? 'landfill' : 'transfer station';
  const trail = [['Home', '/'], [isLf ? 'Landfills' : 'Transfer stations', path]];
  const imgs = hubImages(path);
  const live = STATE_ORDER.map((k) => STATES[k].name).join(', ').replace(/, ([^,]+)$/, ' and $1');
  const total = STATE_ORDER.reduce((n, k) => n + (counts[k]?.[kind] || 0), 0);
  const isKind = (S, code) => (isLf ? STATES[S].types[code] && /landfill/i.test(STATES[S].types[code].label) : STATES[S].types[code] && !/landfill/i.test(STATES[S].types[code].label));
  const typeRows = STATE_ORDER.flatMap((k) => Object.entries(extra.byType[k] || {}).filter(([code]) => isKind(k, code)).sort((p, q) => q[1] - p[1])
    .map(([code, n]) => `<tr><td>${esc(STATES[k].name)}</td><td>${esc(STATES[k].types[code].short)}</td><td class=n>${n}</td><td>${esc(STATES[k].types[code].takes)}</td></tr>`));
  const desc = `${isLf ? 'Landfills' : 'Transfer stations'} by state: ${total} active sites in ${live}, with site types, checked hours, gate fees and what to know before you go.`;
  const modified = newest([...(extra.checked || []).map((c) => c.checked), ...(extra.at || [])]);
  const checked = (extra.checked || []).filter((c) => (isLf ? c.kind === 'landfill' : c.kind !== 'landfill'));
  const checkedHtml = checked.length ? `<div class="near2">${checked.sort((p, q) => p.state.localeCompare(q.state) || p.name.localeCompare(q.name)).map((c) => `<a href="${c.path}"><span><b>${esc(c.name)}</b><br><small>${esc([c.city, STATES[c.state].name].filter(Boolean).join(', '))} · ${esc(c.type)} · checked ${esc(fmtDate(c.checked))}</small></span></a>`).join('')}</div>` : '';
  const qa = isLf ? [
    ['What is the difference between a landfill and a transfer station?', 'A landfill is where trash is buried for good, in lined cells that are covered with soil. A transfer station is a stop on the way: trash is unloaded there, packed into big trailers and driven to a landfill. Transfer stations are often closer to town and easier to reach with a car or pickup.'],
    ['Can anyone dump trash at a landfill?', 'Many public landfills take loads from anyone who pays at the scale house, but some only take waste from their own city or county, and some give residents free visits. Private and construction-only landfills may refuse household trash. Each site page says what the operator allows when we have checked it.'],
    ['How much does it cost to use a landfill?', `Most landfills charge by the ton, with a minimum charge per load. Rates we have checked are collected on our <a href="/dump-prices/">dump prices</a> page.`],
    ['What can I not take to a landfill?', 'Every state bars some items, such as lead-acid batteries, used motor oil, hazardous chemicals and, in most places, whole tires. Each site page lists the state rules and where those items go instead. Our <a href="/disposal/">disposal guides</a> cover the common ones.'],
    ['Why is a landfill I know not listed?', `We list sites with an active permit on the state list (${STATE_ORDER.map((k) => STATES[k].reg).join(', ')}). Closed sites, sites under a different permit holder name and states we have not added yet are not shown.`],
  ] : [
    ['What is a transfer station?', 'A site where trucks and the public unload trash so it can be packed into large trailers and hauled to a landfill. Nothing is buried there.'],
    ['Can residents use a transfer station?', 'Many city and county transfer stations take loads from residents in cars, pickups and small trailers, sometimes free with proof of address. Some private transfer stations take only commercial haulers. Check the site page before you go.'],
    ['What is a citizens’ collection station?', 'A smaller drop-off site run by a county or city, where residents leave household trash and bulky items in their own vehicles. Texas lists these as their own type of site.'],
    ['Are transfer stations cheaper than landfills?', `Not always. Some charge more per ton because the trash still has to be hauled to a landfill, others are free for residents. Rates we have checked are on our <a href="/dump-prices/">dump prices</a> page.`],
  ];
  const tips = [
    ['Check the site type', `A construction or rubble landfill will turn away household trash, and some transfer stations take only commercial trucks. The type on each page tells you which is which.`],
    ['Bring proof of address', 'Resident rates and free visits usually need a driver’s license or a utility bill with a local address.'],
    ['Cover or tie down the load', `All three states we cover have load-cover rules, and many sites add a fee for loose loads.`],
    ['Know the last load time', 'Scale houses often stop taking loads 15 to 30 minutes before closing, and many sites close on major holidays.'],
    ['Sort what you can', 'Brush, metal, tires and appliances often have their own area or fee. Hazardous items such as paint and batteries go elsewhere.'],
  ];
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${isLf ? 'Landfills' : 'Transfer stations'} by state</h1><p class="lede">${total} active ${noun}${isLf ? 's' : 's and drop-off sites'} built from state permit data. ${live} are live so far, and each site page shows what it takes, where it is and the nearest other options.</p></div></div></section>
${hubDoc(`${shortAnswer(isLf ? `A landfill is where trash is buried for good. ${live} have ${total} active landfills on their state lists, and most public ones charge by the ton with a minimum per load. Pick your state to find the closest one, then check who can use it, its hours and its gate fee.` : `A transfer station is a site where trash is unloaded and packed into large trailers for the trip to a landfill. ${live} have ${total} active transfer stations and drop-off sites on their state lists. Many take cars and pickups from residents, but some take only commercial trucks, so check the site page first.`)}
${imgs[0] ? fig(imgs[0], true) : ''}
<section id="states"><h2>${isLf ? 'Landfills' : 'Transfer stations'} by state</h2><div class="near2">${STATE_ORDER.map((k) => { const S = STATES[k]; return `<a href="${path}${S.slug}/"><span><b>${S.name}</b><br><small>${counts[k]?.[kind] || 0} active sites · ${S.reg} data</small></span></a>`; }).join('')}</div></section>
${typeRows.length ? `<section id="types"><h2>Sites by state and type</h2><p>Each state sorts its sites into types in its own rules. The type decides what a site may take.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>State</th><th>Type</th><th>Active sites</th><th>What it takes</th></tr></thead><tbody>${typeRows.join('')}</tbody></table></div></section>` : ''}
<section id="which"><h2>${isLf ? 'Landfill, transfer station or drop-off site?' : 'Transfer station, landfill or drop-off site?'}</h2><p><b>Landfills</b> are where trash ends up. Household-trash landfills take the normal mix of garbage, while construction or rubble landfills take only debris such as wood, concrete, shingles and brush.</p><p><b>Transfer stations</b> are collection points. Trash is unloaded, loaded into larger trailers and hauled to a landfill, so they are often the closer and easier choice for a pickup load.</p><p><b>Drop-off and collection sites</b> are run by cities and counties for residents only. They take household trash, bulky items and recycling, but usually not contractor loads.</p>${imgs[1] ? fig(imgs[1]) : ''}</section>
${checkedHtml ? `<section id="checked"><h2>Sites with checked hours and fees</h2><p>We read the operator’s own pages for these sites and list their hours, gate fees and rules. Other sites show the state data and nearby options until we check them.</p>${checkedHtml}</section>` : ''}
<section id="before"><h2>Before you haul a load</h2><ol class="steps2">${tips.map(([h, t]) => `<li><span><b>${esc(h)}.</b> ${esc(t)}</span></li>`).join('')}</ol></section>
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="more"><h2>Other guides</h2><div class="near2"><a href="${isLf ? '/transfer-stations/' : '/landfills/'}"><span><b>${isLf ? 'Transfer stations' : 'Landfills'} by state</b></span></a><a href="/dump-prices/"><span><b>Dump prices</b></span></a><a href="/bulk-trash/"><span><b>Bulk trash pickup by city</b></span></a><a href="/trash-pickup/"><span><b>Trash pickup days</b></span></a><a href="/recycling-centers/"><span><b>Recycling centers</b></span></a><a href="/drop-off/"><span><b>Drop-off sites and hazardous waste</b></span></a><a href="/disposal/"><span><b>How to dispose of anything</b></span></a><a href="/dumpster-rental/"><span><b>Dumpster rental sizes and prices</b></span></a></div></section>
<section id="sources"><h2>Sources</h2><ul class="src">${STATE_ORDER.map((k) => `<li>${esc(STATES[k].name)}: <a href="${STATES[k].list[1]}" rel="nofollow">${esc(STATES[k].list[0])}</a>. Only sites with an active status are shown.</li>`).join('')}${isLf ? `<li>Landfill gas and size data: <a href="${LMOP_INFO}" rel="nofollow">EPA Landfill Methane Outreach Program</a>.</li>` : ''}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide and is not affiliated with any state agency or site operator.</p></section>`)}`;
  return { path, indexable: hubReady(imgs), modified, html: page({ path, title: `${isLf ? 'Landfills' : 'Transfer Stations'} by State: Hours, Fees and Permit Data | DumpSlip`, desc, robots: robotsFor(hubReady(imgs)), ld: [crumbLd(trail), hubLd(isLf ? 'Landfills by state' : 'Transfer stations by state', path, imgs, { desc, modified, items: [...STATE_ORDER.map((k) => [`${STATES[k].name} ${isLf ? 'landfills' : 'transfer stations'}`, `${path}${STATES[k].slug}/`]), ...checked.map((c) => [c.name, c.path])] }), faqLd(qa)], body, image: ogOf(imgs) }) };
}

// Match a state-listed landfill to an EPA LMOP record: same state, within 2 miles, or name overlap within 10 miles.
export function matchLmop(f, lm) {
  const words = (s) => new Set(String(s || '').toLowerCase().replace(/\b(landfill|city|of|the|msw|county|facility|regional|disposal|sanitary)\b/g, ' ').split(/[^a-z0-9]+/).filter((w) => w.length > 2));
  const fw = words(f.name);
  let best = null, bestScore = 0;
  for (const l of lm) {
    const d = dist(f, l);
    if (d > 10) continue;
    const lw = words(l.name); let ov = 0; for (const w of fw) if (lw.has(w)) ov++;
    const score = (d < 2 ? 2 : 0) + ov - d / 10;
    if (score > bestScore && (d < 2 || ov > 0)) { best = l; bestScore = score; }
  }
  return best;
}
