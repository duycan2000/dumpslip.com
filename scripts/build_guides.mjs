// Builds the static blog guides: public/guides/<slug>/index.html, the /guides/ hub and the author page.
// Content lives in src/guides/<slug>.json (facts from official pages, in our own words, with sources).
// Images are listed in each JSON as [slug, commonsFile, srcWidth, license, credit, alt, caption]; the Workers Builds
// step (scripts/fetch_images.mjs) downloads them to public/img/f/. Static pages: no Worker run, no D1 read.
// Run: node scripts/build_guides.mjs   (then commit public/guides and public/authors)
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { page, crumbs, crumbLd, faqHtml, faqLd, fig, esc, fmtDate, hubImages, ogOf, hubLd, hubDoc, shortAnswer, newest } from '../src/render.js';
import { imgFrom } from '../src/curated.js';
import { GUIDE_IMAGES } from '../src/guides_images.js';
import { REUSED_IMAGES } from '../src/pages_images.js';
import { FOUNDER, ORG, AUTHOR, PERSON, SITE_LD, POLICY_PATH, avatar, byline } from '../src/entity.js';
import { robotsFor } from '../src/launch.js';

const DIR = new URL('../src/guides/', import.meta.url);
const PUB = new URL('../public/', import.meta.url);
const ORIGIN = 'https://dumpslip.com';

export async function loadGuides() {
  const files = (await readdir(DIR)).filter((f) => f.endsWith('.json')).sort();
  const list = [];
  for (const f of files) {
    const g = JSON.parse(await readFile(new URL(f, DIR), 'utf8'));
    const gi = GUIDE_IMAGES[g.slug];
    if (gi) { g.images = gi.images; g.imgAfter = gi.imgAfter; }
    list.push(g);
  }
  return list.sort((a, b) => (a.order || 99) - (b.order || 99));
}
export const guideImagesAll = (list) => list.map((g) => ['guide:' + g.slug, (g.images || []).map(imgFrom)]);

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

// Items that can fill a rental box get a link to the size that fits them.
const RENTAL = {
  'how-to-dispose-of-concrete': 'For a driveway or patio, see <a href="/dumpster-rental/concrete-dumpster/">what a concrete dumpster holds and costs</a>.',
  'how-to-get-rid-of-a-couch': 'Clearing a whole house? A <a href="/dumpster-rental/20-yard-dumpster/">20 yard dumpster</a> holds the furniture from several rooms.',
  'how-to-dispose-of-yard-waste': 'For storm debris or a big cleanup, a <a href="/dumpster-rental/15-yard-dumpster/">15 yard dumpster</a> holds branches without going over the weight limit.',
  'how-to-dispose-of-a-mattress': 'If you are renting a <a href="/dumpster-rental/">dumpster</a>, ask about its mattress fee first.',
};
function renderGuide(g, all) {
  const path = `/guides/${g.slug}/`;
  const imgs = (g.images || []).map(imgFrom);
  const trail = [['Home', '/'], ['Guides', '/guides/'], [g.crumb || g.h1, path]];
  // images: first under the short answer; the rest after the sections named in imgAfter (section ids)
  const after = {}; (g.imgAfter || []).forEach((id, i) => { if (imgs[i + 1]) (after[id] ||= []).push(imgs[i + 1]); });
  const secs = g.sections.map((s) => `<section id="${s.id}"><h2>${esc(s.h2)}</h2>${s.html}${(after[s.id] || []).map((im) => fig(im)).join('')}</section>`).join('\n');
  const related = (g.related || []).map((sl) => all.find((x) => x.slug === sl)).filter(Boolean);
  const qa = g.faq.map(([q, a]) => [q, a]);
  const bodyText = g.answer + secs + qa.map((x) => x.join(' ')).join(' ');
  const mins = Math.max(3, Math.round(words(bodyText) / 230));
  const upd = fmtDate(g.updated);
  const toc = [['answer', 'Short answer'], ...g.sections.map((s) => [s.id, s.toc || s.h2]), ['faq', 'Questions'], ...(related.length ? [['related', 'Related']] : []), ['sources', 'Sources']];
  const ld = [crumbLd(trail), {
    '@type': 'Article', '@id': ORIGIN + path + '#article', headline: g.h1, description: g.desc, url: ORIGIN + path, mainEntityOfPage: ORIGIN + path,
    datePublished: g.published || g.updated, dateModified: g.updated, inLanguage: 'en-US', wordCount: words(bodyText),
    author: AUTHOR, publisher: ORG, isPartOf: SITE_LD, about: g.focus,
    image: imgs.map((im) => ({ '@type': 'ImageObject', contentUrl: ORIGIN + im.src, caption: im.alt, license: im.licenseUrl, creditText: im.credit, acquireLicensePage: im.page })),
    citation: g.sources.map(([n, u]) => ({ '@type': 'CreativeWork', name: n, url: u })),
  }, faqLd(qa)];
  const body = `${crumbs(trail)}
<section class="phero solo"><div class="wrap"><div>
<span class="pill${g.warn ? ' warn' : ''}">${esc(g.cat)}</span>
<h1 style="margin-top:14px">${esc(g.h1)}</h1>
<p class="lede">${esc(g.lede)}</p>
${byline(`Updated ${esc(upd)} · ${mins} min read`)}
</div></div></section>
<div class="wrap doc"><aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${esc(n)}</a></li>`).join('')}</ol><div class="side"><b>Need a place to take it?</b><a href="/landfills/">Find a landfill or drop-off by state</a></div></aside><div class="body">
<section id="answer"><h2>The short answer</h2><div class="answer"><b>Short answer</b><p>${g.answer}</p></div>${imgs[0] ? fig(imgs[0], true) : ''}</section>
${secs}
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}</section>
${related.length ? `<section id="related"><h2>Related guides</h2><div class="near2">${related.map((r) => `<a href="/guides/${r.slug}/"><span><b>${esc(r.h1)}</b><br><small>${esc(r.card)}</small></span><span class="d">→</span></a>`).join('')}</div><p style="margin-top:12px">See <a href="/guides/">all disposal guides</a> or look up another item in <a href="/disposal/">what goes where</a>. If you would rather not haul it, compare <a href="/junk-removal/">junk removal options</a> or find a <a href="/drop-off/">drop-off site</a>.${RENTAL[g.slug] ? ` ${RENTAL[g.slug]}` : ''}</p><p>To find a place near you, open <a href="/landfills/texas/">Texas</a>, <a href="/landfills/maryland/">Maryland</a> or <a href="/landfills/arizona/">Arizona</a> landfills, ${['Hazardous', 'Auto', 'Recycling', 'Kitchen'].includes(g.cat) ? 'or <a href="/recycling-centers/texas/">Texas</a> and <a href="/recycling-centers/maryland/">Maryland</a> recycling centers' : 'or see <a href="/bulk-trash/texas/">Texas</a> and <a href="/bulk-trash/arizona/">Arizona</a> bulk trash pickup by city'}.</p></section>` : ''}
<section id="sources"><h2>Sources</h2><ul class="src">${g.sources.map(([n, u]) => `<li><a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(n)}</a></li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">Checked ${esc(upd)}. DumpSlip is an independent guide and is not affiliated with any agency, store or company named here. Rules, fees and drop-off hours change and differ by city and county, so confirm with your local program before you go.</p>
<div class="author" style="margin-top:18px">${avatar}<div><b><a href="${FOUNDER.path}">${FOUNDER.name}</a>, ${esc(FOUNDER.role)}</b><p>${esc(FOUNDER.short)} See <a href="${POLICY_PATH}">how we write and check guides</a>.</p></div></div>
<div class="report"><span>Something wrong or out of date?</span><a href="/contact/">Report a change →</a></div></section>
</div></div>`;
  return page({ path, title: `${g.title} | DumpSlip`, desc: g.desc, robots: robotsFor(imgs.length >= 3), ld, body, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null });
}

function renderHub(all) {
  const path = '/guides/';
  const trail = [['Home', '/'], ['Guides', path]];
  const imgs = hubImages(path);
  const desc = 'Disposal guides for tires, mattresses, paint, concrete, yard waste, batteries, appliances, fuel and more, step by step and with official sources.';
  const qa = [
    ['How do I know if something is hazardous waste?', 'Read the label. Words such as danger, warning, flammable, corrosive or poison mean it stays out of the trash. Batteries, fuel, antifreeze, pesticides and oil-based paint all count.'],
    ['Can I take these items to any landfill?', 'No. State rules keep car batteries, motor oil and whole tires out of most landfills, and each site adds its own limits. The page for each site lists what it refuses.'],
    ['What if two official pages say different things?', 'Follow the one for your own city or county, and call before you go. Local rules can be stricter than state rules.'],
    ['Who writes these guides?', `<a href="${FOUNDER.path}">${FOUNDER.name}</a> edits them from EPA, state and city pages, which are linked at the end of each guide. See our <a href="${POLICY_PATH}">editorial policy</a>.`],
  ];
  const ld = [crumbLd(trail), hubLd('Disposal guides', path, imgs, { desc, modified: newest(all.map((g) => g.updated)), items: all.map((g) => [g.h1, `/guides/${g.slug}/`]) }), faqLd(qa)];
  // Every category lands in one group; anything not named here goes to the last one.
  const HAZ = ['Hazardous', 'Auto', 'Recycling'], BULKY = ['Bulky items', 'Appliances'];
  const groups = [
    ['hazardous', 'Batteries, fuel and other hazardous items', all.filter((g) => HAZ.includes(g.cat))],
    ['bulky', 'Furniture and appliances', all.filter((g) => BULKY.includes(g.cat))],
    ['home', 'Home, kitchen and yard', all.filter((g) => !HAZ.includes(g.cat) && !BULKY.includes(g.cat))],
  ].filter(([, , list]) => list.length);
  const body = `${crumbs(trail)}
<section class="phero solo"><div class="wrap"><div><h1>Disposal guides</h1><p class="lede">How to get rid of the things a dump or trash cart turns away, written from EPA, state and city rules, with sources on every page.</p></div></div></section>
${hubDoc(`${shortAnswer('Most household items have one of four destinations: city bulk pickup, a landfill or transfer station, a recycler or store that takes them back, or a household hazardous waste site. Pick your item below for the steps, the usual cost and the rules in Texas, Maryland and Arizona.')}
${imgs[0] ? fig(imgs[0], true) : ''}
<section id="quick"><h2>Where common items go, at a glance</h2><div class="scroll"><table class="tbl stack"><thead><tr><th>Item</th><th>In one line</th></tr></thead><tbody>${all.map((g) => `<tr><td><a href="/guides/${g.slug}/">${esc(g.crumb || g.h1)}</a></td><td>${esc(g.card)}</td></tr>`).join('')}</tbody></table></div></section>
${groups.map(([id, h, list], i) => `<section id="${id}"><h2>${h}</h2><div class="guides">${list.map((g) => `<a class="guide" href="/guides/${g.slug}/"><span class="k">${esc(g.cat)}</span><b>${esc(g.h1)}</b><p>${esc(g.card)}</p><span class="r">Updated ${esc(fmtDate(g.updated))}</span></a>`).join('')}</div>${i === 0 && imgs[1] ? fig(imgs[1]) : ''}</section>`).join('\n')}
<section id="how"><h2>How to use these disposal guides</h2><p>Start with what the item is made of, because that decides who will take it. Anything that can burn, leak or poison, such as paint, fuel, antifreeze and batteries, stays out of the trash cart and goes to a <a href="/drop-off/">household hazardous waste site</a> or a store that takes it back.</p><p>Big but harmless items, such as couches and mattresses, usually go out with <a href="/bulk-trash/">city bulk trash pickup</a>. If your city does not offer it, a landfill or transfer station is next. Check <a href="/dump-prices/">dump prices</a> first, because many sites charge a minimum even for one item.</p><p>Heavy material such as concrete and dirt is charged by the ton at most dumps, so a recycling yard is often cheaper. Each guide lists the steps, the rules in Texas, Maryland and Arizona, and the official pages we used.</p><p>If your item has no guide yet, look it up in <a href="/disposal/">what goes where</a>.</p>${imgs[2] ? fig(imgs[2]) : ''}</section>
<section id="faq"><h2>Questions about getting rid of things</h2>${faqHtml(qa)}</section>`, { quick: 'At a glance', hazardous: 'Hazardous items', bulky: 'Furniture and appliances', home: 'Home and yard', how: 'How to use these guides' })}`;
  return page({ path, title: 'Disposal guides: how to get rid of anything | DumpSlip', desc, robots: robotsFor(true), ld, body, image: ogOf(imgs) });
}

function renderAuthor(all) {
  const path = FOUNDER.path;
  const trail = [['Home', '/'], ['About', '/about/'], [FOUNDER.name, path]];
  const imgs = REUSED_IMAGES.author.map(imgFrom);
  const ld = [crumbLd(trail), { '@type': 'ProfilePage', '@id': ORIGIN + path + '#page', url: ORIGIN + path, name: `${FOUNDER.name}, ${FOUNDER.role}`, inLanguage: 'en-US', dateModified: '2026-12-27', mainEntity: PERSON, publisher: ORG }];
  const body = `${crumbs(trail)}
<section class="phero"><div class="wrap"><div>
<span class="pill">${esc(FOUNDER.role)}</span>
<h1 style="margin-top:14px">${FOUNDER.name}</h1>
<p class="lede">Duy founded DumpSlip and edits it, after more than 10 years of building websites and online stores and running small businesses in Da Nang, Vietnam.</p>
<p><a class="btn" style="display:inline-grid;place-items:center;text-decoration:none" href="${FOUNDER.linkedin}" rel="me noopener" target="_blank">Duy Phung on LinkedIn</a></p>
</div><figure class="fig" style="max-width:380px"><img src="${FOUNDER.photo}" style="aspect-ratio:4/5" width="720" height="894" alt="Portrait of Duy Phung, founder and editor of DumpSlip" fetchpriority="high" decoding="async"><figcaption>Duy Phung, founder and editor of DumpSlip.</figcaption></figure></div></section>
${hubDoc(`<section id="background"><h2>About Duy Phung</h2><p>Duy has worked on the web for over a decade, designing and building websites and online stores for clients. Running small businesses as well means looking at a site the way an owner does: does it help the person who opened it?</p><p>Most of those clients are not technical. Duy takes care of the design, the build and the parts behind the scenes, then explains each step in plain language. The usual tools are WordPress and Elementor, with UI/UX design and AI-assisted workflows, and the goal is pages that load fast and read well on a phone.</p></section>
<section id="role"><h2>What Duy does at DumpSlip</h2><p>As founder and editor, Duy is responsible for what DumpSlip covers, how its pages are built and what gets corrected. The aim is the same as in client work: take something confusing, such as a county fee schedule, and make it easy to read before you load the truck.</p>${fig(imgs[0])}<p>Duy’s background is in building websites, so DumpSlip does not ask you to take its word on waste rules. Hours, fees and accepted items come from the city, county, state agency or company in charge, and checked pages link to those sources. The <a href="${POLICY_PATH}">editorial policy</a> explains how that works, and <a href="/our-data/">Our data</a> lists the public records behind the site.</p></section>
<section id="contact"><h2>Get in touch</h2><p>Found a wrong price or a site that has closed? <a href="/contact/#report">Report a change</a> or write to <a href="mailto:contact@dumpslip.com">contact@dumpslip.com</a>. For Duy’s professional background, see <a href="${FOUNDER.linkedin}" rel="me noopener" target="_blank">Duy’s LinkedIn profile</a>.</p>${fig(imgs[1])}</section>
<section id="guides"><h2>Guides on DumpSlip</h2><div class="near2">${all.map((g) => `<a href="/guides/${g.slug}/"><span><b>${esc(g.h1)}</b><br><small>${esc(g.card)}</small></span><span class="d">→</span></a>`).join('')}</div></section>`, { background: 'Background', role: 'Role at DumpSlip', contact: 'Get in touch', guides: 'Guides' })}`;
  return page({ path, title: `${FOUNDER.name}, Founder and Editor of DumpSlip`, desc: 'Duy Phung is the founder and editor of DumpSlip. See Duy’s background in websites and small business, role on the site and how to get in touch.', robots: robotsFor(true), ld, body, image: { src: FOUNDER.og, alt: 'Duy Phung, founder and editor of DumpSlip' } });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const all = await loadGuides();
  const out = async (p, html) => { const u = new URL(p.replace(/^\//, '') + 'index.html', PUB); await mkdir(new URL('.', u), { recursive: true }); await writeFile(u, html); };
  for (const g of all) await out(`/guides/${g.slug}/`, renderGuide(g, all));
  await out('/guides/', renderHub(all));
  await out(FOUNDER.path, renderAuthor(all));
  console.log(`guides: ${all.length} built`);
}
