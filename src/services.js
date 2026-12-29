// City and county service pages: /bulk-trash/<city>/, /trash-pickup/<place>/, /recycling-centers/<state>/<county>/
// and the Baltimore County drop-off centers page. Content is in services_data.js (facts from official pages,
// in our own words). Rendered at cron time with the facility pages, so a view is still one D1 read.
import { SERVICES } from './services_data.js';
import { IMAGES_MDAZ } from './images_mdaz.js';
import { STATES } from './states.js';
import { hubDoc, page, crumbs, crumbLd, faqHtml, faqLd, fig, esc, fmtDate, hubImages, ogOf, hubLd, hubReady, facReady, facLink } from './render.js';
import { closest, placeOf, servicesNear, servicesIn, guidesFor } from './links.js';
import { BULK_STATES, bulkHubPath } from './bulk_states.js';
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
  const stateHub = x.kind === 'bulk-trash' && bulkHubPath(S, x.state);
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
  const stateHub = bulkHubPath(S, x.state);
  const up = {
    'bulk-trash': stateHub ? `See <a href="${stateHub}">bulk trash pickup across ${S.name}</a> or <a href="/bulk-trash/">every city we cover</a>.` : 'See <a href="/bulk-trash/">bulk trash pickup in every city we cover</a>.',
    'trash-pickup': `See <a href="/trash-pickup/">trash pickup days in other places</a> or <a href="${stateHub || '/bulk-trash/'}">bulk trash pickup${stateHub ? ` in ${S.name}` : ' by city'}</a>.`,
    recycling: `See <a href="/recycling-centers/${S.slug}/">${S.name} recycling centers</a> or <a href="/drop-off/">all drop-off sites</a>.`,
    'drop-off': `See <a href="/landfills/${S.slug}/">${S.name} landfills</a> or <a href="/drop-off/">all drop-off sites</a>.`,
  }[x.kind];
  const intro = checked ? 'These sites are the closest ones with hours and gate fees we have checked. Check who can use each site before you load up.' : 'These are the closest landfills on the state list. We have not checked their hours or fees yet, so call first.';
  return `${sites.length ? `<section id="dumps"><h2>Dumps near ${esc(x.place)}</h2><p>${intro}</p><div class="near2">${sites.map(([f]) => facLink(f)).join('')}</div><p style="margin-top:12px">See all <a href="/landfills/${S.slug}/">${S.name} landfills</a> or <a href="/transfer-stations/${S.slug}/">${S.name} transfer stations</a>.</p></section>` : ''}
<section id="related"><h2>${nearby.length ? 'Nearby places and disposal guides' : others.length ? `Other ${S.name} places and disposal guides` : 'Prices and disposal guides'}</h2><p>${up}</p><ul style="padding-left:20px">${others.map((o) => `<li><a href="${o.path}">${esc(o.h1)}</a></li>`).join('')}<li><a href="/dump-prices/">Dump prices: what a load costs by state</a></li><li><a href="/junk-removal/">Junk removal: when to hire someone</a></li><li><a href="/dumpster-rental/">Dumpster rental: which size to order</a></li>${guidesFor(x.kind).map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></section>`;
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
    '@type': 'WebPage', name: x.title, url: 'https://dumpslip.com' + x.path, dateModified: x.checked,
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
  return { path: x.path, indexable, html: page({ path: x.path, title: `${x.title} | DumpSlip`, desc: metaDesc, robots: robotsFor(indexable), ld, body, abar, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null }) };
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
function recyclingExtra(list) {
  const sites = list.flatMap((x) => (x.dropoff || []).map((d) => [d, x]));
  const items = [
    ['Paper, cardboard, cans, bottles and jugs', 'The curbside cart or the recycling area at a drop-off center. Empty and rinse containers, and leave plastic bags out.'],
    ['Batteries', 'Never the cart, because damaged cells can start fires. See <a href="/guides/where-to-recycle-batteries/">where to recycle batteries</a>.'],
    ['Paint and chemicals', 'A household hazardous waste site or collection day. See <a href="/guides/how-to-dispose-of-paint/">how to dispose of paint</a>.'],
    ['Used cooking oil', 'A drop-off site that lists it, or sealed in the trash in small amounts. See <a href="/guides/how-to-get-rid-of-cooking-oil/">how to get rid of cooking oil</a>.'],
    ['Leaves, grass and brush', 'Yard waste pickup or a mulch area, kept apart from trash. See <a href="/guides/how-to-dispose-of-yard-waste/">how to dispose of yard waste</a>.'],
    ['Refrigerators and freezers', 'A site that handles refrigerant, or a booked pickup. See <a href="/guides/how-to-dispose-of-a-refrigerator/">how to dispose of a refrigerator</a>.'],
  ];
  return `${sites.length ? `<section id="sites"><h2>Drop-off sites, addresses and hours</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>Site</th><th>Address</th><th>Hours</th></tr></thead><tbody>${sites.map(([d, x]) => `<tr><td><a href="${x.path}">${esc(d.name)}</a></td><td>${esc(d.address || 'See the place page')}</td><td>${esc(d.hours || 'See the place page')}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
<section id="items"><h2>What goes where</h2><p>A recycling center does not take everything. These are the items people ask about most.</p><div class="scroll"><table class="tbl stack"><thead><tr><th>Item</th><th>Where it goes</th></tr></thead><tbody>${items.map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join('')}</tbody></table></div></section>
`;
}
const cards = (list) => `<div class="near2">${list.map((x) => `<a href="${x.path}"><span><b>${esc(x.h1)}</b><br><small>${esc(x.placeFull || x.place)} · checked ${esc(fmtDate(x.checked))}</small></span></a>`).join('')}</div>`;
// National bulk trash hub: places grouped by state, with a link to the state hub where there is one.
const byState = (list) => [...new Set(list.map((x) => x.state))].map((st) => [STATES[st], st, list.filter((x) => x.state === st)]).sort((a, b) => b[2].length - a[2].length)
  .map(([S, st, xs]) => `<h3 style="margin-top:20px">${esc(S.name)}</h3>${bulkHubPath(S, st) ? `<p>Compare them on <a href="${bulkHubPath(S, st)}">${esc(S.name)} bulk trash pickup</a>.</p>` : ''}${cards(xs)}`).join('');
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
${hubDoc(`${imgs[0] ? fig(imgs[0], true) : ''}
<section id="week"><h2>${esc(S.name)} cities that come on a set schedule</h2><p>In these ${week.length} cities you do not book. You find your week or day, then set the pile out in time.</p>${often(week, C.week)}</section>
<section id="book"><h2>${esc(S.name)} cities where you book first</h2><p>In these ${book.length} cities a pile without a request may sit there. Open the city page for the phone number or form.</p>${often(book, C.book)}<p style="margin-top:12px">${esc(C.note)} For other states, see <a href="/bulk-trash/">bulk trash pickup by city</a>.</p>${imgs[1] ? fig(imgs[1]) : ''}</section>
<section id="rules"><h2>Set-out times and pile limits</h2><p>The two rules that get piles left behind: too early or late, and too big.</p>${table(['City', 'When to set it out', 'Limit'], rules)}</section>
${fees.length ? `<section id="fees"><h2>What bulk pickup costs</h2><p>Regular pickup is usually part of the city trash bill. These are the dollar amounts on each city’s own pages, mostly for extra, oversize or late piles.</p>${table(['City', 'Listed charges'], fees)}</section>` : ''}
${free.length ? `<section id="free"><h2>Free drop-offs if you miss your week</h2><p>Most of these are for residents with proof of address or a city bill, and some have a weight or visit limit.</p><ul>${free.join('')}</ul><p>For other options, see <a href="/landfills/${S.slug}/">${esc(S.name)} landfills</a>, <a href="/transfer-stations/${S.slug}/">${esc(S.name)} transfer stations</a> and <a href="/dump-prices/">dump prices</a>. If you cannot haul it yourself, compare <a href="/junk-removal/">junk removal options</a>.</p></section>` : ''}
${refused.length ? `<section id="refused"><h2>What most ${esc(S.name)} cities refuse</h2><p>How many of the ${list.length} cities on this page will not take each item.</p><div class="scroll"><table class="tbl"><thead><tr><th>Item</th><th>Cities that refuse it</th></tr></thead><tbody>${refused.map(([l, n]) => `<tr><td>${esc(l)}</td><td class=n>${n}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
<section id="guides"><h2>Guides for bulky items</h2><p>How to prepare an item, and where it goes when the city will not take it.</p>${guideList('bulk-trash')}${trash.length ? `<p>Looking for your weekly pickup day instead? See ${trash.map((x) => `<a href="${x.path}">${esc(x.h1)}</a>`).join(', ')}.</p>` : ''}</section>
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="sources"><h2>Sources</h2><ul class="src">${list.map((x) => `<li>${esc(x.placeFull || x.place)}: ${x.website ? `<a href="${esc(x.website)}" rel="nofollow">${esc(x.provider || 'official page')}</a>` : esc(x.provider || '')}, checked ${esc(fmtDate(x.checked))}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide and is not affiliated with any city listed here.</p></section>`, { week: 'Set schedule', book: 'Booking needed', rules: 'Times and limits', fees: 'Fees' })}`;
  return { path, indexable: hubReady(imgs), html: page({ path, title: `${C.title} | DumpSlip`, desc: C.desc, robots: robotsFor(hubReady(imgs)), ld: [crumbLd(trail), hubLd(`${name} by city`, path, imgs), faqLd(qa)], body, image: ogOf(imgs) }) };
}
export function renderServiceHubs() {
  const out = [];
  const hub = (path, name, list, lede, kind, desc, extra = '') => {
    const trail = path.split('/').filter(Boolean).length > 1 ? [['Home', '/'], ['Recycling and drop-off', '/recycling-centers/'], [name, path]] : [['Home', '/'], [name, path]];
    const imgs = hubImages(path);
    const T = HUBTEXT[kind];
    const table = `<div class="scroll"><table class="tbl stack"><thead><tr><th>Place</th>${T.cols.map(([h]) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${list.map((x) => `<tr><td><a href="${x.path}">${esc(x.placeFull || x.place)}</a></td>${T.cols.map(([, re]) => `<td>${esc(short(fact(x, re)) || '—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const refused = refusedRows(list);
    const qa = T.qa(list.length);
    const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(name)}</h1><p class="lede">${esc(lede)}</p></div></div></section>
${hubDoc(`${imgs[0] ? fig(imgs[0], true) : ''}
<section id="places"><h2>${esc(name)}: places covered so far</h2>${T.byState ? byState(list) : cards(list)}</section>
<section id="compare"><h2>How the places compare</h2><p>The main rules side by side, in short. Open a place for the full rules and sources.</p>${table}${imgs[1] ? fig(imgs[1]) : ''}</section>
<section id="how"><h2>How it usually works</h2><ul style="padding-left:20px">${T.how.map((t) => `<li>${t}</li>`).join('')}</ul></section>
${extra}${refused.length ? `<section id="refused"><h2>What most places refuse</h2><p>Items that at least two of the ${list.length} places on this page will not take, and how many of them refuse it. Each place page says where these items go instead.</p><div class="scroll"><table class="tbl"><thead><tr><th>Item</th><th>Places that refuse it</th></tr></thead><tbody>${refused.map(([l, n]) => `<tr><td>${esc(l)}</td><td class=n>${n} of ${list.length}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
${kind === 'recycling' ? '' : `<section id="guides"><h2>Guides for items the truck leaves behind</h2><p>How to prepare an item, and where it goes when pickup will not take it.</p>${guideList(kind)}<p>See <a href="/guides/">all disposal guides</a>, or <a href="/junk-removal/">junk removal options</a> if it has to go today.</p></section>
`}<section id="faq"><h2>Questions</h2>${faqHtml(qa)}${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="sources"><h2>Sources</h2><ul class="src">${list.map((x) => `<li>${esc(x.placeFull || x.place)}: ${x.website ? `<a href="${esc(x.website)}" rel="nofollow">${esc(x.provider || 'official page')}</a>` : esc(x.provider || '')}, checked ${esc(fmtDate(x.checked))}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide and is not affiliated with any city, county or hauler.</p></section>`)}`;
    out.push({ path, indexable: hubReady(imgs), html: page({ path, title: `${name} | DumpSlip`, desc, robots: robotsFor(hubReady(imgs)), ld: [crumbLd(trail), hubLd(name, path, imgs), faqLd(qa)], body, image: ogOf(imgs) }) });
  };
  hub('/bulk-trash/', 'Bulk trash pickup by city', SERVICES.filter((x) => x.kind === 'bulk-trash'), 'How each city or county collects couches, mattresses and branches: schedules, limits and what to do instead.', 'bulk-trash', 'Bulk trash pickup by city and county: how often it comes, how to book, size limits, costs and refused items, checked on each official page.');
  hub('/trash-pickup/', 'Trash pickup days by place', SERVICES.filter((x) => x.kind === 'trash-pickup'), 'Pickup days, holiday changes and set-out rules, from each city or county’s own pages.', 'trash-pickup', 'Trash pickup days by city and county in Texas, Maryland and Arizona: how to find your day, set-out times, cart limits, bulky items and holiday changes.');
  for (const st of Object.keys(BULK_STATES)) out.push(renderBulkState(st));
  const rec = SERVICES.filter((x) => x.kind === 'recycling' || x.kind === 'drop-off');
  hub('/recycling-centers/', 'Recycling centers and drop-off sites', rec, 'City and county recycling centers and drop-off sites: hours, fees and what they take.', 'recycling', 'Recycling centers and drop-off sites run by cities and counties: addresses, hours, who can use them, what they take, fees and free visits, from official pages.', recyclingExtra(rec) + `<section id="states"><h2>Recycling centers by state</h2><p>Two states have their own page: <a href="/recycling-centers/texas/">Texas recycling centers</a> and <a href="/recycling-centers/maryland/">Maryland recycling centers and drop-off sites</a>. For Arizona, start with <a href="/drop-off/">all drop-off sites</a>.</p></section>\n`);
  hub('/recycling-centers/maryland/', 'Maryland recycling centers', rec.filter((x) => x.state === 'MD'), 'Maryland county recycling centers and drop-off sites covered so far.', 'recycling', 'Maryland recycling centers and county drop-off sites: addresses, hours, resident rules, fees and what goes where, checked on official county pages.', recyclingExtra(rec.filter((x) => x.state === 'MD')));
  hub('/recycling-centers/texas/', 'Texas recycling centers', rec.filter((x) => x.state === 'TX'), 'City recycling centers in Texas with hours, addresses and accepted items checked on each city’s own site.', 'recycling', 'Texas recycling centers run by cities: hours, addresses, who can use them, fees, and what each one takes, from paper and glass to tires and paint.', recyclingExtra(rec.filter((x) => x.state === 'TX')));
  return out;
}

export const renderServices = (facilities) => [...SERVICES.map((x) => renderService(x, facilities)), ...renderServiceHubs()];
export { SERVICES };
