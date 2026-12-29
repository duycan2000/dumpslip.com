// On-page SEO helpers: titles, meta descriptions and link rel, plus the search phrase and description of each place page.
const BRAND = ' | DumpSlip';

// Search results show about 60 characters of a title. Drop the brand first, since Google shows the site name anyway.
export const fitTitle = (t) => (t.length > 60 && t.endsWith(BRAND) ? t.slice(0, -BRAND.length) : t);

// The first candidate that fits in 60 characters, or the last one.
export const pickTitle = (list) => list.find((t) => t.length <= 60) || list[list.length - 1];

// At most 160 characters, cut at a sentence end if there is one far enough in, otherwise at a word.
export function clipDesc(text, max = 160) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.endsWith('.') ? max - 1 : -1);
  if (end >= 100) return t.slice(0, end + 1);
  return t.slice(0, t.lastIndexOf(' ', max - 1)).replace(/[\s,;:.]+$/, '') + '…';
}

// A fixed opening, then whole sentences while they fit. Sentences with a price, number or "free" go first.
export function buildDesc(head, sentences, max = 160) {
  const useful = (s) => /\d|\bfree\b|\bpay/i.test(s);
  let out = head;
  for (const s of [...sentences.filter(useful), ...sentences.filter((x) => !useful(x))]) if ((out + ' ' + s).length <= max) out += ' ' + s;
  return clipDesc(out, max);
}
export const sentencesOf = (t) => String(t || '').split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean);

// Links to government sites are our sources, so they are followed. Every other outside link keeps nofollow.
export const followOfficial = (html) => html.replace(/(<a [^>]*href="https?:\/\/[^/"]+\.(?:gov|us)(?:\/[^"]*)?"[^>]*?) rel="nofollow( noopener)?"/g, (m, a, n) => a + (n ? ' rel="noopener"' : ''));

// Facility pages whose operator notes are too long to fit after the opening line.
export const FACILITY_DESC = {
  '/landfills/texas/lubbock-landfill/': 'City of Lubbock Landfill (Caliche Canyon) takes only small loads of brush from the public. See hours, fees and where to take household trash instead.',
  '/landfills/texas/ntmwd-121-regional-disposal-facility/': '121 Regional Disposal Landfill in Melissa, TX charges by the ton with a 1-ton minimum. See hours, fees and free drop-offs for six member cities.',
  '/landfills/texas/mccommas-bluff-landfill/': 'McCommas Bluff Landfill in Dallas, TX is open to residents and haulers, with free household drop-off for Dallas residents. See hours, fees and rules.',
  '/transfer-stations/texas/killeen-transfer-station/': 'Killeen Transfer Station, TX: city trash customers drop off up to 500 pounds a month free, and everyone else pays by weight. See hours, fees and rules.',
  '/landfills/maryland/prince-georges-county-landfill/': 'Brown Station Road Sanitary Landfill in Upper Marlboro, MD: free resident drop-off next door, trailers pay by the ton. See hours, fees and rules.',
  '/landfills/maryland/alpha-ridge-landfill/': 'Alpha Ridge Landfill in Marriottsville, MD gives Howard County residents 2 tons of household trash free each fiscal year. See hours, fees and rules.',
  '/landfills/maryland/carroll-county-northern-landfill/': 'Northern Landfill and Recycling Center in Westminster, MD: trash is charged by the ton, with an $8 flat fee for a small resident car load. Hours and rules.',
  '/landfills/maryland/millersville-landfill/': 'Millersville Landfill & Resource Recovery Facility in Severn, MD: free for household trash from county residents. See hours, fees and what it takes.',
  '/landfills/maryland/charles-county-landfill/': 'Charles County Landfill in Waldorf, MD charges residents a flat fee per load, such as $5 for a car and $15 for a pickup. See hours, fees and rules.',
};

// Place pages: the phrase people search for (used in headings) and a hand-written meta description.
export const PLACE_SEO = {
  '/trash-pickup/anne-arundel-county-md/': ['Anne Arundel County trash pickup', 'Anne Arundel County trash pickup is once a week: set-out by 6:00 AM, up to 4 trash containers and 3 large items. See rules, holidays and drop-off sites.'],
  '/trash-pickup/howard-county-md/': ['Howard County trash pickup', 'Howard County trash pickup runs weekly, up to 4 cans or bags under 40 pounds each. See recycling, yard trim dates, holidays and how to book bulk items.'],
  '/trash-pickup/rockville-md/': ['Rockville trash pickup', 'Rockville trash pickup is weekly, Monday to Thursday by address, with carts out by 6:00 AM. See recycling, yard waste, extra bags and special collections.'],
  '/recycling-centers/maryland/frederick-county/': ['Frederick County recycling', 'Frederick County recycling is picked up every other week. See how to find your week, what goes in the blue cart and the free drop-off on Reichs Ford Road.'],
  '/bulk-trash/montgomery-county-md/': ['Montgomery County, MD bulk trash pickup', 'Montgomery County, MD bulk trash pickup must be booked through MC311, up to five times a year. See deadlines, accepted items and the free drop-off option.'],
  '/bulk-trash/prince-georges-county-md/': ['PG County bulk trash pickup', 'PG County bulk trash pickup takes up to four items a week with no appointment. See what still needs a PGC311 booking, set-out times and drop-off sites.'],
  '/bulk-trash/baltimore-county-md/': ['Baltimore County bulk trash pickup', 'Baltimore County bulk trash pickup comes twice a year, up to three items each time, with no call needed. See how to find your dates and what is refused.'],
  '/landfills/maryland/baltimore-county-drop-off-centers/': ['Baltimore County dump sites', 'Baltimore County dump sites for residents: White Marsh, Cockeysville and Halethorpe. See hours, the 10 free visits a year, fees and what each one takes.'],
  '/bulk-trash/phoenix-az/': ['Phoenix bulk trash pickup', 'Phoenix bulk trash pickup is by appointment, up to four times a year. See how to book, the 10 cubic yard limit, set-out times and what is not taken.'],
  '/bulk-trash/gilbert-az/': ['Gilbert bulk trash pickup', 'Gilbert bulk trash pickup comes about every five weeks by zone, with no booking. See set-out times, the pile size limit and the $100 oversize pickup.'],
  '/bulk-trash/glendale-az/': ['Glendale bulk trash pickup', 'Glendale bulk trash pickup comes once a month by section. See when to set items out, pile size rules and how to avoid the $99 fine.'],
  '/bulk-trash/scottsdale-az/': ['Scottsdale bulk trash pickup', 'Scottsdale bulk trash pickup is monthly by area, with no booking. See your collection week, the 5:00 AM Monday deadline, pile sizes and brush rules.'],
  '/bulk-trash/buckeye-az/': ['Buckeye bulk trash pickup', 'Buckeye bulk trash pickup is by request, up to four times a year. See how to book two business days ahead, the 6 by 6 by 6 foot limit and refused items.'],
  '/bulk-trash/surprise-az/': ['Surprise bulk trash pickup', 'Surprise bulk trash pickup is by appointment at (623) 222-1900. See the 20 cubic yard yearly allowance, where to put the pile and what is not taken.'],
  '/bulk-trash/mesa-az/': ['Mesa bulk trash pickup', 'Mesa bulk trash pickup is a paid service, from $31.00 a load for city trash customers. See how to book, load size, set-out times and refused items.'],
  '/bulk-trash/peoria-az/': ['Peoria, AZ bulk trash pickup', 'Peoria, AZ bulk trash pickup is by appointment, two collections a year. See how to request one, pile size, set-out rules and the paid special haul.'],
  '/bulk-trash/dallas-tx/': ['Bulk trash pickup in Dallas', 'Bulk trash pickup in Dallas comes once a month, up to 10 cubic yards. See set-out days, what the city refuses, extra charges and drop-off sites.'],
  '/bulk-trash/fort-worth-tx/': ['Bulk trash pickup in Fort Worth', 'Bulk trash pickup in Fort Worth comes once a month, with up to 10 cubic yards free. See set-out times, extra fees and the four city drop-off stations.'],
  '/bulk-trash/houston-tx/': ['Heavy trash pickup in Houston', 'Heavy trash pickup in Houston runs every other month, up to 8 cubic yards. See the months, set-out times, what is taken and the city drop-off centers.'],
  '/bulk-trash/austin-tx/': ['Austin bulk pickup', 'Austin bulk pickup is on demand, up to three times a year. See how to book by app or 3-1-1, how to sort your piles and what the city will not take.'],
  '/bulk-trash/mckinney-tx/': ['McKinney bulk trash pickup', 'McKinney bulk trash pickup is by appointment, up to 12 a year at no extra cost. See how to book before noon, size limits, Freon rules and refused items.'],
  '/bulk-trash/frisco-tx/': ['Frisco bulk trash pickup', 'Frisco bulk trash pickup is once a month, up to five items under 6 ft and 50 pounds. See how to reserve a spot, metal pickup and free drop-off sites.'],
  '/bulk-trash/richardson-tx/': ['Richardson bulk pickup', 'Richardson bulk pickup (BABIC) is free but must be requested by midnight the night before. See your day, what is taken, what is refused and drop-off sites.'],
  '/bulk-trash/allen-tx/': ['Bulk trash pickup in Allen, TX', 'Bulk trash pickup in Allen, TX is one Saturday a month, with no booking. See which Saturday is yours, the 6 cubic yard limit, brush rules and drop-offs.'],
  '/bulk-trash/san-antonio-tx/': ['San Antonio bulk trash pickup', 'San Antonio bulk trash pickup comes twice a year, and brush twice a year. See set-out rules, the 8 cubic yard limit, extra pickup fees and free drop-offs.'],
  '/bulk-trash/corpus-christi-tx/': ['Corpus Christi brush and bulk pickup', 'Corpus Christi brush and bulk pickup runs by section, about every seven months. See the 2027 set-out dates for all 26 sections, pile limits and fees.'],
  '/bulk-trash/goodyear-az/': ['Goodyear bulk trash pickup', 'Goodyear bulk trash pickup is once a month on a set weekday, with no booking. See how to find your day, set-out times, the pile limit and refused items.'],
  '/bulk-trash/tempe-az/': ['Tempe bulk trash pickup', 'Tempe bulk trash pickup comes about every other month. See all 2027 collection weeks for Areas A to H, set-out rules and the 10 cubic yard limit.'],
  '/bulk-trash/queen-creek-az/': ['Queen Creek bulk trash pickup', 'Queen Creek bulk trash pickup is once a month and must be booked by noon the business day before. See accepted items, the 6 cubic yard limit and 2027 fees.'],
  '/bulk-trash/baltimore-md/': ['Baltimore City bulk trash pickup', 'Baltimore City bulk trash pickup is one Saturday a month, three items, booked through 311. See the four-day deadline, what is taken and free drop-off sites.'],
  '/bulk-trash/chandler-az/': ['Chandler bulk trash pickup', 'Chandler bulk trash pickup is by request, with four free loads a year and $43 after that. See how to schedule, the pile size limit and what is refused.'],
  '/bulk-trash/round-rock-tx/': ['Round Rock bulk trash pickup', 'Round Rock bulk trash pickup is one free load a year, up to 5 cubic yards. See how to book a week ahead, what is refused and where to take brush.'],
  '/bulk-trash/denton-tx/': ['Denton bulk trash pickup', 'Denton bulk trash pickup covers two items a week if you book first. See the $5 extra item fee, the $20 appliance pickup, brush rules and landfill rates.'],
  '/bulk-trash/melissa-tx/': ['Melissa bulk trash pickup', 'Melissa bulk trash pickup is once a month, with no booking. See every 2027 date by trash day, the 4 cubic yard limit, brush rules and free landfill visits.'],
  '/bulk-trash/sachse-tx/': ['Sachse bulk trash pickup', 'Sachse bulk trash pickup is once a month, in the week of the second or fourth Monday. See set-out times, the 6 cubic yard limit and what is not taken.'],
  '/bulk-trash/wylie-tx/': ['Wylie bulk trash pickup', 'Wylie bulk trash pickup is one Saturday a month, set by your trash day. See which Saturday is yours, the 4 cubic yard limit and the free Saturday drop-off.'],
  '/bulk-trash/little-elm-tx/': ['Little Elm bulk trash pickup', 'Little Elm bulk trash pickup comes twice a month, in yellow or blue weeks. See early 2027 dates, the 6 cubic yard limit, brush rules and what is refused.'],
  '/trash-pickup/arlington-tx/': ['Arlington, TX trash pickup', 'Arlington, TX trash pickup is once a week, with recycling, brush and bulky items on the same day. See set-out times, limits and missed pickup contacts.'],
  '/trash-pickup/plano-tx/': ['Plano trash pickup', 'Plano trash pickup is weekly, recycling every other week and bulky waste once a month. See how to find your days, cart rules, holidays and drop-offs.'],
  '/trash-pickup/el-paso-tx/': ['El Paso trash pickup', 'El Paso trash pickup is on a set weekday by address. See the bin rules, recycling weeks, the $35 bulky pickup and the five Citizen Collection Stations.'],
  '/trash-pickup/montgomery-county-md/': ['Montgomery County trash pickup', 'Montgomery County trash pickup is weekly, with bins out by 7 AM. See how to find your day, the 2027 holiday changes and whether you have county service.'],
  '/trash-pickup/baltimore-md/': ['Baltimore City trash pickup', 'Baltimore City trash pickup is weekly with a 96-gallon limit per address. See how to find your day, get a free city can and book yard waste.'],
  '/trash-pickup/baltimore-county-md/': ['Baltimore County trash pickup', 'Baltimore County trash pickup runs once or twice a week by address. See set-out times, yard waste weeks, holiday changes and when 2027 schedules post.'],
  '/trash-pickup/bowie-md/': ['Bowie trash pickup', 'Bowie trash pickup is twice a week by neighborhood, with recycling once a week. See the neighborhood table, bulk item rules and what happens on holidays.'],
  '/trash-pickup/houston-tx/': ['Houston trash pickup', 'Houston trash pickup is weekly, with carts out by 6 AM. See every 2027 holiday change, the new monthly fee, yard waste rules and drop-off centers.'],
  '/trash-pickup/dallas-tx/': ['Dallas trash pickup', 'Dallas trash pickup is weekly for garbage and recycling, with carts out by 7 AM. See how to find your day, extra cart costs and drop-off sites.'],
  '/trash-pickup/fort-worth-tx/': ['Fort Worth trash pickup', 'Fort Worth trash pickup, recycling and yard waste share one weekly day. See set-out times, cart colors, Pay Bags and how to report a missed pickup.'],
  '/trash-pickup/irving-tx/': ['Irving trash pickup', 'Irving trash pickup is twice a week, with recycling, brush and bulky items weekly. See bag limits, holiday rules and the free daily landfill drop-off.'],
  '/trash-pickup/frisco-tx/': ['Frisco trash pickup', 'Frisco trash pickup and recycling run weekly on the same day, out by 7 AM. See holiday delays, the $15 appliance pickup and chemical drop-off hours.'],
  '/trash-pickup/mesquite-tx/': ['Mesquite trash pickup', 'Mesquite trash pickup is twice a week in Dallas County and weekly in Kaufman County. See the 2027 holiday list, cart costs and bulky item rules.'],
  '/trash-pickup/san-angelo-tx/': ['San Angelo trash pickup', 'San Angelo trash pickup is weekly, while recycling and bulk pickup alternate weeks. See the Red and Blue 2027 weeks, accepted items and holidays.'],
  '/trash-pickup/victoria-tx/': ['Victoria, TX trash pickup', 'Victoria, TX trash pickup is weekly and recycling every other week. See cart rules, yard waste, two free bulky pickups a year and holiday changes.'],
  '/trash-pickup/phoenix-az/': ['Phoenix trash pickup', 'Phoenix trash pickup and recycling are weekly on the same day, out by 5:30 AM. See July 2026 rates, how to find your day and which holidays change it.'],
  '/trash-pickup/surprise-az/': ['Surprise, AZ trash pickup', 'Surprise, AZ trash pickup runs Monday to Thursday by color zone, out by 6 AM. See your zone day, holiday changes and 2027 free cleanup dates.'],
  '/recycling-centers/texas/garland/': ['Garland recycling center', 'Garland Recycling Center at 1426 Commerce Street: open six days a week, free for residents. See hours, accepted items and where electronics go.'],
  '/recycling-centers/texas/killeen/': ['Killeen recycling center', 'Killeen Recycling Center at 111 E. Avenue F is free and open weekdays 10 to 5. See weekend trailer locations, accepted plastics, glass and oil.'],
  '/recycling-centers/texas/mcallen/': ['McAllen recycling center', 'McAllen Recycling Center at 4101 N. Bentsen Road: hours, accepted items, tire and appliance drop-off with a water bill, and free compost for residents.'],
  '/recycling-centers/texas/abilene/': ['Abilene recycling center', 'Abilene Recycling Center at 2209 Oak Street takes cans, metal, tires, paint and chemicals. See hours, tire fees and where furniture and brush go.'],
  '/trash-pickup/killeen-tx/': ['Killeen trash pickup', 'Killeen trash pickup is weekly, with carts out by 7 AM. See the four area days, what is free, bulky pickup from $21 and where to recycle.'],
  '/trash-pickup/midland-tx/': ['Midland, TX trash pickup', 'Midland, TX trash pickup is twice a week by curb cart or alley bin. See your days, free furniture pickup, collection center hours and holiday changes.'],
  '/trash-pickup/league-city-tx/': ['League City trash pickup', 'League City trash pickup is twice a week by color zone. See Yellow, Green and Blue days, set-out times, heavy trash rules and skipped holidays.'],
  '/trash-pickup/pasadena-tx/': ['Pasadena, TX trash pickup', 'Pasadena, TX trash pickup is twice a week by city or Frontier crews. See heavy trash weeks, who serves you, free bins and the free landfill load.'],
  '/trash-pickup/pearland-tx/': ['Pearland trash pickup', 'Pearland trash pickup is twice a week, with weekly recycling and bulk. See your days, set-out times, the 2 cubic yard limit and 2027 holidays.'],
  '/trash-pickup/new-braunfels-tx/': ['New Braunfels trash pickup', 'New Braunfels trash pickup is weekly and starts at 6 AM. See rates, recycling weeks, extra bag tags, the $43.30 bulky pickup and holiday changes.'],
  '/trash-pickup/round-rock-tx/': ['Round Rock trash pickup', 'Round Rock trash pickup is weekly, with up to 7 extra items beside the cart. See set-out times, recycling weeks, the monthly rate and holiday delays.'],
  '/trash-pickup/grapevine-tx/': ['Grapevine, TX trash pickup', 'Grapevine, TX trash pickup is twice a week, blue cart only. See which Tuesday or Wednesday takes extra bags and bulk, plus cart fees and drop-offs.'],
  '/trash-pickup/mansfield-tx/': ['Mansfield, TX trash pickup', 'Mansfield, TX trash pickup is twice a week, with weekly recycling. See your days, the 35 pound limit, holiday delays and chemical drop-off dates.'],
  '/trash-pickup/corpus-christi-tx/': ['Corpus Christi trash pickup', 'Corpus Christi trash pickup is weekly, out by 7:30 AM. See the three 2027 holiday changes by zone, extra cart costs and the free 2 cubic yard drop-off.'],
  '/trash-pickup/edinburg-tx/': ['Edinburg, TX trash pickup', 'Edinburg, TX trash pickup is weekly and does not change on holidays. See set-out times, monthly brush weeks, recycling and free landfill visits.'],
  '/trash-pickup/scottsdale-az/': ['Scottsdale trash pickup', 'Scottsdale trash pickup needs containers out by 5 AM. See how to find your day, the two 2027 holiday changes, alley rules and extra cart costs.'],
  '/trash-pickup/harford-county-md/': ['Harford County trash pickup', 'Harford County trash pickup is run by private haulers, not the county. See the three licensed companies, drop-off hours and fees from $8 a car.'],
  '/recycling-centers/texas/round-rock/': ['Round Rock recycling center', 'Round Rock recycling center at 310 Deepwood Drive takes glass, foam, oil and paint. See hours, chemical drop-off times and what it turns away.'],
  '/recycling-centers/texas/pearland/': ['Pearland recycling center', 'Pearland recycling center at 5800 Magnolia Parkway reopens January 5, 2027. See hours, TV and appliance fees, and which days take paint.'],
  '/recycling-centers/texas/new-braunfels/': ['New Braunfels recycling center', 'New Braunfels recycling center at 488 S. Castell Avenue is for city residents. See hours, the midday break, accepted items and where electronics go.'],
  '/recycling-centers/texas/edinburg/': ['Edinburg recycling center', 'Edinburg recycling center on US-281 Business is open seven days a week. See drive-through hours, accepted items, glass and motor oil drop-off.'],
  '/recycling-centers/texas/conroe/': ['Conroe recycling center', 'Conroe recycling center is open Monday to Friday and takes tires from $4. Compare hours, fees and items at all four Montgomery County, TX centers.'],
};
