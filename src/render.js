import { HEADER, FOOTER } from './shell.js';
import { CURATED, SLUGS } from './curated.js';

export const ORIGIN = 'https://dumpslip.com';
export const TCEQ_PAGE = 'https://www.tceq.texas.gov/permitting/waste_permits/msw_permits/msw-data';
const RULES_330_5 = 'https://www.law.cornell.edu/regulations/texas/30-Tex-Admin-Code-SS-330-5';
const RULES_330_15 = 'https://www.law.cornell.edu/regulations/texas/30-Tex-Admin-Code-SS-330-15';
const LMOP_INFO = 'https://www.epa.gov/lmop/landfill-technical-data';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : '';
const permit = (f) => `MSW ${f.auth_id}`;
const region = (r) => { const m = String(r || '').match(/(\d+)\s*-?\s*(.*)/); return m ? `Region ${Number(m[1])}${m[2] ? ' (' + tc(m[2]) + ')' : ''}` : (r || ''); };
const tc = (x) => String(x || '').toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\bDfw\b/, 'DFW');
const fixName = (x) => String(x || '').replace(/\bMc([a-z])/g, (m, c) => 'Mc' + c.toUpperCase());
const art = (w) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const n0 = (x) => Number(x).toLocaleString('en-US', { maximumFractionDigits: 0 });

export const TYPE = {
  '1': { takes: 'Household and commercial trash', label: 'Municipal solid waste landfill', short: 'Type I landfill',
    what: 'a Type I landfill, the standard Texas landfill for municipal solid waste. It is built to take ordinary household and commercial trash.' },
  '1AE': { takes: 'Household and commercial trash; small site in a dry area', label: 'Small arid-exempt landfill', short: 'Type I AE landfill',
    what: 'a Type I AE landfill: it takes the same household and commercial trash as a Type I landfill, but it is a small site in a dry area. Texas rules cap these units at under 20 tons a day on average, and the community must have no practical alternative.' },
  '4': { takes: 'Brush, construction and demolition debris, rubbish only', label: 'Construction and brush landfill', short: 'Type IV landfill',
    what: 'a Type IV landfill. Texas rules let it take only brush, construction or demolition debris, and rubbish. It may not take household garbage or anything that rots, such as food waste.' },
  '4AE': { takes: 'Brush and construction debris only; small site in a dry area', label: 'Small arid-exempt construction landfill', short: 'Type IV AE landfill',
    what: 'a Type IV AE landfill: it takes only brush, construction or demolition debris and rubbish, like a Type IV site, but it is a small unit in a dry area, capped at under 20 tons a day on average.' },
  '5TS': { takes: 'Trash unloaded and hauled on to a landfill', label: 'Transfer station', short: 'Transfer station (Type V)',
    what: 'a transfer station. Trucks and the public unload trash here, and it is loaded into larger trailers and hauled to a landfill. It is a Type V processing facility under Texas rules, not a place where waste is buried.' },
  '5LV': { takes: 'Smaller transfer station; trash hauled on to a landfill', label: 'Low-volume transfer station', short: 'Low-volume transfer station',
    what: 'a low-volume transfer station. It works like a transfer station, collecting trash to haul to a landfill, but it handles a smaller daily amount and is authorized by a notice to TCEQ rather than a full permit.' },
  '5CC': { takes: 'Residents drop off household trash and bulky items', label: 'Citizens’ collection station', short: 'Citizens’ collection station',
    what: 'a citizens’ collection station: a drop-off site, usually run by a county or city, where residents bring household trash and bulky items in their own vehicles. The waste is then hauled to a landfill.' },
};
const ACCEPTS = {
  landfill1: ['Household and commercial trash', 'Furniture and bulky items', 'Brush and yard waste', 'Construction and demolition debris', 'Appliances, once refrigerant is removed by a certified technician', 'Tires only after they are cut or shredded'],
  landfill4: ['Brush, limbs and leaves', 'Construction and demolition debris', 'Rubbish such as old furniture or carpet, if the site allows it', 'Concrete, wood and roofing'],
  transfer: ['Household trash', 'Bulky items such as furniture, if the site allows it', 'Brush and yard waste at many sites', 'Small loads of construction debris at many sites'],
};
const NEVER = ['Car and truck batteries (lead-acid)', 'Used motor oil and oil filters', 'Whole tires', 'Liquids, paint and solvents in bulk', 'Hazardous waste and PCBs', 'Radioactive material'];

export function kindPath(f) {
  const base = f.kind === 'landfill' ? '/landfills/texas/' : '/transfer-stations/texas/';
  return base + (SLUGS[f.id] || f.slug) + '/';
}

function dist(a, b) {
  if (!a.lat || !b.lat) return Infinity;
  const R = 3958.8, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function page({ path, title, desc, robots, ld, body, abar, image }) {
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
<link rel="stylesheet" href="/assets/styles.css?v=20261215b">
<script>try{var s=localStorage.getItem('ds-scheme');if(s==='dark'||s==='light')document.documentElement.dataset.scheme=s}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>
</head>
<body${abar ? ' class="has-abar"' : ''}>
${HEADER}<main id="main">
${body}
</main>
${FOOTER}
${abar || ''}
<script src="/assets/site.js?v=20261215b"></script>
</body>
</html>`;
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
const tzOf = (county) => (/^(el paso|hudspeth)$/i.test(String(county).trim()) ? 'America/Denver' : 'America/Chicago');
// Rows priced per ton, for the cost estimate.
function perTonRows(fees) {
  return (fees || []).map(([w, p]) => { const m = String(p).match(/\$([\d,]+(?:\.\d+)?) per ton/); if (!m) return null; const min = String(p).match(/([\d.]+)-ton minimum/); return { w, rate: Number(m[1].replace(/,/g, '')), min: min ? Number(min[1]) : 0, addon: /\bfee\b/i.test(w) }; }).filter(Boolean);
}
const HHW_PDF = 'https://www.tceq.texas.gov/downloads/p2/household-hazardous-waste/hhw_contacts.pdf';
const HHW_PAGE = 'https://www.tceq.texas.gov/p2/hhw/contacts.html';
const OIL_PAGE = 'https://www.tceq.texas.gov/permitting/registration/used_oil/collection.html';
const BATT_LAW = 'https://codes.findlaw.com/tx/health-and-safety-code/health-safety-sect-361-452/';
const TIRE_PAGE = 'https://www.tceq.texas.gov/tires/tires-disposal-qa';
const PC_PAGE = 'https://www.tceq.texas.gov/p2/recycle/electronics/manufacturer-list.html';
const TV_PAGE = 'https://www.tceq.texas.gov/p2/recycle/electronics/tv_recycling.html';
const ELSEWHERE = [
  ['Paint, pesticides, pool chemicals, cleaners', `Your county or city household hazardous waste program: a drop-off site, home pickup or a yearly collection day. TCEQ keeps a <a href="${HHW_PDF}" rel="nofollow">list of programs by county</a>. Some need a voucher or charge a fee.`],
  ['Used motor oil and oil filters', `A used oil collection center. TCEQ says these may take oil from do-it-yourselfers in amounts under five gallons; many auto parts stores are collection centers. Call first. <a href="${OIL_PAGE}" rel="nofollow">TCEQ used oil program</a>.`],
  ['Car and truck batteries', `Any store that sells lead-acid batteries. Texas law makes it take back one to three used batteries from a customer (<a href="${BATT_LAW}" rel="nofollow">Health and Safety Code §361.452</a>).`],
  ['Whole tires', `A landfill that takes tires (usually for a fee; call first), a city or county bulky trash day, or a registered scrap tire handler. <a href="${TIRE_PAGE}" rel="nofollow">TCEQ tire disposal guide</a>.`],
  ['Computers and laptops', `Free through the maker’s take-back program. TCEQ lists the brands under the <a href="${PC_PAGE}" rel="nofollow">Texas Recycles Computers program</a>.`],
  ['TVs', `A TV maker’s recycling program, an electronics recycler, or a household hazardous waste program that takes TVs. TCEQ lists maker programs on its <a href="${TV_PAGE}" rel="nofollow">TV recycling page</a>; ask about any fee.`],
];

function addr(f, o) {
  if (o) return { street: o.street, city: o.city, line: `${o.street}, ${o.city}, TX ${o.zip || ''}`.trim() };
  const street = [f.addr1, f.addr2].filter(Boolean).join(', ');
  const city = f.city || f.near_city;
  return { street, city, line: [street, [city, 'TX', f.zip || f.near_zip].filter(Boolean).join(' ')].filter(Boolean).join(', ') };
}

export function renderFacility(f0, all, lmop, meta) {
  const f = { ...f0, name: fixName(f0.name), phys: tc(f0.phys) };
  const t = TYPE[f.ptype];
  const cur = CURATED[f.id] || {};
  const path = kindPath(f);
  const a = addr(f, cur.address);
  const where = a.city ? `${a.city}, ${f.county} County` : `${f.county} County`;
  const isLf = f.kind === 'landfill';
  const hub = isLf ? ['Landfills', '/landfills/'] : ['Transfer stations', '/transfer-stations/texas/'];
  const trail = isLf ? [['Home', '/'], hub, ['Texas', '/landfills/texas/'], [f.name, path]] : [['Home', '/'], ['Texas transfer stations', '/transfer-stations/texas/'], [f.name, path]];
  const near = all.filter((x) => x.id !== f.id).map((x) => [x, dist(f, x)]).filter(([, d]) => d < 60).sort((p, q) => p[1] - q[1]).slice(0, 6);
  const sameCounty = all.filter((x) => x.id !== f.id && x.county === f.county);
  const maps = f.lat ? `https://www.google.com/maps/search/?api=1&query=${f.lat},${f.lon}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.name + ' ' + a.line)}`;
  const accepts = isLf ? (f.ptype.startsWith('4') ? ACCEPTS.landfill4 : ACCEPTS.landfill1) : ACCEPTS.transfer;
  const L = lmop ? JSON.parse(lmop.data || '{}') : null;
  const checked = cur.checked ? fmtDate(cur.checked) : null;
  const indexable = Boolean(cur.hours && cur.fees && (cur.images || []).length >= 3 && !(cur.blocking || []).length);
  const desc = cur.lede ? `${f.name}, ${where}, Texas: ${[cur.hours && 'hours', cur.fees && 'gate fees'].filter(Boolean).join(' and ') || 'what it takes'}, rules and nearby sites. ${cur.lede}`.slice(0, 300) : `${f.name} in ${where}, Texas: ${t.label.toLowerCase()} permitted by TCEQ (${f.ptype} ${f.auth_id}). Address, what it can take, nearby sites${isLf ? ' and EPA landfill data' : ''}.`;

  const qa = [
    [`What kind of site is ${f.name}?`, `TCEQ lists it as ${esc(art(t.short))}, permit ${esc(permit(f))}, with an active status. That means it is ${esc(t.what)}`],
    [`Where is ${f.name}?`, a.line ? `The address on the state list is ${esc(a.line)}${f.near_txt ? `, described as ${esc(f.near_txt.toLowerCase())}` : ''}.` : `TCEQ describes the location as ${esc(f.near_txt || 'in ' + f.county + ' County')}.`],
    [`Can I take tires or car batteries to ${f.name}?`, `Not whole tires or lead-acid batteries. Texas rules bar both from landfills, along with used motor oil and oil filters. Many tire shops and auto parts stores take them back.`],
    [`Is ${f.name} open to the public?`, cur.public ? esc(cur.public) : `The state list does not say. Many Texas ${isLf ? 'landfills' : 'transfer stations'} take loads from residents, but some take only city or contract trucks. Call the operator before you drive out.`],
  ];
  const hrs = cur.hours && !(cur.blocking || []).some((b) => /hour/i.test(b)) ? parseHours(cur.hours) : null;
  const tonRows = perTonRows(cur.fees);
  const baseRate = tonRows.find((r) => !r.addon);
  if (cur.hours) qa.push([`What are the hours at ${f.name}?`, `${esc(cur.hours.map(([d, h]) => `${d}: ${h}`).join('. '))}.${cur.hoursNote ? ' ' + esc(cur.hoursNote) : ''} We checked the operator’s page on ${esc(checked)}.`]);
  if (hrs && !hrs[0]) qa.push([`Is ${f.name} open on Sunday?`, `No. The operator lists it as closed on Sunday.`]);
  if (baseRate) qa.push([`How much does it cost to dump at ${f.name}?`, `${esc(baseRate.w)}: $${baseRate.rate.toFixed(2)} per ton${baseRate.min ? `, with a ${baseRate.min}-ton minimum` : ''}. ${tonRows.filter((r) => r.addon).map((r) => `${esc(r.w)}: $${r.rate.toFixed(2)} per ton.`).join(' ')} The scale weight decides the final price. See the fee table for other charges.`]);
  qa.push([`Where do I take paint, oil or chemicals instead?`, `To a household hazardous waste program, a used oil collection center or a battery retailer. Texas landfills do not take these. The section “Where to take what this site won’t” lists the options.`]);
  qa.push([`Is this the official site for ${f.name}?`, `No. DumpSlip is an independent guide. We build these pages from state records${cur.checked ? ' and the operator’s own pages' : ''}, and we link our sources at the bottom. ${cur.phone ? `The operator’s number is ${esc(cur.phone)}.` : 'Call the operator to confirm anything before you go.'}`]);
  if (cur.faq) qa.push(...cur.faq);

  const ld = [crumbLd(trail), {
    '@type': 'Place', name: f.name, url: ORIGIN + path, ...(f.lat ? { geo: { '@type': 'GeoCoordinates', latitude: f.lat, longitude: f.lon } } : {}),
    ...(cur.phone ? { telephone: cur.phone } : {}),
    address: { '@type': 'PostalAddress', ...(a.street ? { streetAddress: a.street } : {}), ...(a.city ? { addressLocality: a.city } : {}), addressRegion: 'TX', ...((cur.address?.zip || f.zip) ? { postalCode: cur.address?.zip || f.zip } : {}), addressCountry: 'US' },
    ...((cur.images || []).length ? { image: cur.images.map((im) => ({ '@type': 'ImageObject', contentUrl: ORIGIN + im.src, caption: im.alt, license: im.licenseUrl, creditText: im.credit })) } : {}),
  }, faqLd(qa)];

  const nearIds = new Set(near.map(([x]) => x.id));
  const countyMore = sameCounty.filter((x) => !nearIds.has(x.id)).sort((p, q) => p.name.localeCompare(q.name)).slice(0, 20);
  const toc = [['glance', 'At a glance'], ['what', 'What this site is'], ...(cur.hours ? [['hours', 'Hours']] : []), ...(cur.fees ? [['fees', 'Gate fees']] : []), ...(baseRate ? [['cost', 'Cost estimate']] : []), ['accepts', 'What it can take'], ['elsewhere', 'Where else to take things'], ['location', 'Location'], ...(L ? [['epa', 'EPA landfill data']] : []), ['visit', 'How a visit works'], ['rules', 'Before you go'], ['nearby', 'Nearby sites'], ...(countyMore.length ? [['county', `${f.county} County sites`]] : []), ['faq', 'Questions'], ['sources', 'Sources']];
  const imgs = cur.images || [];

  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap">
<div><h1>${esc(f.name)}</h1>
<p class="lede">${esc(t.label)} in ${esc(where)}, Texas. ${cur.lede ? esc(cur.lede) : `Listed as active in the state’s municipal solid waste facility list, permit ${esc(permit(f))}.`}</p>
<div class="badges"><span class="badge">${esc(t.short)}</span><span class="badge">${esc(f.county)} County</span><span class="badge">TCEQ ${esc(region(f.region))}</span>${L?.lfg && /yes/i.test(L.lfg) ? '<span class="badge">Landfill gas collected</span>' : ''}</div>
<div class="meta"><span class="pill"${hrs ? ` data-open-now='${JSON.stringify(hrs)}' data-tz="${tzOf(f.county)}"` : ''}>${cur.hours ? 'Hours below' : 'Call ahead for hours'}</span><span><b>Type</b> ${esc(t.label)}</span><span><b>Permit</b> TCEQ ${esc(permit(f))}</span></div>
<div class="btns"><a class="btn2 dark" href="${maps}" rel="nofollow noopener" target="_blank">Directions</a><a class="btn2" href="#accepts">What it can take</a><a class="btn2" href="#nearby">Nearby sites</a></div></div>
<aside class="ticket flat" aria-label="At a glance">
<div class="hd"><b>${esc(f.name.toUpperCase())}</b>${esc(a.line || f.near_txt || '')}</div>
<dl>${cur.operator ? `<dt>Operator</dt><dd>${esc(cur.operator)}</dd>` : ''}${cur.phone ? `<dt>Phone</dt><dd><a href="tel:${esc(cur.phone)}">${esc(cur.phone)}</a></dd>` : ''}<dt>County</dt><dd>${esc(f.county)}</dd><dt>Type</dt><dd>${esc(t.short)}</dd><dt>Permit</dt><dd>${esc(permit(f))}</dd><dt>Status</dt><dd>${esc(f.phys || 'Active')}</dd>${f.rn ? `<dt>TCEQ RN</dt><dd>${esc(f.rn)}</dd>` : ''}</dl>
${L ? `<div class="sub"><dl>${L.opened ? `<dt>Opened</dt><dd>${esc(L.opened)}</dd>` : ''}${L.closed ? `<dt>Planned closure</dt><dd>${esc(L.closed)}</dd>` : ''}${L.wip ? `<dt>Waste in place</dt><dd>${n0(L.wip)} t</dd>` : ''}</dl></div>` : ''}
<div class="foot"><span>State data ${esc(fmtDate(meta.tceqAt))}</span><a href="/contact/">Report a change</a></div>
</aside></div></section>
<div class="wrap doc"><aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ol><div class="side"><b>Data</b>TCEQ facility list, ${esc(fmtDate(meta.tceqAt))}.${checked ? `<br>Operator’s pages checked ${esc(checked)}.` : ''}<br><a href="/contact/">Report a change</a></div></aside><div class="body">
<section id="glance"><h2>At a glance</h2><div class="answer"><b>Short answer</b><p>${esc(f.name)} is ${esc(art(t.label.toLowerCase()))} in ${esc(where)}. ${f.ptype.startsWith('4') ? 'It takes brush and construction debris, not household garbage.' : isLf ? 'It is built for household and commercial trash.' : 'Trash dropped here is hauled on to a landfill.'} ${cur.hours && cur.fees ? `Hours and gate fees below are from the operator’s own pages, checked ${esc(checked)}.` : cur.checked ? `We checked the operator’s pages on ${esc(checked)}, but ${esc([!cur.hours && 'the hours', !cur.fees && 'the gate fees'].filter(Boolean).join(' and ') || 'some details')} are not complete there, so call before you go.` : 'Hours and gate fees are not on the state list, so call before you go.'}</p></div>${cur.blocking?.length || cur.notFound?.length ? `<div class="answer"><b>Not verified yet</b><p>${esc([...(cur.blocking || []), ...(cur.notFound?.length ? ['Not on the operator’s pages: ' + cur.notFound.join(', ') + '.'] : [])].join(' '))}</p></div>` : ''}
<div class="stat3"><div><b>${esc(t.short.replace(/ \(Type V\)/, ''))}</b><span>TCEQ facility type</span></div><div><b>${sameCounty.length + 1}</b><span>active sites in ${esc(f.county)} County</span></div>${near[0] ? `<div><b>${near[0][1].toFixed(1)} mi</b><span>to the next nearest site</span></div>` : ''}${L?.wip ? `<div><b>${n0(L.wip / 1e6 >= 1 ? L.wip / 1e6 : L.wip)}${L.wip >= 1e6 ? 'M' : ''} t</b><span>waste in place (EPA)</span></div>` : ''}</div>
${imgs[0] ? fig(imgs[0], true) : ''}</section>
<section id="what"><h2>What this site is</h2><p>${esc(f.name)} is ${esc(t.what)}</p><p>Texas sorts these sites by type in its rules on municipal solid waste (30 TAC §330.5). The type tells you what a site is allowed to take. ${isLf ? (f.ptype.startsWith('4') ? 'If you have kitchen trash or bagged household garbage, look for a Type I landfill or a transfer station nearby instead.' : 'Sites of this type take most of what a household throws away, but some items are banned from every Texas landfill.') : 'A transfer station is often closer to town than the landfill it feeds, which makes it the easier trip for a pickup load.'}</p>${cur.about ? `<p>${esc(cur.about)}</p>` : ''}</section>
${cur.hours ? `<section id="hours"><h2>Hours</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>Day</th><th>Gate hours</th></tr></thead><tbody>${cur.hours.map(([d, h]) => `<tr><td>${esc(d)}</td><td class=n>${esc(h)}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">${hrs ? `<span class="pill" data-open-now='${JSON.stringify(hrs)}' data-tz="${tzOf(f.county)}">Posted hours</span> ` : ''}${cur.hoursNote ? esc(cur.hoursNote) + ' ' : ''}Times are local (${tzOf(f.county) === 'America/Denver' ? 'Mountain' : 'Central'} time). Checked ${esc(checked)} against the operator’s own page. Holiday hours can differ.</p></section>` : ''}
${cur.fees ? `<section id="fees"><h2>Gate fees</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>What you bring</th><th>Fee</th></tr></thead><tbody>${cur.fees.map(([w, p]) => `<tr><td>${esc(w)}</td><td class=n>${esc(p)}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">${cur.feesNote ? esc(cur.feesNote) + ' ' : ''}${cur.payment ? `Payment: ${esc(cur.payment)}. ` : ''}Checked ${esc(checked)}.</p></section>` : ''}
${baseRate ? `<section id="cost"><h2>Cost estimate</h2><p>Landfills charge by the weight on their scale, so the price is only known at the gate. Enter a weight to get a rough figure from the rates above.</p><form class="estim box" data-calc onsubmit="return false"><label class="wt">Weight of your load <span><input type="number" inputmode="decimal" min="0" step="50" value="1000" name="lb" aria-label="Weight in pounds"> lb</span></label><fieldset><legend>Rates that apply to you</legend>${tonRows.map((r, i) => `<label class="rate"><input type="checkbox" name="r" value="${r.rate}" data-min="${r.min}"${i === tonRows.indexOf(baseRate) || r.addon ? ' checked' : ''}><span>${esc(r.w)}: $${r.rate.toFixed(2)}/ton${r.min ? `, ${r.min}-ton min.` : ''}</span></label>`).join('')}</fieldset><output class="calc-out" aria-live="polite"></output></form><p style="margin-top:12px">For reference, 2,000 lb is one ton. Flat fees from the table, such as help unloading or an uncovered load, are not in this figure. If a resident or free rate in the table fits you, that rate applies instead.</p></section>` : ''}
<section id="accepts"><h2>What it can take</h2><div class="cols"><div class="box"><h3>${cur.accepts ? 'What the operator lists' : isLf ? 'Allowed at this type of site' : 'Usually accepted'}</h3><ul class="yes">${(cur.accepts || accepts).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="box"><h3>Banned at Texas landfills</h3><ul class="no">${NEVER.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div><p style="margin-top:12px">The banned list comes from 30 TAC §330.15. Tires can go to a landfill only after they are cut or shredded, and fridges and air conditioners need their refrigerant removed first. ${cur.accepts ? '' : 'Each site can be stricter than its type allows, so check with the operator.'}</p>${imgs[1] ? fig(imgs[1]) : ''}</section>
<section id="elsewhere"><h2>Where to take what this site won’t</h2><p>These items are banned from Texas landfills or have a better place to go.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>Item</th><th>Where it goes</th></tr></thead><tbody>${ELSEWHERE.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${v}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">To find the program for ${esc(f.county)} County, search the county name in TCEQ’s <a href="${HHW_PDF}" rel="nofollow">household hazardous waste contacts</a>. If it is not listed, TCEQ suggests calling your city, county or regional council of governments (<a href="${HHW_PAGE}" rel="nofollow">TCEQ</a>).</p></section>
<section id="location"><h2>Location</h2><p>${a.line ? `The state list gives the address as <b>${esc(a.line)}</b>.` : ''} ${f.near_txt ? `TCEQ describes the location as “${esc(f.near_txt.toLowerCase())}”.` : ''}</p>${f.lat ? `<div class="mapbox" data-map="https://maps.google.com/maps?q=${f.lat},${f.lon}&z=13&output=embed"><button type="button" class="btn2">Show map</button><small>Loads Google Maps</small></div>` : ''}<p><a class="btn2" href="${maps}" rel="nofollow noopener" target="_blank">Open in Google Maps</a></p></section>
${L ? `<section id="epa"><h2>EPA landfill data</h2><p>The EPA’s Landfill Methane Outreach Program tracks this landfill as “${esc(lmop.name)}”.</p><div class="scroll"><table class="tbl stack"><tbody>${[['Status', L.status], ['Ownership', L.ownType || L.owner], ['Year opened', L.opened], ['Planned closure year', L.closed], ['Waste in place', L.wip ? n0(L.wip) + ' tons' + (L.wipYear ? ' (' + L.wipYear + ')' : '') : null], ['Landfill gas collection', L.lfg], ['Gas flaring', L.flaring]].filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `<tr><td>${k}</td><td class=n>${esc(v)}</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">EPA updates this data a few times a year. Waste in place is the total buried at the site so far.</p></section>` : ''}
<section id="visit"><h2>How a visit works</h2><ol class="steps2">${isLf || cur.fees ? `<li><span><b>Weigh in.</b> Stop at the scale house. Staff weigh your vehicle, ask what you are bringing and may check ID for resident rates.</span></li><li><span><b>Unload where you are sent.</b> Staff direct you to the unloading area${isLf && !f.ptype.startsWith('4') ? ', often near the working face where machines spread and pack the trash' : ''}. Brush, metal or tires may have their own spot.</span></li><li><span><b>Weigh out and pay.</b> You cross the scale again empty, and the difference is what you pay for.</span></li>` : `<li><span><b>Check in.</b> Staff at the gate ask what you are bringing and may check ID or proof of address.</span></li><li><span><b>Unload where you are sent.</b> Household trash, brush, metal and recyclables often go in separate bins or areas.</span></li><li><span><b>Pay if needed.</b> Some sites charge by load or vehicle size, others are free for residents up to a limit.</span></li>`}<li><span><b>Stay safe.</b> Heavy machines move around the unloading area. Follow staff directions and keep children and pets in the vehicle. Some sites require a safety vest and closed shoes.</span></li></ol><p style="margin-top:12px">This is how most Texas ${isLf ? 'landfills' : 'drop-off sites'} work. ${cur.checked ? 'Rules specific to this site are in the sections above.' : 'Ask the operator about anything specific to this site.'}</p></section>
<section id="rules"><h2>Before you go</h2><ol class="steps2"><li><span><b>Call ahead.</b> ${cur.hours && cur.fees ? 'Hours and rates change, and sites close early in bad weather.' : 'The state list has no hours, fees or rules on who can unload.'} ${cur.phone ? `The operator’s number is <a href="tel:${esc(cur.phone)}">${esc(cur.phone)}</a>.` : ''}</span></li><li><span><b>Cover your load.</b> Texas law requires loose loads to be covered or tied down (Transportation Code §725.021), and many sites charge extra for uncovered loads.</span></li><li><span><b>Sort it first.</b> Keep batteries, oil, paint and tires out of the load. They go to a household hazardous waste event or a retailer take-back.</span></li><li><span><b>${cur.payment ? 'Bring ID and the right payment.' : 'Bring ID and a card or cash.'}</b> ${cur.payment ? `This site takes: ${esc(cur.payment.charAt(0).toLowerCase() + cur.payment.slice(1))}. Residents usually need ID and a utility bill for resident rates.` : 'Many public sites check residency and weigh loads on a scale.'}</span></li></ol>${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="nearby"><h2>Nearby sites</h2>${near.length ? `<div class="near2">${near.map(([x, d]) => `<a href="${kindPath(x)}"><span><b>${esc(fixName(x.name))}</b><br><small>${esc(TYPE[x.ptype].short)} · ${esc([x.addr1, x.city || x.county + ' County'].filter(Boolean).join(', '))}</small></span><span class="d">${d.toFixed(1)} mi</span></a>`).join('')}</div>` : '<p>No other active sites within 60 miles on the state list.</p>'}<p style="margin-top:12px">See all <a href="/landfills/texas/">Texas landfills</a> or <a href="/transfer-stations/texas/">Texas transfer stations</a>.</p></section>
${countyMore.length ? `<section id="county"><h2>Other sites in ${esc(f.county)} County</h2><div class="near2">${countyMore.map((x) => `<a href="${kindPath(x)}"><span><b>${esc(fixName(x.name))}</b><br><small>${esc(TYPE[x.ptype].short)} · ${esc([x.addr1, x.city].filter(Boolean).join(', ') || x.county + ' County')}</small></span>${Number.isFinite(dist(f, x)) ? `<span class="d">${dist(f, x).toFixed(1)} mi</span>` : ''}</a>`).join('')}</div></section>` : ''}
<section id="faq"><h2>Questions about ${esc(f.name)}</h2>${faqHtml(qa)}</section>
<section id="sources"><h2>Sources and last check</h2><ul class="src"><li>Name, address, type and permit: <a href="${TCEQ_PAGE}" rel="nofollow">TCEQ municipal solid waste facility list</a>, file of ${esc(fmtDate(meta.tceqAt))}.</li><li>Site types: <a href="${RULES_330_5}" rel="nofollow">30 TAC §330.5</a>. Banned items: <a href="${RULES_330_15}" rel="nofollow">30 TAC §330.15</a>.</li>${L ? `<li>Landfill data: <a href="${LMOP_INFO}" rel="nofollow">EPA LMOP landfill and project database</a>.</li>` : ''}<li>Where to take banned items: <a href="${HHW_PAGE}" rel="nofollow">TCEQ household hazardous waste</a>, <a href="${OIL_PAGE}" rel="nofollow">TCEQ used oil</a>, <a href="${TIRE_PAGE}" rel="nofollow">TCEQ tires</a>, <a href="${PC_PAGE}" rel="nofollow">TCEQ computer recycling</a>, <a href="${TV_PAGE}" rel="nofollow">TCEQ TV recycling</a>, <a href="${BATT_LAW}" rel="nofollow">Health and Safety Code §361.452</a>.</li>${(cur.sources || []).map(([n, u]) => `<li><a href="${esc(u)}" rel="nofollow">${esc(n)}</a>${checked ? ', checked ' + esc(checked) : ''}.</li>`).join('')}</ul><div class="report"><span>Something wrong or out of date?</span><a href="/contact/">Report a change →</a></div></section>
</div></div>`;
  const abar = `<nav class="abar" aria-label="Quick actions">${cur.phone ? `<a href="tel:${esc(cur.phone)}">Call</a>` : ''}<a href="${maps}" rel="nofollow noopener" target="_blank">Directions</a><a href="#nearby">Nearby</a></nav>`;
  return { path, indexable, html: page({ path, title: `${f.name}, ${a.city || f.county + ' County'} TX: ${cur.hours && cur.fees ? 'Hours, Fees and Rules' : (isLf ? 'Landfill' : 'Drop-off') + ' Info'} | DumpSlip`, desc, robots: 'noindex', ld, body, abar, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null }) };
}

export function renderHub(kind, list, meta) {
  const isLf = kind === 'landfill';
  const path = isLf ? '/landfills/texas/' : '/transfer-stations/texas/';
  const name = isLf ? 'Texas landfills' : 'Texas transfer stations and collection sites';
  const byCounty = new Map();
  for (const f of list) { if (!byCounty.has(f.county)) byCounty.set(f.county, []); byCounty.get(f.county).push(f); }
  const counties = [...byCounty.keys()].sort();
  const counts = {}; for (const f of list) counts[f.ptype] = (counts[f.ptype] || 0) + 1;
  const trail = isLf ? [['Home', '/'], ['Landfills', '/landfills/'], ['Texas', path]] : [['Home', '/'], [name, path]];
  const qa = isLf ? [
    ['How many landfills are open in Texas?', `The TCEQ list of ${fmtDate(meta.tceqAt)} shows ${list.length} active, permitted landfills: ${Object.entries(counts).map(([k, v]) => `${v} ${TYPE[k].short}`).join(', ')}.`],
    ['What is the difference between a Type I and a Type IV landfill?', 'A Type I landfill takes household and commercial trash. A Type IV landfill takes only brush, construction or demolition debris and rubbish, never household garbage.'],
    ['What can I never take to a Texas landfill?', 'Lead-acid batteries, used motor oil and oil filters, whole tires, bulk liquids and hazardous waste are banned under 30 TAC §330.15.'],
  ] : [
    ['What is a transfer station?', 'A site where trash is unloaded and loaded into larger trailers for the trip to a landfill. It is often closer to town than the landfill.'],
    ['What is a citizens’ collection station?', 'A drop-off site, usually run by a county or city, where residents bring household trash in their own vehicles.'],
    ['How many are there in Texas?', `The TCEQ list of ${fmtDate(meta.tceqAt)} shows ${list.length} active sites: ${Object.entries(counts).map(([k, v]) => `${v} ${TYPE[k].short.toLowerCase()}s`).join(', ')}.`],
  ];
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(name)}</h1><p class="lede">${list.length} active sites across ${counties.length} counties, from the state’s own facility list (updated ${esc(fmtDate(meta.tceqAt))}). Pick a county to see each site’s type, address and nearby options.</p></div></div></section>
<div class="wrap doc"><div class="body" style="grid-column:1/-1">
<section id="types"><h2>Types of sites</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>Type</th><th>Active sites</th><th>What it takes</th></tr></thead><tbody>${Object.entries(counts).map(([k, v]) => `<tr><td>${esc(TYPE[k].short)}</td><td class=n>${v}</td><td>${esc(TYPE[k].takes)}</td></tr>`).join('')}</tbody></table></div></section>
<section id="counties"><h2>By county</h2>${counties.map((c) => `<h3 id="${c.toLowerCase().replace(/[^a-z]+/g, '-')}">${esc(c)} County</h3><div class="near2">${byCounty.get(c).sort((p, q) => p.name.localeCompare(q.name)).map((f) => `<a href="${kindPath(f)}"><span><b>${esc(fixName(f.name))}</b><br><small>${esc(TYPE[f.ptype].short)}${f.addr1 || f.city ? ' · ' + esc([f.addr1, f.city].filter(Boolean).join(', ')) : ''}</small></span></a>`).join('')}</div>`).join('')}</section>
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}</section>
<section id="sources"><h2>Sources</h2><ul class="src"><li><a href="${TCEQ_PAGE}" rel="nofollow">TCEQ municipal solid waste facility list</a>, file of ${esc(fmtDate(meta.tceqAt))}. Only sites with an issued authorization and active status are shown.</li><li>Site types: <a href="${RULES_330_5}" rel="nofollow">30 TAC §330.5</a>.</li></ul></section>
</div></div>`;
  return { path, indexable: false, html: page({ path, title: `${name}: ${list.length} Active Sites by County | DumpSlip`, desc: `All ${list.length} active ${isLf ? 'landfills' : 'transfer stations and citizens’ collection stations'} in Texas by county, from the TCEQ facility list.`, robots: 'noindex', ld: [crumbLd(trail), faqLd(qa)], body }) };
}

export function renderNational(meta, txCount) {
  const path = '/landfills/';
  const trail = [['Home', '/'], ['Landfills', path]];
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>Landfills by state</h1><p class="lede">Public landfill and transfer station listings built from state permit data. Texas is live; Maryland and Arizona are next.</p></div></div></section>
<div class="wrap doc"><div class="body" style="grid-column:1/-1"><section><h2>States</h2><div class="near2"><a href="/landfills/texas/"><span><b>Texas</b><br><small>${txCount} active landfills · TCEQ data</small></span></a><a href="/transfer-stations/texas/"><span><b>Texas transfer stations</b><br><small>Transfer and collection sites</small></span></a></div></section></div></div>`;
  return { path, indexable: false, html: page({ path, title: 'Landfills by State: Hours, Fees and Permit Data | DumpSlip', desc: 'Find landfills and transfer stations by state, built from state permit lists and EPA data.', robots: 'noindex', ld: [crumbLd(trail)], body }) };
}

// Match a TCEQ landfill to an EPA LMOP record: same state, within 2 miles, or name overlap within 10 miles.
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
