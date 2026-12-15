// Per-state settings for the facility pages: regulator, site types, banned items, where-else table,
// load-cover law and time zone. Texas text is the original; Maryland and Arizona come from statefacts.js.
import { FACTS } from './statefacts.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const a = (u, t) => `<a href="${esc(u)}" rel="nofollow">${esc(t)}</a>`;

// ---------- Texas ----------
const TCEQ_PAGE = 'https://www.tceq.texas.gov/permitting/waste_permits/msw_permits/msw-data';
const RULES_330_5 = 'https://www.law.cornell.edu/regulations/texas/30-Tex-Admin-Code-SS-330-5';
const RULES_330_15 = 'https://www.law.cornell.edu/regulations/texas/30-Tex-Admin-Code-SS-330-15';
const HHW_PDF = 'https://www.tceq.texas.gov/downloads/p2/household-hazardous-waste/hhw_contacts.pdf';
const HHW_PAGE = 'https://www.tceq.texas.gov/p2/hhw/contacts.html';
const OIL_PAGE = 'https://www.tceq.texas.gov/permitting/registration/used_oil/collection.html';
const BATT_LAW = 'https://codes.findlaw.com/tx/health-and-safety-code/health-safety-sect-361-452/';
const TIRE_PAGE = 'https://www.tceq.texas.gov/tires/tires-disposal-qa';
const PC_PAGE = 'https://www.tceq.texas.gov/p2/recycle/electronics/manufacturer-list.html';
const TV_PAGE = 'https://www.tceq.texas.gov/p2/recycle/electronics/tv_recycling.html';

const ACC = {
  landfill1: ['Household and commercial trash', 'Furniture and bulky items', 'Brush and yard waste', 'Construction and demolition debris', 'Appliances, once refrigerant is removed by a certified technician', 'Tires only after they are cut or shredded'],
  landfill4: ['Brush, limbs and leaves', 'Construction and demolition debris', 'Rubbish such as old furniture or carpet, if the site allows it', 'Concrete, wood and roofing'],
  transfer: ['Household trash', 'Bulky items such as furniture, if the site allows it', 'Brush and yard waste at many sites', 'Small loads of construction debris at many sites'],
};

const TX = {
  abbr: 'TX', name: 'Texas', slug: 'texas', reg: 'TCEQ', atKey: 'tceq:at',
  list: ['TCEQ municipal solid waste facility list', TCEQ_PAGE],
  types: {
    '1': { takes: 'Household and commercial trash', label: 'Municipal solid waste landfill', short: 'Type I landfill',
      what: 'a Type I landfill, the standard Texas landfill for municipal solid waste. It is built to take ordinary household and commercial trash.' },
    '1AE': { takes: 'Household and commercial trash; small site in a dry area', label: 'Small arid-exempt landfill', short: 'Type I AE landfill',
      what: 'a Type I AE landfill: it takes the same household and commercial trash as a Type I landfill, but it is a small site in a dry area. Texas rules cap these units at under 20 tons a day on average, and the community must have no practical alternative.' },
    '4': { takes: 'Brush, construction and demolition debris, rubbish only', label: 'Construction and brush landfill', short: 'Type IV landfill', cd: true,
      what: 'a Type IV landfill. Texas rules let it take only brush, construction or demolition debris, and rubbish. It may not take household garbage or anything that rots, such as food waste.' },
    '4AE': { takes: 'Brush and construction debris only; small site in a dry area', label: 'Small arid-exempt construction landfill', short: 'Type IV AE landfill', cd: true,
      what: 'a Type IV AE landfill: it takes only brush, construction or demolition debris and rubbish, like a Type IV site, but it is a small unit in a dry area, capped at under 20 tons a day on average.' },
    '5TS': { takes: 'Trash unloaded and hauled on to a landfill', label: 'Transfer station', short: 'Transfer station (Type V)',
      what: 'a transfer station. Trucks and the public unload trash here, and it is loaded into larger trailers and hauled to a landfill. It is a Type V processing facility under Texas rules, not a place where waste is buried.' },
    '5LV': { takes: 'Smaller transfer station; trash hauled on to a landfill', label: 'Low-volume transfer station', short: 'Low-volume transfer station',
      what: 'a low-volume transfer station. It works like a transfer station, collecting trash to haul to a landfill, but it handles a smaller daily amount and is authorized by a notice to TCEQ rather than a full permit.' },
    '5CC': { takes: 'Residents drop off household trash and bulky items', label: 'Citizens’ collection station', short: 'Citizens’ collection station',
      what: 'a citizens’ collection station: a drop-off site, usually run by a county or city, where residents bring household trash and bulky items in their own vehicles. The waste is then hauled to a landfill.' },
  },
  permit: (f) => `MSW ${f.auth_id}`,
  permitLine: (f) => `TCEQ MSW ${f.auth_id}`,
  typesNote: () => `Texas sorts these sites by type in its rules on municipal solid waste (30 TAC §330.5). The type tells you what a site is allowed to take.`,
  never: ['Car and truck batteries (lead-acid)', 'Used motor oil and oil filters', 'Whole tires', 'Liquids, paint and solvents in bulk', 'Hazardous waste and PCBs', 'Radioactive material'],
  neverNote: 'The banned list comes from 30 TAC §330.15. Tires can go to a landfill only after they are cut or shredded, and fridges and air conditioners need their refrigerant removed first.',
  banQa: 'Not whole tires or lead-acid batteries. Texas rules bar both from landfills, along with used motor oil and oil filters. Many tire shops and auto parts stores take them back.',
  elsewhere: [
    ['Paint, pesticides, pool chemicals, cleaners', `Your county or city household hazardous waste program: a drop-off site, home pickup or a yearly collection day. TCEQ keeps a ${a(HHW_PDF, 'list of programs by county')}. Some need a voucher or charge a fee.`],
    ['Used motor oil and oil filters', `A used oil collection center. TCEQ says these may take oil from do-it-yourselfers in amounts under five gallons; many auto parts stores are collection centers. Call first. ${a(OIL_PAGE, 'TCEQ used oil program')}.`],
    ['Car and truck batteries', `Any store that sells lead-acid batteries. Texas law makes it take back one to three used batteries from a customer (${a(BATT_LAW, 'Health and Safety Code §361.452')}).`],
    ['Whole tires', `A landfill that takes tires (usually for a fee; call first), a city or county bulky trash day, or a registered scrap tire handler. ${a(TIRE_PAGE, 'TCEQ tire disposal guide')}.`],
    ['Computers and laptops', `Free through the maker’s take-back program. TCEQ lists the brands under the ${a(PC_PAGE, 'Texas Recycles Computers program')}.`],
    ['TVs', `A TV maker’s recycling program, an electronics recycler, or a household hazardous waste program that takes TVs. TCEQ lists maker programs on its ${a(TV_PAGE, 'TV recycling page')}; ask about any fee.`],
  ],
  hhwNote: (county) => `To find the program for ${esc(county)} County, search the county name in TCEQ’s ${a(HHW_PDF, 'household hazardous waste contacts')}. If it is not listed, TCEQ suggests calling your city, county or regional council of governments (${a(HHW_PAGE, 'TCEQ')}).`,
  cover: 'Texas law requires loose loads to be covered or tied down (Transportation Code §725.021), and many sites charge extra for uncovered loads.',
  tz: (county) => (/^(el paso|hudspeth)$/i.test(String(county).trim()) ? 'America/Denver' : 'America/Chicago'),
  sources: `<li>Site types: ${a(RULES_330_5, '30 TAC §330.5')}. Banned items: ${a(RULES_330_15, '30 TAC §330.15')}.</li><li>Where to take banned items: ${a(HHW_PAGE, 'TCEQ household hazardous waste')}, ${a(OIL_PAGE, 'TCEQ used oil')}, ${a(TIRE_PAGE, 'TCEQ tires')}, ${a(PC_PAGE, 'TCEQ computer recycling')}, ${a(TV_PAGE, 'TCEQ TV recycling')}, ${a(BATT_LAW, 'Health and Safety Code §361.452')}.</li>`,
  hubTypes: `Site types: ${a(RULES_330_5, '30 TAC §330.5')}.`,
  hubQa: (list, counts, types, date) => [
    ['How many landfills are open in Texas?', `The TCEQ list of ${date} shows ${list.length} active, permitted landfills: ${Object.entries(counts).map(([k, v]) => `${v} ${types[k].short}`).join(', ')}.`],
    ['What is the difference between a Type I and a Type IV landfill?', 'A Type I landfill takes household and commercial trash. A Type IV landfill takes only brush, construction or demolition debris and rubbish, never household garbage.'],
    ['What can I never take to a Texas landfill?', 'Lead-acid batteries, used motor oil and oil filters, whole tires, bulk liquids and hazardous waste are banned under 30 TAC §330.15.'],
  ],
  accepts: (f, t) => (f.kind === 'landfill' ? (t.cd ? ACC.landfill4 : ACC.landfill1) : ACC.transfer),
};

// ---------- Maryland and Arizona (from statefacts.js) ----------
function fromFacts(F, o) {
  const banned = F.banned.map((b) => `${a(b.url, b.cite)}`).join('; ');
  return {
    ...o,
    name: F.state,
    never: [...F.banned.map((b) => b.item), ...o.neverExtra],
    neverNote: `${F.banned.map((b) => esc(b.rule)).join(' ')} Sources: ${banned}.`,
    neverIsHtml: true,
    elsewhere: F.elsewhere.map((e) => [e.item, `${esc(e.text)} ${a(e.url, 'Official page')}.`]),
    cover: `${esc(F.loadCover.summary)} (${a(F.loadCover.url, F.loadCover.cite)})`,
    coverIsHtml: true,
    tz: () => F.timeZone.tz,
    tzNote: F.timeZone.note,
    sources: `<li>Site types and rules: ${F.sources.slice(0, 12).map(([n, u]) => a(u, n)).join(', ')}.</li>`,
    regulator: F.regulator,
  };
}

const lc = (x) => x.charAt(0).toLowerCase() + x.slice(1);
const MD_TYPES = {
  ML: { label: 'Municipal landfill', short: 'Municipal landfill', takes: FACTS.MD.types[0].takes, what: 'a municipal landfill under Maryland rules: ' + lc(FACTS.MD.types[0].what) },
  RL: { label: 'Rubble landfill', short: 'Rubble landfill', cd: true, takes: FACTS.MD.types[1].takes, what: 'a rubble landfill under state rules: ' + lc(FACTS.MD.types[1].what) },
  TS: { label: 'Transfer station', short: 'Transfer station', takes: FACTS.MD.types[2].takes, what: 'a transfer station under state rules: ' + lc(FACTS.MD.types[2].what) },
  PFTS: { label: 'Processing facility and transfer station', short: 'Processing and transfer site', takes: FACTS.MD.types[4].takes, what: 'a processing facility and transfer station under state rules: ' + lc(FACTS.MD.types[4].what) },
};
const MD = fromFacts(FACTS.MD, {
  abbr: 'MD', slug: 'maryland', reg: 'MDE', atKey: 'md:at',
  list: ['MDE Solid Waste Program permits (Maryland Open Data)', 'https://opendata.maryland.gov/Energy-and-Environment/MDE-LMA-Solid-Waste-Program-Permits/tguj-2rn7'],
  types: MD_TYPES,
  permit: (f) => (f.rn ? `MDE permit ${f.rn}` : `MDE AI ${f.auth_id}`),
  permitLine: (f) => (f.rn ? `MDE refuse disposal permit ${f.rn}` : `MDE AI ${f.auth_id}`),
  typesNote: () => `Maryland issues refuse disposal permits by facility type, defined in COMAR 26.04.07.02. The type tells you what a site is allowed to take.`,
  neverExtra: ['Car batteries, used oil, paint and chemicals: use the drop-off options below'],
  banQa: 'Not scrap tires: Maryland law bars them from landfills. Car batteries and used oil also belong at a county household hazardous waste program or a used oil site, not in the trash.',
  hhwNote: (county) => `To find the program for ${esc(county)} County, look up the county in MDE’s ${a(FACTS.MD.hhwLookup.url, 'chart of local household hazardous waste programs')}.`,
  hubTypes: `Site types: ${a('https://regs.maryland.gov/us/md/exec/comar/26.04.07.02', 'COMAR 26.04.07.02')}.`,
  hubQa: (list, counts, types, date) => [
    ['How many landfills are open in Maryland?', `The MDE permit list of ${date} shows ${list.length} landfills with an active refuse disposal permit: ${Object.entries(counts).map(([k, v]) => `${v} ${types[k].short.toLowerCase()}s`).join(', ')}.`],
    ['What is a rubble landfill?', 'A landfill limited to construction and demolition debris and land clearing debris. It may not take household trash.'],
    ['What can I never take to a Maryland landfill?', 'Scrap tires, and truckloads of separately collected yard waste or food waste unless the site recycles them. Car batteries, oil and paint go to county household hazardous waste programs.'],
  ],
  accepts: (f, t) => (f.kind === 'landfill' ? (t.cd ? ACC.landfill4 : ['Household and commercial trash', 'Furniture and bulky items', 'Construction and demolition debris', 'Appliances, once refrigerant is removed', 'Recyclables and yard waste at the drop-off area, at many county sites']) : ACC.transfer),
});

const AZ_TYPES = {
  LDF: { label: 'Municipal solid waste landfill', short: 'MSW landfill', takes: FACTS.AZ.types[0].takes, what: 'a municipal solid waste landfill under state rules: ' + lc(FACTS.AZ.types[0].what) },
  TS: { label: 'Solid waste transfer station', short: 'Transfer station', takes: FACTS.AZ.types[1].takes, what: 'a solid waste transfer station under state rules: ' + lc(FACTS.AZ.types[1].what) },
};
const AZ = fromFacts(FACTS.AZ, {
  abbr: 'AZ', slug: 'arizona', reg: 'ADEQ', atKey: 'az:at',
  list: ['ADEQ solid waste facility maps (landfills and transfer stations)', 'https://azdeq.gov/landfills'],
  types: AZ_TYPES,
  permit: (f) => `ADEQ ${f.auth_id}`,
  permitLine: (f) => `ADEQ facility ${f.auth_id}`,
  typesNote: () => `Arizona defines these sites in A.R.S. § 49-701, and ADEQ approves a facility plan for each landfill. The type tells you what a site is allowed to take.`,
  neverExtra: ['Paint, pool chemicals and other household hazardous waste: use a local collection day'],
  banQa: 'No. Arizona law bars lead-acid batteries (A.R.S. § 44-1322) and waste tires (A.R.S. § 44-1304) from landfills. Battery sellers and each county’s waste tire site take them.',
  hhwNote: () => `ADEQ does not keep a statewide list of household hazardous waste programs. Check your city or county solid waste department for collection days (${a(FACTS.AZ.hhwLookup.url, 'ADEQ')}).`,
  hubTypes: `Site types: ${a('https://www.azleg.gov/ars/49/00701.htm', 'A.R.S. § 49-701')}.`,
  hubQa: (list, counts, types, date) => [
    ['How many landfills are open in Arizona?', `ADEQ’s map of active municipal solid waste landfills, read ${date}, shows ${list.length} sites.`],
    ['Does Arizona change its clocks?', 'No. Arizona stays on Mountain Standard Time all year (A.R.S. § 1-242). The Navajo Nation is the exception.'],
    ['What can I never take to an Arizona landfill?', 'Lead-acid batteries and waste tires are banned by state law. Used oil may not be dumped and goes to a do-it-yourself collection center.'],
  ],
  accepts: (f) => (f.kind === 'landfill' ? ['Household trash', 'Furniture and bulky items', 'Brush and yard waste, at many sites', 'Construction and demolition debris, at many sites', 'Appliances, once refrigerant is removed'] : ACC.transfer),
});

export const STATES = { TX, MD, AZ };
export const STATE_ORDER = ['TX', 'MD', 'AZ'];
export const tzLabel = (tz) => ({ 'America/Chicago': 'Central time', 'America/Denver': 'Mountain time', 'America/New_York': 'Eastern time', 'America/Phoenix': 'Arizona time, no daylight saving' }[tz] || tz);
