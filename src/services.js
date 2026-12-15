// City and county service pages: /bulk-trash/<city>/, /trash-pickup/<place>/, /recycling-centers/<state>/<county>/
// and the Baltimore County drop-off centers page. Content is in services_data.js (facts from official pages,
// in our own words). Rendered at cron time with the facility pages, so a view is still one D1 read.
import { SERVICES } from './services_data.js';
import { IMAGES_MDAZ } from './images_mdaz.js';
import { STATES } from './states.js';
import { page, crumbs, crumbLd, faqHtml, faqLd, fig, esc, fmtDate, hubImages, ogOf, hubLd, hubReady } from './render.js';
import { SERVICE_IMAGES_TX } from './images_hubs.js';
import { imgFrom } from './curated.js';

const KIND = {
  'bulk-trash': { hub: '/bulk-trash/', hubName: 'Bulk trash', noun: 'bulk trash pickup' },
  'trash-pickup': { hub: '/trash-pickup/', hubName: 'Trash pickup', noun: 'trash pickup' },
  recycling: { hub: '/recycling-centers/', hubName: 'Recycling and drop-off', noun: 'recycling and drop-off' },
  'drop-off': { hub: '/landfills/maryland/', hubName: 'Maryland landfills', noun: 'drop-off centers' },
};
const linkify = (s) => esc(s);
const imagesOf = (x) => (IMAGES_MDAZ[x.key] || SERVICE_IMAGES_TX[x.key] || []).map((a) => imgFrom(a));

export const serviceImagesAll = () => SERVICES.map((x) => [x.key, imagesOf(x)]);

function trailOf(x, S) {
  const k = KIND[x.kind];
  if (x.kind === 'drop-off') return [['Home', '/'], ['Landfills', '/landfills/'], [S.name, '/landfills/maryland/'], [x.h1, x.path]];
  if (x.kind === 'recycling') return [['Home', '/'], [k.hubName, k.hub], [S.name, `/recycling-centers/${S.slug}/`], [x.h1, x.path]];
  return [['Home', '/'], [k.hubName, k.hub], [x.h1, x.path]];
}

export function renderService(x) {
  const S = STATES[x.state];
  const imgs = imagesOf(x);
  const blocking = x.blocking || [];
  const indexable = Boolean((x.keyFacts || []).length && x.shortAnswer && imgs.length >= 3 && !blocking.length);
  const trail = trailOf(x, S);
  const checked = fmtDate(x.checked);
  const toc = [['short', 'In short'], ...(x.keyFacts?.length ? [['facts', 'Key facts']] : []), ...(x.schedule ? [['schedule', 'Schedule']] : []), ...(x.steps?.length ? [['steps', 'How to do it']] : []),
    ...(x.accepted?.length || x.notAccepted?.length ? [['what', 'What is taken']] : []), ...(x.fees?.length ? [['fees', 'Fees']] : []), ...(x.holidays?.length ? [['holidays', 'Holidays']] : []),
    ...(x.dropoff?.length ? [['dropoff', 'Drop-off sites']] : []), ...(x.missed || x.report ? [['missed', 'Missed pickups and dumping']] : []), ...(x.extra?.length ? [['more', 'More to know']] : []), ['faq', 'Questions'], ['sources', 'Sources']];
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
<section id="short"><h2>In short</h2><div class="answer"><b>Short answer</b><p>${esc(x.shortAnswer || '')}</p></div>${blocking.length || x.notFound?.length ? `<div class="answer"><b>Not verified yet</b><p>${esc([...blocking, ...(x.notFound?.length ? ['Not on the official pages: ' + x.notFound.join('; ') + '.'] : [])].join(' '))}</p></div>` : ''}${imgs[0] ? fig(imgs[0], true) : ''}</section>
${x.keyFacts?.length ? `<section id="facts"><h2>Key facts</h2>${tbl(['', 'Details'], x.keyFacts)}</section>` : ''}
${x.schedule ? `<section id="schedule"><h2>Schedule</h2>${x.schedule.intro ? `<p>${esc(x.schedule.intro)}</p>` : ''}${tbl(x.schedule.headers || [], x.schedule.rows || [])}</section>` : ''}
${x.steps?.length ? `<section id="steps"><h2>How to do it</h2><ol class="steps2">${x.steps.map((st) => `<li><span>${linkify(st)}</span></li>`).join('')}</ol></section>` : ''}
${x.accepted?.length || x.notAccepted?.length ? `<section id="what"><h2>What is taken and what is not</h2><div class="cols">${x.accepted?.length ? `<div class="box"><h3>Taken</h3><ul class="yes">${x.accepted.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>` : ''}${x.notAccepted?.length ? `<div class="box"><h3>Not taken</h3><ul class="no">${x.notAccepted.map((a) => `<li>${esc(Array.isArray(a) ? a[0] : a)}</li>`).join('')}</ul></div>` : ''}</div>${x.notAccepted?.some(Array.isArray) ? `<h3 style="margin-top:18px">Where the rest goes</h3>${tbl(['Item', 'Where it goes'], x.notAccepted.filter(Array.isArray))}` : ''}${imgs[1] ? fig(imgs[1]) : ''}</section>` : ''}
${x.fees?.length ? `<section id="fees"><h2>Fees</h2>${tbl(['What', 'Fee'], x.fees)}<p style="margin-top:12px">Checked ${esc(checked)} on the official pages.</p></section>` : ''}
${x.holidays?.length ? `<section id="holidays"><h2>Holidays</h2>${tbl(['Holiday', 'What changes'], x.holidays)}</section>` : ''}
${x.dropoff?.length ? `<section id="dropoff"><h2>Drop-off sites</h2><div class="near2">${x.dropoff.map((d) => `<div class="box"><b>${esc(d.name)}</b><br><small>${esc(d.address || '')}</small>${d.hours ? `<p><b>Hours:</b> ${esc(d.hours)}</p>` : ''}${d.note ? `<p>${esc(d.note)}</p>` : ''}</div>`).join('')}</div></section>` : ''}
${x.missed || x.report ? `<section id="missed"><h2>Missed pickups and illegal dumping</h2>${x.missed ? `<p><b>Missed pickup.</b> ${esc(x.missed)}</p>` : ''}${x.report ? `<p><b>Report dumping or a problem.</b> ${esc(x.report)}</p>` : ''}${imgs[2] ? fig(imgs[2]) : ''}</section>` : (imgs[2] ? fig(imgs[2]) : '')}
${x.extra?.length ? `<section id="more"><h2>More to know</h2>${x.extra.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}</section>` : ''}
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}</section>
<section id="sources"><h2>Sources and last check</h2><ul class="src">${(x.sources || []).map(([n, u]) => `<li><a href="${esc(u)}" rel="nofollow">${esc(n)}</a>, checked ${esc(checked)}.</li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">DumpSlip is an independent guide. It is not affiliated with ${esc(x.provider || x.place)}, the State of ${esc(S.name)} or any government agency. Facts are summarized in our own words from the pages above; rules change, so confirm with the provider.</p><div class="report"><span>Something wrong or out of date?</span><a href="/contact/">Report a change →</a></div></section>
</div></div>`;
  const abar = `<nav class="abar" aria-label="Quick actions">${x.phone ? `<a href="tel:${esc(x.phone)}">Call</a>` : ''}${x.website ? `<a href="${esc(x.website)}" rel="nofollow noopener" target="_blank">Official page</a>` : ''}<a href="#faq">Questions</a></nav>`;
  return { path: x.path, indexable, html: page({ path: x.path, title: `${x.title} | DumpSlip`, desc: (x.shortAnswer || x.lede || '').slice(0, 300), robots: 'noindex', ld, body, abar, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null }) };
}

// Hubs: /bulk-trash/, /trash-pickup/, /recycling-centers/, /recycling-centers/maryland/
export function renderServiceHubs() {
  const out = [];
  const hub = (path, name, list, lede) => {
    const trail = path.split('/').filter(Boolean).length > 1 ? [['Home', '/'], ['Recycling and drop-off', '/recycling-centers/'], [name, path]] : [['Home', '/'], [name, path]];
    const imgs = hubImages(path);
    const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div><h1>${esc(name)}</h1><p class="lede">${esc(lede)}</p></div></div></section>
<div class="wrap doc"><div class="body" style="grid-column:1/-1">${imgs[0] ? fig(imgs[0], true) : ''}<section><h2>Places covered so far</h2><div class="near2">${list.map((x) => `<a href="${x.path}"><span><b>${esc(x.h1)}</b><br><small>${esc(x.placeFull || x.place)} · checked ${esc(fmtDate(x.checked))}</small></span></a>`).join('')}</div>${imgs.slice(1).map((im) => fig(im)).join('')}</section></div></div>`;
    out.push({ path, indexable: hubReady(imgs), html: page({ path, title: `${name} | DumpSlip`, desc: lede, robots: 'noindex', ld: [crumbLd(trail), hubLd(name, path, imgs)], body, image: ogOf(imgs) }) });
  };
  hub('/bulk-trash/', 'Bulk trash pickup by city', SERVICES.filter((x) => x.kind === 'bulk-trash'), 'How each city or county collects couches, mattresses and branches: schedules, limits and what to do instead.');
  hub('/trash-pickup/', 'Trash pickup days by place', SERVICES.filter((x) => x.kind === 'trash-pickup'), 'Pickup days, holiday changes and set-out rules, from each city or county’s own pages.');
  const rec = SERVICES.filter((x) => x.kind === 'recycling' || x.kind === 'drop-off');
  hub('/recycling-centers/', 'Recycling centers and drop-off sites', rec, 'County recycling centers and drop-off sites: hours, fees and what they take.');
  hub('/recycling-centers/maryland/', 'Maryland recycling centers', rec.filter((x) => x.state === 'MD'), 'Maryland county recycling centers and drop-off sites covered so far.');
  return out;
}

export const renderServices = () => [...SERVICES.map(renderService), ...renderServiceHubs()];
export { SERVICES };
