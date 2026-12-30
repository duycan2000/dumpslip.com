// City and county service pages: /bulk-trash/<city>/, /trash-pickup/<place>/, /recycling-centers/<state>/<county>/
// and the Baltimore County drop-off centers page. Content is in services_data.js (facts from official pages,
// in our own words). Rendered at cron time with the facility pages, so a view is still one D1 read.
import { SERVICES } from './services_data.js';
import { IMAGES_MDAZ } from './images_mdaz.js';
import { STATES } from './states.js';
import { hubDoc, page, crumbs, crumbLd, faqHtml, faqLd, fig, esc, fmtDate, hubImages, ogOf, hubLd, hubReady, facReady, facLink, shortAnswer, newest } from './render.js';
import { closest, placeOf, servicesNear, servicesIn, guidesFor, recyclingHub } from './links.js';
import { BULK_STATES, bulkHubPath } from './bulk_states.js';
import { TRASH_STATES, trashHubPath } from './trash_states.js';
import { ORG, SITE_LD } from './entity.js';
import { PLACE_SEO } from './seo.js';
import { SERVICE_IMAGES_TX } from './images_hubs.js';
import { IMAGES_BULK2 } from './images_bulk2.js';
import { IMAGES_BULK3 } from './images_bulk3.js';
import { IMAGES_TRASH1 } from './images_trash1.js';
import { IMAGES_TRASH2 } from './images_trash2.js';
import { imgFrom } from './curated.js';
import { robotsFor } from './launch.js';

const KIND = {
  'bulk-trash': { hub: '/bulk-trash/', hubName: 'Bulk trash', noun: 'bulk trash pickup' },
  'trash-pickup': { hub: '/trash-pickup/', hubName: 'Trash pickup', noun: 'trash pickup' },
  recycling: { hub: '/recycling-centers/', hubName: 'Recycling and drop-off', noun: 'recycling and drop-off' },
  'drop-off': { hub: '/landfills/maryland/', hubName: 'Maryland landfills', noun: 'drop-off centers' },
};
const linkify = (s) => esc(s);
const imagesOf = (x) => (IMAGES_MDAZ[x.key] || SERVICE_IMAGES_TX[x.key] || IMAGES_BULK2[x.key] || IMAGES_BULK3[x.key] || IMAGES_TRASH1[x.key] || IMAGES_TRASH2[x.key] || []).map((a) => imgFrom(a));

export const serviceImagesAll = () => SERVICES.map((x) => [x.key, imagesOf(x)]);

function trailOf(x, S) {
  const k = KIND[x.kind];
  if (x.kind === 'drop-off') return [['Home', '/'], ['Landfills', '/landfills/'], [S.name, '/landfills/maryland/'], [x.h1, x.path]];
  if (x.kind === 'recycling') return [['Home', '/'], [k.hubName, k.hub], [S.name, `/recycling-centers/${S.slug}/`], [x.h1, x.path]];
  const stateHub = x.kind === 'bulk-trash' ? bulkHubPath(S, x.state) : x.kind === 'trash-pickup' ? trashHubPath(S, x.state) : null;
  return [['Home', '/'], [k.hubName, k.hub], ...(stateHub ? [[S.name, stateHub]] : []), [x.h1, x.path]];
}

// Links to dumps near the place, to other places in the state and to guides that fit the page.
function relatedHtml(x, S, facilities) {
  const at = placeOf(x);
  const inState = facilities.filter((f) => f.state === x.state);
  let sites = closest(at, inState.filter(facReady), 75, 4);
  const checked = sites.length > 0;
  if (!checked) sites = closest(at, inState.filter((f) => f.kind === 'landfill'), 40, 3);
  // A city far from the rest (Houston, El Paso) still links the closest places in its state.
  const nearby = servicesNear(at, x.state, 120, 4, x.path);
  const others = nearby.length ? nearby : servicesNear(at, x.state, Infinity, 3, x.path);
  const stateHub = bulkHubPath(S, x.state), trashHub = trashHubPath(S, x.state), rec = recyclingHub(x.state);
  // The same place's other pages come first: a visitor on Frisco trash pickup also needs Frisco bulk pickup.
  const up = {
    'bulk-trash': stateHub ? `See <a href="${stateHub}">bulk trash pickup across ${S.name}</a> or <a href="/bulk-trash/">every city we cover</a>.${trashHub ? ` For weekly pickup, see <a href="${trashHub}">${S.name} trash pickup days</a>.` : ''}` : `See <a href="/bulk-trash/">bulk trash pickup in every city we cover</a>${trashHub ? ` or <a href="${trashHub}">${S.name} trash pickup days</a>` : ''}.`,
    'trash-pickup': `${trashHub ? `See <a href="${trashHub}">trash pickup across ${S.name}</a>, <a href="/trash-pickup/">every place we cover</a>` : 'See <a href="/trash-pickup/">trash pickup days in every place we cover</a>'} or <a href="${stateHub || '/bulk-trash/'}">bulk trash pickup${stateHub ? ` in ${S.name}` : ' by city'}</a>. For drop-off, see <a href="${rec[0]}">${rec[1][0] === 'R' ? 'recycling centers by state' : rec[1]}</a>.`,
    recycling: `See <a href="${rec[0]}">${rec[1]}</a>, <a href="/recycling-centers/">recycling centers in every state we cover</a> or <a href="/drop-off/">all drop-off sites</a>.${trashHub ? ` For curbside days, see <a href="${trashHub}">${S.name} trash pickup</a>.` : ''}`,
    'drop-off': `See <a href="/landfills/${S.slug}/">${S.name} landfills</a>, <a href="${rec[0]}">${rec[1]}</a> or <a href="/drop-off/">all drop-off sites</a>.`,
  }[x.kind];
  const intro = checked ? 'These sites are the closest ones with hours and gate fees we have checked. Check who can use each site before you load up.' : 'These are the closest landfills on the state list. We have not checked their hours or fees yet, so call first.';
  return `${sites.length ? `<section id="dumps"><h2>Dumps near ${esc(x.place)}</h2><p>${intro}</p><div class="near2">${sites.map(([f]) => facLink(f)).join('')}</div><p style="margin-top:12px">See all <a href="/landfills/${S.slug}/">${S.name} landfills</a> or <a href="/transfer-stations/${S.slug}/">${S.name} transfer stations</a>.</p></section>` : ''}
<section id="related"><h2>${nearby.length ? 'Nearby places and disposal guides' : others.length ? `Other ${S.name} places and disposal guides` : 'Prices and disposal guides'}</h2><p>${up}</p><ul style="padding-left:20px">${others.map((o) => `<li><a href="${o.path}">${esc(o.h1)}</a></li>`).join('')}<li><a href="/dump-prices/">Dump prices: what a load costs by state</a></li><li><a href="/junk-removal/">Junk removal: when to hire someone</a></li><li><a href="/dumpster-rental/">Dumpster rental: which size to order</a></li>${x.kind === 'bulk-trash' ? '<li><a href="/dumpster-rental/10-yard-dumpster/">10 yard dumpster: what it holds and costs</a></li>' : ''}${guidesFor(x.kind).map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></section>`;
}

export function renderService(x, facilities = []) {
  const S = STATES[x.state];
  const imgs = imagesOf(x);
  const blocking = x.blocking || [];
  const indexable = Boolean((x.keyFacts || []).length && x.shortAnswer && imgs.length >= 3 && !blocking.length);
  const trail = trailOf(x, S);
  const checked = fmtDate(x.checked);
  const [phrase, metaDesc] = PLACE_SEO[x.path] || [x.h1, x.shortAnswer || x.lede || ''];
  const related = relatedHtml(x, S, facilities);
  const toc = [['short', 'In short'], ...(x.keyFacts?.length ? [['facts', 'Key facts']] : []), ...(x.schedule ? [['schedule', 'Schedule']] : []), ...(x.steps?.length ? [['steps', 'How to do it']] : []),
    ...(x.accepted?.length || x.notAccepted?.length ? [['what', 'What is taken']] : []), ...(x.fees?.length ? [['fees', 'Fees']] : []), ...(x.holidays?.length ? [['holidays', 'Holidays']] : []),
    ...(x.dropoff?.length ? [['dropoff', 'Drop-off sites']] : []), ...(x.missed || x.report ? [['missed', 'Missed pickups and dumping']] : []), ...(x.extra?.length ? [['more', 'More to know']] : []), ...(related.includes('id="dumps"') ? [['dumps', 'Dumps nearby']] : []), ['related', 'Prices and guides'], ['faq', 'Questions'], ['sources', 'Sources']];
  const qa = (x.faq || []).map(([q, a]) => [q, esc(a)]);
  qa.push([`Is DumpSlip the official ${KIND[x.kind].noun} site for ${x.place}?`, `No. DumpSlip is an independent guide and is not affiliated with ${esc(x.provider || x.place)}. We summarize the official pages listed under Sources${x.phone ? `; the provider’s number is ${esc(x.phone)}` : ''}.`]);
  const tbl = (headers, rows) => `<div class="scroll"><table class="tbl stack"><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${i ? ' class=n' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const ld = [crumbLd(trail), {
    '@type': 'WebPage', '@id': 'https://dumpslip.com' + x.path + '#page', name: x.title, description: metaDesc, url: 'https://dumpslip.com' + x.path, inLanguage: 'en-US', dateModified: x.checked, isPartOf: SITE_LD, publisher: ORG,
    ...((x.sources || []).length ? { citation: x.sources.map(([n, u]) => ({ '@type': 'CreativeWork', name: n, url: u })) } : {}),
    about: { '@type': 'GovernmentService', name: `${x.place} ${KIND[x.kind].noun}`, provider: { '@type': 'GovernmentOrganization', name: x.provider || x.place, ...(x.website ? { url: x.website } : {}), ...(x.phone ? { telephone: x.phone } : {}) }, areaServed: x.placeFull || x.place },
    ...(imgs.length ? { image: imgs.map((im) => ({ '@type': 'ImageObject', contentUrl: 'https://dumpslip.com' + im.src, caption: im.alt, license: im.licenseUrl, creditText: im.credit })) } : {}),
  }, faqLd(qa)];
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(x.h1)}</h1><p class="lede">${esc(x.lede || '')}</p>
<div class="badges"><span class="badge">${esc(x.placeFull || x.place)}</span><span class="badge">Checked ${esc(checked)}</span></div>
<div class="btns">${x.website ? `<a class="btn2 dark" href="${esc(x.website)}" rel="nofollow noopener" target="_blank">Official page</a>` : ''}${x.phone ? `<a class="btn2" href="tel:${esc(x.phone)}">Call ${esc(x.phone)}</a>` : ''}</div></div>
<aside class="ticket flat" aria-label="At a glance"><div class="hd"><b>${esc((x.h1 || '').toUpperCase())}</b>${esc(x.provider || '')}</div><dl>${(x.keyFacts || []).slice(0, 5).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><div class="foot"><span>Checked ${esc(checked)}</span><a href="/contact/">Report a change</a></div></aside></div></section>
<div class="wrap doc"><aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ol><div class="side"><b>Data</b>${esc(x.provider || x.place)} pages, checked ${esc(checked)}.<br><a href="/contact/">Report a change</a></div></aside><div class="body">
<section id="short"><h2>${esc(phrase)}: the short answer</h2><div class="answer"><b>Short answer</b><p>${esc(x.shortAnswer || '')}</p></div>${blocking.length || x.notFound?.length ? `<div class="answer"><b>Not verified yet</b><p>${esc([...blocking, ...(x.notFound?.length ? ['Not on the official pages: ' + x.notFound.join('; ') + '.'] : [])].join(' '))}</p></div>` : ''}${imgs[0] ? fig(imgs[0], true) : ''}</section>
${x.keyFacts?.length ? `<section id="facts"><h2>Key facts</h2>${tbl(['', 'Details'], x.keyFacts)}</section>` : ''}
${x.schedule ? `<section id="schedule"><h2>Schedule</h2>${x.schedule.intro ? `<p>${esc(x.schedule.intro)}</p>` : ''}${tbl(x.schedule.headers || [], x.schedule.rows || [])}</section>` : ''}
${x.steps?.length ? `<section id="steps"><h2>How to do it</h2><ol class="steps2">${x.steps.map((st) => `<li><span>${linkify(st)}</span></li>`).join('')}</ol></section>` : ''}
${x.accepted?.length || x.notAccepted?.length ? `<section id="what"><h2>What is taken and what is not</h2><div class="cols">${x.accepted?.length ? `<div class="box"><h3>Taken</h3><ul class="yes">${x.accepted.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>` : ''}${x.notAccepted?.length ? `<div class="box"><h3>Not taken</h3><ul class="no">${x.notAccepted.map((a) => `<li>${esc(Array.isArray(a) ? a[0] : a)}</li>`).join('')}</ul></div>` : ''}</div>${x.notAccepted?.some(Array.isArray) ? `<h3 style="margin-top:18px">Where the rest goes</h3>${tbl(['Item', 'Where it goes'], x.notAccepted.filter(Array.isArray))}` : ''}${imgs[1] ? fig(imgs[1]) : ''}</section>` : ''}
${x.fees?.length ? `<section id="fees"><h2>Fees</h2>${tbl(['What', 'Fee'], x.fees)}<p style="margin-top:12px">Checked ${esc(checked)} on the official pages.</p></section>` : ''}
${x.holidays?.length ? `<section id="holidays"><h2>Holidays</h2>${tbl(['Holiday', 'What changes'], x.holidays)}</section>` : ''}
${x.dropoff?.length ? `<section id="dropoff"><h2>Drop-off sites</h2><div class="near2">${x.dropoff.map((d) => `<div class="box"><b>${esc(d.name)}</b><br><small>${esc(d.address || '')}</small>${d.hours ? `<p><b>Hours:</b> ${esc(d.hours)}</p>` : ''}${d.note ? `<p>${esc(d.note)}</p>` : ''}</div>`).join('')}</div></section>` : ''}
${x.missed || x.report ? `<section id="missed"><h2>Missed pickups and illegal dumping</h2>${x.missed ? `<p><b>Missed pickup.</b> ${esc(x.missed)}</p>` : ''}${x.report ? `<p><b>Report dumping or a problem.</b> ${esc(x.report)}</p>` : ''}${imgs[2] ? fig(imgs[2]) : ''}</section>` : (imgs[2] ? fig(imgs[2]) : '')}
${x.extra?.length ? `<section id="more"><h2>More to know</h2>${x.extra.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}</section>` : ''}
${related}
<section id="faq"><h2>Questions about ${esc(/^(Bulk|Heavy)/.test(phrase) ? phrase[0].toLowerCase() + phrase.slice(1) : phrase)}</h2>${faqHtml(qa)}</section>
<section id="sources"><h2>Sources and last check</h2><ul class="src">${(x.sources || []).map(([n, u]) => `<li><a href="${esc(u)}" rel="nofollow">${esc(n)}</a>, checked ${esc(checked)}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide. It is not affiliated with ${esc(x.provider || x.place)}, the State of ${esc(S.name)} or any government agency. Facts are summarized in our own words from the pages above; rules change, so confirm with the provider.</p><div class="report"><span>Something wrong or out of date?</span><a href="/contact/">Report a change →</a></div></section>
</div></div>`;
  const abar = `<nav class="abar" aria-label="Quick actions">${x.phone ? `<a href="tel:${esc(x.phone)}">Call</a>` : ''}${x.website ? `<a href="${esc(x.website)}" rel="nofollow noopener" target="_blank">Official page</a>` : ''}<a href="#faq">Questions</a></nav>`;
  return { path: x.path, indexable, modified: x.checked, html: page({ path: x.path, title: `${x.title} | DumpSlip`, desc: metaDesc, robots: robotsFor(indexable), ld, body, abar, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null }) };
}

// Hubs: /bulk-trash/, /trash-pickup/, /recycling-centers/, /recycling-centers/<state>/
// Pick a key fact by label pattern (labels differ by place, since they follow each official page).
const fact = (x, re) => { const k = (x.keyFacts || []).find(([l]) => re.test(l)); return k ? k[1] : ''; };
const short = (t, n = 110) => (t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t);
// Item groups for the "what most places refuse" table, matched against each page's notAccepted items.
const REFUSED = [
  ['Construction and remodeling debris', /construct|remodel|demolition|drywall|shingle|roofing|lumber|concrete|brick/i],
  ['Paint, chemicals and other hazardous waste', /hazard|paint|chemical|pesticide|solvent|pool/i],
  ['Tires', /\btires?\b/i],
  ['Car parts and batteries', /batter|car part|auto part|engine|motor oil|oil\b/i],
  ['Propane and gas tanks', /propane|gas tank|cylinder/i],
  ['Electronics and TVs', /electronic|\btv|television|computer|monitor/i],
  ['Large heavy items (pianos, hot tubs, boats)', /piano|hot tub|spa\b|boat|pool table|safe\b/i],
  ['Dirt, rocks and sod', /\bdirt\b|rock|sod\b|soil/i],
];
const HUBTEXT = {
  'bulk-trash': {
    byState: true,
    cols: [['How often', /how often|frequency|collection months/i], ['How to get it', /schedule|book|how to get|find your|how it works/i], ['Size limit', /limit|pile|size|load/i], ['Cost', /cost|charge/i]],
    how: ['Most cities either collect bulky items on a set week (often monthly or a few times a year) or by appointment that you book online or by phone.', 'Piles go at the curb, not in the alley or on the sidewalk, and only inside a set-out window, usually a few days before the collection day.', 'Each place caps the size of the pile, sets limits on branch length and bans some items, and may bill you for piles that break the rules.', 'Only homes on city or county trash service qualify. Apartment complexes and businesses usually hire their own hauler.'],
    qa: (n) => [
      ['What counts as bulk trash?', 'Large household items that do not fit in your cart: furniture, mattresses, appliances (some places ask that refrigerant is removed first), carpet, and bundled branches. Each city page lists its own accepted and refused items.'],
      ['Is bulk trash pickup free?', 'In most places it is part of the trash fee for homes on city service, within limits. Extra pickups, oversize piles and some items cost more. The cost row in the table above shows what each place charges.'],
      ['What if my city does not pick up bulk trash?', 'Take it to a landfill, transfer station or residents’ drop-off site, or hire a junk removal company. See <a href="/landfills/">landfills by state</a> and <a href="/junk-removal/">junk removal</a>.'],
      ['Which cities are covered?', `${n} cities and counties so far, each checked against its own official pages. More are being added.`],
    ],
  },
  'trash-pickup': {
    byState: true,
    cols: [['Pickup frequency', /frequency|pickup day|^trash$|collection days|find your day/i], ['Set-out time', /set-out/i], ['Bulky items', /bulk|large trash/i], ['Limit or cart', /limit|cart|bin/i]],
    how: ['Most places collect trash once a week on a fixed day for each address; recycling is weekly or every other week.', 'Carts usually must be at the curb by early morning on pickup day, with the lid closed and space around each cart.', 'Holidays can shift pickup by a day. Each place page lists its holiday rules.', 'Bulky items and brush often follow a separate schedule; see <a href="/bulk-trash/">bulk trash pickup</a>.'],
    qa: (n) => [
      ['How do I find my trash day?', 'Most cities and counties have an address lookup or a printed calendar. Each place page links the official tool.'],
      ['What happens on holidays?', 'Many places push pickup back one day in a week with a holiday, and some skip a day entirely. The place pages list each holiday rule.'],
      ['What if my trash was missed?', 'Report it to the city or county within a day or two, usually through a 311 line or app. Each place page gives the contact.'],
      ['Which places are covered?', `${n} cities and counties so far, each checked against its own official pages.`],
    ],
  },
  recycling: {
    cols: [['Curbside', /curbside|frequency/i], ['Drop-off', /drop-off center|drop-off/i], ['Hours', /^hours/i], ['Cost', /cost|free visits/i], ['Who can use it', /who/i]],
    how: ['Curbside recycling is collected on a set day or week, usually in a separate cart.', 'City and county drop-off centers take recycling, and some also take bulky items, yard waste, tires or paint from residents, sometimes for a fee.', 'Hazardous items such as paint, batteries and chemicals go to special collection days, not the recycling cart.'],
    qa: (n) => [
      ['What can I put in the recycling cart?', 'Usually paper, cardboard, metal cans and plastic bottles and jugs. Plastic bags, food waste and hazardous items are not accepted. Each place page lists its own rules.'],
      ['Where can I recycle batteries?', 'Not in the cart. See our guide on <a href="/guides/where-to-recycle-batteries/">where to recycle batteries</a>.'],
      ['Which places are covered?', `${n} so far, each checked against its own official pages.`],
    ],
  },
};
// Recycling hubs: the drop-off sites from each place page, and where common items go.
// from = the pages whose drop-off sites are listed; a state hub passes every page in the state, so county sites named on a
// trash or bulk page show up too. The same site named on two pages is listed once.
function recyclingExtra(list, from = list) {
  const seen = new Set();
  const siteKey = (d) => d.name.toLowerCase().replace(/\s*\(.*?\)/g, '').replace(/[^a-z]+/g, '');
  const sites = from.flatMap((x) => (x.dropoff || []).map((d) => [d, x])).filter(([d]) => !seen.has(siteKey(d)) && seen.add(siteKey(d)));
  const items = [
    ['Paper, cardboard, cans, bottles and jugs', 'The curbside cart or the recycling area at a drop-off center. Empty and rinse containers, and leave plastic bags out.'],
    ['Batteries', 'Never the cart, because damaged cells can start fires. See <a href="/guides/where-to-recycle-batteries/">where to recycle batteries</a>.'],
    ['Paint and chemicals', 'A household hazardous waste site or collection day. See <a href="/guides/how-to-dispose-of-paint/">how to dispose of paint</a>.'],
    ['Used cooking oil', 'A drop-off site that lists it, or sealed in the trash in small amounts. See <a href="/guides/how-to-get-rid-of-cooking-oil/">how to get rid of cooking oil</a>.'],
    ['Leaves, grass and brush', 'Yard waste pickup or a mulch area, kept apart from trash. See <a href="/guides/how-to-dispose-of-yard-waste/">how to dispose of yard waste</a>.'],
    ['Refrigerators and freezers', 'A site that handles refrigerant, or a booked pickup. See <a href="/guides/how-to-dispose-of-a-refrigerator/">how to dispose of a refrigerator</a>.'],
  ];
  return `${sites.length ? `<section id="sites"><h2>Drop-off sites, addresses and hours</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>Site</th><th>Address</th><th>Hours</th><th>Who can use it and what to know</th></tr></thead><tbody>${sites.map(([d, x]) => `<tr><td><a href="${x.path}">${esc(d.name)}</a><br><small>${esc(x.placeFull || x.place)}</small></td><td>${esc(d.address || 'See the place page')}</td><td>${esc(d.hours || 'See the place page')}</td><td>${esc(d.note ? short(d.note, 170) : 'See the place page')}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
<section id="items"><h2>What goes where</h2><p>A recycling center does not take everything. These are the items people ask about most.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>Item</th><th>Where it goes</th></tr></thead><tbody>${items.map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join('')}</tbody></table></div></section>
`;
}
// Maryland Recycling Act rate and required rate by county, calendar year 2024. Source: MDE, Maryland Solid Waste Management and
// Diversion 2025 Report, table 17 (submitted April 22, 2026). MDE publishes a new report each spring.
const MD_RATES = [
  ['Allegany', 30.83, 20],
  ['Anne Arundel', 42.56, 35],
  ['Baltimore City', 19.33, 35],
  ['Baltimore County', 24.42, 35],
  ['Calvert', 47.59, 20],
  ['Carroll', 23.33, 35],
  ['Cecil', 67.17, 20],
  ['Charles', 43.91, 35],
  ['Dorchester', 24.61, 20],
  ['Frederick', 47.17, 35],
  ['Garrett', 44.60, 20],
  ['Harford', 55.82, 35],
  ['Howard', 45.43, 35],
  ['Mid-Shore (Caroline, Kent, Queen Anne’s and Talbot)', 26.92, 20],
  ['Montgomery', 39.82, 35],
  ['Prince George’s', 40.32, 35],
  ['Somerset', 15.15, 20],
  ['St. Mary’s', 41.56, 20],
  ['Washington', 36.37, 35],
  ['Wicomico', 46.49, 20],
  ['Worcester', 37.52, 20],
];
const MDE_REPORT = 'https://mde.maryland.gov/programs/land/Documents/Maryland%20Solid%20Waste%20Management%20and%20Diversion%202025%20Report%20(1).pdf';
const MDE_HOME = 'https://mde.maryland.gov/programs/land/RecyclingandOperationsprogram/Pages/index.aspx';
const MDE_ECYCLE = 'https://mde.maryland.gov/programs/Land/RecyclingandOperationsprogram/Pages/ecycling.aspx';
const mdMissed = MD_RATES.filter(([, r, need]) => r < need).map(([n]) => n);
const MD_RECYCLING = `<section id="law"><h2>Why every Maryland county recycles</h2><p>The Maryland Recycling Act makes each county and Baltimore City recycle a share of its waste: 20% where fewer than 150,000 people live and 35% in larger places. That is why even small counties run drop-off sites. The state does not set what goes in your cart, so the accepted list still changes when you cross a county line (<a href="${MDE_HOME}">MDE</a>).</p></section>
<section id="rates"><h2>Recycling rate by Maryland county</h2><p>The statewide rate was 37.7% in 2024. The highest was ${MD_RATES.toSorted((a, b) => b[1] - a[1])[0][0]} County at ${MD_RATES.toSorted((a, b) => b[1] - a[1])[0][1].toFixed(1)}%. ${mdMissed.slice(0, -1).join(', ')} and ${mdMissed.at(-1)} fell short of the rate the law requires.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>County or region</th><th>Recycled in 2024</th><th>Required</th></tr></thead><tbody>${MD_RATES.map(([n, r, need]) => `<tr><td>${esc(n)}</td><td class=n>${r.toFixed(1)}%</td><td class=n>${need}%</td></tr>`).join('')}</tbody></table></div><p style="margin-top:12px">Source: Maryland Department of the Environment, <a href="${MDE_REPORT}">Solid Waste Management and Diversion 2025 Report</a>, table 17. Rates count materials covered by the act, such as paper, metal, glass, plastic and compost, not construction debris.</p></section>
<section id="electronics"><h2>Old TVs and computers in Maryland</h2><p>Companies that sell TVs, computers and similar electronics in Maryland must register with the state each year, and some offer free take-back of their old devices. The state’s <a href="${MDE_ECYCLE}">electronics recycling page</a> links the list. Some counties also take electronics from residents, so check your county site in the table above. Take out loose lithium batteries first and <a href="/guides/how-to-dispose-of-lithium-batteries/">recycle them on their own</a>.</p></section>
`;
const cards = (list) => `<div class="near2">${list.map((x) => `<a href="${x.path}"><span><b>${esc(x.h1)}</b><br><small>${esc(x.placeFull || x.place)} · checked ${esc(fmtDate(x.checked))}</small></span></a>`).join('')}</div>`;
// National bulk trash hub: places grouped by state, with a link to the state hub where there is one.
const byState = (list, kind) => [...new Set(list.map((x) => x.state))].map((st) => [STATES[st], st, list.filter((x) => x.state === st)]).sort((a, b) => b[2].length - a[2].length)
  .map(([S, st, xs]) => { const up = kind === 'bulk-trash' ? bulkHubPath(S, st) : trashHubPath(S, st); return `<h3 style="margin-top:20px">${esc(S.name)}</h3>${up ? `<p>Compare them on <a href="${up}">${esc(S.name)} ${KIND[kind].noun}</a>.</p>` : ''}${cards(xs)}`; }).join('');
const refusedRows = (list) => REFUSED.map(([label, re]) => [label, list.filter((x) => (x.notAccepted || []).some((it) => re.test(Array.isArray(it) ? it[0] : it))).length]).filter(([, n]) => n >= 2).sort((p, q) => q[1] - p[1]);
const guideList = (kind) => `<ul style="padding-left:20px">${guidesFor(kind).map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul>`;

// /bulk-trash/<state>/: set-week cities against booking cities, set-out rules, fees and free drop-offs.
function renderBulkState(st) {
  const S = STATES[st], C = BULK_STATES[st], path = bulkHubPath(S, st);
  const here = servicesIn(st);
  const list = here.filter((x) => x.kind === 'bulk-trash');
  const missing = list.filter((x) => !C.week[x.path] && !C.book[x.path]);
  if (missing.length) throw new Error('bulk_states.js needs an entry for ' + missing.map((x) => x.path).join(', '));
  const imgs = C.images.map((ref) => { const [p, i] = ref.split('#'); return imagesOf({ key: p })[Number(i)]; }).filter(Boolean);
  const name = `${S.name} bulk trash pickup`;
  const trail = [['Home', '/'], ['Bulk trash', '/bulk-trash/'], [S.name, path]];
  const week = list.filter((x) => C.week[x.path]), book = list.filter((x) => C.book[x.path]);
  const link = (x) => `<a href="${x.path}">${esc(x.place)}</a>`;
  const table = (heads, rows) => `<div class="scroll"><table class="tbl stack"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const often = (xs, m) => table(['City', 'How often'], xs.map((x) => [link(x), esc(m[x.path])]));
  const setOut = (x) => { const k = (x.keyFacts || []).find(([l]) => /set-out/i.test(l)); return k ? (/deadline/i.test(k[0]) ? `By ${k[1]}` : k[1]) : ''; };
  const limitOf = (x) => { const k = (x.keyFacts || []).find(([l]) => !/brush|tree|weight/i.test(l) && /pile (size )?limit|load limit|bulk limit|per pickup|pile size|free limit|monthly limit|size limit|load size|^limit$|included/i.test(l)); return k ? k[1] : ''; };
  // Only charges for bulk pickup itself, not the monthly bill, cart rental or gate fees.
  const offTopic = /monthly|container|cart|transfer station|landfill|drop-off|elliott|per ton|self-haul|chunk your junk/i;
  const rules = list.map((x) => [link(x), esc(setOut(x) || 'See the city page'), esc(limitOf(x) || 'See the city page')]);
  const fees = list.map((x) => [x, (x.fees || []).filter(([k, v]) => /\$\d/.test(v) && !offTopic.test(k) && !/included/i.test(v)).slice(0, 2)]).filter(([, f]) => f.length).map(([x, f]) => [link(x), f.map(([k, v]) => `${esc(k)}: <b>${esc(v)}</b>`).join('<br>')]);
  const free = list.flatMap((x) => (x.dropoff || []).filter((d) => /\bfree\b/i.test(d.note || '') && !/reuse warehouse|hazardous/i.test(d.name)).slice(0, 2).map((d) => `<li><b>${esc(d.name)}</b> (${link(x)}): ${esc(short(d.note, 200))}</li>`));
  const refused = refusedRows(list);
  const trash = here.filter((x) => x.kind === 'trash-pickup');
  const qa = C.qa.map(([q, a]) => [q, a || `Of the ${list.length} we have checked, ${week.length}: ${week.map((x) => link(x)).join(', ')}. The rest want a request first.`]);
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(name)} by city</h1><p class="lede">${esc(C.lede)}</p></div></div></section>
${hubDoc(`${shortAnswer(`${esc(S.name)} has no statewide bulk trash schedule; each city sets its own. Of the ${list.length} cities we have checked, ${week.length} come on a set week or day with no booking, and ${book.length} need a request first. Pile limits and set-out times differ too, so check your city before you put anything out.`)}
${imgs[0] ? fig(imgs[0], true) : ''}
<section id="week"><h2>${esc(S.name)} bulk trash pickup on a set schedule</h2><p>In these ${week.length} cities you do not book. You find your week or day, then set the pile out in time.</p>${often(week, C.week)}</section>
<section id="book"><h2>${esc(S.name)} bulk trash pickup you have to book</h2><p>In these ${book.length} cities a pile without a request may sit there. Open the city page for the phone number or form.</p>${often(book, C.book)}<p style="margin-top:12px">${esc(C.note)} For other states, see <a href="/bulk-trash/">bulk trash pickup by city</a>.</p>${imgs[1] ? fig(imgs[1]) : ''}</section>
<section id="rules"><h2>Set-out times and pile limits</h2><p>The two rules that get piles left behind: too early or late, and too big.</p>${table(['City', 'When to set it out', 'Limit'], rules)}</section>
${fees.length ? `<section id="fees"><h2>What bulk pickup costs</h2><p>Regular pickup is usually part of the city trash bill. These are the dollar amounts on each city’s own pages, mostly for extra, oversize or late piles.</p>${table(['City', 'Listed charges'], fees)}</section>` : ''}
${free.length ? `<section id="free"><h2>Free drop-offs if you miss your week</h2><p>Most of these are for residents with proof of address or a city bill, and some have a weight or visit limit.</p><ul>${free.join('')}</ul><p>For other options, see <a href="/landfills/${S.slug}/">${esc(S.name)} landfills</a>, <a href="/transfer-stations/${S.slug}/">${esc(S.name)} transfer stations</a> and <a href="/dump-prices/">dump prices</a>. If you cannot haul it yourself, compare <a href="/junk-removal/">junk removal options</a>.</p></section>` : ''}
${refused.length ? `<section id="refused"><h2>What most ${esc(S.name)} cities refuse</h2><p>How many of the ${list.length} cities on this page will not take each item.</p><div class="scroll"><table class="tbl"><thead><tr><th>Item</th><th>Cities that refuse it</th></tr></thead><tbody>${refused.map(([l, n]) => `<tr><td>${esc(l)}</td><td class=n>${n}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
<section id="guides"><h2>Guides for bulky items</h2><p>How to prepare an item, and where it goes when the city will not take it.</p>${guideList('bulk-trash')}${trash.length ? `<p>Looking for your weekly pickup day instead? See ${trashHubPath(S, st) ? `<a href="${trashHubPath(S, st)}">${esc(S.name)} trash pickup</a> for all ${trash.length} places, or go to ` : ''}${trash.map((x) => `<a href="${x.path}">${esc(x.h1)}</a>`).join(', ')}.</p>` : ''}</section>
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="sources"><h2>Sources</h2><ul class="src">${list.map((x) => `<li>${esc(x.placeFull || x.place)}: ${x.website ? `<a href="${esc(x.website)}" rel="nofollow">${esc(x.provider || 'official page')}</a>` : esc(x.provider || '')}, checked ${esc(fmtDate(x.checked))}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide and is not affiliated with any city listed here.</p></section>`, { week: 'Set schedule', book: 'Booking needed', rules: 'Times and limits', fees: 'Fees' })}`;
  const modified = newest(list.map((x) => x.checked));
  return { path, indexable: hubReady(imgs), modified, html: page({ path, title: `${C.title} | DumpSlip`, desc: C.desc, robots: robotsFor(hubReady(imgs)), ld: [crumbLd(trail), hubLd(`${name} by city`, path, imgs, { desc: C.desc, modified, items: list.map((x) => [x.h1, x.path]) }), faqLd(qa)], body, image: ogOf(imgs) }) };
}
// /trash-pickup/<state>/: pickups a week, set-out times, recycling weeks, monthly charges and holidays side by side.
function renderTrashState(st) {
  const S = STATES[st], C = TRASH_STATES[st], path = trashHubPath(S, st);
  const here = servicesIn(st);
  const list = here.filter((x) => x.kind === 'trash-pickup');
  const missing = list.filter((x) => !C.places[x.path]);
  if (missing.length) throw new Error('trash_states.js needs an entry for ' + missing.map((x) => x.path).join(', '));
  const imgs = C.images.map((ref) => { const [p, i] = ref.split('#'); return imagesOf({ key: p })[Number(i)]; }).filter(Boolean);
  const name = `${S.name} trash pickup`;
  const trail = [['Home', '/'], ['Trash pickup', '/trash-pickup/'], [S.name, path]];
  const link = (x) => `<a href="${x.path}">${esc(x.place)}</a>`;
  const table = (heads, rows) => `<div class="scroll"><table class="tbl stack"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const per = (n) => list.filter((x) => C.places[x.path][0] === n);
  const two = per(2), one = per(1), none = per(0);
  const days = (xs) => table(['Place', 'Trash days', 'Recycling'], xs.map((x) => [link(x), esc(C.places[x.path][1]), esc(C.places[x.path][2])]));
  const get = (x, re) => fact(x, re) || 'See the place page';
  const rules = list.map((x) => [link(x), esc(get(x, /set-out/i)), esc(get(x, /^(?!.*(station|recycling|rate|fee|extra trash|load)).*(cart|limit|container|bin spacing)/i))]);
  const bulky = list.map((x) => [x, fact(x, /bulk|large trash|furniture/i)]).filter(([, v]) => v).map(([x, v]) => [link(x), esc(v)]);
  // Monthly charges only: the weekly service itself or an extra cart.
  const rates = list.map((x) => [x, (x.fees || []).filter(([, v]) => /\$\d/.test(v) && /month/i.test(v) && !/\boff\b/.test(v)).slice(0, 3)]).filter(([, f]) => f.length).map(([x, f]) => [link(x), f.map(([k, v]) => `${esc(k)}: <b>${esc(v)}</b>`).join('<br>')]);
  const hol = list.map((x) => [x, fact(x, /^holidays$/i) || (x.holidays || []).slice(0, 2).map(([h, v]) => `${h}: ${v}`).join('. ')]).filter(([, v]) => v).map(([x, v]) => [link(x), esc(v)]);
  const find = list.map((x) => [x, fact(x, /find your day|pickup day|^phone$|county help line/i)]).filter(([, v]) => v).map(([x, v]) => [link(x), esc(v)]);
  const bulkHub = bulkHubPath(S, st), rec = recyclingHub(st);
  const qa = C.qa.map(([q, a]) => [q, a || `${two.map(link).join(', ')}. Mesquite does so only on its Dallas County side. The other ${one.length} cities we have checked collect trash once a week.`]);
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(name)} by ${st === 'MD' ? 'county' : 'city'}</h1><p class="lede">${esc(C.lede)}</p></div></div></section>
${hubDoc(`${shortAnswer(esc(C.short(list.length, two.length, one.length)))}
${imgs[0] ? fig(imgs[0], true) : ''}
${two.length > 1 ? `<section id="twice"><h2>${esc(S.name)} cities with trash pickup twice a week</h2>${days(two)}</section>
<section id="once"><h2>${esc(S.name)} cities with trash pickup once a week</h2>${days(one)}<p style="margin-top:12px">${esc(C.note)}</p>${imgs[1] ? fig(imgs[1]) : ''}</section>` : `<section id="once"><h2>How often trash is collected in ${esc(S.name)}</h2>${days([...one, ...two, ...none])}<p style="margin-top:12px">${esc(C.note)}</p>${imgs[1] ? fig(imgs[1]) : ''}</section>`}
<section id="day"><h2>How to find your trash day</h2><p>Your street decides your day. These are the official ways to look it up.</p>${table(['Place', 'Where to look'], find)}</section>
<section id="rules"><h2>Set-out times and cart limits</h2><p>Trucks do not come back for a cart that was late, blocked or overfull. These are the rules that cause most missed pickups.</p>${table(['Place', 'When to set it out', 'Cart or limit'], rules)}</section>
${rates.length ? `<section id="rates"><h2>What ${esc(S.name)} trash pickup costs</h2><p>Monthly amounts posted on each place’s own pages. Places that fold the cost into a tax or utility bill without a figure are not shown.</p>${table(['Place', 'Posted monthly charges'], rates)}</section>` : ''}
<section id="holidays"><h2>Holiday changes</h2><p>What happens when a holiday lands on a pickup day. Each place page has the full list and 2027 dates where they are posted.</p>${table(['Place', 'Holiday rule'], hol)}</section>
<section id="bulky"><h2>Couches, mattresses and other big items</h2>${table(['Place', 'Bulky item rule'], bulky)}<p style="margin-top:12px">For schedules and pile limits, see <a href="${bulkHub || '/bulk-trash/'}">${bulkHub ? `${esc(S.name)} bulk trash pickup` : 'bulk trash pickup by city and county'}</a>.</p></section>
<section id="outside"><h2>If you do not have city or county pickup</h2><p>${C.outside}</p><p>You can also take loads yourself. Compare <a href="/landfills/${S.slug}/">${esc(S.name)} landfills</a>, <a href="/transfer-stations/${S.slug}/">${esc(S.name)} transfer stations</a>, <a href="${rec[0]}">${esc(rec[1])}</a> and <a href="/dump-prices/">dump prices</a>.</p></section>
<section id="guides"><h2>Items the trash truck leaves behind</h2><p>How to prepare an item, and where it goes when pickup will not take it.</p>${guideList('trash-pickup')}</section>
<section id="faq"><h2>Questions about trash pickup in ${esc(S.name)}</h2>${faqHtml(qa)}${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="sources"><h2>Sources</h2><ul class="src">${list.map((x) => `<li>${esc(x.placeFull || x.place)}: ${x.website ? `<a href="${esc(x.website)}" rel="nofollow">${esc(x.provider || 'official page')}</a>` : esc(x.provider || '')}, checked ${esc(fmtDate(x.checked))}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide and is not affiliated with any city, county or hauler listed here.</p></section>`, { twice: 'Twice a week', once: two.length > 1 ? 'Once a week' : 'How often', day: 'Find your day', rules: 'Set-out rules', rates: 'Monthly cost', holidays: 'Holidays', bulky: 'Big items', outside: 'No city pickup' })}`;
  const modified = newest(list.map((x) => x.checked));
  return { path, indexable: hubReady(imgs), modified, html: page({ path, title: `${C.title} | DumpSlip`, desc: C.desc, robots: robotsFor(hubReady(imgs)), ld: [crumbLd(trail), hubLd(`${name} by place`, path, imgs, { desc: C.desc, modified, items: list.map((x) => [x.h1, x.path]) }), faqLd(qa)], body, image: ogOf(imgs) }) };
}
export function renderServiceHubs() {
  const out = [];
  const hub = (path, name, list, lede, kind, desc, extra = '', answer = '') => {
    const trail = path.split('/').filter(Boolean).length > 1 ? [['Home', '/'], ['Recycling and drop-off', '/recycling-centers/'], [name, path]] : [['Home', '/'], [name, path]];
    const imgs = hubImages(path);
    const T = HUBTEXT[kind];
    const table = `<div class="scroll"><table class="tbl stack"><thead><tr><th>Place</th>${T.cols.map(([h]) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${list.map((x) => `<tr><td><a href="${x.path}">${esc(x.placeFull || x.place)}</a></td>${T.cols.map(([, re]) => `<td>${esc(short(fact(x, re)) || '—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const refused = refusedRows(list);
    const qa = T.qa(list.length);
    const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(name)}</h1><p class="lede">${esc(lede)}</p></div></div></section>
${hubDoc(`${shortAnswer(answer)}
${imgs[0] ? fig(imgs[0], true) : ''}
<section id="places"><h2>${esc(name)}: places covered so far</h2>${T.byState ? byState(list, kind) : cards(list)}</section>
<section id="compare"><h2>How the places compare</h2><p>The main rules side by side, in short. Open a place for the full rules and sources.</p>${table}${imgs[1] ? fig(imgs[1]) : ''}</section>
<section id="how"><h2>How it usually works</h2><ul style="padding-left:20px">${T.how.map((t) => `<li>${t}</li>`).join('')}</ul></section>
${extra}${refused.length ? `<section id="refused"><h2>What most places refuse</h2><p>Items that at least two of the ${list.length} places on this page will not take, and how many of them refuse it. Each place page says where these items go instead.</p><div class="scroll"><table class="tbl"><thead><tr><th>Item</th><th>Places that refuse it</th></tr></thead><tbody>${refused.map(([l, n]) => `<tr><td>${esc(l)}</td><td class=n>${n} of ${list.length}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
${kind === 'recycling' ? '' : `<section id="guides"><h2>Guides for items the truck leaves behind</h2><p>How to prepare an item, and where it goes when pickup will not take it.</p>${guideList(kind)}<p>See <a href="/guides/">all disposal guides</a>, or <a href="/junk-removal/">junk removal options</a> if it has to go today.</p></section>
`}<section id="faq"><h2>Questions</h2>${faqHtml(qa)}${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="sources"><h2>Sources</h2><ul class="src">${list.map((x) => `<li>${esc(x.placeFull || x.place)}: ${x.website ? `<a href="${esc(x.website)}" rel="nofollow">${esc(x.provider || 'official page')}</a>` : esc(x.provider || '')}, checked ${esc(fmtDate(x.checked))}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide and is not affiliated with any city, county or hauler.</p></section>`)}`;
    const modified = newest(list.map((x) => x.checked));
    out.push({ path, indexable: hubReady(imgs), modified, html: page({ path, title: `${name} | DumpSlip`, desc, robots: robotsFor(hubReady(imgs)), ld: [crumbLd(trail), hubLd(name, path, imgs, { desc, modified, items: list.map((x) => [x.h1, x.path]) }), faqLd(qa)], body, image: ogOf(imgs) }) });
  };
  hub('/bulk-trash/', 'Bulk trash pickup by city', SERVICES.filter((x) => x.kind === 'bulk-trash'), 'How each city or county collects couches, mattresses and branches: schedules, limits and what to do instead.', 'bulk-trash', 'Bulk trash pickup by city and county: how often it comes, how to book, size limits, costs and refused items, checked on each official page.', '', `Bulk trash pickup is a separate collection for items too big for a cart, such as couches, mattresses and branches. Each city or county runs its own: some come on a set week with no call, others only after you book. Find your place below for the schedule, the pile limit and what it costs.`);
  hub('/trash-pickup/', 'Trash pickup days by place', SERVICES.filter((x) => x.kind === 'trash-pickup'), 'Pickup days, holiday changes and set-out rules, from each city or county’s own pages.', 'trash-pickup', 'Trash pickup days by city and county in Texas, Maryland and Arizona: how to find your day, set-out times, cart limits, bulky items and holiday changes.', '', `Your trash day depends on your address, and your city or county sets it. Most places we have checked collect trash once a week, and several Texas cities do it twice. Carts usually need to be out by 6 or 7 AM. Open your place below for the official day lookup, set-out times and holiday changes.`);
  for (const st of Object.keys(BULK_STATES)) out.push(renderBulkState(st));
  for (const st of Object.keys(TRASH_STATES)) out.push(renderTrashState(st));
  const rec = SERVICES.filter((x) => x.kind === 'recycling' || x.kind === 'drop-off');
  hub('/recycling-centers/', 'Recycling centers and drop-off sites', rec, 'City and county recycling centers and drop-off sites: hours, fees and what they take.', 'recycling', 'Recycling centers and drop-off sites run by cities and counties: addresses, hours, who can use them, what they take, fees and free visits, from official pages.', recyclingExtra(rec) + `<section id="states"><h2>Recycling centers by state</h2><p>Two states have their own page: <a href="/recycling-centers/texas/">Texas recycling centers</a> and <a href="/recycling-centers/maryland/">Maryland recycling centers and drop-off sites</a>. For Arizona, start with <a href="/drop-off/">all drop-off sites</a>. For curbside recycling days, see <a href="/trash-pickup/">trash pickup days by place</a>.</p></section>\n`, `A recycling center is a drop-off site, usually run by a city or county, for paper, cardboard, metal, plastic and often batteries, oil or electronics. Most are free for residents, and many ask for proof of address. Check the site’s hours and its list below before you go, because each one refuses different items.`);
  hub('/recycling-centers/maryland/', 'Maryland recycling centers', rec.filter((x) => x.state === 'MD'), 'Maryland county recycling centers and drop-off sites covered so far.', 'recycling', 'Maryland recycling centers and county drop-off sites: addresses, hours, resident rules, fees and what goes where, checked on official county pages.', recyclingExtra(rec.filter((x) => x.state === 'MD'), [...rec.filter((x) => x.state === 'MD'), ...servicesIn('MD')]) + MD_RECYCLING, `Maryland recycling is run by each county, and most county drop-off sites are for that county’s residents only. Bring a driver’s license or a bill with your address. The table below lists the sites we have checked, with hours and rules. Paint, chemicals and electronics are taken only at some of them.`);
  hub('/recycling-centers/texas/', 'Texas recycling centers', rec.filter((x) => x.state === 'TX'), 'City recycling centers in Texas with hours, addresses and accepted items checked on each city’s own site.', 'recycling', 'Texas recycling centers run by cities: hours, addresses, who can use them, fees, and what each one takes, from paper and glass to tires and paint.', recyclingExtra(rec.filter((x) => x.state === 'TX')), `Texas recycling centers are run by cities, and most take paper, cardboard, cans and plastic bottles for free. Glass, tires, paint and electronics are taken only at some, sometimes for a fee. Many ask for proof that you live in the city. Compare hours and rules for each one below.`);
  return out;
}

export const renderServices = (facilities) => [...SERVICES.map((x) => renderService(x, facilities)), ...renderServiceHubs()];
export { SERVICES };
