// /dumpster-rental/ hub, five size pages (10, 15, 20, 30 and 40 yards) and the concrete dumpster page.
// Size, price and permit facts were read on the company, city and EPA pages in SOURCES on 2026-12-29. Weights are our own math
// from the EPA's pounds-per-cubic-yard table. DumpSlip does not rent dumpsters, and the pages say so.
const UPDATED = '2026-12-30';
const HUB = '/dumpster-rental/';
const S = {
  rep: ['Republic Services: residential dumpster rental and sizes', 'https://www.republicservices.com/residents/dumpster-rental'],
  wm: ['WM: temporary roll-off quick guide (PDF)', 'https://www.wm.com/content/dam/wm/assets/dumpster-rental/index-pages/tro-quick-guide.pdf'],
  wm40: ['WM: 40 yard dumpster, fees and prohibited items', 'https://www.wm.com/us/en/products/trash-40-yard'],
  wc: ['Waste Connections: dumpster sizes', 'https://www.wasteconnections.com/dumpster-sizes'],
  dc: ['Dumpsters.com: roll-off dumpster prices', 'https://www.dumpsters.com/pricing/roll-off-dumpster-prices'],
  dcs: (n) => [`Dumpsters.com: ${n} yard dumpster`, `https://www.dumpsters.com/sizes/${n}-yard-dumpster`],
  dcc: ['Dumpsters.com: concrete disposal', 'https://www.dumpsters.com/concrete-disposal'],
  epa: ['US EPA: Volume-to-Weight Conversion Factors, April 2016 (PDF)', 'https://www.epa.gov/sites/default/files/2016-04/documents/volume_to_weight_conversion_factors_memorandum_04192016_508fnl.pdf'],
  edi: ['City of Edinburg, TX: roll-off dumpster rental', 'https://www.cityofedinburg.com/departments/solid_waste_management/roll_off_dumpster_rental.php'],
  eva: ['City of Evanston, IL: roll-off services', 'https://www.cityofevanston.org/departments/public_works/services/waste_services/roll_off_services.php'],
  nola: ['City of New Orleans: dumpster and storage permit', 'https://nola.gov/dumpster-storage-permit/'],
  jeff: ['Jefferson County, CO: right-of-way permit for dumpsters', 'https://www.jeffco.us/4351'],
  hou: ['Houston Permitting Center: dumpster permit', 'https://www.houstonpermittingcenter.org/swm1001'],
  pas: ['City of Pasadena, TX: roll-off containers for construction projects', 'https://www.pasadenatx.gov/926/Frontier-Waste-Solutions-Information'],
};
// Inside or outside measurements as each company posts them: length x width x height.
const DIMS = {
  10: [['Republic Services', '12’8” x 8’3” x 4’4”', '4 pickup loads'], ['WM', '15’ x 8’ x 2’', '4 pickup loads'], ['Waste Connections', '14’ x 7’6” x 3’6”', '4 pickup loads'], ['Dumpsters.com', '14’ x 7’6” x 3’6”', '3 pickup loads']],
  15: [['Republic Services', '15’ x 7’8” x 5’1”', '6 pickup loads'], ['WM', '10’ x 7’11” x 4’7”', '6 pickup loads'], ['Waste Connections', '16’ x 7’6” x 4’6”', '6 pickup loads'], ['Dumpsters.com', '16’ x 7’6” x 4’6”', '4 to 5 pickup loads']],
  20: [['Republic Services', '22’9” x 8’3” x 4’4”', '8 pickup loads'], ['WM', '21’11” x 7’ x 3’6”', '8 pickup loads'], ['Dumpsters.com', '22’ x 7’6” x 4’6”', '6 pickup loads']],
  30: [['Republic Services', '23’1” x 8’3” x 6’1”', '12 pickup loads'], ['WM', '22’ x 8’ x 5’', '14 pickup loads'], ['Waste Connections', '22’ x 8’ x 6’', '14 pickup loads'], ['Dumpsters.com', '22’ x 7’6” x 6’', '9 pickup loads']],
  40: [['Republic Services', '23’1” x 8’3” x 7’9”', '16 pickup loads'], ['WM', '21’11” x 7’ x 7’', '16 pickup loads'], ['Waste Connections', '22’ x 8’ x 8’', '16 pickup loads'], ['Dumpsters.com', '22’ x 7’6” x 8’', '12 pickup loads']],
};
const PRICE = { 10: [329, 1307, 586], 15: [306, 1334, 609], 20: [374, 1362, 679], 30: [450, 1460, 809], 40: [516, 1613, 906] };
const TONS = { 10: '1 to 3', 15: '1 to 2', 20: '2 to 3', 30: '2 to 4', 40: '4 to 5' };
const BAGS = { 10: 60, 15: 90, 20: 120, 30: 180, 40: 240 };
const EPA = { concrete: 860, asphalt: 773, shingles: 731, drywall: 467, lumber: 169, dirt: 929, gravel: 999, brush: 127, trash: 300 };
const NAMES = { trash: 'Mixed household trash, loose', lumber: 'Lumber', brush: 'Branches', drywall: 'Drywall', shingles: 'Asphalt shingles', asphalt: 'Asphalt paving', concrete: 'Broken concrete', dirt: 'Dirt and sand', gravel: 'Rock and gravel' };
// The EPA weights are for loose debris with air gaps. Stacked concrete or damp soil weighs far more, so heavy rows say 'at least'.
const HEAVY = new Set(['concrete', 'asphalt', 'dirt', 'gravel']);
const PACKED = '<p>The EPA weights are for loose debris with a lot of air in it. Solid concrete is about 4,050 pounds per cubic yard, so flat pieces stacked tightly weigh several times more than the table shows.</p>';
const usd = (n) => '$' + n.toLocaleString('en-US');
const tons = (k, yd) => (EPA[k] * yd / 2000).toFixed(1);
const table = (heads, rows) => `<div class="scroll"><table class="tbl stack"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${i ? ' class=n' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const weightTable = (yd, keys) => table(['What fills it', 'Pounds per cubic yard (EPA)', `Weight of a full ${yd} yard load`], keys.map((k) => [NAMES[k], String(EPA[k]), `${HEAVY.has(k) ? 'at least' : 'about'} ${tons(k, yd)} tons`]));
const dimTable = (yd) => table(['Company', 'Length x width x height', 'Company’s estimate'], DIMS[yd]);
const OVER = 66.71; // Evanston's posted charge per ton over the limit, the only posted overage rate we have
// What a box costs once it is over the included weight. All math, from the EPA averages and the posted overage charge.
const overTable = (yd, limit, keys) => table(['Box filled with', 'Weight', `Over a ${limit} ton limit`, `Extra at $${OVER} a ton`], keys.map((k) => { const w = EPA[k] * yd / 2000, o = Math.max(0, w - limit); return [NAMES[k], `${w.toFixed(1)} tons`, o ? `${o.toFixed(1)} tons` : 'Inside the limit', o ? usd(Math.round(o * OVER)) : 'None']; }));
const sizeLink = (n, text) => `<a href="${HUB}${n}-yard-dumpster/">${text || `${n} yard dumpster`}</a>`;
const others = (n) => `<p>Compare sizes: ${[10, 15, 20, 30, 40].filter((x) => x !== n).map((x) => sizeLink(x)).join(', ')}. For heavy loads, read about <a href="${HUB}concrete-dumpster/">concrete dumpsters</a>. Prices, permits and banned items are on the <a href="${HUB}">dumpster rental guide</a>.</p>`;
const quote = `<p><b>We do not rent dumpsters.</b> DumpSlip is an independent guide. Use these numbers to check a quote from a local hauler.</p>`;

export function dumpsterPages({ docPage, g, tonRange }) {
  const t = tonRange();
  const gate = t ? `Across the ${t.n} per-ton rates on the landfills and transfer stations we have checked, the middle rate is $${t.mid.toFixed(2)} a ton, and the range is $${t.lo.toFixed(2)} to $${t.hi.toFixed(2)}.` : '';
  const doc = (o) => docPage({ updated: UPDATED, ...o });
  const size = (n, o) => [`${HUB}${n}-yard-dumpster/`, doc({ path: `${HUB}${n}-yard-dumpster/`, crumb: `${n} yard`, parent: ['Dumpster rental', HUB], key: `dumpster-${n}`, pill: `${n} cubic yards`, ...o })];

  const hub = [HUB, doc({
    path: HUB, crumb: 'Dumpster rental', key: 'dumpster-rental',
    title: 'Dumpster Rental: Sizes, Prices and Permits | DumpSlip',
    desc: 'Dumpster rental sizes from 10 to 40 yards, posted prices, weight limits, permit costs and banned items, so you can check a quote before you book.',
    h1: 'Dumpster rental: sizes, prices and permits', lede: 'What each roll-off size holds, what it costs, how much weight is included, and when the dump is cheaper.',
    answer: `A 20 yard dumpster is the usual choice for a remodel or big cleanout, and averages ${usd(PRICE[20][2])} for 7 to 10 days on Dumpsters.com. Across sizes, averages run from ${usd(PRICE[10][2])} for a 10 yard to ${usd(PRICE[40][2])} for a 40 yard. The price covers a set number of tons, usually 1 to 5, and extra weight costs more. You usually need a permit only if the box sits on a street.`,
    imgAfter: ['price', 'permits'],
    sections: [
      { id: 'sizes', h2: 'Dumpster rental sizes at a glance', toc: 'Sizes', html: `<p>Roll-off dumpsters are named for the cubic yards they hold. Most rental companies carry five sizes. A 20 yard is the usual choice for a remodel, and a 10 yard is the usual choice for anything heavy.</p>${table(['Size', 'Typical footprint', 'Trash bags', 'Weight often included', 'Average price'], [10, 15, 20, 30, 40].map((n) => [sizeLink(n, `${n} yard`), DIMS[n].at(-1)[1], `about ${BAGS[n]}`, `${TONS[n]} tons`, usd(PRICE[n][2])]))}<p>Footprint, weight and price are from Dumpsters.com. Bag counts are Republic Services’ estimates for 32-gallon bags. Another company’s “20 yard” can be a foot wider or lower, so ask for measurements if your driveway is tight.</p>${quote}` },
      { id: 'pick', h2: 'Which dumpster size do you need?', toc: 'Pick a size', html: `${table(['Project', 'Size to ask about', 'Watch out for'], [
        ['Garage, attic or one-room cleanout', '10 or 15 yard', 'Tires, paint and electronics are not allowed in'],
        ['Bathroom remodel', '10 or 15 yard', 'Tile and mortar are heavy'],
        ['Tearing off a shingle roof', '10, 15 or 20 yard', 'Weight runs out long before space does'],
        ['Kitchen remodel, flooring in several rooms', '20 yard', 'Refrigerators need a separate pickup'],
        ['Whole-house cleanout or addition', '30 yard', 'Needs a long, flat space'],
        ['New build, demolition, commercial cleanout', '40 yard', 'Sides are up to 8 feet high; load through the door'],
        ['Concrete, brick, dirt or gravel only', '10 yard, clean load', 'Never fill a bigger box with these'],
      ])}<p>Stuck between two sizes with light debris? The jump from an average 20 yard to an average 30 yard is ${usd(PRICE[30][2] - PRICE[20][2])}, much less than a second delivery.</p>` },
      { id: 'price', h2: 'How much does it cost to rent a dumpster?', toc: 'Prices', html: `<p>Few companies post real prices. Dumpsters.com publishes what its customers paid, and two cities publish fixed rates, which show what the same box costs without a sales call.</p>${table(['Size', 'Low', 'High', 'Average'], [10, 15, 20, 30, 40].map((n) => [`${n} yard`, usd(PRICE[n][0]), usd(PRICE[n][1]), usd(PRICE[n][2])]))}<p>National range on Dumpsters.com, updated October 2026, for a standard rental of 7 to 10 days.</p>${table(['Size', 'Edinburg, TX (city service)', 'Evanston, IL (city contract)'], [
        ['10 yard', 'Not offered', '$385.01, up to 2 tons'],
        ['15 yard', 'Not offered', '$421.94, up to 2.5 tons'],
        ['20 yard', '$195.60 plus $3 a day', '$452.70, up to 3 tons'],
        ['30 yard', '$293.40 plus $3 a day', '$524.16, up to 4 tons'],
        ['40 yard', '$391.20 plus $3 a day', 'Not listed'],
      ])}<p>Edinburg’s price includes disposal; tax is extra. Evanston charges $66.71 for each ton over the limit, on rates in effect since November 1, 2025. Before you call a national company, check whether your city runs its own service or has set prices with one hauler.</p>` },
      { id: 'fees', h2: 'Fees that turn up after the quote', toc: 'Extra fees', html: `<p>Ask about each of these before you agree to a price. WM lists all of them on its own pages.</p><ul><li><b>Extra weight.</b> Charged by the ton over your limit. This is the most common surprise.</li><li><b>Extra days.</b> WM says $5 to $10 a day, or more in some areas.</li><li><b>Overflow.</b> Anything above the fill line. The driver can refuse to haul it.</li><li><b>Banned items.</b> A mattress, tire or appliance found in the load.</li><li><b>Dry run.</b> The truck came and a parked car was in the way.</li><li><b>Taxes and fuel charges.</b></li></ul><p>A fair overage rate should be close to what the local dump charges. ${gate} See <a href="/dump-prices/">dump prices by state</a> for yours.</p>` },
      { id: 'weight', h2: 'Weight limits matter more than size', toc: 'Weight', html: `<p>A 20 yard box full of household junk weighs about ${tons('trash', 20)} tons. The same box full of shingles would weigh about ${tons('shingles', 20)} tons, more than twice what most rentals include. The EPA publishes average weights for loose debris:</p>${table(['Material', 'Pounds per cubic yard', 'Space it takes to reach 2 tons'], ['trash', 'lumber', 'drywall', 'shingles', 'concrete', 'dirt'].map((k) => [NAMES[k], String(EPA[k]), `${(4000 / EPA[k]).toFixed(1)} cubic yards`]))}<p>The last column is our math. It shows why 2 tons of lumber more than fills a 20 yard while 2 tons of concrete does not half fill a 10 yard.</p>${PACKED}` },
      { id: 'permits', h2: 'Do you need a permit for a dumpster?', toc: 'Permits', html: `<p>Usually not on your own driveway. Usually yes on a street, alley or sidewalk. The rules are local, and the fee can change the math on a cheap rental:</p>${table(['Place', 'Rule'], [
        ['New Orleans, LA', '$40 application plus $10 a day for each 22 feet of street used'],
        ['Jefferson County, CO', '$50 for the right-of-way; allow 48 business hours'],
        ['Houston, TX', 'A yearly permit, $201.40 for one dumpster, for businesses, apartments and some commercial sites'],
        ['Pasadena, TX', 'Get any needed permit from the city first, then order from the city’s listed hauler'],
      ])}<p>Dumpsters.com puts most city permits at $20 to $150. Ask your city’s public works or permit office, and ask your HOA too.</p>` },
      { id: 'exclusive', h2: 'Some cities let only one company deliver', toc: 'One-hauler cities', html: `<p>In parts of Texas you cannot shop around. In <a href="/trash-pickup/edinburg-tx/">Edinburg</a> the city is the only provider. In <a href="/trash-pickup/mansfield-tx/">Mansfield</a> only the city’s contracted hauler may supply a roll-off. <a href="/trash-pickup/pasadena-tx/">Pasadena</a> sends residents to one company after the permit. A national website may still take your order there and pass it on with a markup, so call the city first.</p>` },
      { id: 'banned', h2: 'What you cannot put in a dumpster', toc: 'Banned items', html: `<p>Haulers follow the rules of the landfill they use. WM’s list bans batteries, tires, drums, liquids, chemicals, asbestos, appliances and electronics. Each has a better place to go:</p><ul><li>${g('how-to-dispose-of-tires', 'Tires')}</li><li>${g('how-to-dispose-of-paint', 'Paint')} and ${g('how-to-dispose-of-antifreeze', 'antifreeze')}</li><li>${g('how-to-dispose-of-a-refrigerator', 'Refrigerators and freezers')}</li><li>${g('where-to-dispose-of-a-car-battery', 'Car batteries')} and ${g('how-to-dispose-of-lithium-batteries', 'lithium batteries')}</li><li>${g('how-to-dispose-of-propane-tanks', 'Propane tanks')}</li></ul><p>Mattresses are allowed by some companies for a fee. Ask before the box arrives, not after it is full.</p>` },
      { id: 'cheaper', h2: 'When something else is cheaper', toc: 'Cheaper options', html: `<ul><li><b>City bulk pickup.</b> Many cities take a pile of furniture for free. Check <a href="/bulk-trash/">bulk trash pickup by city</a>.</li><li><b>Your own truck.</b> One or two pickup loads at the dump usually cost far less than a rental. See <a href="/landfills/">landfills</a> and <a href="/transfer-stations/">transfer stations</a>.</li><li><b>A dumpster bag.</b> WM’s Bagster holds 3 cubic yards and up to 3,300 pounds. You buy the bag, then pay for one pickup.</li><li><b>A hauler with a crew.</b> Better when you cannot lift. See <a href="/junk-removal/">junk removal options</a>.</li></ul>` },
      { id: 'book', h2: 'How to book without surprises', toc: 'Booking', html: `<ol><li>Measure the spot. A truck needs about 60 feet in a straight line and 23 to 25 feet of clear height.</li><li>Ask for one total price with the days, the tons and the overage rate written down.</li><li>Tell them what is going in, above all concrete, dirt, shingles or mattresses.</li><li>Put plywood under the wheels to protect a driveway.</li><li>Load heavy pieces first and spread them out. Stop at the fill line.</li><li>Keep cars away on pickup day.</li></ol>` },
    ],
    faq: [
      ['How much is it to rent a dumpster for a week?', `Averages on Dumpsters.com run from ${usd(PRICE[10][2])} for a 10 yard to ${usd(PRICE[40][2])} for a 40 yard, for 7 to 10 days. Local prices vary a lot, and some cities charge much less.`],
      ['What is the most common dumpster size?', 'The 20 yard. It is long enough for lumber and flooring, with sides low enough to throw things over.'],
      ['Can I put a dumpster on the street?', 'Often, but most cities want a permit for a street, alley or sidewalk. Ask public works before you order.'],
      ['Does DumpSlip rent dumpsters?', 'No. We are an independent guide with no booking service. Get quotes from local haulers or your city.'],
    ],
    sources: [S.dc, S.rep, S.wm, S.wm40, S.wc, S.epa, S.edi, S.eva, S.nola, S.jeff, S.hou, S.pas],
  })];

  const ten = size(10, {
    title: '10 Yard Dumpster: Size, Price and Weight Limit | DumpSlip',
    desc: 'A 10 yard dumpster is about 14 feet long and holds 3 to 4 pickup loads. See posted prices, weight limits and how much concrete, dirt or trash fits.',
    h1: '10 yard dumpster: size, price and what fits', lede: 'The smallest common roll-off. It suits one-room jobs and is the right box for heavy debris.',
    answer: `A 10 yard dumpster is about 14 feet long, 7.5 feet wide and 3.5 feet high, and holds 3 to 4 pickup loads. It averages ${usd(PRICE[10][2])} on Dumpsters.com, usually with 1 to 3 tons included. It is the right size for a one-room cleanout and for heavy debris such as concrete, dirt or brick.`,
    imgAfter: ['heavy', 'fit'],
    sections: [
      { id: 'size', h2: '10 yard dumpster dimensions', toc: 'Dimensions', html: `<p>A 10 yard dumpster holds 10 cubic yards. That is a box about 14 feet long, 7.5 feet wide and 3.5 feet high, but the shape changes by company. WM’s is only 2 feet high, which makes it the easiest to load by hand.</p>${dimTable(10)}<p>Republic Services counts about ${BAGS[10]} trash bags of 32 gallons.</p>` },
      { id: 'price', h2: '10 yard dumpster prices', toc: 'Price', html: `<p>Dumpsters.com lists ${usd(PRICE[10][0])} to ${usd(PRICE[10][1])}, with an average of ${usd(PRICE[10][2])}. Evanston, Illinois has a contract rate of $385.01 with 2 tons included. If a quote is near ${usd(PRICE[20][2])}, ask what a 20 yard costs, because the average for that size is only ${usd(PRICE[20][2] - PRICE[10][2])} more.</p>${quote}` },
      { id: 'heavy', h2: 'Why it is the box for heavy debris', toc: 'Heavy debris', html: `<p>Trucks and roads have weight limits, so haulers steer concrete, dirt and brick into small boxes. Dumpsters.com says a 10 yard can safely carry up to 10 tons. That is what the box can hold, not what your price includes.</p>${weightTable(10, ['gravel', 'dirt', 'concrete', 'asphalt', 'shingles', 'drywall', 'lumber', 'trash'])}<p>The totals are our math.</p>${PACKED}<p>If your price includes 2 tons, you hit the limit before the box is half full of broken concrete, even when it is loose. Ask for a flat rate for a clean load. See <a href="${HUB}concrete-dumpster/">concrete dumpsters</a>.</p>` },
      { id: 'jobs', h2: 'Good jobs for a 10 yard', toc: 'Good jobs', html: `<ul><li>Clearing a garage, shed or basement</li><li>A small bathroom remodel</li><li>Pulling carpet; Dumpsters.com estimates 2,500 to 3,500 square feet fits by weight</li><li>A small patio, sidewalk or driveway section</li><li>One layer of shingles from a small roof, 48 to 72 bundles by the same company’s estimate</li></ul><p>Long pieces are the weak spot. A 16-foot deck board or a full roll of carpet will not lie flat, so cut it or choose a ${sizeLink(20, '20 yard')}.</p>` },
      { id: 'fit', h2: 'Will it fit in your driveway?', toc: 'Driveway fit', html: `<p>The box takes less room than a full-size pickup. The truck is the problem: it needs about 60 feet in a straight line and 23 to 25 feet of clear height to tip the box off. Look for wires and branches. A box on your own driveway usually needs no permit. One on the street usually does.</p>` },
      { id: 'instead', h2: 'Cheaper ways to move 10 yards', toc: 'Alternatives', html: `<p>Ten yards is only three or four pickup loads. If you have a truck and a free Saturday, the dump may cost less than half the average rental. ${gate} Look up <a href="/dump-prices/">dump prices</a> near you, and check if your city has free <a href="/bulk-trash/">bulk pickup</a>. For very small jobs, a 3 yard dumpster bag may do.</p>${others(10)}` },
    ],
    faq: [
      ['How many pickup loads is a 10 yard dumpster?', 'Three to four, depending on the company’s estimate and how high you stack the truck.'],
      ['How many tons can a 10 yard dumpster hold?', 'Rentals often include 1 to 3 tons. Dumpsters.com says the box can carry up to 10 tons, but you pay for the extra weight unless you have a heavy-debris rate.'],
      ['Is a 10 yard dumpster 10 yards long?', 'No. The number is volume. The box is about 12 to 15 feet long.'],
      ['Can I fill a 10 yard dumpster with dirt?', `Only if the hauler agrees. A full load weighs at least ${tons('dirt', 10)} tons, and more when damp, so ask for a clean dirt rate.`],
    ],
    sources: [S.dcs(10), S.dc, S.rep, S.wm, S.wc, S.epa, S.eva],
  });

  const fifteen = size(15, {
    title: '15 Yard Dumpster (and 12 Yard): Size and Price | DumpSlip',
    desc: 'A 15 yard dumpster is about 16 feet long and holds 4 to 6 pickup loads. Compare it with a 12 yard, see prices, and learn what it weighs with shingles.',
    h1: '15 yard dumpster: size, price and what fits', lede: 'Short enough for most driveways and half again as big as a 10 yard. In some areas the closest match is a 12 yard.',
    answer: `A 15 yard dumpster is about 16 feet long, 7.5 feet wide and 4.5 feet high, and holds 4 to 6 pickup loads. It averages ${usd(PRICE[15][2])} on Dumpsters.com, usually with 1 to 2 tons included. It suits a garage, a large room or a small deck, but not a full roof of shingles at a standard weight limit.`,
    imgAfter: ['roof', 'twelve'],
    sections: [
      { id: 'size', h2: '15 yard dumpster dimensions', toc: 'Dimensions', html: `<p>Expect a box about 16 feet long, 7.5 feet wide and 4.5 feet high. WM’s version is much shorter, at 10 feet, and Republic’s has the highest sides, at just over 5 feet.</p>${dimTable(15)}<p>Republic counts about ${BAGS[15]} bags. Dumpsters.com says 80 to 100.</p>` },
      { id: 'twelve', h2: '15 yard or 12 yard dumpster?', toc: '12 yard', html: `<p>Some haulers stock a 12 yard and no 15. The difference is about one pickup load.</p>${table(['', '12 yard', '15 yard'], [['WM', '12’ x 8’ x 3’5”, 5 pickup loads', '10’ x 7’11” x 4’7”, 6 pickup loads'], ['Waste Connections', '14’ x 8’ x 3’6”, 5 pickup loads', '16’ x 7’6” x 4’6”, 6 pickup loads'], ['Dumpsters.com', '14’ x 7’6” x 4’', '16’ x 7’6” x 4’6”'], ['Loaded with mixed trash (our math)', `about ${tons('trash', 12)} tons`, `about ${tons('trash', 15)} tons`]])}<p>Choose the 12 for dense debris you lift by hand, since the side is a foot lower. Choose the 15 for furniture and boxes.</p>` },
      { id: 'price', h2: '15 yard dumpster prices', toc: 'Price', html: `<p>Dumpsters.com lists ${usd(PRICE[15][0])} to ${usd(PRICE[15][1])}, with an average of ${usd(PRICE[15][2])}. That is only ${usd(PRICE[15][2] - PRICE[10][2])} above its 10 yard average and ${usd(PRICE[20][2] - PRICE[15][2])} below its 20 yard. Evanston, Illinois pays $421.94 with 2.5 tons included.</p><p>With gaps that small, driveway space and weight should decide it, not the price of the box.</p>${quote}` },
      { id: 'weight', h2: '15 yard dumpster weight limit by material', toc: 'Weight', html: `<p>Most rentals this size include 1 to 2 tons. With a 2 ton limit, light debris fills the box before it reaches the limit, and dense debris goes over long before the box is full:</p>${overTable(15, 2, ['brush', 'lumber', 'trash', 'drywall', 'shingles'])}<p>The overage charge is what Evanston, Illinois bills. Yours may differ, so ask for the rate per ton before you book. If your load is mostly drywall or tile, a higher weight allowance is worth more than a bigger box.</p>` },
      { id: 'roof', h2: 'Using it for a roof', toc: 'Roofing', html: `<p>Roofers like this size because the sides are low enough to throw into from a ladder. The catch is weight. The EPA average for asphalt shingles is ${EPA.shingles} pounds per cubic yard:</p>${table(['Shingles loaded', 'Weight', 'With 2 tons included'], [3, 5, 8, 15].map((y) => [`${y} cubic yards`, `${tons('shingles', y)} tons`, EPA.shingles * y <= 4000 ? 'Inside the limit' : `${((EPA.shingles * y - 4000) / 2000).toFixed(1)} tons over`]))}<p>At Evanston’s $66.71 a ton, a full 15 yard box of shingles would add about ${usd(Math.round((EPA.shingles * 15 - 5000) / 2000 * 66.71))} over its 2.5 ton limit. Ask for a roofing rate instead of a general debris rate.</p>` },
      { id: 'jobs', h2: 'Good jobs for a 15 yard', toc: 'Good jobs', html: `<ul><li>One large room, such as a kitchen without the appliances</li><li>A garage plus an attic</li><li>Moving out of a two-bedroom home</li><li>A small deck, with boards cut to 12 feet</li><li>Hedges and branches; a full load of brush is only about ${tons('brush', 15)} tons</li></ul>` },
      { id: 'fit', h2: 'Space and permits', html: `<p>A 16-foot box leaves room to walk past it in most driveways. The truck still needs 60 feet in a line and 23 to 25 feet overhead. If the only spot is the street, budget for a permit. Dumpsters.com says $20 to $150 is typical.</p>${others(15)}` },
    ],
    faq: [
      ['How big is a 15 yard dumpster?', 'About 16 feet long, 7.5 feet wide and 4.5 feet high at most companies. WM’s is shorter, at 10 feet.'],
      ['How much weight can a 15 yard dumpster hold?', 'Rentals usually include 1 to 2 tons. Check your quote, since Evanston’s city contract includes 2.5.'],
      ['Is a 12 yard dumpster enough for a bathroom?', 'Yes, for most. Tile and mortar are heavy, so the weight limit matters more than the space.'],
      ['Will a 15 yard dumpster hold a roof?', `Not by weight on a standard rental. Two tons is about ${(4000 / EPA.shingles).toFixed(1)} cubic yards of shingles. Ask for a roofing rate.`],
    ],
    sources: [S.dcs(15), S.dc, S.rep, S.wm, S.wc, S.epa, S.eva],
  });

  const twenty = size(20, {
    title: '20 Yard Dumpster: Dimensions, Cost and Weight | DumpSlip',
    desc: 'A 20 yard dumpster is about 22 feet long and holds 6 to 8 pickup loads. See its dimensions by company, city and national prices, and weight limits.',
    h1: '20 yard dumpster: dimensions, cost and weight', lede: 'The default size for remodels and big cleanouts, with sides low enough to load over the top.',
    answer: `A 20 yard dumpster is about 22 feet long, 7 to 8 feet wide and 3.5 to 4.5 feet high, and holds 6 to 8 pickup loads. It averages ${usd(PRICE[20][2])} on Dumpsters.com, usually with 2 to 3 tons included. It is the most common size for kitchen remodels, flooring and multi-room cleanouts.`,
    imgAfter: ['price', 'fits'],
    sections: [
      { id: 'size', h2: '20 yard dumpster dimensions', toc: 'Dimensions', html: `<p>A 20 yard dumpster is about 22 feet long, 7 to 8 feet wide and 3.5 to 4.5 feet high. It is as long as a 30 or 40 yard, only lower.</p>${dimTable(20)}<p>Republic counts about ${BAGS[20]} bags of 32 gallons.</p>` },
      { id: 'price', h2: 'What a 20 yard dumpster costs', toc: 'Cost', html: `<p>The Dumpsters.com average is ${usd(PRICE[20][2])}, in a range of ${usd(PRICE[20][0])} to ${usd(PRICE[20][1])}. City rates can be far lower. This is what the same size costs for 7 days:</p>${table(['Where', '7-day price', 'Weight included'], [['Dumpsters.com, national average', usd(PRICE[20][2]), '2 to 3 tons'], ['Evanston, IL city contract', '$452.70', '3 tons'], ['Edinburg, TX city service', '$216.60 before tax ($195.60 plus 7 days at $3)', 'Disposal included']])}<p>The Edinburg total is our math. If your town runs its own trash trucks, ask whether it also rents roll-offs.</p>${quote}` },
      { id: 'fits', h2: 'What fits in a 20 yard dumpster', toc: 'What fits', html: `<ul><li>Cabinets, counters and flooring from a kitchen</li><li>Furniture from three or four rooms</li><li>Siding or a mid-size deck, since 20-foot boards lie flat</li><li>Drywall from several rooms, within the weight limit</li></ul><p>Break down furniture and fill the gaps. Walk heavy pieces in through the rear door before you start throwing bags over the side.</p>` },
      { id: 'weight', h2: '20 yard dumpster weight limits', toc: 'Weight', html: `<p>Most rentals include 2 to 3 tons. Light debris stays under that even when the box is full. Heavy debris does not.</p>${weightTable(20, ['trash', 'lumber', 'brush', 'drywall', 'shingles', 'concrete'])}<p>With a 3 ton limit, a 20 yard box is safe to fill with trash, wood or brush. For drywall, stop at about ${Math.floor(6000 / EPA.drywall)} cubic yards. For shingles, stop at about ${Math.floor(6000 / EPA.shingles)}. Those figures use EPA averages, and wet debris weighs more.</p>` },
      { id: 'over', h2: 'What going over the weight limit costs', toc: 'Overage', html: `<p>The driver does not weigh the box in your driveway. The bill comes after the truck crosses the scale at the landfill. This is what a full 20 yard box would add to a rental with 3 tons included:</p>${overTable(20, 3, ['trash', 'lumber', 'drywall', 'shingles'])}<p>We used the overage charge in Evanston’s city contract. Before you order, ask three things: how many tons are included, what each extra ton costs, and whether you get a copy of the scale ticket. Keep the box covered in wet weather if you can, because soaked carpet, drywall and cardboard weigh more.</p>` },
      { id: 'fifteen', h2: '15, 20 or 30 yards?', toc: 'Compare sizes', html: `<p>Go down to a ${sizeLink(15, '15 yard')} if 22 feet will not fit. Go up to a ${sizeLink(30, '30 yard')} if the load is light and bulky, like furniture or insulation: you gain half again the space for an average of ${usd(PRICE[30][2] - PRICE[20][2])} more. Stay with a 20 if you are loading by hand, because a 30 has 5 to 6 foot sides.</p>` },
      { id: 'dump', h2: 'Rental or your own trips?', toc: 'Rental or dump', html: `<p>A 20 yard box is six to eight pickup loads. At 300 pounds per cubic yard, the full load is about ${tons('trash', 20)} tons. ${t ? `At our middle gate rate of $${t.mid.toFixed(2)}, disposal alone would be about ${usd(Math.round(t.mid * 3))}, before minimum charges for each trip.` : ''} You would save money by hauling, but you would drive eight round trips. See <a href="/dump-prices/">dump prices</a> for your area.</p>${others(20)}` },
    ],
    faq: [
      ['What are the dimensions of a 20 yard dumpster?', 'About 22 feet long, 7 to 8 feet wide and 3.5 to 4.5 feet high, depending on the company.'],
      ['How many tons is a 20 yard dumpster?', 'Most rentals include 2 to 3 tons. You pay by the ton above that.'],
      ['How many pickup loads fit in a 20 yard dumpster?', 'Six by Dumpsters.com’s count, eight by WM’s and Republic’s.'],
      ['Will a 20 yard dumpster fit in a driveway?', 'Yes, if you have a straight 22-foot space and the truck has about 60 feet to work in.'],
    ],
    sources: [S.dcs(20), S.dc, S.rep, S.wm, S.epa, S.edi, S.eva],
  });

  const thirty = size(30, {
    title: '30 Yard Dumpster: Size, Price and What Fits | DumpSlip',
    desc: 'A 30 yard dumpster is about 22 feet long with 5 to 6 foot sides. See prices, weight limits, what fits, and when two smaller boxes work better.',
    h1: '30 yard dumpster: size, price and what fits', lede: 'Same length as a 20 yard with taller sides. Made for bulky, light debris from a whole house.',
    answer: `A 30 yard dumpster is 22 to 23 feet long, about 8 feet wide and 5 to 6 feet high, and holds 9 to 14 pickup loads. It averages ${usd(PRICE[30][2])} on Dumpsters.com, usually with 2 to 4 tons included. Choose it for bulky, light debris from a whole house, not for roofing, concrete or dirt.`,
    imgAfter: ['load', 'space'],
    sections: [
      { id: 'size', h2: '30 yard dumpster dimensions', toc: 'Dimensions', html: `<p>A 30 yard dumpster is 22 to 23 feet long, about 8 feet wide and 5 to 6 feet high.</p>${dimTable(30)}<p>Pickup-load estimates run from 9 to 14, so do not plan by that number alone. By volume it holds about ${BAGS[30]} trash bags of 32 gallons.</p>` },
      { id: 'price', h2: '30 yard dumpster prices', toc: 'Price', html: `<p>Dumpsters.com lists ${usd(PRICE[30][0])} to ${usd(PRICE[30][1])}, with an average of ${usd(PRICE[30][2])}. Evanston, Illinois charges $524.16 with 4 tons included. In Edinburg, Texas the city charges $293.40 plus $3 a day and tax.</p>${table(['Size', 'Average price', 'Price per cubic yard'], [20, 30, 40].map((n) => [`${n} yard`, usd(PRICE[n][2]), `$${(PRICE[n][2] / n).toFixed(2)}`]))}<p>Bigger boxes cost less for each yard, but only if you fill them.</p>${quote}` },
      { id: 'load', h2: 'Loading over 6-foot sides', toc: 'Loading', html: `<p>This is the size where you stop throwing things over the edge. Open the rear door and walk furniture, appliances cleared by the hauler and long lumber in first. Stack flat things along the walls. Close the door when the floor is full, then use the top for bags and light pieces. Nothing may stick up past the rim, because the driver has to cover the load.</p>` },
      { id: 'weight', h2: 'How much weight is included', toc: 'Weight', html: `<p>Dumpsters.com includes 2 to 4 tons. A box full of mixed household trash is about ${tons('trash', 30)} tons at the EPA’s higher figure, so even an ordinary cleanout can go slightly over a 4 ton limit.</p>${weightTable(30, ['trash', 'lumber', 'brush', 'drywall', 'shingles'])}<p>Do not order this size for a roof, concrete or dirt. You would pay for 20 yards of air.</p>` },
      { id: 'two', h2: 'One 30 yard or two smaller boxes?', toc: 'One box or two', html: `<p>One big box is cheaper for light debris. Two smaller ones make sense when the driveway is short, the job runs in stages, or part of the load is heavy.</p>${table(['Order', 'Space', 'Weight often included', 'Average price'], [['One 30 yard', '30 cubic yards', '2 to 4 tons', usd(PRICE[30][2])], ['Two 15 yards', '30 cubic yards', '2 to 4 tons in total', usd(PRICE[15][2] * 2)], ['Two 20 yards', '40 cubic yards', '4 to 6 tons in total', usd(PRICE[20][2] * 2)]])}<p>The totals are our math from the Dumpsters.com averages. Some haulers offer a “swap”, where they take the full box and leave an empty one on the same trip. Ask what a swap costs compared with a second rental.</p>` },
      { id: 'jobs', h2: 'Good jobs for a 30 yard', toc: 'Good jobs', html: `<ul><li>Emptying a three or four bedroom house</li><li>Framing and drywall scraps from an addition</li><li>Windows, siding and trim for a whole house</li><li>Storm cleanup with branches and fencing</li></ul><p>Working through a relative’s home? Pull out what can be donated, then metal for scrap, before the box arrives. It often brings you down to a ${sizeLink(20, '20 yard')}.</p>` },
      { id: 'space', h2: 'Space: two parking spots, end to end', toc: 'Space needed', html: `<p>That is how Dumpsters.com describes the footprint. Add 60 feet for the truck. If you live on a narrow street or have a sloped driveway, two smaller boxes one after the other may be the only option. On the street, expect to need a permit. In New Orleans, for example, the charge is $40 plus $10 a day for each 22 feet, so a 23-foot box can count as more than one space.</p>${others(30)}` },
    ],
    faq: [
      ['How tall is a 30 yard dumpster?', 'Between 5 and just over 6 feet, depending on the company.'],
      ['How much does a 30 yard dumpster cost?', `The Dumpsters.com average is ${usd(PRICE[30][2])}. Some city contracts are lower, such as $524.16 in Evanston, Illinois.`],
      ['How many tons can a 30 yard dumpster hold?', 'Rentals usually include 2 to 4 tons.'],
      ['Can I put a 30 yard dumpster in my driveway?', 'Often yes. You need about 23 feet of flat, straight space, plus 60 feet for the truck.'],
    ],
    sources: [S.dcs(30), S.dc, S.rep, S.wm, S.wc, S.epa, S.edi, S.eva, S.nola],
  });

  const forty = size(40, {
    title: '40 Yard Dumpster: Dimensions, Cost and Limits | DumpSlip',
    desc: 'A 40 yard dumpster is about 22 feet long with 7 to 8 foot sides. See dimensions by company, prices, the 4 to 5 ton limit and what not to load in it.',
    h1: '40 yard dumpster: dimensions, cost and limits', lede: 'The largest common roll-off. It holds a house worth of light debris, and you will need the door to load it.',
    answer: `A 40 yard dumpster is 22 to 23 feet long, 7 to 8 feet wide and 7 to 8 feet high, and holds 12 to 16 pickup loads. It averages ${usd(PRICE[40][2])} on Dumpsters.com, usually with 4 to 5 tons included. It is meant for new construction, gutting a house or clearing a commercial space.`,
    imgAfter: ['weight', 'site'],
    sections: [
      { id: 'size', h2: '40 yard dumpster dimensions', toc: 'Dimensions', html: `<p>A 40 yard dumpster is 22 to 23 feet long, 7 to 8 feet wide and 7 to 8 feet high. It takes the same ground space as a 20 yard and stands nearly twice as tall.</p>${dimTable(40)}<p>Republic counts about ${BAGS[40]} bags of 32 gallons.</p>` },
      { id: 'price', h2: '40 yard dumpster cost', toc: 'Cost', html: `<p>Dumpsters.com lists ${usd(PRICE[40][0])} to ${usd(PRICE[40][1])}, with an average of ${usd(PRICE[40][2])}, or about $${(PRICE[40][2] / 40).toFixed(2)} a cubic yard. In Edinburg, Texas, where the city is the only provider, it is $391.20 plus $3 a day and tax. Two average 20 yard rentals would cost ${usd(PRICE[20][2] * 2)}, so one large box wins if it fits your site and your debris is light.</p>${quote}` },
      { id: 'weight', h2: 'The weight limit comes first', toc: 'Weight', html: `<p>Expect 4 to 5 tons included. Full of ordinary trash, the box can weigh about ${tons('trash', 40)} tons, so it is possible to go over with nothing heavy inside.</p>${weightTable(40, ['brush', 'lumber', 'trash', 'drywall', 'concrete'])}<p>A box full of concrete would weigh at least ${tons('concrete', 40)} tons. No hauler will pick that up. For heavy debris, use a <a href="${HUB}concrete-dumpster/">10 yard clean load</a> beside the 40.</p>` },
      { id: 'two', h2: 'One 40 yard or two 20 yards?', toc: 'One box or two', html: `<p>Both give you 40 cubic yards. The difference is weight, height and timing.</p>${table(['', 'One 40 yard', 'Two 20 yards'], [['Average price', usd(PRICE[40][2]), usd(PRICE[20][2] * 2)], ['Weight often included', '4 to 5 tons', '4 to 6 tons in total'], ['Side height', '7 to 8 feet', '3.5 to 4.5 feet'], ['Loading', 'Through the rear door', 'Door or over the side'], ['Fits', 'One delivery, one long spot', 'Two spots, or one after the other']])}<p>Pick the 40 for insulation, cardboard, foam and furniture. Pick two 20s when you are loading by hand or when the first half of the job is heavier than the second. The two-box total is our math from the Dumpsters.com averages.</p>` },
      { id: 'jobs', h2: 'When a 40 yard makes sense', toc: 'Good jobs', html: `<ul><li>New construction, where cardboard, foam and wood offcuts pile up</li><li>Gutting a house down to the studs</li><li>Clearing a store, office or warehouse</li><li>Windows and siding on a large building</li></ul><p>For a normal home cleanout it is usually too much. Try a ${sizeLink(30, '30 yard')}, which has the same footprint and sides you can still see over from a step.</p>` },
      { id: 'site', h2: 'Getting your site ready', toc: 'Site', html: `<p>Pick firm, level ground. The truck needs about 60 feet in line and 23 to 25 feet overhead. Leave at least a door’s width of clear space behind the box, since the rear door is how you will load it. On a commercial site, ask about city rules. Houston, for example, requires a yearly permit, $201.40 for one dumpster, for businesses, apartments and dumpsters kept on commercial sites for more than 60 days.</p>` },
      { id: 'banned', h2: 'What WM keeps out of a 40 yard', toc: 'Banned items', html: `<p>WM’s page for this size lists batteries, tires, drums, liquids, chemicals, appliances, electronics, asbestos and dirt. On a job with several crews, tape the list to the box. One tire or paint can thrown in by someone else is still charged to the renter. See where those items go in our <a href="/disposal/">disposal list</a>.</p>${others(40)}` },
    ],
    faq: [
      ['What are the dimensions of a 40 yard dumpster?', 'About 22 to 23 feet long, 7 to 8 feet wide and 7 to 8 feet high.'],
      ['How much weight can a 40 yard dumpster hold?', 'Rentals usually include 4 to 5 tons, or 8,000 to 10,000 pounds.'],
      ['How much is a 40 yard dumpster?', `The Dumpsters.com average is ${usd(PRICE[40][2])}, with a range of ${usd(PRICE[40][0])} to ${usd(PRICE[40][1])}.`],
      ['Can I put dirt or concrete in a 40 yard dumpster?', 'No. It would weigh far more than a truck can lift. Use a small box with a heavy-debris rate.'],
    ],
    sources: [S.dcs(40), S.dc, S.rep, S.wm, S.wm40, S.wc, S.epa, S.edi, S.hou],
  });

  const slab = (sq, inch) => sq * inch / 12 / 27;   // cubic yards of solid concrete
  const slabTons = (sq, inch) => slab(sq, inch) * 27 * 150 / 2000;   // 150 lb per cubic foot, solid
  const concrete = [`${HUB}concrete-dumpster/`, doc({
    path: `${HUB}concrete-dumpster/`, crumb: 'Concrete', parent: ['Dumpster rental', HUB], key: 'dumpster-concrete', pill: 'Heavy debris',
    title: 'Concrete Dumpster Rental: Size, Weight and Price | DumpSlip',
    desc: 'For concrete, rent a 10 yard dumpster with a clean-load rate. See how much a driveway or patio weighs, posted prices, and cheaper recycling options.',
    h1: 'Concrete dumpster rental: size, weight and price', lede: 'Concrete breaks the usual rules. You run out of weight long before you run out of box, so rent small and keep the load clean.',
    answer: `Rent a 10 yard dumpster with a clean-concrete rate. It usually costs $300 to $795 on Dumpsters.com, and the weight cap is often 10 tons, which is about a two-car driveway at 4 inches thick. A bigger box does not let you load more, because the weight cap is the same.`,
    imgAfter: ['weight', 'recycle'],
    sections: [
      { id: 'size', h2: 'Best concrete dumpster size: 10 yards', toc: 'Which size', html: `<p>Dumpsters.com recommends its ${sizeLink(10, '10 yard box')} for concrete, with a limit of 10 tons. Its 15 and 20 yard boxes have the same 10 ton cap, so a bigger box does not let you load more. It only makes it easier to overload.</p><p>Broken concrete averages ${EPA.concrete} pounds per cubic yard, by the EPA’s figure, when it is loose and full of gaps. That puts a level 10 yard load at ${tons('concrete', 10)} tons at the very least. Solid concrete is about 4,050 pounds per cubic yard, so a tightly stacked load can pass 10 tons before the box is level. Ask the hauler for a fill line for concrete.</p>${quote}` },
      { id: 'weight', h2: 'How much does your slab weigh?', toc: 'Slab weight', html: `<p>Measure length, width and thickness. Solid concrete is about 150 pounds per cubic foot, a common rule of thumb, so a 4-inch slab is about 50 pounds per square foot.</p>${table(['Slab, 4 inches thick', 'Area', 'Weight', 'Share of a 10 ton limit'], [['Walkway, 3 x 30 feet', 90], ['Patio, 12 x 12 feet', 144], ['One-car driveway, 10 x 20 feet', 200], ['Two-car driveway, 20 x 20 feet', 400]].map(([n, a]) => [n, `${a} sq ft`, `${slabTons(a, 4).toFixed(1)} tons`, `${Math.round(slabTons(a, 4) * 10)}%`]))}<p>This is our own math. A 6-inch slab weighs half again as much. By these numbers a two-car driveway reaches the 10 ton limit, so plan on two loads.</p>` },
      { id: 'price', h2: 'What it costs', toc: 'Price', html: `<p>Dumpsters.com says a 10 yard box for concrete usually costs $300 to $795. It puts landfill fees for concrete at $32 to $40 a ton, and a junk truck for just two tons at up to $550. Ask for a flat clean-concrete rate. On a general debris rental with 2 tons included, a 5 ton driveway would be billed for 3 extra tons.</p><p>Questions to ask:</p><ul><li>Is this price for clean concrete, and how many tons does it include?</li><li>Is rebar or wire mesh allowed?</li><li>Can I add brick, block or asphalt?</li><li>How high may I fill the box?</li></ul>` },
      { id: 'clean', h2: 'What counts as a clean load', toc: 'Clean loads', html: `<p>A clean load is concrete with nothing else in it, so a recycler can crush it. Dirt, wood, trash and plastic turn it into mixed debris at a higher price. Wet concrete and slurry are not allowed at all. Break slabs into pieces you can lift, and lay them flat along the whole floor instead of in one pile.</p>` },
      { id: 'recycle', h2: 'Cheaper than a dumpster', toc: 'Recycling', html: `<ul><li><b>A concrete recycler.</b> Many crushing yards charge less for clean concrete than a landfill does. Our guide on ${g('how-to-dispose-of-concrete', 'how to dispose of concrete')} covers how to find one.</li><li><b>Give it away.</b> Clean pieces work as fill, edging or a dry-laid path. Landscape suppliers may take them too.</li><li><b>Haul it in small loads.</b> A pickup should not carry more than its payload rating, which is often less than a ton. Count your trips before you decide.</li><li><b>City drop-off.</b> A few cities take small amounts from homeowners. <a href="/trash-pickup/mansfield-tx/">Mansfield, Texas</a> takes small chunks at its monthly renovation drop-off.</li></ul><p>Compare gate fees on <a href="/dump-prices/">dump prices</a>.</p>` },
      { id: 'other', h2: 'Dirt, brick, gravel and asphalt', toc: 'Other heavy debris', html: `<p>The same approach works for other heavy material. Do not mix them unless the hauler says so.</p>${weightTable(10, ['gravel', 'dirt', 'concrete', 'asphalt', 'shingles'])}${others(0)}` },
    ],
    faq: [
      ['What size dumpster is best for concrete?', 'A 10 yard. Bigger boxes usually have the same weight cap, so they cost more without carrying more.'],
      ['How much concrete can I put in a 10 yard dumpster?', 'Up to the weight in your contract, often 10 tons on a concrete rate. That is a two-car driveway at 4 inches thick. Do not judge by how full the box looks.'],
      ['Can I mix concrete with other trash?', 'Not on a clean-load rate. Mixed loads are charged as general or heavy debris, and may be refused.'],
      ['How heavy is a 10 x 20 foot concrete slab?', `About ${slabTons(200, 4).toFixed(0)} tons at 4 inches thick.`],
    ],
    sources: [S.dcc, S.dcs(10), S.epa],
  })];

  return [hub, ten, fifteen, twenty, thirty, forty, concrete];
}
