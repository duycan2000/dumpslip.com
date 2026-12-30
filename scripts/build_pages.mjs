// Builds DumpSlip's static site pages: About, Editorial policy, Contact, Privacy, Terms, Our data, Dump prices, Drop-off, Junk removal, Disposal, Dumpster rental.
// Written in our own words. Fees on /dump-prices/ come only from src/curated.js (checked on official pages, with sources).
// Images: src/pages_images.js, downloaded at build time by scripts/fetch_images.mjs. Static files: no Worker run, no D1 read.
// Run: node scripts/build_pages.mjs   (after build_guides.mjs; then commit public/)
import { mkdir, writeFile } from 'node:fs/promises';
import { page, crumbs, crumbLd, faqHtml, faqLd, fig, esc, fmtDate, shortAnswer } from '../src/render.js';
import { imgFrom, CURATED } from '../src/curated.js';
import { PAGE_IMAGES, REUSED_IMAGES } from '../src/pages_images.js';
import { FOUNDER, ORG, AUTHOR, SITE_LD, POLICY_PATH, avatar, byline } from '../src/entity.js';
import { loadGuides } from './build_guides.mjs';
import { SERVICES } from '../src/services_data.js';
import { PRICE_ROWS, checkRows, loadPrice, median, usd } from '../src/price_table.js';
import { robotsFor } from '../src/launch.js';
import { dumpsterPages } from './dumpster_pages.mjs';

const PUB = new URL('../public/', import.meta.url);
const ORIGIN = 'https://dumpslip.com';
const UPDATED = '2026-12-21';
const EMAIL = 'contact@dumpslip.com';
const g = (slug, text) => `<a href="/guides/${slug}/">${text}</a>`;

export const pageImagesAll = () => Object.entries(PAGE_IMAGES).map(([k, rows]) => ['page:' + k, rows.map(imgFrom)]);

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

// Generic doc page: hero, table of contents, sections with the 2nd and 3rd images placed after named sections, optional FAQ and sources.
function docPage({ path, crumb, title, desc, h1, lede, pill, key, sections, imgAfter = [], faq = [], sources = [], type = 'WebPage', extraLd = [], foot = true, updated = UPDATED, parent = null, answer = '' }) {
  const imgs = (PAGE_IMAGES[key] || REUSED_IMAGES[key] || []).map(imgFrom);
  const trail = [['Home', '/'], ...(parent ? [parent] : []), [crumb, path]];
  const after = {}; imgAfter.forEach((id, i) => { if (imgs[i + 1]) (after[id] ||= []).push(imgs[i + 1]); });
  const secs = sections.map((s, i) => `<section id="${s.id}"><h2>${esc(s.h2)}</h2>${i === 0 && answer ? shortAnswer(answer) : ''}${s.html}${i === 0 && imgs[0] ? fig(imgs[0], true) : ''}${(after[s.id] || []).map((im) => fig(im)).join('')}</section>`).join('\n');
  const toc = [...sections.map((s) => [s.id, s.toc || s.h2]), ...(faq.length ? [['faq', 'Questions']] : []), ...(sources.length ? [['sources', 'Sources']] : [])];
  const ld = [crumbLd(trail), {
    '@type': type, '@id': ORIGIN + path + '#page', name: h1, description: desc, url: ORIGIN + path, inLanguage: 'en-US', dateModified: updated, author: AUTHOR, publisher: ORG, isPartOf: SITE_LD,
    ...(sources.length ? { citation: sources.map(([n, u]) => ({ '@type': 'CreativeWork', name: n, url: u })) } : {}),
    primaryImageOfPage: imgs[0] ? { '@type': 'ImageObject', contentUrl: ORIGIN + imgs[0].src, caption: imgs[0].alt, license: imgs[0].licenseUrl, creditText: imgs[0].credit, acquireLicensePage: imgs[0].page } : undefined,
    image: imgs.map((im) => ({ '@type': 'ImageObject', contentUrl: ORIGIN + im.src, caption: im.alt, license: im.licenseUrl, creditText: im.credit, acquireLicensePage: im.page })),
  }, ...(faq.length ? [faqLd(faq)] : []), ...extraLd];
  const body = `${crumbs(trail)}
<section class="phero solo"><div class="wrap"><div>
${pill ? `<span class="pill">${esc(pill)}</span>` : ''}
<h1${pill ? ' style="margin-top:14px"' : ''}>${esc(h1)}</h1>
<p class="lede">${lede}</p>
${byline(`Updated ${esc(fmtDate(updated))}`)}
</div></div></section>
<div class="wrap doc"><aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${esc(n)}</a></li>`).join('')}</ol><div class="side"><b>Need a place to take it?</b><a href="/landfills/">Find a landfill or drop-off by state</a></div></aside><div class="body">
${secs}
${faq.length ? `<section id="faq"><h2>Questions</h2>${faqHtml(faq)}</section>` : ''}
${sources.length ? `<section id="sources"><h2>Sources</h2><ul class="src">${sources.map(([n, u]) => `<li><a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(n)}</a></li>`).join('')}</ul></section>` : ''}
${foot ? `<div class="report" style="margin-top:24px"><span>Something wrong or out of date?</span><a href="/contact/#report">Report a change →</a></div>` : ''}
</div></div>`;
  if (words(body) < 250) console.warn('thin page', path, words(body));
  return page({ path, title, desc, robots: robotsFor(imgs.length >= 3), ld, body, image: imgs[0] ? { src: imgs[0].src.replace(/\.webp$/, '-og.jpg'), alt: imgs[0].alt } : null });
}

// ---------- About ----------
const about = () => docPage({
  path: '/about/', crumb: 'About', key: 'about', type: 'AboutPage', updated: '2026-12-27',
  title: 'About DumpSlip: an independent guide to US dumps',
  desc: 'DumpSlip lists landfills, transfer stations and drop-off sites in Texas, Maryland and Arizona from state data, with hours and fees checked on official pages.',
  h1: 'About DumpSlip', lede: 'An independent guide to where you can take trash, junk and bulky items in the US, and what it will cost when you get there.',
  imgAfter: ['how', 'independent'],
  sections: [
    { id: 'what', h2: 'What DumpSlip is', html: `<p>Finding out whether a dump will take your load is harder than it should be. The rules sit on dozens of city and county pages, fees are often in a PDF, and many sites do not say whether residents can drive in at all. DumpSlip puts that in one place: for each landfill, transfer station and drop-off site we list who runs it, whether the public can use it, its hours, its gate fees and what it accepts, with a link to the official page we took it from.</p><p>We started with three states, chosen because their environmental agencies publish usable lists of permitted sites: <a href="/landfills/texas/">Texas</a>, <a href="/landfills/maryland/">Maryland</a> and <a href="/landfills/arizona/">Arizona</a>. We plan to add more states as we can check them properly.</p>` },
    { id: 'coverage', h2: 'What we cover today', toc: 'Coverage', html: `<ul><li><b>Texas:</b> 502 active municipal solid waste sites from the Texas Commission on Environmental Quality, including 169 landfills, 148 transfer stations and 185 citizen collection stations.</li><li><b>Maryland:</b> 47 active sites from the Maryland Department of the Environment’s list of permitted solid waste facilities.</li><li><b>Arizona:</b> 194 active sites from the Arizona Department of Environmental Quality’s lists of landfills and transfer stations.</li><li><b>National landfill data:</b> 2,641 landfills from the U.S. EPA Landfill Methane Outreach Program, used for details such as opening year and size.</li><li><b>Guides:</b> <a href="/guides/">disposal guides</a> for items a trash cart or dump turns away, such as tires, paint, batteries and mattresses.</li></ul><p>See <a href="/our-data/">Our data</a> for exactly where each part comes from and how often it is refreshed.</p>` },
    { id: 'how', h2: 'How we check a page', html: `<p>A site’s name, address, type and permit status come from the state list. Everything a visitor plans around, like hours, fees, residency rules and what is accepted, we check on the operator’s own website: the city, county, authority or company that runs the site. Each page shows the date we checked it and links the pages we used.</p><p>When an official page is missing a fact or contradicts itself, we say so on our page rather than fill the gap with a guess. A page is only marked ready when it has hours, fees and at least three properly licensed photos, and nothing on it is in doubt. Until then it stays out of search results. Prices on our <a href="/dump-prices/">dump prices</a> page follow the same rule: no number goes up without an official source.</p>` },
    { id: 'independent', h2: 'Independent and unaffiliated', html: `<p>DumpSlip is not run by, paid by or affiliated with any government agency, landfill operator, hauler or store. Mentioning a state agency as a data source does not mean that agency reviewed or endorses DumpSlip. We do not sell placements, and no facility can pay to be listed higher or to have its page changed.</p><p>The site has no advertising and no tracking analytics today. If that changes, we will update our <a href="/privacy/">privacy policy</a> first.</p>` },
    { id: 'who', h2: 'Who runs DumpSlip', html: `<div class="author" style="margin-bottom:14px">${avatar}<div><b><a href="${FOUNDER.path}">${FOUNDER.name}</a>, ${esc(FOUNDER.role)}</b><p>${esc(FOUNDER.short)}</p></div></div><p>Every guide cites the EPA, state agency and local pages it is based on. Our <a href="${POLICY_PATH}">editorial policy</a> sets out how we source, write and correct pages.</p>` },
    { id: 'help', h2: 'Help us keep DumpSlip right', toc: 'Help us keep it right', html: `<p>Fees go up, hours change and drop-off rules shift with each budget year. If you visited a site and found something different from what we list, please <a href="/contact/#report">tell us</a>. Include the facility name and what you saw, and we will check it against the operator’s page and fix it.</p>` },
    { id: 'use', h2: 'What you can use DumpSlip for', toc: 'What it is for', html: `<ul><li><b>Compare prices</b> before you drive, on <a href="/dump-prices/">dump prices by state, city and site</a>.</li><li><b>Find the closest site</b> under <a href="/landfills/">landfills</a>, <a href="/transfer-stations/">transfer stations</a> or <a href="/drop-off/">resident drop-off sites</a>.</li><li><b>Check your pickup</b> on <a href="/trash-pickup/">trash pickup days</a> and <a href="/bulk-trash/">bulk trash pickup</a> by city and county.</li><li><b>Size a rental</b> with the <a href="/dumpster-rental/">dumpster guide</a>, or weigh it against <a href="/junk-removal/">hauling it yourself</a>.</li><li><b>Look up one item</b> in <a href="/disposal/">what goes where</a>.</li></ul>` },
  ],
  faq: [
    ['Is DumpSlip a government website?', 'No. It is an independent guide. For anything official, follow the source link on the page to the city, county or state site.'],
    ['Does DumpSlip charge for anything?', 'No. The site is free to use, and we do not book pickups, rent dumpsters or take payments for a dump.'],
    ['How current are the hours and fees?', 'Each page shows the date we last read the operator’s own page. State permit lists are compared with our copy every week or month, depending on the source.'],
    ['Which states does DumpSlip cover?', 'Texas, Maryland and Arizona. City and county pages cover only places whose official rules we have read.'],
  ],
});

// ---------- Editorial policy ----------
const policy = () => docPage({
  path: POLICY_PATH, crumb: 'Editorial policy', key: 'policy', updated: '2026-12-27',
  title: 'Editorial policy: how DumpSlip checks its facts',
  desc: 'How DumpSlip sources hours, fees and disposal rules, how we use AI tools, how we correct mistakes, and who is responsible for what we publish.',
  h1: 'Editorial policy', lede: 'Where our facts come from, how a page gets written, and what we do when we get something wrong.',
  imgAfter: ['sources', 'corrections'],
  sections: [
    { id: 'responsible', h2: 'Who is responsible for DumpSlip', toc: 'Who is responsible', html: `<p><a href="${FOUNDER.path}">${FOUNDER.name}</a>, the founder and editor, is responsible for everything published here. DumpSlip is a small independent site. It is not a government service, and it is not run by a landfill or a hauler.</p>` },
    { id: 'sources', h2: 'Where our facts come from', toc: 'Sources', html: `<ul><li><b>Hours, fees and accepted items</b> come from whoever runs the site: the city, county, authority or company. We don’t copy prices from other directories.</li><li><b>Names, addresses and permits</b> come from state lists in Texas, Maryland and Arizona, plus the EPA’s landfill file. <a href="/our-data/">Our data</a> lists each one.</li><li><b>Disposal rules in our guides</b> come from the EPA, state agencies and local solid waste departments, linked under Sources on each guide.</li></ul><p>If an official page leaves something out, or two official pages disagree, the page says so. We don’t fill the gap with a guess.</p>` },
    { id: 'writing', h2: 'How we write, and how we use AI', toc: 'Writing and AI', html: `<p>We put official rules into plain words and keep the numbers as the source gives them. When a figure is our own math, such as the cost of a sample load, the page says it is an estimate.</p><p>We use AI tools to help find official pages, pull out details and draft text. AI is not a source. A price or rule on a checked page has to trace back to an official page, and the link is there so you can check it yourself.</p>` },
    { id: 'dates', h2: 'What the dates on a page mean', toc: 'Dates', html: `<p>The checked date on a facility page is when its hours and fees were last compared with the operator’s site. Pages built only from a state permit list say that hours and fees are not confirmed. Fees often change with a new budget year, so call before a long drive.</p>` },
    { id: 'review', h2: 'Expert review', html: `<p>DumpSlip does not have an outside solid waste reviewer yet, so no page claims expert review. If a specialist checks a page in future, we will put their name, their background and the review date on it.</p>` },
    { id: 'corrections', h2: 'How we handle corrections', toc: 'Corrections', html: `<p>Tell us through the <a href="/contact/#report">contact page</a>, with a link or a photo of the posted sign if you have one. We compare the report with an official source, fix the page and update its date. A facility can ask for a correction like anyone else, but it cannot pay to change what we say.</p>` },
    { id: 'money', h2: 'Money and independence', html: `<p>No facility, hauler or agency pays to be listed or ranked here. The site has no advertising today. If we add ads or links that earn a commission, we will label them and update our <a href="/privacy/">privacy policy</a>, and they will not decide which sites we list or what we say about them.</p>` },
  ],
});

// ---------- Contact ----------
const contact = () => docPage({
  path: '/contact/', crumb: 'Contact', key: 'contact', type: 'ContactPage',
  title: 'Contact DumpSlip and report a change | DumpSlip',
  desc: 'Email DumpSlip to report wrong hours or fees, suggest a site, or ask about our data. What to include so we can fix it fast.',
  h1: 'Contact us', lede: `The fastest way to reach us is email: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
  imgAfter: ['report', 'other'],
  sections: [
    { id: 'email', h2: 'Email us', toc: 'Email', html: `<p>Write to <a href="mailto:${EMAIL}">${EMAIL}</a> for anything about the site: a correction, a site we are missing, a question about our data or a question about this site’s privacy. A person on our team reads every message.</p><p>We are a small, independent team, not a landfill or a city office. We can’t book a dumpster, take a payment, schedule a bulk pickup or answer for a facility. For those, call the number on the facility’s page or contact your city or county solid waste department.</p>` },
    { id: 'report', h2: 'Report a wrong fee, hours or rule', toc: 'Report a change', html: `<p>If something on a DumpSlip page did not match what you found at the gate or on the operator’s website, we want to hear about it. To help us fix it quickly, please include:</p><ol><li>The page address, or the facility name and city.</li><li>What is wrong, for example the new price per ton, new hours or an item they now refuse.</li><li>How you know: a link to the official page, a photo of the posted sign or your receipt, or the date you visited.</li><li>Whether you work for the facility, so we know to treat it as an update from the operator.</li></ol><p>We check every report against an official source before we change a page, and we update the “checked” date when we do. We don’t publish your name or email.</p>` },
    { id: 'add', h2: 'Suggest a site or a state', html: `<p>If a public dump, transfer station or citizen drop-off near you is missing, send us its name and city. We add sites when they appear on a state permit list or an official city or county page. You can also tell us which state you would like us to cover next.</p>` },
    { id: 'other', h2: 'Operators, agencies and press', html: `<p>If you run a listed facility, you can send updated hours, fees or rules from an official address and we will check them against your public page. We don’t sell listings or featured spots. Agencies and journalists can use the same email address.</p>` },
    { id: 'reply', h2: 'When to expect a reply', html: `<p>We aim to answer within a few working days. Corrections that come with an official link are usually the quickest to fix.</p>` },
  ],
});

// ---------- Privacy ----------
const privacy = () => docPage({
  path: '/privacy/', crumb: 'Privacy', key: 'privacy', foot: false,
  title: 'Privacy policy | DumpSlip',
  desc: 'What data DumpSlip collects (almost none), what our hosting provider and optional map embeds see, and how we handle emails.',
  h1: 'Privacy policy', lede: 'DumpSlip has no accounts, no forms, no ads and no tracking analytics. This page explains the little data that is still involved when you visit.',
  imgAfter: ['hosting', 'thirdparty'],
  sections: [
    { id: 'summary', h2: 'The short version', html: `<p>Effective December 15, 2026. DumpSlip (“we”) runs the website at dumpslip.com. We do not ask you to sign up, we do not use advertising or analytics trackers, and we do not sell or share personal information. The only personal information we receive directly is what you choose to put in an email to us.</p>` },
    { id: 'hosting', h2: 'Hosting and server logs', html: `<p>The site is hosted on Cloudflare’s network. Like any web host, Cloudflare receives technical information when your browser requests a page, such as your IP address, the page requested, your browser type and the time, and it processes that information under <a href="https://www.cloudflare.com/privacypolicy/" rel="nofollow noopener" target="_blank">its own privacy policy</a> to deliver the site and protect it from abuse. We have turned off request logging for our own site code, so we do not keep a record of visits.</p>` },
    { id: 'cookies', h2: 'Cookies and local storage', html: `<p>We don’t set tracking or advertising cookies. If you choose a light or dark color scheme, your choice is saved in your browser’s local storage under the name “ds-scheme” so the site remembers it next time. It never leaves your device. You can clear it at any time in your browser settings. Cloudflare may set strictly necessary security cookies to tell people from bots.</p>` },
    { id: 'thirdparty', h2: 'Fonts, maps and links to other sites', toc: 'Third parties', html: `<p><b>Fonts.</b> Pages load typefaces from Google Fonts, so your browser contacts Google’s servers and Google receives your IP address and browser details under <a href="https://policies.google.com/privacy" rel="nofollow noopener" target="_blank">Google’s privacy policy</a>.</p><p><b>Maps.</b> Facility pages do not load a map by default. Only if you press “Show map” does your browser load an embedded Google Map, and only if you follow “Open in Google Maps” do you leave our site for Google’s.</p><p><b>Images.</b> Photos are stored on and served from our own site, not hot-linked from other servers.</p><p><b>Links.</b> We link to many official city, county, state and federal pages. Those sites have their own privacy practices, which we don’t control.</p>` },
    { id: 'email', h2: 'If you email us', html: `<p>When you write to <a href="mailto:${EMAIL}">${EMAIL}</a>, we receive your email address and whatever you include. We use it only to read and answer your message and to fix the page you told us about. We don’t add you to a mailing list and we don’t publish your name or address. We delete correspondence we no longer need.</p>` },
    { id: 'rights', h2: 'Your choices and rights', html: `<p>Because we hold almost no personal information, there is usually nothing to access or delete. If you have emailed us and want that message deleted, or have any privacy question, write to us at the address above and we will handle it promptly. Depending on where you live, such as California, you may have additional rights to know about or delete personal information. We honor those requests whatever your state.</p>` },
    { id: 'children', h2: 'Children', html: `<p>DumpSlip is a general reference site and is not directed to children under 13. We do not knowingly collect personal information from children.</p>` },
    { id: 'changes', h2: 'Changes to this policy', html: `<p>If we add anything that changes how data is handled, such as analytics or a contact form, we will update this page and its effective date before the change goes live.</p>` },
  ],
});

// ---------- Terms ----------
const terms = () => docPage({
  path: '/terms/', crumb: 'Terms', key: 'terms', foot: false, updated: '2026-12-27',
  title: 'Terms of use | DumpSlip',
  desc: 'The terms for using DumpSlip: what our dump hours, fees and rules are for, what we can’t promise, and how you may reuse our text, data and photos.',
  h1: 'Terms of use', lede: 'The rules for using this site, in plain words. The main one: check with the facility before you load the truck.',
  imgAfter: ['accuracy', 'links'],
  sections: [
    { id: 'agree', h2: 'Using DumpSlip', html: `<p>Effective December 27, 2026. These terms cover your use of dumpslip.com, which is run by DumpSlip (“we”). By using the site you accept them. If you don’t agree with them, please don’t use the site. It is free to read and you don’t need an account.</p>` },
    { id: 'accuracy', h2: 'Hours, fees and rules can change', toc: 'Accuracy', html: `<p>We check hours, fees and accepted items against official pages and show the date we did it. Operators still change them without notice, close for weather or holidays, and turn away loads at the gate. Pages built only from a state permit list say that hours and fees are not confirmed.</p><p>Treat what you read here as a starting point. Call the facility or read its own page before you drive. If its sign or staff say something different from DumpSlip, follow them.</p>` },
    { id: 'estimates', h2: 'Cost estimates', html: `<p>Sample load costs are our own math from a posted fee and a typical weight. Your bill depends on the scale, the minimum charge, taxes and any surcharge the site adds. An estimate here is not a quote, and no facility has to honor it.</p>` },
    { id: 'advice', h2: 'Not legal or safety advice', html: `<p>Our guides explain common disposal rules for household items. They are general information, not legal, environmental or safety advice for your situation. Local law, the product label and your waste department’s instructions come first, above all for fuel, chemicals, batteries and anything that contains refrigerant or asbestos.</p>` },
    { id: 'links', h2: 'Other sites and companies', html: `<p>We link to city, county, state and company websites that we don’t control, and we aren’t responsible for what they say or do. DumpSlip is not a hauler, a landfill or a government agency. Any service you book is between you and the company that provides it.</p><p>We don’t carry ads or commission links today. If we add them, we will label them. Our <a href="${POLICY_PATH}">editorial policy</a> explains why they won’t decide what we list.</p>` },
    { id: 'reuse', h2: 'Reusing our text, data and photos', toc: 'Reuse', html: `<p>You may quote short passages and cite our figures if you credit DumpSlip and link to the page you used. Please don’t copy whole pages or republish the directory. Facts from state lists and official fee schedules belong to no one here, and <a href="/our-data/">Our data</a> links the originals.</p><p>Photos come from other photographers under the license named beside each one. That license, not these terms, sets how you can use the photo.</p>` },
    { id: 'conduct', h2: 'What not to do', html: `<p>Don’t try to break or overload the site, get around its security, or send reports you know are false. Automated tools must follow our robots.txt file and keep their request rate low.</p>` },
    { id: 'liability', h2: 'No warranty and limits on liability', toc: 'Liability', html: `<p>The site is provided as it is, without warranties of any kind. As far as the law allows, we are not liable for losses that come from using it, such as a wasted trip, a refused load, a higher fee or a fine. Nothing in these terms limits rights that the law does not let us limit.</p>` },
    { id: 'changes', h2: 'Changes and contact', html: `<p>We may update these terms and will change the date above when we do. For questions or permission to reuse something, write to <a href="mailto:${EMAIL}">${EMAIL}</a>. Our <a href="/privacy/">privacy policy</a> covers how we handle data.</p>` },
  ],
});

// ---------- Our data ----------
const ourData = () => docPage({
  path: '/our-data/', crumb: 'Our data', key: 'our-data', updated: '2026-12-27', pill: 'Methodology',
  title: 'Our data: sources, licenses and how we check them | DumpSlip',
  desc: 'Where DumpSlip’s landfill, transfer station and drop-off data comes from (TCEQ, MDE, ADEQ, EPA LMOP), how often it refreshes and how we verify hours and fees.',
  h1: 'Our data and how we check it', lede: 'Every facility page starts from a state permit list and is then checked against the operator’s own website.',
  imgAfter: ['sources', 'checks'],
  sections: [
    { id: 'overview', h2: 'Two layers: permit data and checked details', toc: 'Overview', html: `<p>Each facility page has two kinds of information. The first is the record a state agency keeps for permitted solid waste sites: the facility’s name, location, permit number, site type and status. We load that automatically and refresh it on a schedule. The second is what a visitor needs on the day, such as opening hours, gate fees, residency rules and accepted materials. No state list carries those, so we check them on the operator’s own pages and show the date and the links we used.</p>` },
    { id: 'sources', h2: 'Where the data comes from', toc: 'Sources', html: `<div class="scroll"><table class="tbl stack"><thead><tr><th>Source</th><th>What we use</th><th>Terms we follow</th></tr></thead><tbody>
<tr><td>Texas Commission on Environmental Quality (TCEQ), municipal solid waste facility list</td><td>Active landfills, transfer stations and citizen collection stations in Texas: name, permit, location, type and status</td><td>Public information published by the State of Texas</td></tr>
<tr><td>Maryland Department of the Environment (MDE), permitted solid waste facilities list and Maryland open data</td><td>Permitted landfills, transfer stations and processing facilities in Maryland</td><td>Used as factual information. We don’t frame state pages, present them as our own or imply that Maryland endorses DumpSlip.</td></tr>
<tr><td>Arizona Department of Environmental Quality (ADEQ), landfill and transfer station lists</td><td>Landfills and transfer stations in Arizona</td><td>Credited to ADEQ. Taken from public pages only. ADEQ notes its data may not be complete or current, so we check details with operators.</td></tr>
<tr><td>U.S. EPA Landfill Methane Outreach Program (LMOP), landfill technical data</td><td>Year opened, design capacity, waste in place and gas project status for about 2,600 landfills</td><td>Released by the EPA as public domain (CC0)</td></tr>
<tr><td>City, county and authority websites</td><td>Hours, fees, residency rules and accepted items</td><td>Facts only, rewritten in our words and linked on each page</td></tr>
</tbody></table></div><p>Data from the Arizona Department of Environmental Quality. Information from Maryland state sources is used as public fact; the State of Maryland has not reviewed or endorsed this site. The same applies to Texas and the EPA.</p>` },
    { id: 'refresh', h2: 'How often it refreshes', html: `<p>An automatic job runs once a day and checks whether a source has changed. The Texas list is compared weekly and the EPA landfill data monthly. Pages are rebuilt only when the underlying record actually changes, and each page shows the date its details were last checked. If a site disappears from a state list, we take its page down rather than leave stale information up.</p>` },
    { id: 'checks', h2: 'How we check hours and fees', toc: 'Hours and fees', html: `<ul><li>We use only the operator’s own pages: the city, county, authority or company that runs the gate. We don’t copy fees from other directories.</li><li>We record the fee schedule’s effective date, such as a fiscal year, when the operator gives one.</li><li>When two official pages disagree, or a fee is missing, we say so on the page instead of choosing one.</li><li>Fees are what the operator posts at the time we checked. Sites add surcharges, minimums and taxes, so the amount at the scale house can differ.</li></ul><p>A page is marked ready for search only when it has confirmed hours, confirmed fees and at least three licensed photos, and nothing on it is in doubt. The rest stay unlisted until they meet that bar.</p>` },
    { id: 'images', h2: 'Photos and credits', html: `<p>Photos come from Wikimedia Commons and U.S. government archives under licenses that allow reuse, such as public domain, CC0, CC BY and CC BY-SA. Each photo’s caption credits the author and links the license and the original file. Unless a caption says so, a photo shows a similar facility, not necessarily the one on the page. We store resized copies on our own site.</p>` },
    { id: 'limits', h2: 'Limits and disclaimer', html: `<p>We work to keep information accurate, but dumps change rules, close for weather and holidays and adjust prices with little notice. DumpSlip is a free reference, not an official source. Please confirm with the facility before you load up, especially for hazardous items, commercial loads and large trailers. If you find a mistake, <a href="/contact/#report">report it</a> and we will check it.</p>` },
  ],
  sources: [
    ['TCEQ: municipal solid waste data', 'https://www.tceq.texas.gov/permitting/waste_permits/msw_permits/msw-data'],
    ['MDE: permitted solid waste facilities', 'https://mde.maryland.gov/programs/land/SolidWaste/Pages/PermittedFacilities.aspx'],
    ['Maryland open data: MDE solid waste program permits', 'https://opendata.maryland.gov/Energy-and-Environment/MDE-LMA-Solid-Waste-Program-Permits/tguj-2rn7'],
    ['ADEQ: landfills', 'https://azdeq.gov/landfills'],
    ['ADEQ: terms of use', 'https://azdeq.gov/TermsOfUse'],
    ['EPA LMOP: landfill technical data', 'https://www.epa.gov/lmop/landfill-technical-data'],
  ],
});

// ---------- Dump prices ----------
const FAC = [
  ['TX', 'tx-62', 'McCommas Bluff Landfill', 'Dallas', '/landfills/texas/mccommas-bluff-landfill/'],
  ['TX', 'tx-2294', '121 Regional Disposal Facility', 'Melissa', '/landfills/texas/ntmwd-121-regional-disposal-facility/'],
  ['TX', 'tx-1405b', 'Williamson County Recycling and Disposal Facility', 'Hutto', '/landfills/texas/hutto-landfill/'],
  ['TX', 'tx-956c', 'City of Edinburg Landfill', 'Edinburg', '/landfills/texas/city-of-edinburg-landfill/'],
  ['TX', 'tx-358b', 'City of Arlington Landfill', 'Euless', '/landfills/texas/arlington-landfill/'],
  ['TX', 'tx-1590b', 'City of Denton Landfill', 'Denton', '/landfills/texas/denton-landfill/'],
  ['TX', 'tx-73a', 'City of Amarillo Landfill', 'Amarillo', '/landfills/texas/amarillo-landfill/'],
  ['TX', 'tx-79', 'City of San Angelo Landfill', 'San Angelo', '/landfills/texas/san-angelo-landfill/'],
  ['TX', 'tx-2269', 'City of Corpus Christi Landfill', 'Robstown', '/landfills/texas/corpus-christi-landfill/'],
  ['TX', 'tx-2400', 'City of Waco Landfill', 'Axtell', '/landfills/texas/waco-landfill/'],
  ['TX', 'tx-40338', 'City of Waco Transfer Station', 'Waco', '/transfer-stations/texas/waco-transfer-station-facility/'],
  ['TX', 'tx-1273a', 'City of Brownsville Landfill', 'Brownsville', '/landfills/texas/brownsville-landfill/'],
  ['TX', 'tx-2252', 'West Texas Regional Disposal Landfill', 'Abernathy, for Lubbock', '/landfills/texas/west-texas-regional-disposal-landfill/'],
  ['TX', 'tx-69', 'City of Lubbock Landfill (small loads of brush only)', 'Lubbock', '/landfills/texas/lubbock-landfill/'],
  ['TX', 'tx-40209', null, 'Killeen', '/transfer-stations/texas/killeen-transfer-station/'],
  ['TX', 'tx-1394b', null, 'Irving', '/landfills/texas/hunter-ferrell-landfill/'],
  ['TX', 'tx-1506b', null, 'Kerrville', '/landfills/texas/kerrville-landfill/'],
  ['TX', 'tx-1562a', null, 'Brownwood', '/landfills/texas/regional-landfill-of-brownwood/'],
  ['TX', 'tx-2123', null, 'Creedmoor, near Austin', '/landfills/texas/texas-disposal-systems-landfill/'],
  ['TX', 'tx-40331', null, 'Georgetown', '/transfer-stations/texas/georgetown-transfer-station/'],
  ['MD', 'md-19044', null, 'Anne Arundel County', '/landfills/maryland/millersville-landfill/'],
  ['MD', 'md-1357', null, 'Howard County', '/landfills/maryland/alpha-ridge-landfill/'],
  ['MD', 'md-9467', null, 'Charles County', '/landfills/maryland/charles-county-landfill/'],
  ['MD', 'md-9442', null, 'Carroll County', '/landfills/maryland/carroll-county-northern-landfill/'],
  ['MD', 'md-19069', null, 'Cecil County', '/landfills/maryland/cecil-county-landfill/'],
  ['MD', 'md-643', null, 'Prince George’s County', '/landfills/maryland/prince-georges-county-landfill/'],
  ['MD', 'md-10414', null, 'Baltimore County', '/landfills/maryland/eastern-sanitary-landfill-solid-waste-management-facility/'],
  ['MD', 'md-29763', null, 'Wicomico County', '/landfills/maryland/newland-park-municipal-landfill/'],
  ['MD', 'md-36583', null, 'Harford County', '/landfills/maryland/harford-waste-disposal-center-expansion/'],
  ['MD', 'md-63591', null, 'Caroline County', '/landfills/maryland/midshore-ii-regional-solid-waste-facility/'],
  ['MD', 'md-11369', null, 'Talbot County', '/landfills/maryland/midshore-i-regional-solid-waste-facility/'],
  ['MD', 'md-19252', null, 'Garrett County', '/landfills/maryland/garrett-county-solid-waste-disposal-and-recycling-facility/'],
  ['MD', 'md-64603', null, 'St. Mary’s County', '/transfer-stations/maryland/st-andrews-landfill/'],
  ['MD', 'md-19217', null, 'Worcester County', '/landfills/maryland/worcester-county-central-landfill-facility/'],
  ['AZ', 'az-russell-gulch', null, 'Globe', '/landfills/arizona/russell-gulch-landfill/'],
  ['AZ', 'az-huachuca-city', null, 'Huachuca City', '/landfills/arizona/huachuca-city-landfill/'],
  ['AZ', 'az-cerbat', null, 'Kingman', '/landfills/arizona/cerbat-landfill/'],
  ['AZ', 'az-mohave-valley', null, 'Mohave Valley', '/landfills/arizona/mohave-valley-landfill/'],
  ['AZ', 'az-buckhead-mesa', null, 'Payson', '/landfills/arizona/buckhead-mesa-landfill/'],
  ['AZ', 'az-phx-27th', null, 'Phoenix', '/transfer-stations/arizona/phoenix-27th-ave-transfer-station/'],
  ['AZ', 'az-phx-north-gateway', null, 'Phoenix', '/transfer-stations/arizona/phoenix-north-gateway-transfer-station/'],
  ['AZ', 'az-chandler-rswcc', null, 'Chandler', '/transfer-stations/arizona/chandler-solid-waste-transfer-station/'],
  ['AZ', 'az-cinder-lake', null, 'Flagstaff', '/landfills/arizona/cinder-lake-landfill/'],
  ['AZ', 'az-prescott-ts', null, 'Prescott', '/transfer-stations/arizona/prescott-transfer-station/'],
  ['AZ', 'az-casa-grande', null, 'Casa Grande', '/landfills/arizona/casa-grande-landfill/'],
  ['AZ', 'az-glendale', null, 'Glendale', '/landfills/arizona/glendale-landfill/'],
  ['AZ', 'az-los-reales', null, 'Tucson', '/landfills/arizona/los-reales-landfill/'],
  ['AZ', 'az-surprise', null, 'Surprise', '/landfills/arizona/surprise-landfill/'],
  ['AZ', 'az-yuma', null, 'Yuma County', '/landfills/arizona/yuma-landfill/'],
];
const STATE = { TX: ['Texas', 'texas'], MD: ['Maryland', 'maryland'], AZ: ['Arizona', 'arizona'] };

function facBlock([st, id, nm, city, path]) {
  const c = CURATED[id]; if (!c) throw new Error('missing ' + id);
  const name = nm || c.name;
  const fees = c.fees || [];
  const doubt = (c.blocking || []).length > 0;
  const src = (c.sources || [])[0];
  return `<article class="fee-fac" id="${id}"><h3><a href="${path}">${esc(name)}</a> <small>· ${esc(city)}</small></h3>
${doubt ? '<p><span class="pill warn">Not fully confirmed</span> Some details on the official pages are missing or conflict. See the facility page before you go.</p>' : ''}
${fees.length ? `<details><summary style="cursor:pointer;padding:11px 0;font-weight:600">${fees.length === 1 ? 'The one posted fee' : `All ${fees.length} posted fees`}</summary><div class="scroll"><table class="tbl"><thead><tr><th>Fee</th><th>Amount</th></tr></thead><tbody>${fees.map(([l, v]) => `<tr><td>${esc(l)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div></details>` : '<p>The operator does not post gate rates online. Call before you go.</p>'}
<p style="font-size:.9em">${c.feesNote ? esc(c.feesNote) + ' ' : ''}Checked ${esc(fmtDate(c.checked))}${src ? ` on <a href="${esc(src[1])}" rel="nofollow noopener" target="_blank">${esc(src[0])}</a>` : ''}.</p></article>`;
}

// Comparison tables by state, city and site, from src/price_table.js. Resident prices and standard rates stay in separate columns.
const nameOf = (r) => { const f = FAC.find((x) => x[1] === r.id); if (!f || f[4] !== r.path) throw new Error('price_table: not in FAC or path differs: ' + r.id); return f[2] || CURATED[r.id].name; };
const byPlace = (a, b) => STATE[a.st][0].localeCompare(STATE[b.st][0]) || a.place.localeCompare(b.place);
const std = (rows) => rows.map((r) => r.ton).filter((x) => x != null);
const minCell = (r) => (r.minText ? esc(r.minText) : r.min != null ? usd(r.min) : 'Not posted');
const stateTable = () => `<div class="scroll"><table class="tbl stack"><thead><tr><th>State</th><th>Sites compared</th><th>Standard rate per ton</th><th>Middle rate</th><th>Free loads for residents</th></tr></thead><tbody>${['AZ', 'MD', 'TX'].map((s) => { const rows = PRICE_ROWS.filter((r) => r.st === s), t = std(rows); return `<tr><td><a href="#${STATE[s][1]}">${STATE[s][0]}</a></td><td>${rows.length}</td><td>${usd(Math.min(...t))} to ${usd(Math.max(...t))}</td><td>${usd(median(t))}</td><td>${rows.filter((r) => r.resFree).length} of ${rows.length} sites</td></tr>`; }).join('')}</tbody></table></div>`;
const cityTable = () => `<div class="scroll"><table class="tbl stack"><thead><tr><th>City or county</th><th>Residents pay</th><th>Everyone else pays</th><th>How the price works</th></tr></thead><tbody>${[...PRICE_ROWS].sort(byPlace).map((r) => `<tr><td><a href="${r.path}">${esc(r.place)}</a>, ${r.st}</td><td>${esc(loadPrice(r.load[0]))}</td><td>${esc(loadPrice(r.load[1]))}</td><td>${esc(r.load[2])}</td></tr>`).join('')}</tbody></table></div>`;
const siteTable = () => `<div class="scroll"><table class="tbl stack"><thead><tr><th>Site</th><th>Standard rate per ton</th><th>Who pays it</th><th>Residents</th><th>Minimum</th><th>Checked</th></tr></thead><tbody>${[...PRICE_ROWS].sort((a, b) => (a.ton ?? 1e9) - (b.ton ?? 1e9) || byPlace(a, b)).map((r) => { const c = CURATED[r.id], src = c.sources[0]; return `<tr><td><a href="${r.path}">${esc(nameOf(r))}</a><br><small>${r.type === 'L' ? 'Landfill' : 'Transfer station'} · ${esc(r.place)}, ${r.st}</small></td><td>${r.ton != null ? `<b>${usd(r.ton)}</b>${r.tonNote ? ` <small>${esc(r.tonNote)}</small>` : ''}` : 'Not posted'}</td><td>${esc(r.who)}</td><td>${esc(r.res || 'No separate rate')}</td><td>${minCell(r)}</td><td>${esc(fmtDate(c.checked))}<br><a href="${esc(src[1])}" rel="nofollow noopener" target="_blank" aria-label="Official page for ${esc(nameOf(r))}">Official page</a></td></tr>`; }).join('')}</tbody></table></div>`;

// The same comparison as a file, so people and tools can use the numbers without reading the page.
const q = (v) => { const t = String(v ?? '').replace(/<[^>]+>/g, ''); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
export const pricesCsv = () => [['state', 'place', 'site', 'type', 'standard_rate_per_ton_usd', 'rate_note', 'who_pays_standard_rate', 'resident_price', 'minimum_charge', 'date_checked', 'official_source', 'dumpslip_page'],
  ...[...PRICE_ROWS].sort(byPlace).map((r) => { const c = CURATED[r.id]; return [r.st, r.place, nameOf(r), r.type === 'L' ? 'Landfill' : 'Transfer station', r.ton ?? '', r.tonNote || '', r.who, r.res || '', r.minText || (r.min ?? 'Not posted'), c.checked, c.sources[0][1], ORIGIN + r.path]; })].map((row) => row.map(q).join(',')).join('\n') + '\n';
const DATASET = (n) => ({
  '@type': 'Dataset', '@id': ORIGIN + '/dump-prices/#dataset', name: 'Landfill and transfer station gate fees in Texas, Maryland and Arizona',
  description: `Standard rate per ton, resident price and minimum charge at ${n} public landfills and transfer stations, each with the date checked and a link to the operator’s own rate page.`,
  url: ORIGIN + '/dump-prices/', creator: ORG, publisher: ORG, license: ORIGIN + '/terms/', isAccessibleForFree: true, dateModified: PRICE_ROWS.map((r) => CURATED[r.id].checked).sort().pop(),
  spatialCoverage: ['Texas', 'Maryland', 'Arizona'].map((name) => ({ '@type': 'State', name })),
  variableMeasured: ['Standard rate per ton (USD)', 'Resident price', 'Minimum charge'], keywords: ['landfill tipping fees', 'dump prices', 'transfer station fees'],
  distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: ORIGIN + '/data/dump-prices.csv' }],
});

const dumpPrices = () => {
  checkRows();
  const all = std(PRICE_ROWS), lo = usd(Math.min(...all)), hi = usd(Math.max(...all)), mid = usd(median(all)), nFree = PRICE_ROWS.filter((r) => r.resFree).length;
  const byState = ['TX', 'MD', 'AZ'].map((s) => ({ s, list: FAC.filter((f) => f[0] === s) }));
  const n = PRICE_ROWS.length;
  return docPage({
    path: '/dump-prices/', crumb: 'Dump prices', key: 'dump-prices', updated: '2026-12-30', extraLd: [DATASET(n)], pill: 'Fees checked Dec 2026',
    title: 'Dump prices 2026: landfill fees per ton in TX, MD and AZ | DumpSlip',
    desc: `Dump prices compared by state, city and site: ${n} landfills and transfer stations in Texas, Maryland and Arizona, with resident rates and dates checked.`,
    h1: 'Dump prices: how much does the dump cost?', lede: `Gate fees at ${n} public landfills and transfer stations in Texas, Maryland and Arizona, taken only from each operator’s own rate page.`,
    imgAfter: ['how', 'save'],
    sections: [
      { id: 'answer', h2: 'Dump prices: the short answer', toc: 'The short answer', html: `<div class="answer"><b>Short answer</b><p>Most public landfills charge by weight, and the standard rates we compared run from ${lo} to ${hi} per ton, with a middle rate of ${mid}. Small loads often pay a minimum charge instead. Tires and hard-to-handle waste cost more, up to about $290 per ton. Many county sites charge residents a flat fee per carload or pickup, and some are free for residents with proof of address. Items like tires, mattresses and appliances often carry their own per-item fee.</p></div>` },
      { id: 'how', h2: 'How dump fees work', html: `<ul><li><b>By weight:</b> you drive onto a scale, unload, and weigh out again. You pay the difference times the rate per ton, often with a minimum charge.</li><li><b>Per load:</b> some county sites charge a flat amount per car, pickup or trailer instead of weighing.</li><li><b>Per item:</b> tires, mattresses, appliances with refrigerant and electronics are often priced per piece.</li><li><b>Extra charges:</b> look for environmental fees, uncovered-load fines and higher rates for loads from outside the county.</li></ul><p>See our guides for items that need special handling, such as ${g('how-to-dispose-of-tires', 'tires')}, ${g('how-to-dispose-of-a-mattress', 'mattresses')} and ${g('how-to-dispose-of-a-refrigerator', 'refrigerators')}.</p>` },
      { id: 'by-state', h2: 'Dump prices by state', toc: 'Compare by state', html: `<p>The standard rate is what you pay per ton once no free or discounted load applies. Resident prices are left out of the range because they follow different rules at each site.</p>${stateTable()}<p style="margin-top:12px">These figures cover only the sites we have checked. They are not state averages, and private landfills that keep their prices offline are missing.</p>` },
      { id: 'by-city', h2: 'What a pickup load costs, by city and county', toc: 'Compare by city', html: `<p>This table prices one load of household trash of about 500 pounds in a pickup with no trailer. Where a site charges by weight, we took a quarter of the per-ton rate, or the minimum charge if that is higher. Flat prices are as posted. Tax and add-on fees are extra unless shown. Residents need proof of address, and often a city trash account, to get the first price.</p>${cityTable()}<p style="margin-top:12px">“Not posted” means the operator does not publish enough to give a price. If you would rather not drive, check <a href="/bulk-trash/">bulk trash pickup by city</a> first.</p>` },
      { id: 'by-site', h2: 'Landfill fees per ton, site by site', toc: 'Compare by site', html: `<p>${PRICE_ROWS.length} sites, cheapest standard rate first. At ${nFree} of them, residents get at least some loads free. We left out sites whose rates we could not confirm, one that takes only brush, and one that posts no gate rate. Their details are in the state lists below.</p>${siteTable()}` },
      ...byState.map(({ s, list }) => ({ id: STATE[s][1], h2: `${STATE[s][0]} dump fees`, toc: STATE[s][0], html: `<p>${list.length} sites. For the rest of the state, see <a href="/landfills/${STATE[s][1]}/">all ${STATE[s][0]} landfills</a>.</p>${list.map(facBlock).join('')}` })),
      { id: 'cite', h2: 'Using these prices in a story or on your site', toc: 'Cite this table', html: `<p>Reporters, neighborhood groups and haulers are welcome to quote these figures. Please credit DumpSlip, link to this page and give the date we checked the price, since rates change. For a price that matters to your story, open the official page linked in the table and confirm it with the operator.</p><p>If a rate here is out of date, or your city’s site is missing, <a href="/contact/#report">send us the official link</a>. How we check is on <a href="/our-data/">our data page</a>.</p><p>For a spreadsheet, <a href="/data/dump-prices.csv">download the comparison as a CSV file</a>. It has the rate per ton, resident price, minimum charge, date checked and official link for each site.</p>` },
      { id: 'save', h2: 'Ways to pay less', html: `<ul><li>Check if your city or county gives residents free or cheaper drop-off, and bring a driver’s license or utility bill showing your address.</li><li>Separate clean concrete, brush and metal. Recycling yards and compost sites often take them for less, or free.</li><li>Use your city’s bulk trash pickup for furniture and mattresses if it has one. See <a href="/bulk-trash/">bulk trash pickup</a>.</li><li>Cover and tie down your load. Many sites charge extra for uncovered loads.</li></ul>` },
    ],
    faq: [
      ['How much does it cost to dump a pickup load?', 'It depends on where you live. Many cities and counties we compared take a resident’s 500 pound load free. Others charge a flat price or a minimum, and people from outside the area often pay more. The table by city and county shows both prices.'],
      ['Why do two people pay different prices at the same dump?', 'Local taxes or trash bills often help pay for a public landfill, so residents get a lower rate or free loads. Bring a driver’s license and a recent utility bill, because most sites ask for proof.'],
      ['Are these the current prices?', 'They are what each operator posted on its official site on the date shown. Fees often change at the start of a fiscal year, so check the facility page or call before you go.'],
      ['Why are some sites marked “not fully confirmed”?', 'Because the operator’s pages were missing a detail, or two of its pages disagreed. We list what we found and say what is unclear instead of guessing.'],
      ['Is the dump cheaper than a junk removal company?', 'Usually, if you can haul the load yourself. A hauler charges for labor and the truck on top of the dump fee. See our junk removal page for the trade-offs.'],
    ],
  });
};


// Resident drop-off sites listed on our checked city and county pages (services_data.js), one row per site.
const shortTxt = (t, n = 150) => (t && t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t || '');
function dropSites() {
  const seen = new Set(); const rows = [];
  for (const x of SERVICES) for (const d of x.dropoff || []) {
    const k = d.name.toLowerCase(); if (seen.has(k)) continue; seen.add(k);
    rows.push({ place: x.placeFull || x.place, path: x.path, state: x.state, ...d });
  }
  return rows.sort((a, b) => a.state.localeCompare(b.state) || a.place.localeCompare(b.place));
}
const dropTable = (rows) => `<div class="scroll"><table class="tbl stack"><thead><tr><th>Site</th><th>Area</th><th>Hours</th><th>Who and what</th></tr></thead><tbody>${rows.map((r) => `<tr><td><b>${esc(r.name)}</b><br><small>${esc(r.address || '')}</small></td><td><a href="${r.path}">${esc(r.place)}</a></td><td>${esc(r.hours || '')}</td><td>${esc(shortTxt(r.note))}</td></tr>`).join('')}</tbody></table></div>`;
// Per-ton gate rates from checked facility pages (curated.js), for a price range.
function tonRange() {
  const v = [];
  for (const c of Object.values(CURATED)) for (const [, fee] of c.fees || []) { const m = String(fee).match(/\$([\d,]+(?:\.\d\d)?)\s*(?:per|a|\/)\s*ton/i); if (m) v.push(Number(m[1].replace(/,/g, ''))); }
  v.sort((a, b) => a - b);
  return v.length ? { n: v.length, lo: v[0], hi: v[v.length - 1], mid: v[Math.floor(v.length / 2)] } : null;
}

// ---------- Drop-off ----------
const dropOff = () => docPage({
  path: '/drop-off/', crumb: 'Drop-off sites', key: 'drop-off',
  title: 'Trash and Recycling Drop-Off Sites: What They Take | DumpSlip',
  desc: 'Trash and recycling drop-off sites in Texas, Maryland and Arizona: hours, who can use them, what they take and where hazardous waste goes.',
  h1: 'Trash and recycling drop-off sites', lede: 'Many counties run small drop-off sites for residents that are cheaper and quicker than a landfill. Here is what each kind takes.',
  answer: 'A drop-off site is a small public site where residents bring trash, recycling or bulky items in their own vehicle. Most are run by a city or county, ask for proof of address, and are free or cheap up to a visit or weight limit. Paint, chemicals and fuel go to a household hazardous waste site instead, not to a regular drop-off.',
  imgAfter: ['hhw', 'recycling'],
  sections: [
    { id: 'kinds', h2: 'Three kinds of drop-off site', html: `<p><b>Citizen collection stations and convenience centers</b> are small, staffed sites where residents bring household trash and recycling in their own vehicle. They are common in rural counties without curbside pickup. Texas lists 185 of them as permitted citizen collection stations.</p><p><b>Transfer stations</b> are larger. Trash is unloaded there and trucked on to a landfill, and many have a public area for self-haul loads. See <a href="/transfer-stations/">transfer stations by state</a>.</p><p><b>Household hazardous waste (HHW) sites</b> take paint, chemicals, batteries, fuel and other items that cannot go in the trash. Some are open year-round. Others are one-day collection events.</p>` },
    { id: 'find', h2: 'Find a drop-off site', html: `<ul><li><a href="/transfer-stations/texas/">Texas transfer stations and citizen collection stations</a></li><li><a href="/landfills/maryland/baltimore-county-drop-off-centers/">Baltimore County drop-off centers, Maryland</a></li><li><a href="/transfer-stations/arizona/">Arizona transfer stations</a></li><li><a href="/recycling-centers/">Recycling centers by state</a>: <a href="/recycling-centers/texas/">Texas</a> and <a href="/recycling-centers/maryland/">Maryland</a></li></ul>` },
    { id: 'checked', h2: 'Resident drop-off sites we have checked', toc: 'Checked sites', html: (() => { const r = dropSites(); return `<p>${r.length} drop-off sites, transfer stations and landfills that the cities and counties we cover send residents to, with hours and rules from their official pages. Open the area link for the full rules and sources.</p>${dropTable(r)}`; })() },
    { id: 'rules', h2: 'Typical rules', html: `<ul><li><b>Residents only:</b> most county sites ask for a driver’s license, a utility bill or a decal that shows you live in the area.</li><li><b>Household waste only:</b> contractors and business loads are usually sent to a landfill instead.</li><li><b>Size limits:</b> many sites take cars and pickups but not dump trucks or large trailers.</li><li><b>Sorting:</b> expect separate bins or areas for trash, recycling, metal, yard waste and sometimes tires or oil.</li></ul>` },
    { id: 'hhw', h2: 'Household hazardous waste', html: `<p>Paint, solvents, pesticides, pool chemicals, fuel, antifreeze and many batteries are hazardous and should not go in the trash or down a drain. Take them to an HHW facility or event, in their original containers when you can. Our guides cover the common ones: ${g('how-to-dispose-of-paint', 'paint')}, ${g('how-to-dispose-of-old-gasoline', 'old gasoline')}, ${g('how-to-dispose-of-antifreeze', 'antifreeze')}, ${g('how-to-dispose-of-propane-tanks', 'propane tanks')} and ${g('how-to-dispose-of-lithium-batteries', 'lithium batteries')}. In Texas, the TCEQ keeps a list of local HHW programs.</p>` },
    { id: 'recycling', h2: 'Recycling drop-off sites and yard waste', html: `<p>Many drop-off sites take recycling for free and charge only for trash, so sorting first saves money. Brush, leaves and grass often go to a separate mulch or compost area. See ${g('how-to-dispose-of-yard-waste', 'how to dispose of yard waste')} and ${g('where-to-recycle-batteries', 'where to recycle batteries')}.</p>` },
  ],
  faq: [
    ['Can I use another county’s drop-off site?', 'Usually not. Most county sites are for their own residents and ask for proof of address. Some let others in for a higher fee.'],
    ['Do drop-off sites take furniture and mattresses?', 'Some do, often for a per-item fee. Others send bulky items to the landfill or to curbside bulk pickup. Check the site’s page or call first.'],
    ['What should I bring to a drop-off site?', 'Proof of address (a driver’s license, utility bill or county decal), a load you have sorted into trash, recycling, metal and yard waste, and a tarp or straps to cover it on the way.'],
    ['Are drop-off sites free?', 'Many are free for residents up to a set number of visits or a weight limit, and charge after that. The table above shows the limits for the sites we have checked.'],
  ],
  sources: [['TCEQ: household hazardous waste program contacts', 'https://www.tceq.texas.gov/p2/hhw/contacts.html'], ['EPA: household hazardous waste', 'https://www.epa.gov/hw/household-hazardous-waste-hhw']],
});

// ---------- Junk removal ----------
const junk = () => docPage({
  path: '/junk-removal/', crumb: 'Junk removal', key: 'junk-removal',
  title: 'Junk Removal Options: Haul It, Rent a Dumpster or Hire | DumpSlip',
  desc: 'Compare junk removal services with hauling it to the dump yourself, renting a dumpster and city bulk pickup, and see what drives the cost of each.',
  h1: 'Junk removal: your options compared', lede: 'Four ways to clear out junk, and what decides which one costs least for your load.',
  answer: 'For one or two items, free city bulk pickup is usually the cheapest way to get rid of junk. For a pickup load you can lift, the dump costs less than a hauler. Rent a dumpster when a project fills it over several days, and hire a junk removal service when you cannot lift the load or have no truck.',
  imgAfter: ['dumpster', 'scrap'],
  sections: [
    { id: 'options', h2: 'Four ways to get rid of junk', toc: 'Options', html: `<div class="scroll"><table class="tbl stack"><thead><tr><th>Option</th><th>Best for</th><th>What you pay for</th></tr></thead><tbody>
<tr><td>City bulk pickup</td><td>A few large items at the curb</td><td>Often included in your trash bill, or a small fee per item</td></tr>
<tr><td>Haul it yourself</td><td>A pickup or trailer load you can lift</td><td>The dump’s gate fee, your fuel and your time</td></tr>
<tr><td>Rent a dumpster</td><td>Cleanouts and remodels over several days</td><td>Rental by size and days, plus weight over the limit</td></tr>
<tr><td>Junk removal service</td><td>Heavy items, no truck, or no time</td><td>Labor, the truck and the hauler’s dump fees, usually by volume</td></tr>
</tbody></table></div>` },
    { id: 'pickup', h2: 'Start with your city’s bulk pickup', html: `<p>Many cities pick up furniture, mattresses and appliances at the curb on a set schedule or by appointment. It is usually the cheapest option for a few items. Rules on size, quantity and what counts as bulk differ a lot, so see <a href="/bulk-trash/">bulk trash pickup</a> for your city, or compare every city in <a href="/bulk-trash/texas/">Texas</a> or <a href="/bulk-trash/arizona/">Arizona</a>.</p>` },
    { id: 'diy', h2: 'Hauling it yourself', html: `<p>If you have a pickup or trailer, the dump is often the cheapest choice for a full load. Check the site’s rules first: some only take residents, some charge a minimum, and many turn away tires, paint or appliances with refrigerant. See <a href="/dump-prices/">dump prices</a> and <a href="/landfills/">landfills by state</a>.</p>` },
    { id: 'dumpster', h2: 'Renting a dumpster', html: `<p>Roll-off dumpsters are priced by size, the number of days and a weight allowance. Going over the weight limit adds a charge per ton. Concrete, dirt and roofing are heavy and may need a special container. If the dumpster sits on the street, your city may require a permit.</p><p>Our <a href="/dumpster-rental/">dumpster rental guide</a> compares sizes, posted prices and permit costs. For one project, start with the size: <a href="/dumpster-rental/10-yard-dumpster/">10 yard</a>, <a href="/dumpster-rental/20-yard-dumpster/">20 yard</a> or <a href="/dumpster-rental/30-yard-dumpster/">30 yard</a>. In between, there is a <a href="/dumpster-rental/15-yard-dumpster/">15 yard</a>, and builders use the <a href="/dumpster-rental/40-yard-dumpster/">40 yard</a>. For slabs and dirt, read about <a href="/dumpster-rental/concrete-dumpster/">concrete dumpsters</a>.</p>` },
    { id: 'hauler', h2: 'Hiring a junk removal service', html: `<p>Haulers price by how much of the truck your load fills, with extra charges for heavy or special items. Get at least two quotes, ask whether the dump fee is included, and ask where the load goes. A good hauler donates or recycles what it can and uses a permitted landfill or transfer station for the rest. Be wary of anyone offering a very low cash price without a business name, since illegally dumped junk can be traced back to you.</p>` },
    { id: 'free', h2: 'Free drop-offs that beat a hauler', toc: 'Free drop-offs', html: (() => { const r = dropSites().filter((d) => /\bfree\b/i.test(d.note || '')); return `<p>Before you pay a hauler, check whether your city gives free dump visits. These are the free or resident-rate drop-offs on the city and county pages we have checked.</p>${dropTable(r)}`; })() },
    { id: 'cost', h2: 'What the dump part costs', toc: 'Dump fees', html: (() => { const t = tonRange(); return t ? `<p>Whoever hauls the load, someone pays the gate fee. Across the ${t.n} per-ton rates on the landfills and transfer stations we have checked, gate fees run from $${t.lo.toFixed(2)} to $${t.hi.toFixed(2)} a ton, with a middle value of $${t.mid.toFixed(2)}. Most sites also charge a minimum per load, so a single couch can cost the minimum. See <a href="/dump-prices/">dump prices</a> for each site.</p><p>When a junk removal company quotes you, ask whether its price includes this fee. A pickup load of household junk usually weighs well under a ton, so the gate fee is often a small part of a hauler’s price; most of it is labor and the truck.</p>` : ''; })() },
    { id: 'scrap', h2: 'Donate, sell or scrap first', html: `<p>Working furniture and appliances can often be donated or sold. Metal items, such as old grills, bed frames and water heaters, are worth something at a scrap yard. Taking those out first shrinks the load you pay to dump. Item guides: ${g('how-to-get-rid-of-a-couch', 'couch')}, ${g('how-to-dispose-of-a-mattress', 'mattress')}, ${g('how-to-dispose-of-a-refrigerator', 'refrigerator')} and ${g('how-to-dispose-of-a-microwave', 'microwave')}.</p>` },
  ],
  faq: [
    ['What is cheapest for one couch?', 'Usually city bulk pickup, or a resident drop-off if your county has one. A hauler’s minimum charge is often more than the dump fee for a single item.'],
    ['Can a junk hauler take paint and chemicals?', 'Many won’t, because they are hazardous. Take them to a household hazardous waste site instead.'],
    ['How do I check a junk removal company?', 'Ask for its business name, insurance and where it takes loads. Get the price in writing, by volume, with any extra item fees listed. Avoid cash-only offers with no business name.'],
    ['Should I rent a dumpster or hire a hauler?', 'A dumpster suits projects that fill it over several days, such as a remodel. A hauler suits a one-time cleanout where you want the heavy lifting done for you.'],
  ],
});

// ---------- Disposal pillar ----------
const disposal = (guides) => {
  const rows = [
    ['Mattress or box spring', 'Bulk pickup, transfer station or landfill (often a per-item fee), mattress recycler', 'how-to-dispose-of-a-mattress'],
    ['Couch or sofa', 'Donation, bulk pickup, landfill or transfer station', 'how-to-get-rid-of-a-couch'],
    ['Refrigerator or freezer', 'Retailer haul-away, utility program, or a site that removes refrigerant', 'how-to-dispose-of-a-refrigerator'],
    ['Microwave', 'Bulk pickup, scrap metal or e-waste drop-off', 'how-to-dispose-of-a-microwave'],
    ['Tires', 'Tire shop when you buy new ones, landfill or county tire collection', 'how-to-dispose-of-tires'],
    ['Paint', 'Dry latex in the trash where allowed. Oil-based paint goes to household hazardous waste', 'how-to-dispose-of-paint'],
    ['Concrete and brick', 'Concrete recycling yard, or landfill by the ton', 'how-to-dispose-of-concrete'],
    ['Leaves, grass and brush', 'Curbside yard waste, compost or a mulch drop-off', 'how-to-dispose-of-yard-waste'],
    ['Car battery', 'Auto parts store or battery retailer take-back', 'where-to-dispose-of-a-car-battery'],
    ['Lithium batteries', 'Battery drop-off or household hazardous waste, never the trash', 'how-to-dispose-of-lithium-batteries'],
    ['Household batteries', 'Depends on the type: alkaline, rechargeable or button', 'where-to-recycle-batteries'],
    ['Old gasoline', 'Household hazardous waste site in a sealed, approved container', 'how-to-dispose-of-old-gasoline'],
    ['Antifreeze', 'Household hazardous waste or an auto shop that recycles it', 'how-to-dispose-of-antifreeze'],
    ['Propane tanks', 'Exchange, refill or a household hazardous waste drop-off', 'how-to-dispose-of-propane-tanks'],
    ['Cooking oil', 'Seal and trash small amounts, or a grease recycling drop-off', 'how-to-get-rid-of-cooking-oil'],
  ];
  const have = new Set(guides.map((x) => x.slug));
  const missing = rows.filter((r) => !have.has(r[2])); if (missing.length) throw new Error('missing guides ' + missing.map((r) => r[2]));
  return docPage({
    path: '/disposal/', crumb: 'Disposal', key: 'disposal', pill: `${rows.length} items`,
    title: 'How to dispose of anything: where each item goes | DumpSlip',
    desc: 'How to dispose of anything: where to take mattresses, tires, paint, concrete, batteries, appliances, yard waste and more, with a guide for each.',
    h1: 'How to dispose of anything', lede: 'Some things can’t go in your trash cart or to every dump. Find your item to see where it can go.',
    answer: 'It depends on what the item is made of. Anything that can burn, leak or poison, such as paint, fuel and batteries, goes to a household hazardous waste site or a store that takes it back. Furniture and appliances go with city bulk pickup or to a landfill. Concrete, dirt and brush are cheaper at a recycling yard or mulch site. Find your item in the table below.',
    imgAfter: ['hazardous', 'bulky'],
    faq: [
      ['What can you not throw in the trash?', 'Car and lithium batteries, motor oil, gasoline, antifreeze, oil-based paint, pesticides, propane tanks and whole tires. Most trash services also refuse construction debris and appliances with refrigerant.'],
      ['Where do I take hazardous household items?', 'To a household hazardous waste site or collection day run by your city or county. Batteries, tires and motor oil can often go back to a store that sells them.'],
      ['How do I get rid of something for free?', 'Try city bulk pickup, a resident drop-off site, a donation center for items in good shape, or a scrap yard for metal.'],
      ['Can I leave an item at the curb?', 'Only if your city collects it and only inside the set-out window. A pile put out on the wrong day can be left behind or billed.'],
    ],
    sections: [
      { id: 'table', h2: 'How to dispose of anything, item by item', toc: 'Where each item goes', html: `<div class="scroll"><table class="tbl stack"><thead><tr><th>Item</th><th>Where it usually goes</th><th>Guide</th></tr></thead><tbody>${rows.map(([i, w, s]) => `<tr><td>${esc(i)}</td><td>${esc(w)}</td><td><a href="/guides/${s}/">Read the guide</a></td></tr>`).join('')}</tbody></table></div><p>Rules differ by city and county. Each guide links the official pages it is based on.</p>` },
      { id: 'hazardous', h2: 'Hazardous items', html: `<p>Batteries, fuel, paint thinners, pesticides and antifreeze can cause fires at trash plants or pollute water. Most areas send them to a household hazardous waste facility or a collection event. Read the label: words such as flammable, corrosive or poison mean it should not go in the trash. See <a href="/drop-off/">drop-off sites</a>.</p>` },
      { id: 'bulky', h2: 'Bulky items and appliances', html: `<p>Furniture, mattresses and appliances are too big for a trash cart. Check for city bulk pickup first, then a transfer station or landfill that takes them. Appliances that hold refrigerant, like fridges, freezers and window air conditioners, need the refrigerant removed by a certified technician, so many sites charge extra or ask for a tag. See <a href="/bulk-trash/">bulk trash pickup</a> and <a href="/junk-removal/">junk removal options</a>.</p>` },
      { id: 'construction', h2: 'Construction debris and yard waste', html: `<p>Concrete, brick, dirt and brush are heavy and are often cheaper at a recycling yard or mulch site than at a landfill, which charges by the ton. See <a href="/dump-prices/">dump prices</a> to compare, or check whether a <a href="/dumpster-rental/concrete-dumpster/">10 yard concrete dumpster</a> costs less than several trips.</p>` },
      { id: 'guides', h2: 'All disposal guides', html: `<div class="near2">${guides.map((x) => `<a href="/guides/${x.slug}/"><span><b>${esc(x.h1)}</b><br><small>${esc(x.card)}</small></span><span class="d">→</span></a>`).join('')}</div><p style="margin-top:12px">Browse them by type on the <a href="/guides/">disposal guides</a> page.</p>` },
    ],
    extraLd: [{ '@type': 'ItemList', name: 'Disposal guides', itemListElement: guides.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: `${ORIGIN}/guides/${x.slug}/`, name: x.h1 })) }],
  });
};

if (import.meta.url === `file://${process.argv[1]}`) {
  const guides = await loadGuides();
  const out = async (p, html) => { const u = new URL(p.replace(/^\//, '') + 'index.html', PUB); await mkdir(new URL('.', u), { recursive: true }); await writeFile(u, html); };
  const pages = [['/about/', about()], [POLICY_PATH, policy()], ['/contact/', contact()], ['/privacy/', privacy()], ['/terms/', terms()], ['/our-data/', ourData()], ['/dump-prices/', dumpPrices()], ['/drop-off/', dropOff()], ['/junk-removal/', junk()], ['/disposal/', disposal(guides)], ...dumpsterPages({ docPage, g, tonRange })];
  for (const [p, h] of pages) await out(p, h);
  await mkdir(new URL('data/', PUB), { recursive: true });
  await writeFile(new URL('data/dump-prices.csv', PUB), pricesCsv());
  console.log('pages:', pages.map(([p, h]) => `${p} ${words(h.replace(/<script[\s\S]*?<\/script>/g, ''))}w`).join(', '));
}
