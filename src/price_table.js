// Price comparison on /dump-prices/. One entry per site whose fees we have checked and can compare.
// Every dollar amount written here must also appear in that site's fee lines in curated.js: checkRows() stops the build
// if it does not, so a changed fee cannot stay behind here. Loads worked out from a rate are computed by code, never typed.
//   st/place/path/type   where it is; type L = landfill, T = transfer station
//   res        what residents pay per ton or per load, null when there is no separate resident deal
//   resFree    true when residents get at least some loads free
//   ton        standard rate per ton: what you pay once no free or discounted load applies; null = not posted
//   tonNote    fees on top of the rate, or the size of load it starts at
//   min        minimum charge in dollars; null = the operator posts none
//   minText    used instead of min when the minimum is not one plain amount
//   who        who can use the site or who pays the standard rate
//   load       500 lb household pickup load: [residents, everyone else, how we got there]. Each price is one of
//              text, a [rate, minimum] pair that code turns into dollars, or null (not posted, or not accepted)
import { CURATED } from './curated.js';

const NP = 'Not posted';
export const PRICE_ROWS = [
  { id: 'tx-358b', st: 'TX', place: 'Arlington', path: '/landfills/texas/arlington-landfill/', type: 'L', res: '$41.00 for trailers 8 ft or longer; $21.00 a load for a car or pickup', resFree: true, ton: null, min: null, minText: '1 ton for trailers', who: 'The city posts resident rates only',
    load: ['3 free visits a year, then $21.00', NP, 'Flat price per car or pickup load'] },
  { id: 'tx-73a', st: 'TX', place: 'Amarillo', path: '/landfills/texas/amarillo-landfill/', type: 'L', res: 'Free for normal household waste', resFree: true, ton: 49, min: 5, who: 'Non-residents, businesses, landlords and construction debris',
    load: ['Free', [49, 5], 'By weight. If the load is not weighed, the city charges by volume, from $20.90'] },
  { id: 'tx-1273a', st: 'TX', place: 'Brownsville', path: '/landfills/texas/brownsville-landfill/', type: 'L', res: '$32.45 inside the city; free with a PUB trash account', resFree: true, ton: 45.43, tonNote: 'for loads of 2,000 lb and up', min: null, minText: 'Flat prices under 2,000 lb', who: 'Loads from outside the city',
    load: ['Free with a PUB statement, otherwise $16.22', '$27.04', 'Flat price for 301 to 1,000 lb'] },
  { id: 'tx-62', st: 'TX', place: 'Dallas', path: '/landfills/texas/mccommas-bluff-landfill/', type: 'L', res: 'Free with proof of a Dallas address', resFree: true, ton: 45.78, tonNote: 'plus a $2.00 per ton environmental fee, and $2.00 per ton more on single loads paid by cash, check or card', min: null, who: 'Commercial gate rate',
    load: ['Free', NP, 'The city posts no minimum charge, so we do not work out a small paid load'] },
  { id: 'tx-1590b', st: 'TX', place: 'Denton', path: '/landfills/texas/denton-landfill/', type: 'L', res: '$45.50', ton: 49.5, min: 26.5, who: 'Customers from outside Denton',
    load: [[45.5, 26.5], [49.5, 26.5], 'The minimum charge is more than the weight would cost'] },
  { id: 'tx-956c', st: 'TX', place: 'Edinburg', path: '/landfills/texas/city-of-edinburg-landfill/', type: 'L', res: 'Free with ID and a utility bill', resFree: true, ton: 35, tonNote: 'or $11.67 per cubic yard', min: 25, who: 'Haulers from outside the city; businesses inside it pay $25.00',
    load: ['Free', [35, 25], 'The minimum charge is more than the weight would cost'] },
  { id: 'tx-1405b', st: 'TX', place: 'Hutto (Williamson County)', path: '/landfills/texas/hutto-landfill/', type: 'L', res: null, ton: 52.9, tonNote: 'plus fees', min: null, minText: '$45.00 a load for cars and pickups', who: 'Commercial and trailered loads. Rates in effect since August 2024',
    load: ['$45.00 plus fees', '$45.00 plus fees', 'Flat price for a car, SUV or pickup with no trailer'] },
  { id: 'tx-1394b', st: 'TX', place: 'Irving', path: '/landfills/texas/hunter-ferrell-landfill/', type: 'L', res: 'Free under 150 lb', resFree: true, ton: 52, tonNote: 'charged at $13 per 500 lb', min: null, who: 'Irving residents and Irving waste only',
    load: ['$13', 'Not accepted', 'One 500 lb step'] },
  { id: 'tx-1506b', st: 'TX', place: 'Kerrville', path: '/landfills/texas/kerrville-landfill/', type: 'L', res: null, ton: 99.93, min: 28.57, who: 'Anyone',
    load: [[99.93, 28.57], [99.93, 28.57], 'The minimum charge is more than the weight would cost'] },
  { id: 'tx-40209', st: 'TX', place: 'Killeen', path: '/transfer-stations/texas/killeen-transfer-station/', type: 'T', res: '$80.00 plus tax, after 500 lb free each month', resFree: true, ton: 137.6, tonNote: 'plus tax', min: null, minText: '$6.88 per 100 lb ($4.00 for city customers)', who: 'Anyone without a city trash account',
    load: ['Free, once a month', [137.6, 6.88], 'By weight, before tax'] },
  { id: 'tx-2252', st: 'TX', place: 'Lubbock', path: '/landfills/texas/west-texas-regional-disposal-landfill/', type: 'L', res: null, ton: 40.94, tonNote: 'including the state fee', min: null, who: 'Anyone. A deposit is taken on every load',
    load: [NP, NP, 'The city posts no minimum charge, so we do not work out a small load'] },
  { id: 'tx-2294', st: 'TX', place: 'Melissa (NTMWD)', path: '/landfills/texas/ntmwd-121-regional-disposal-facility/', type: 'L', res: 'Free twice a month for Allen, Frisco, McKinney, Melissa, Plano and Richardson', resFree: true, ton: 52, min: 52, who: 'Everyone else',
    load: ['Free, twice a month', [52, 52], 'The minimum charge is one full ton'] },
  { id: 'tx-2400', st: 'TX', place: 'Waco (landfill)', path: '/landfills/texas/waco-landfill/', type: 'L', res: '$52.00 for McLennan County; four free loads a year for Waco trash customers', resFree: true, ton: 75, min: 20, who: 'Anyone from outside McLennan County',
    load: [[52, 20], [75, 20], 'The minimum charge is more than the weight would cost. Waco trash customers get four free loads a year'] },
  { id: 'tx-40338', st: 'TX', place: 'Waco (transfer station)', path: '/transfer-stations/texas/waco-transfer-station-facility/', type: 'T', res: 'Four free loads a year for Waco trash customers', resFree: true, ton: 72, min: 20, who: 'Anyone',
    load: [[72, 20], [72, 20], 'The minimum charge is more than the weight would cost. Waco trash customers get four free loads a year'] },

  { id: 'tx-1562a', st: 'TX', place: 'Brownwood', path: '/landfills/texas/regional-landfill-of-brownwood/', type: 'L', res: '$44 per ton, $11.00 minimum, inside the city', ton: 54, min: 13.5, who: 'Everyone outside the Brownwood city limits',
    load: ['$5.00 at the recycling center', [54, 13.5], 'By weight at the landfill. The recycling center next door takes a pickup load for a flat price, $13.50 for people outside the city'] },
  { id: 'tx-2123', st: 'TX', place: 'Creedmoor, near Austin', path: '/landfills/texas/texas-disposal-systems-landfill/', type: 'L', res: null, ton: 60, tonNote: 'plus fees, 2 ton minimum', min: 66, who: 'Anyone. The $66.00 minimum is for general public cars, SUVs and pickups',
    load: ['$66.00 plus fees', '$66.00 plus fees', 'Minimum for up to 5.5 cubic yards. A $16.00 environmental charge and percentage fees are added'] },
  { id: 'tx-40331', st: 'TX', place: 'Georgetown', path: '/transfer-stations/texas/georgetown-transfer-station/', type: 'T', res: null, ton: null, min: null, minText: '$24.00 per car, $33.00 per pickup', who: 'Priced by the vehicle, plus sales tax',
    load: ['$33.00', '$33.00', 'Flat price for a pickup of any size, before tax'] },
  { id: 'md-19044', st: 'MD', place: 'Anne Arundel County', path: '/landfills/maryland/millersville-landfill/', type: 'L', res: 'Free for household trash', resFree: true, ton: 100, min: null, who: 'Businesses, large trucks and some trailers. County waste only',
    load: ['Free', 'Not accepted', 'County residents and businesses only'] },
  { id: 'md-10414', st: 'MD', place: 'Baltimore County', path: '/landfills/maryland/eastern-sanitary-landfill-solid-waste-management-facility/', type: 'L', res: 'Free, 10 visits a year across three county sites', resFree: true, ton: 125, tonNote: 'prorated by weight', min: null, who: 'Residents after the 10th visit. The commercial rate is not posted online',
    load: ['10 free visits a year', 'Not accepted', 'The drop-off centers are for county residents. Later visits are $125 per ton, prorated'] },
  { id: 'md-9442', st: 'MD', place: 'Carroll County', path: '/landfills/maryland/carroll-county-northern-landfill/', type: 'L', res: '$8.00 for a car load under 200 lb', ton: 70, min: 8, who: 'County residents only. Bulky items are $75.00 and construction debris is $85.00',
    load: [[70, 8], 'Not accepted', 'By weight, for household trash'] },
  { id: 'md-9467', st: 'MD', place: 'Charles County', path: '/landfills/maryland/charles-county-landfill/', type: 'L', res: '$5.00 per car load, $15.00 per pickup load', ton: 118, min: 15, who: 'Commercial loads and residents with trailers. County waste only',
    load: ['$15.00', 'Not accepted', 'Flat price for a resident’s pickup'] },
  { id: 'md-36583', st: 'MD', place: 'Harford County', path: '/landfills/maryland/harford-waste-disposal-center-expansion/', type: 'L', res: '$8 per car visit, $11 per pickup visit', ton: 117, min: 11, who: 'Loads that go over the scale',
    load: ['$11', NP, 'Flat price per visit. The county does not post a separate rate for non-residents'] },
  { id: 'md-1357', st: 'MD', place: 'Howard County', path: '/landfills/maryland/alpha-ridge-landfill/', type: 'L', res: 'Free up to 2 tons a year', resFree: true, ton: 106, min: null, who: 'Businesses, and residents past 2 tons. County only',
    load: ['Free', 'Not accepted', 'Counts toward the 2 free tons each July to June'] },
  { id: 'md-643', st: 'MD', place: 'Prince George’s County', path: '/landfills/maryland/prince-georges-county-landfill/', type: 'L', res: 'Free in a car, SUV, van or smaller pickup', resFree: true, ton: 90, min: 10, who: 'Trailers, larger pickups and commercial loads. County only',
    load: ['Free', 'Not accepted', 'Pickups under 3/4 ton'] },
  { id: 'md-11369', st: 'MD', place: 'Talbot County (Easton)', path: '/landfills/maryland/midshore-i-regional-solid-waste-facility/', type: 'T', res: 'Up to 7 bags of household trash a day at the drop-off', ton: 85.5, min: null, who: 'Loads that go over the scale',
    load: [NP, NP, 'The operator posts no minimum charge, so we do not work out a small load'] },
  { id: 'md-63591', st: 'MD', place: 'Caroline County (Ridgely)', path: '/landfills/maryland/midshore-ii-regional-solid-waste-facility/', type: 'L', res: null, ton: 74.5, min: 10, who: 'Anyone',
    load: [[74.5, 10], [74.5, 10], 'By weight'] },
  { id: 'md-29763', st: 'MD', place: 'Wicomico County', path: '/landfills/maryland/newland-park-municipal-landfill/', type: 'L', res: null, ton: 88, min: 10, who: 'Anyone. Waste from outside the county pays a 20% surcharge',
    load: [[88, 10], [88 * 1.2, 10], 'By weight. The second price adds the 20% out-of-county surcharge'] },

  { id: 'az-casa-grande', st: 'AZ', place: 'Casa Grande', path: '/landfills/arizona/casa-grande-landfill/', type: 'L', res: '$38.50 over 2,000 lb', ton: 63.25, tonNote: 'over 2,000 lb, plus a $0.58 ADEQ fee', min: null, minText: '$10.00 for city trash customers', who: 'County customers and commercial haulers',
    load: ['$10.00 to $22.00', '$27.50', 'The fee schedule lists a $10.00 minimum for city trash customers and $22.00 for city loads under 2,000 lb. Ask which one applies'] },
  { id: 'az-chandler-rswcc', st: 'AZ', place: 'Chandler', path: '/transfer-stations/arizona/chandler-solid-waste-transfer-station/', type: 'T', res: 'Free up to 400 lb, four visits a year', resFree: true, ton: 70, tonNote: 'on the weight over 400 lb', min: null, minText: '$14 for extra visits', who: 'City residents only',
    load: ['Free for the first 400 lb', 'Not accepted', 'Weight over 400 lb is charged at $70 per ton. Extra visits after the first four are $14'] },
  { id: 'md-19252', st: 'MD', place: 'Garrett County', path: '/landfills/maryland/garrett-county-solid-waste-disposal-and-recycling-facility/', type: 'L', res: null, ton: 62.5, min: 5, who: 'Residents, visitors and businesses, for waste from the county',
    load: [[62.5, 5], [62.5, 5], 'By weight'] },
  { id: 'md-64603', st: 'MD', place: 'St. Mary’s County', path: '/transfer-stations/maryland/st-andrews-landfill/', type: 'T', res: '$10.00 per standard pickup load', ton: 95, tonNote: 'over a pickup load', min: 10, who: 'County residents with a free permit sticker. No commercial haulers',
    load: ['$10.00', 'Not accepted', 'Flat price for about a quarter ton'] },
  { id: 'md-19217', st: 'MD', place: 'Worcester County', path: '/landfills/maryland/worcester-county-central-landfill-facility/', type: 'L', res: null, ton: 80, min: null, who: 'Residents and businesses. Business vehicles need a permit',
    load: [NP, NP, 'The county posts no minimum charge, so we do not work out a small load'] },
  { id: 'az-russell-gulch', st: 'AZ', place: 'Globe', path: '/landfills/arizona/russell-gulch-landfill/', type: 'L', res: '$1 for the first 1,000 lb on the second Saturday of the month', ton: 62.51, tonNote: 'for household trash; mixed waste is $71.12', min: 7.5, who: 'Anyone, on every other day',
    load: [[62.51, 7.5], [62.51, 7.5], 'By weight, for household trash'] },
  { id: 'az-huachuca-city', st: 'AZ', place: 'Huachuca City', path: '/landfills/arizona/huachuca-city-landfill/', type: 'L', res: null, ton: 61, tonNote: 'over 340 lb', min: 10, who: 'Anyone. The business minimum is $10.35',
    load: [[61, 10], [61, 10], 'By weight'] },
  { id: 'az-cerbat', st: 'AZ', place: 'Kingman', path: '/landfills/arizona/cerbat-landfill/', type: 'L', res: null, ton: 54.41, tonNote: '2027 rate; $42.45 in 2026', min: 12, who: 'Anyone',
    load: [[54.41, 12], [54.41, 12], 'By weight, at the 2027 rate'] },
  { id: 'az-mohave-valley', st: 'AZ', place: 'Mohave Valley', path: '/landfills/arizona/mohave-valley-landfill/', type: 'L', res: null, ton: 54.41, tonNote: '2027 rate; $43.10 in 2026', min: 16, who: 'Anyone, including people from Nevada and California',
    load: [[54.41, 16], [54.41, 16], 'The minimum charge is more than the weight would cost, at the 2027 rate'] },
  { id: 'az-buckhead-mesa', st: 'AZ', place: 'Payson', path: '/landfills/arizona/buckhead-mesa-landfill/', type: 'L', res: '$1 for the first 1,000 lb on the second Saturday of the month', ton: 62.51, tonNote: 'for household trash; mixed waste is $71.12', min: 7.5, who: 'Anyone, on every other day',
    load: [[62.51, 7.5], [62.51, 7.5], 'By weight, for household trash'] },
  { id: 'az-cinder-lake', st: 'AZ', place: 'Flagstaff', path: '/landfills/arizona/cinder-lake-landfill/', type: 'L', res: 'Free under 1 ton with city trash service', resFree: true, ton: 46.08, tonNote: 'over 1 ton', min: null, minText: '$20 per pickup load under 1 ton', who: 'Coconino County and commercial loads. Waste from outside the county pays $89.52',
    load: ['Free', '$20', 'Flat price per pickup load for county residents. Out-of-county waste is charged by the ton'] },
  { id: 'az-glendale', st: 'AZ', place: 'Glendale', path: '/landfills/arizona/glendale-landfill/', type: 'L', res: 'One free load a month up to 2,000 lb, then $15.79', resFree: true, ton: 55.58, tonNote: '2026 rate; rises to $57.58 on January 1, 2027', min: 50.58, who: 'Everyone without city trash service',
    load: ['Free, once a month', [55.58, 50.58], 'The 2026 minimum transaction'] },
  { id: 'az-phx-27th', st: 'AZ', place: 'Phoenix (27th Avenue)', path: '/transfer-stations/arizona/phoenix-27th-ave-transfer-station/', type: 'T', res: 'First ton free each month', resFree: true, ton: 55, min: 40, who: 'Non-residents, businesses, and residents past one ton',
    load: ['Free', [55, 40], 'The minimum charge is more than the weight would cost'] },
  { id: 'az-phx-north-gateway', st: 'AZ', place: 'Phoenix (North Gateway)', path: '/transfer-stations/arizona/phoenix-north-gateway-transfer-station/', type: 'T', res: 'First ton free each month', resFree: true, ton: 55, min: 40, who: 'Non-residents, businesses, and residents past one ton',
    load: ['Free', [55, 40], 'The minimum charge is more than the weight would cost'] },
  { id: 'az-prescott-ts', st: 'AZ', place: 'Prescott', path: '/transfer-stations/arizona/prescott-transfer-station/', type: 'T', res: null, ton: 125, min: 20, who: 'Anyone',
    load: [[125, 20], [125, 20], 'By weight'] },
  { id: 'az-los-reales', st: 'AZ', place: 'Tucson', path: '/landfills/arizona/los-reales-landfill/', type: 'L', res: null, ton: 38, tonNote: 'over 2,000 lb, plus $2.00 per load', min: null, minText: '$18.00 a load under 2,000 lb', who: 'Anyone with a covered load',
    load: ['$18.00 plus a $2.00 fee', '$18.00 plus a $2.00 fee', 'Flat price for a covered load under 2,000 lb. Uncovered loads pay $10.00 more'] },
];

export const usd = (n) => '$' + (Math.round(n * 100 + 1e-6) / 100).toFixed(2);
// A quarter ton at the posted rate, or the minimum charge if that is higher.
export const loadPrice = (v) => (Array.isArray(v) ? usd(Math.max(v[0] / 4, v[1])) : v);
export const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

const amounts = (t) => [...String(t).matchAll(/\$\s?([\d,]+(?:\.\d+)?)/g)].map((m) => Number(m[1].replace(/,/g, '')));
export function checkRows() {
  for (const r of PRICE_ROWS) {
    const c = CURATED[r.id];
    if (!c) throw new Error('price_table: no curated entry for ' + r.id);
    if ((c.blocking || []).length || c.closed) throw new Error('price_table: not confirmed or closed: ' + r.id);
    if (!(c.sources || []).length || !c.checked) throw new Error('price_table: no source or date: ' + r.id);
    const known = new Set(amounts([...c.fees.flat(), c.feesNote].join(' ')));
    const used = [r.ton, r.min, ...amounts([r.res, r.tonNote, r.minText, r.who, ...r.load.filter((x) => typeof x === 'string')].join(' '))].filter((x) => x != null);
    for (const n of used) if (!known.has(n)) throw new Error(`price_table: $${n} is not in the checked fees of ${r.id}`);
    for (const l of r.load) if (Array.isArray(l) && !known.has(l[0]) && l[0] !== r.ton * 1.2) throw new Error(`price_table: load rate ${l[0]} of ${r.id}`);
    for (const l of r.load) if (Array.isArray(l) && !known.has(l[1])) throw new Error(`price_table: load minimum ${l[1]} of ${r.id}`);
  }
}
