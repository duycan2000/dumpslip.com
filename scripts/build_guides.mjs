// Builds the static blog guides: public/guides/<slug>/index.html, the /guides/ hub and the editorial team page.
// Content lives in src/guides/<slug>.json (facts from official pages, in our own words, with sources).
// Images are listed in each JSON as [slug, commonsFile, srcWidth, license, credit, alt, caption]; the Workers Builds
// step (scripts/fetch_images.mjs) downloads them to public/img/f/. Static pages: no Worker run, no D1 read.
// Run: node scripts/build_guides.mjs   (then commit public/guides and public/authors)
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { page, crumbs, crumbLd, faqHtml, faqLd, fig, esc, fmtDate, hubImages, ogOf, hubLd, hubDoc } from '../src/render.js';
import { imgFrom } from '../src/curated.js';
import { GUIDE_IMAGES } from '../src/guides_images.js';

const DIR = new URL('../src/guides/', import.meta.url);
const PUB = new URL('../public/', import.meta.url);
const ORIGIN = 'https://dumpslip.com';
const TEAM = { name: 'DumpSlip editorial team', path: '/authors/dumpslip-editorial-team/' };
const ORG = { '@type': 'Organization', '@id': ORIGIN + '/#org', name: 'DumpSlip', url: ORIGIN + '/', logo: { '@type': 'ImageObject', url: ORIGIN + '/logo/dumpslip-logo-600.png' } };
const AUTHOR = { '@type': 'Organization', '@id': ORIGIN + TEAM.path + '#team', name: TEAM.name, url: ORIGIN + TEAM.path };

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
    author: AUTHOR, publisher: ORG, about: g.focus,
    image: imgs.map((im) => ({ '@type': 'ImageObject', contentUrl: ORIGIN + im.src, caption: im.alt, license: im.licenseUrl, creditText: im.credit, acquireLicensePage: im.page })),
    citation: g.sources.map(([n, u]) => ({ '@type': 'CreativeWork', name: n, url: u })),
  }, faqLd(qa)];
  const body = `${crumbs(trail)}
<section class="phero solo"><div class="wrap"><div>
<span class="pill${g.warn ? ' warn' : ''}">${esc(g.cat)}</span>
<h1 style="margin-top:14px">${esc(g.h1)}</h1>
<p class="lede">${esc(g.lede)}</p>
<div class="bylin"><span class="ava">DS</span><span>By <a href="${TEAM.path}">${TEAM.name}</a> · Updated ${esc(upd)} · ${mins} min read</span></div>
</div></div></section>
<div class="wrap doc"><aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${esc(n)}</a></li>`).join('')}</ol><div class="side"><b>Need a place to take it?</b><a href="/landfills/">Find a landfill or drop-off by state</a></div></aside><div class="body">
<section id="answer"><h2>The short answer</h2><div class="answer"><b>Short answer</b><p>${g.answer}</p></div>${imgs[0] ? fig(imgs[0], true) : ''}</section>
${secs}
<section id="faq"><h2>Questions</h2>${faqHtml(qa)}</section>
${related.length ? `<section id="related"><h2>Related guides</h2><div class="near2">${related.map((r) => `<a href="/guides/${r.slug}/"><span><b>${esc(r.h1)}</b><br><small>${esc(r.card)}</small></span><span class="d">→</span></a>`).join('')}</div><p style="margin-top:12px">See <a href="/guides/">all disposal guides</a> or look up another item in <a href="/disposal/">what goes where</a>. If you would rather not haul it, compare <a href="/junk-removal/">junk removal options</a> or find a <a href="/drop-off/">drop-off site</a>.</p></section>` : ''}
<section id="sources"><h2>Sources</h2><ul class="src">${g.sources.map(([n, u]) => `<li><a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(n)}</a></li>`).join('')}</ul><p style="margin-top:12px;font-size:.9em">Checked ${esc(upd)}. DumpSlip is an independent guide and is not affiliated with any agency, store or company named here. Rules, fees and drop-off hours change and differ by city and county, so confirm with your local program before you go.</p>
<div class="author" style="margin-top:18px"><span class="ava">DS</span><div><b><a href="${TEAM.path}">${TEAM.name}</a></b><p>We write each guide from EPA, state agency and city or county pages, cite them above, and recheck them when the rules change.</p></div></div>
<div class="report"><span>Something wrong or out of date?</span><a href="/contact/">Report a change →</a></div></section>
</div></div>`;
  return page({ path, title: `${g.title} | DumpSlip`, desc: g.desc, robots: 'noindex', ld, body, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null });
}

function renderHub(all) {
  const path = '/guides/';
  const trail = [['Home', '/'], ['Guides', path]];
  const ld = [crumbLd(trail), { '@type': 'CollectionPage', name: 'Disposal guides', url: ORIGIN + path, hasPart: all.map((g) => ({ '@type': 'Article', headline: g.h1, url: `${ORIGIN}/guides/${g.slug}/` })) }];
  const imgs = hubImages(path);
  ld.push(hubLd('Disposal guides', path, imgs));
  // Every category lands in one group; anything not named here goes to the last one.
  const HAZ = ['Hazardous', 'Auto', 'Recycling'], BULKY = ['Bulky items', 'Appliances'];
  const groups = [
    ['hazardous', 'Batteries, fuel and other hazardous items', all.filter((g) => HAZ.includes(g.cat))],
    ['bulky', 'Furniture and appliances', all.filter((g) => BULKY.includes(g.cat))],
    ['home', 'Home, kitchen and yard', all.filter((g) => !HAZ.includes(g.cat) && !BULKY.includes(g.cat))],
  ].filter(([, , list]) => list.length);
  const body = `${crumbs(trail)}
<section class="phero solo"><div class="wrap"><div><h1>Disposal guides</h1><p class="lede">How to get rid of the things a dump or trash cart turns away, written from EPA, state and city rules, with sources on every page.</p></div></div></section>
${hubDoc(`${imgs[0] ? fig(imgs[0], true) : ''}
${groups.map(([id, h, list], i) => `<section id="${id}"><h2>${h}</h2><div class="guides">${list.map((g) => `<a class="guide" href="/guides/${g.slug}/"><span class="k">${esc(g.cat)}</span><b>${esc(g.h1)}</b><p>${esc(g.card)}</p><span class="r">Updated ${esc(fmtDate(g.updated))}</span></a>`).join('')}</div>${i === 0 && imgs[1] ? fig(imgs[1]) : ''}</section>`).join('\n')}
<section id="how"><h2>How to use these disposal guides</h2><p>Start with what the item is made of, because that decides who will take it. Anything that can burn, leak or poison, such as paint, fuel, antifreeze and batteries, stays out of the trash cart and goes to a <a href="/drop-off/">household hazardous waste site</a> or a store that takes it back.</p><p>Big but harmless items, such as couches and mattresses, usually go out with <a href="/bulk-trash/">city bulk trash pickup</a>. If your city does not offer it, a landfill or transfer station is next. Check <a href="/dump-prices/">dump prices</a> first, because many sites charge a minimum even for one item.</p><p>Heavy material such as concrete and dirt is charged by the ton at most dumps, so a recycling yard is often cheaper. Each guide lists the steps, the rules in Texas, Maryland and Arizona, and the official pages we used.</p><p>If your item has no guide yet, look it up in <a href="/disposal/">what goes where</a>.</p>${imgs[2] ? fig(imgs[2]) : ''}</section>`, { hazardous: 'Hazardous items', bulky: 'Furniture and appliances', home: 'Home and yard', how: 'How to use these guides' })}`;
  return page({ path, title: 'Disposal guides: how to get rid of anything | DumpSlip', desc: 'Disposal guides for tires, mattresses, paint, concrete, yard waste, batteries, appliances, fuel and more, step by step and with official sources.', robots: 'noindex', ld, body, image: ogOf(imgs) });
}

function renderTeam(all) {
  const path = TEAM.path;
  const trail = [['Home', '/'], ['Editors', path]];
  const ld = [crumbLd(trail), { '@type': 'ProfilePage', url: ORIGIN + path, mainEntity: { ...AUTHOR, parentOrganization: ORG, description: 'The team that writes and checks DumpSlip guides and facility pages.' } }];
  const body = `${crumbs(trail)}
<section class="phero solo"><div class="wrap"><div><h1>${TEAM.name}</h1><p class="lede">The people behind DumpSlip’s disposal guides and facility pages.</p></div></div></section>
<div class="wrap doc"><div class="body" style="grid-column:1/-1">
<section><h2>How we write and check</h2><p>Every guide starts from official sources: the U.S. Environmental Protection Agency, state environmental agencies such as the Texas Commission on Environmental Quality, the Maryland Department of the Environment and the Arizona Department of Environmental Quality, and city and county solid waste departments. We summarize them in plain words, link each one under Sources, and note the date we checked.</p>
<p>A second editor reads each guide before it goes up and checks every rule, number and link against the source. Where a rule differs from place to place, we say so instead of guessing. We do not list fees or hours we could not confirm on an official page.</p>
<p>DumpSlip is independent. We are not paid by any landfill, hauler, store or agency named in our guides. If something is wrong or out of date, <a href="/contact/">tell us</a> and we will fix it.</p></section>
<section><h2>Guides by this team</h2><div class="near2">${all.map((g) => `<a href="/guides/${g.slug}/"><span><b>${esc(g.h1)}</b><br><small>${esc(g.card)}</small></span><span class="d">→</span></a>`).join('')}</div></section>
</div></div>`;
  return page({ path, title: `${TEAM.name} | DumpSlip`, desc: 'Who writes and checks DumpSlip guides, and how we source and review every rule and fee.', robots: 'noindex', ld, body });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const all = await loadGuides();
  const out = async (p, html) => { const u = new URL(p.replace(/^\//, '') + 'index.html', PUB); await mkdir(new URL('.', u), { recursive: true }); await writeFile(u, html); };
  for (const g of all) await out(`/guides/${g.slug}/`, renderGuide(g, all));
  await out('/guides/', renderHub(all));
  await out(TEAM.path, renderTeam(all));
  console.log(`guides: ${all.length} built`);
}
