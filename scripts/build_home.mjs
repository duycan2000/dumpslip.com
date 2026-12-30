// Builds the homepage (public/index.html) and the search page (public/search/index.html).
// Every fee, hour, limit and count on the homepage comes from data in this repo that was checked on
// official pages (src/curated.js, src/services_data.js, guide JSON) or from the state/EPA source counts
// below. Nothing is sample data. Run: node scripts/build_home.mjs   (then commit public/)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { CURATED } from '../src/curated.js';
import { SERVICES } from '../src/services_data.js';
import { page, esc, fmtDate, fig, hubImages, ogOf, ORIGIN } from '../src/render.js';
import { loadGuides } from './build_guides.mjs';
import { ORG } from '../src/entity.js';
import { robotsFor } from '../src/launch.js';

const PUB = new URL('../public/', import.meta.url);
const TPL = new URL('./home.template.html', import.meta.url);

// Facility counts from the D1 facilities table (TCEQ, MDE and ADEQ lists) and the EPA LMOP file.
// Update when the source lists change much; the date says when they were counted.
const COUNTS = { at: '2026-12-15', TX: { landfill: 169, other: 333 }, MD: { landfill: 26, other: 22 }, AZ: { landfill: 42, other: 152 }, lmop: 2641 };
const total = ['TX', 'MD', 'AZ'].reduce((n, s) => n + COUNTS[s].landfill + COUNTS[s].other, 0);

const need = (cond, msg) => { if (!cond) throw new Error('build_home: ' + msg); };
const fee = (id, label) => { const r = (CURATED[id].fees || []).find(([k]) => k === label); need(r, `${id} has no fee "${label}"`); return r[1]; };
const num = (s) => Number(String(s).replace(/[^0-9.]/g, ''));
const money = (n) => '$' + n.toFixed(2);
const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

// ---------- hero ticket: one real facility ----------
function ticket() {
  const id = 'tx-62', c = CURATED[id];
  need(!(c.blocking || []).length && c.hours.length, 'hero facility must be fully checked');
  const rate = num(fee(id, 'Commercial gate rate')), env = num(fee(id, 'Environmental fee')), proc = num(fee(id, 'Customer processing fee (single loads paid by cash, check or card)'));
  const rows = [['Gate rate', fee(id, 'Commercial gate rate').replace(' per ton', '/ton')], ['Environmental fee', fee(id, 'Environmental fee').replace(' per ton', '/ton')], ['Processing fee*', fee(id, 'Customer processing fee (single loads paid by cash, check or card)').replace(' per ton', '/ton')], ['Uncovered load', '+' + fee(id, 'Uncovered load')], ['Dallas residents', 'Free household loads']];
  return `<aside class="ticket" aria-label="McCommas Bluff Landfill hours and fees">
<span class="stamp">CHECKED</span>
<div class="hd"><b>McCOMMAS BLUFF LANDFILL</b>Dallas, TX · City of Dallas</div>
<dl>${c.hours.map(([d, h]) => `<dt>${esc(d)}</dt><dd>${esc(h)}</dd>`).join('')}</dl>
<div class="sub"><dl>${rows.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>
<ul class="acc">${['Household trash', 'Brush', 'Construction debris', 'Appliances, refrigerant out'].map((x) => `<li>${x}</li>`).join('')}<li class="no">Electronics (non-residents)</li></ul>
<div class="tot"><span>Paying per ton ≈</span><span>${money(rate + env + proc)}</span></div>
<div class="barcode" aria-hidden="true"></div>
<p class="small" style="margin:8px 0 0;color:var(--mute)">*Single loads paid by cash, check or card. FY 2026–27 city rates.</p>
<div class="foot"><span>Checked ${esc(fmtDate(c.checked))}</span><a href="/landfills/texas/mccommas-bluff-landfill/">Full page and sources</a></div>
</aside>`;
}

// ---------- items: from the guides ----------
function items(guides) {
  const pick = [['Mattress', 'how-to-dispose-of-a-mattress'], ['Tires', 'how-to-dispose-of-tires'], ['Paint', 'how-to-dispose-of-paint'], ['Concrete and brick', 'how-to-dispose-of-concrete'], ['Refrigerator', 'how-to-dispose-of-a-refrigerator'], ['Couch', 'how-to-get-rid-of-a-couch'], ['Brush and leaves', 'how-to-dispose-of-yard-waste'], ['Lithium batteries', 'how-to-dispose-of-lithium-batteries']];
  const by = Object.fromEntries(guides.map((g) => [g.slug, g]));
  const cards = pick.map(([n, s]) => { const g = by[s]; need(g, 'missing guide ' + s); return `<a href="/guides/${s}/"><b>${esc(n)}</b><span class="fee">Guide →</span><small>${esc(g.card)}</small></a>`; }).join('');
  return `<section class="sec" id="items"><div class="wrap">
<div class="sechead"><div><h2>What are you getting rid of?</h2><p>Each item has its own rules. Each guide lists the fees we checked on official pages in Texas, Maryland and Arizona.</p></div><a class="more" href="/disposal/">All disposal guides →</a></div>
<div class="items" id="itemgrid">${cards}</div>
</div></section>`;
}

// ---------- fee estimate with real rates ----------
function feeCalc() {
  const S = [
    { id: 'tx-2294', name: '121 Regional Disposal Facility, TX', path: '/landfills/texas/ntmwd-121-regional-disposal-facility/', perTon: num(fee('tx-2294', 'Waste by weight')), min: 52, minNote: '1-ton minimum', tire: num(fee('tx-2294', 'Tires, 24.5 inches or smaller')) },
    { id: 'tx-62', name: 'McCommas Bluff Landfill, Dallas, TX', path: '/landfills/texas/mccommas-bluff-landfill/', perTon: num(fee('tx-62', 'Commercial gate rate')) + num(fee('tx-62', 'Environmental fee')) + num(fee('tx-62', 'Customer processing fee (single loads paid by cash, check or card)')), min: 0, minNote: 'no minimum listed', uncovered: num(fee('tx-62', 'Uncovered load')) },
    { id: 'md-9442', name: 'Carroll County Northern Landfill, MD', path: '/landfills/maryland/carroll-county-northern-landfill/', perTon: num(fee('md-9442', 'Municipal (household) waste')), min: num(fee('md-9442', 'Minimum disposal fee')), minNote: '$8 minimum', tire: 3 },
    { id: 'az-prescott-ts', name: 'Prescott Transfer Station, AZ', path: '/transfer-stations/arizona/prescott-transfer-station/', perTon: num(fee('az-prescott-ts', 'Solid waste')), min: num(fee('az-prescott-ts', 'Solid waste minimum')), minNote: '$20 minimum' },
  ];
  need(fee('tx-2294', 'Minimum charge') === '1 ton ($52.00)', '121 Regional minimum changed');
  need(fee('md-9442', 'Scrap tires (5 or fewer per household per year)').startsWith('$3.00 each off rim'), 'Carroll tire fee changed');
  for (const s of S) need(!(CURATED[s.id].blocking || []).length, s.id + ' is not fully checked');
  const opts = S.map((s, i) => `<option value="${i}">${esc(s.name)}</option>`).join('');
  return [`<section class="sec" id="fee"><div class="wrap calc">
<div>
<h2>How a dump works out your fee</h2>
<p style="color:var(--soft);margin:0 0 14px;max-width:56ch">Most sites weigh you in and out. You pay for the difference by the ton, never less than the minimum, plus a fee for some items.</p>
<ol><li>Drive onto the scale and tell the attendant what you are bringing.</li><li>Unload where they send you: household trash, brush and metal often go to separate piles.</li><li>Weigh out empty and pay at the scale house window.</li></ol>
<div class="pick"><label for="site">Rates from</label><select id="site">${opts}</select></div>
<div class="rng"><label for="lbs">Load weight</label><input id="lbs" type="range" min="100" max="4000" step="100" value="800"><output id="lbsv" for="lbs">800 lb</output></div>
<div class="chk"><label id="l1"><input type="checkbox" id="c1">2 car tires</label><label id="l3"><input type="checkbox" id="c3">No tarp</label></div>
<p class="small" style="color:var(--mute);margin-top:10px">Only the scale knows your weight. Rates are the public gate rates; residents often pay less or nothing.</p>
</div>
<div class="ticket" aria-live="polite">
<div class="hd"><b>ESTIMATE</b><span id="sitehd"></span></div>
<dl id="est"></dl>
<div class="tot"><span>You pay about</span><span id="total">$0</span></div>
<div class="foot"><span>Rates checked ${esc(fmtDate(CURATED['tx-2294'].checked))}</span><a id="sitelink" href="${S[0].path}">See all fees</a></div>
</div>
</div></section>`, S.map(({ name, path, perTon, min, minNote, tire, uncovered }) => ({ name, path, perTon, min, minNote, tire: tire || 0, uncovered: uncovered || 0 }))];
}

// ---------- states ----------
function states() {
  const ok = { 'Charles County Landfill': 'md-9467', 'Carroll County Northern Landfill': 'md-9442', 'Millersville Landfill': 'md-19044', 'Alpha Ridge Landfill': 'md-1357', 'McCommas Bluff Landfill': 'tx-62', '121 Regional Disposal Facility': 'tx-2294', 'Williamson County Landfill': 'tx-1405b', 'City of Edinburg Landfill': 'tx-956c', 'Prescott Transfer Station': 'az-prescott-ts', 'Northwest Regional Landfill': 'az-surprise' };
  for (const [k, id] of Object.entries(ok)) need(!(CURATED[id].blocking || []).length, k + ' is not fully checked');
  const st = [
    ['Texas', 'texas', 'TX', [['McCommas Bluff Landfill', 'Dallas', '/landfills/texas/mccommas-bluff-landfill/'], ['121 Regional Disposal Facility', 'Melissa', '/landfills/texas/ntmwd-121-regional-disposal-facility/'], ['Williamson County Landfill', 'Hutto', '/landfills/texas/hutto-landfill/'], ['City of Edinburg Landfill', 'Edinburg', '/landfills/texas/city-of-edinburg-landfill/']]],
    ['Maryland', 'maryland', 'MD', [['Millersville Landfill', 'Anne Arundel Co.', '/landfills/maryland/millersville-landfill/'], ['Alpha Ridge Landfill', 'Howard Co.', '/landfills/maryland/alpha-ridge-landfill/'], ['Carroll County Northern Landfill', 'Westminster', '/landfills/maryland/carroll-county-northern-landfill/'], ['Charles County Landfill', 'Charles Co.', '/landfills/maryland/charles-county-landfill/']]],
    ['Arizona', 'arizona', 'AZ', [['Prescott Transfer Station', 'Prescott', '/transfer-stations/arizona/prescott-transfer-station/'], ['Northwest Regional Landfill', 'Surprise', '/landfills/arizona/surprise-landfill/']]],
  ];
  const n = (x) => x.toLocaleString('en-US');
  const cards = st.map(([name, sl, ab, f]) => `<div class="scard"><h3><a href="/landfills/${sl}/">${name}</a><span>${n(COUNTS[ab].landfill)} landfills · ${n(COUNTS[ab].other)} other sites</span></h3><ul>${f.map(([a, c, u]) => `<li><a href="${u}">${esc(a)}<small>${esc(c)}</small></a></li>`).join('')}</ul></div>`).join('');
  return `<section class="sec" id="states"><div class="wrap">
<div class="sechead"><div><h2>Landfills and transfer stations by state</h2><p>We list every landfill, transfer station and drop-off site on the state permit lists for Texas, Maryland and Arizona. The sites listed under each state have hours and fees we checked on the operator’s own pages.</p></div><a class="more" href="/landfills/">All states →</a></div>
<div class="states" id="stategrid">${cards}</div>
<p class="soon">Planned next: California, North Carolina, Florida</p>
</div></section>`;
}

// ---------- bulk trash, from the city pages ----------
function bulk() {
  const want = [['/bulk-trash/phoenix-az/', 'Phoenix, AZ', ['How to schedule', 'How often'], 'Pile limit'], ['/bulk-trash/scottsdale-az/', 'Scottsdale, AZ', ['How often'], 'Pile limit'], ['/bulk-trash/surprise-az/', 'Surprise, AZ', ['How to schedule'], 'Per pickup limit'], ['/bulk-trash/montgomery-county-md/', 'Montgomery County, MD', ['How often', 'How to schedule'], null], ['/bulk-trash/baltimore-county-md/', 'Baltimore County, MD', ['How often'], 'Item limit']];
  const rows = want.map(([p, city, how, lim]) => {
    const x = SERVICES.find((s) => s.path === p); need(x, 'missing service ' + p);
    const k = Object.fromEntries(x.keyFacts);
    const h = how.map((l) => { need(k[l], `${p} has no fact "${l}"`); return k[l]; }).join('. ');
    const l = lim ? (need(k[lim], `${p} has no fact "${lim}"`), k[lim]) : k['How often'];
    return `<tr><td><a href="${p}">${esc(city)}</a></td><td>${esc(h)}</td><td>${esc(lim ? l : '5 pickups a year')}</td><td>${esc(fmtDate(x.checked))}</td></tr>`;
  }).join('');
  return `<section class="sec band" id="bulk"><div class="wrap">
<div class="sechead"><div><h2>Bulk trash pickup by city</h2><p>How each city takes couches, mattresses and branches from the curb, and the limits it sets, from the city’s own pages.</p></div><a class="more" href="/bulk-trash/">All cities →</a></div>
<div class="scroll"><table class="sched"><thead><tr><th>City</th><th>How it works</th><th>Limit</th><th>Checked</th></tr></thead><tbody id="schedrows">${rows}</tbody></table></div>
</div></section>`;
}

// ---------- guides ----------
async function guidesSec(guides) {
  const pick = ['how-to-dispose-of-old-gasoline', 'where-to-recycle-batteries', 'how-to-dispose-of-a-refrigerator', 'how-to-get-rid-of-a-couch', 'how-to-dispose-of-propane-tanks'];
  const cards = [];
  for (const [i, s] of pick.entries()) {
    const g = guides.find((x) => x.slug === s); need(g, 'missing guide ' + s);
    const html = await readFile(new URL(`guides/${s}/index.html`, PUB), 'utf8');
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>')).replace(/<script[\s\S]*?<\/script>/g, '');
    const min = Math.max(1, Math.round(words(main) / 230));
    cards.push(`<a class="guide${i === 0 ? ' lead' : ''}" href="/guides/${s}/"><span class="k">${esc(g.cat)}</span><b>${esc(g.h1)}</b><p>${esc(g.card)}</p><span class="r">${min} min read</span></a>`);
  }
  return `<section class="sec" id="guides"><div class="wrap">
<div class="sechead"><div><h2>Disposal guides</h2><p>Plain answers for the things a dump turns away, written from state and EPA rules.</p></div><a class="more" href="/guides/">All guides →</a></div>
<div class="guides" id="guidegrid">${cards.join('')}</div>
</div></section>`;
}

// ---------- photos: 3 licensed Commons images (src/images_hubs.js), first one is the og:image ----------
const HOME_IMGS = hubImages('/');
need(HOME_IMGS.length >= 3, 'homepage needs 3 licensed photos');
const photos = () => `<div class="photos">${HOME_IMGS.map((im) => fig(im)).join('')}</div>`;
const PHOTO_CSS = `.photos{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:28px 0 8px}
.photos .fig{margin:0;max-width:none}.photos img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;background:var(--sunk);border:1.5px solid var(--line2)}
.photos figcaption{font:12.5px/1.45 var(--mono);color:var(--mute);margin-top:6px}.photos .cr{display:block;font-size:12px;opacity:.85}
@media (max-width:760px){.photos{grid-template-columns:1fr}}`;

// ---------- where the data comes from ----------
function trust() {
  const checked = Object.values(CURATED).filter((c) => (c.hours || []).length && (c.fees || []).length && !(c.blocking || []).length).length;
  const n = (x) => x.toLocaleString('en-US');
  return `<section class="sec" id="trust"><div class="wrap">
<div class="sechead"><div><h2>Where our data comes from</h2><p>We start from public records, then check hours and fees against each operator’s own website. Pages show their sources, and pages we checked show the date.</p></div><a class="more" href="/our-data/">How we check →</a></div>
<div class="trust">
<div><span class="big">${n(total)}</span><h3>Sites from state permit lists</h3><p>Texas (TCEQ), Maryland (MDE) and Arizona (ADEQ) landfills, transfer stations and drop-off sites, counted ${esc(fmtDate(COUNTS.at))}.</p></div>
<div><span class="big">${n(COUNTS.lmop)}</span><h3>Landfills in the EPA file</h3><p>The EPA Landfill Methane Outreach Program database adds size, status and gas data to our landfill pages.</p></div>
<div><span class="big">${n(checked)}</span><h3>Sites checked on official pages</h3><p>Hours and gate fees read from the operator’s own pages, with no open questions. Other pages say what is not confirmed and ask you to call first.</p></div>
</div>
<p>DumpSlip is an independent guide, not a government site. Read <a href="/about/">who runs it</a>, our <a href="/editorial-policy/">editorial policy</a> and the <a href="/terms/">terms for reusing our figures</a>.</p>
${photos()}
<div class="steps"><div><b>1 Public record</b>Name, address and permit from the state or EPA.</div><div><b>2 Operator site</b>Hours, fees and accepted items from the city, county or company.</div><div><b>3 Date stamp</b>Checked pages show the check date and their sources.</div><div><b>4 Your reports</b>Tell us what changed and we check it before we update the page.</div></div>
</div></section>`;
}

const FAQ = [
  ['What is the difference between a landfill and a transfer station?', 'A landfill is where waste is buried for good. A transfer station is a drop-off and loading site: trucks unload there, the waste is packed into larger trailers and hauled to a landfill. For a household load, both usually work, and the transfer station is often closer.'],
  ['How do dumps charge?', 'Most sites weigh your vehicle on the way in and out and charge per ton, with a minimum charge for small loads. Some charge a flat rate per car, pickup or trailer. Tires, mattresses, appliances with refrigerant and electronics often carry their own per-item fee.'],
  ['Can anyone use a county landfill?', 'Many county and city sites are open to the public, but some only take residents, or charge non-residents more. Bring a photo ID or a utility bill if the facility page says proof of residency is required.'],
  ['What will a dump not take?', 'Most landfills refuse liquids, wet paint, motor oil, car batteries, propane tanks, asbestos and medical sharps. These go to a household hazardous waste drop-off or a special collection day instead.'],
  ['Does the truck need a tarp?', 'Many sites require loads to be covered or tied down and charge extra for uncovered loads. McCommas Bluff in Dallas charges $40, for example. Check the facility page before you leave.'],
  ['How current are the hours and fees?', 'Pages we checked show the date we read the operator’s own site. Pages built only from the state permit list say that hours and fees are not confirmed. Holiday hours change often, so call ahead near a holiday.'],
];
need(fee('tx-62', 'Uncovered load') === '$40.00', 'FAQ uncovered-load example changed');

const SEARCH_FORM = (id) => `<form class="find" id="${id}" role="search" action="/search/">
<label for="q">City, county, ZIP or facility name</label>
<div class="field"><input id="q" name="q" type="search" autocomplete="off" placeholder="e.g. Dallas, Anne Arundel or 85301"><button class="btn" type="submit">Search</button></div>
<p class="msg" id="msg" aria-live="polite"></p>
<ul class="res" id="res" hidden></ul>
</form>`;

// Search: loads /search-index.json (served by the Worker from D1, cached a day) only when the visitor types.
const searchJs = (guides) => `const GD=${JSON.stringify(guides.map((g) => [g.h1, g.slug]))};
let IX=null;const loadIx=()=>IX||(IX=fetch('/search-index.json').then(r=>r.ok?r.json():Promise.reject()).catch(()=>{IX=null;return null}));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\\b(county|co|tx|md|az|texas|maryland|arizona)\\b/g,' ').replace(/\\s+/g,' ').trim();
const SN={TX:'Texas',MD:'Maryland',AZ:'Arizona'};
async function find(q){const d=await loadIx();const n=norm(q),out=[];if(!n)return{out,ok:!!d};const toks=n.split(' ');
const hit=t=>toks.every(k=>t.includes(k));
for(const [t,s] of GD)if(hit(norm(t)))out.push([t,'Guide','/guides/'+s+'/',2]);
if(d){for(const [t,p,st,path] of d.s)if(hit(norm(t+' '+p)))out.push([t,'City and county services',path,1]);
for(const [nm,ty,city,co,st,zip,path] of d.f){const z=/^\\d{3,5}$/.test(n)&&zip.startsWith(n);const nn=norm(nm);if(z||hit(nn+' '+norm(city)+' '+norm(co))){out.push([nm,ty+' · '+[city,co&&co+' County',SN[st]].filter(Boolean).join(', '),path,nn.startsWith(toks[0])?3:z?3:0])}}
if(/^\\d{5}$/.test(n)&&!out.length)for(const [nm,ty,city,co,st,zip,path] of d.f)if(zip.slice(0,3)===n.slice(0,3))out.push([nm,ty+' · '+[city,co&&co+' County',SN[st]].filter(Boolean).join(', ')+' · ZIP '+zip,path,-Math.abs(+zip-+n)])}
out.sort((a,b)=>b[3]-a[3]);return{out,ok:!!d}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function show(q,max){const m=document.getElementById('msg'),r=document.getElementById('res');if(!q.trim()){r.hidden=true;m.textContent='Type a city, county, ZIP or facility name.';return}
m.textContent='Searching…';const {out,ok}=await find(q);
if(!ok){m.textContent='Search could not load. Pick a state below instead.';r.hidden=true;return}
m.textContent=out.length?(out.length>max?'Top '+max+' of '+out.length+' results':out.length+(out.length===1?' result':' results')):'No match yet. We cover Texas, Maryland and Arizona so far.';
r.innerHTML=out.slice(0,max).map(([t,s,u])=>'<li><a href="'+u+'"><b>'+esc(t)+'</b><small>'+esc(s)+'</small></a></li>').join('');r.hidden=!out.length}`;

const SEARCH_CSS = `.res{list-style:none;margin:8px 0 0;padding:0;border-top:2px solid var(--ink);background:var(--paper)}
.res a{display:flex;flex-direction:column;gap:2px;padding:10px 12px;min-height:44px;border-bottom:1px dashed var(--line2);text-decoration:none}
.res a:hover{background:var(--sunk)}.res b{font-size:16px}.res small{font:13px var(--mono);color:var(--mute)}
.pick{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:14px 0 6px;font:14px var(--mono)}
.pick select{flex:1 1 220px;min-height:44px;font:15px var(--sans);padding:8px;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink)}`;

async function home() {
  const guides = await loadGuides();
  let s = await readFile(TPL, 'utf8');
  const [feeHtml, sites] = feeCalc();
  const desc = 'Hours, gate fees and accepted items for landfills, transfer stations and drop-off sites in Texas, Maryland and Arizona, plus bulk trash rules and guides.';
  const js = `${searchJs(guides)}
let tq;$('#q').addEventListener('input',e=>{clearTimeout(tq);const v=e.target.value;if(v.trim().length<2){$('#res').hidden=true;$('#msg').textContent='';return}tq=setTimeout(()=>show(v,8),180)});
$('#q').addEventListener('focus',()=>loadIx(),{once:true});
$('#find').addEventListener('submit',e=>{const v=$('#q').value.trim();if(!v){e.preventDefault();$('#msg').textContent='Type a city, county, ZIP or facility name.'}});

const SITES=${JSON.stringify(sites)};
const money=n=>'$'+n.toFixed(2);
const calc=()=>{const s=SITES[+$('#site').value];const lb=+$('#lbs').value,t=lb/2000;$('#lbsv').textContent=lb.toLocaleString('en-US')+' lb';
$('#l1').hidden=!s.tire;$('#l3').hidden=!s.uncovered;$('#sitehd').textContent=money(s.perTon)+'/ton, '+s.minNote;$('#sitelink').href=s.path;
const w=t*s.perTon;let rows=[['Net weight',t.toFixed(2)+' t'],['Weight fee',money(w)]];let tot=w;if(s.min&&w<s.min){rows.push(['Minimum applies',money(s.min)]);tot=s.min}
if(s.tire&&$('#c1').checked){rows.push(['Tires × 2',money(2*s.tire)]);tot+=2*s.tire}if(s.uncovered&&$('#c3').checked){rows.push(['Uncovered load',money(s.uncovered)]);tot+=s.uncovered}
$('#est').innerHTML=rows.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('');$('#total').textContent=money(tot)};
['#site','#lbs','#c1','#c3'].forEach(x=>$(x).addEventListener('input',calc));calc();`;
  const near = '<div class="near"><span>Start with:</span><a href="/landfills/texas/mccommas-bluff-landfill/"><b>McCommas Bluff Landfill</b></a><a href="/landfills/maryland/millersville-landfill/"><b>Millersville Landfill</b></a><a href="/bulk-trash/phoenix-az/"><b>Phoenix bulk trash</b></a></div>';
  const faqLd = '{"@type":"FAQPage","mainEntity":[\n' + FAQ.map(([q, a]) => JSON.stringify({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })).join(',\n') + '\n]}';
  const faq = FAQ.map(([q, a], i) => `\n<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  const T = {
    DESC: esc(desc), FAQLD: faqLd, ORGLD: JSON.stringify(ORG).replace(/</g, "\\u003c"),
    LEDE: 'Landfills, transfer stations and drop-off sites in Texas, Maryland and Arizona, with what each one takes, what it charges and how city bulk trash pickup works. More states are on the way.',
    SEARCH: SEARCH_FORM('find'), NEAR: near, TICKET: ticket(), ITEMS: items(guides), FEE: feeHtml, STATES: states(), BULK: bulk(), GUIDES: await guidesSec(guides), TRUST: trust(), FAQ: faq, JS: js,
  };
  s = s.replace(/\{\{([A-Z]+)\}\}/g, (m, k) => { need(k in T, 'unknown token ' + k); return T[k]; });
  s = s.replace('</style>\n<script>try', SEARCH_CSS + '\n' + PHOTO_CSS + '\n</style>\n<script>try');
  const og = ogOf(HOME_IMGS);
  s = s.replace('<meta name="twitter:card" content="summary_large_image">', `<meta property="og:image" content="${ORIGIN + og.src}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(og.alt)}">\n<meta name="twitter:card" content="summary_large_image">`);
  need(s.includes('og:image'), 'og:image not added');
  need(!/sample|\{\{/i.test(s.replace(/<style>[\s\S]*?<\/style>/g, '')), 'leftover sample text or token');
  return s;
}

async function searchPage() {
  const guides = await loadGuides();
  const body = `<section class="phero solo"><div class="wrap"><div>
<h1>Search DumpSlip</h1>
<p class="lede">Find a landfill, transfer station, drop-off site, city service page or disposal guide in Texas, Maryland or Arizona.</p>
${SEARCH_FORM('find')}
</div></div></section>
<style>${SEARCH_CSS}</style>
<script>{const $=s=>document.querySelector(s);${searchJs(guides)}
const q0=new URLSearchParams(location.search).get('q')||'';$('#q').value=q0;if(q0)show(q0,60);
$('#find').addEventListener('submit',e=>{e.preventDefault();const v=$('#q').value.trim();history.replaceState(null,'','?q='+encodeURIComponent(v));show(v,60)});}</script>`;
  return page({ path: '/search/', title: 'Search landfills, transfer stations and guides | DumpSlip', desc: 'Search DumpSlip for landfills, transfer stations, drop-off sites, bulk trash pages and disposal guides in Texas, Maryland and Arizona.', robots: robotsFor(false), ld: [], body });
}

await writeFile(new URL('index.html', PUB), await home());
await mkdir(new URL('search/', PUB), { recursive: true });
await writeFile(new URL('search/index.html', PUB), await searchPage());
console.log('built / and /search/');
