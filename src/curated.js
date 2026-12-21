// Hand-checked content per facility, keyed by facility id ('tx-<TCEQ id>').
// A page is ready to index only with hours, fees, 3 licensed images and nothing in `blocking`.
// Fields:
//   checked (ISO date), operator, lede, about, public, phone, address {street, city, zip} (operator's own),
//   hours [[day, hours]], hoursNote, fees [[item, fee]], feesNote, payment, notFound [...] (looked, not on the
//   operator's pages), blocking [...] (why the page is not ready yet), accepts [...], faq [[q, a]],
//   sources [[name, url]], images [...] (see IMG below and QUY_TAC_ANH_SEO.md).
// Images: `commons` is the Wikimedia Commons file name. scripts/fetch_images.mjs downloads it at build time
// on Workers Builds and writes /img/f/<slug>.webp (up to 1200 px wide, 3:2), <slug>-600.webp and, for the
// first image, <slug>-og.jpg (1200x630). `srcW` is the source width, used for width/height attributes.

const CC = {
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'Public domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
  'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/',
};
const IMG = (slug, commons, srcW, license, credit, alt, caption) => {
  const w = Math.min(1200, srcW), h = Math.round(w * 2 / 3);
  return { slug, commons, srcW, src: `/img/f/${slug}.webp`, src600: `/img/f/${slug}-600.webp`, w, h, license, licenseUrl: CC[license],
    credit, alt, caption, page: 'https://commons.wikimedia.org/wiki/File:' + commons };
};
const NARA_PD = 'Public domain';
const CHECKED = '2026-12-15';

export const CURATED = {
  'tx-62': {
    checked: CHECKED, operator: 'City of Dallas Sanitation Services', phone: '(214) 670-0977',
    lede: 'Run by the City of Dallas and open to both residents and commercial haulers, with free household drop-off for Dallas residents.',
    about: 'McCommas Bluff is the City of Dallas landfill in southeast Dallas. The city sets its gate rates each fiscal year; the rates below took effect October 1, 2026.',
    public: 'Yes. The city says the landfill is open to commercial and residential customers. Dallas residents can drop off household waste for free in a car, pickup or trailer under 15 feet, with a Texas driver’s license showing a Dallas address or a Dallas water bill.',
    hours: [['Monday to Friday', '5:00 AM – 8:00 PM'], ['Saturday', '6:00 AM – 4:00 PM'], ['Sunday', 'Closed']],
    fees: [
      ['Commercial gate rate', '$45.78 per ton'],
      ['Environmental fee', '$2.00 per ton'],
      ['Customer processing fee (single loads paid by cash, check or card)', '$2.00 per ton'],
      ['Help unloading', '$54.00 per load + 8.25% tax'],
      ['Tipper use', '$100.00 per use + tax'],
      ['Uncovered load', '$40.00'],
      ['Dallas residents, household waste (car, pickup or trailer under 15 ft)', 'Free with proof of Dallas address'],
    ],
    feesNote: 'Rates are the City of Dallas fiscal year 2026–27 sanitation rates, effective October 1, 2026. The landfill’s own page still showed the older $43.60 per ton when checked.',
    payment: 'Cash, check or card',
    notFound: ['a minimum charge per load', 'fees for single items such as mattresses or appliances', 'the current holiday schedule'],
    accepts: ['Household and commercial trash', 'Brush and yard waste', 'Construction and demolition debris', 'Appliances with refrigerant removed', 'Tires from Dallas residents, up to 6 a year, 25 inches or smaller', 'Electronics from Dallas residents only'],
    sources: [
      ['City of Dallas: McCommas Bluff Landfill', 'https://dallascityhall.com/departments/sanitation/Pages/mccommas_bluff.aspx'],
      ['City of Dallas: Landfill and transfer stations', 'https://dallascityhall.com/departments/sanitation/Pages/Landfill-and-Transfer-stations.aspx'],
      ['City of Dallas: FY 2026-27 sanitation rate changes', 'https://dallascityhall.com/departments/sanitation/Pages/FY%202026-27%20Rate%20Changes.aspx'],
    ],
    images: [
      IMG('mccommas-bluff-landfill-dallas-trinity-river-skyline', 'Downtown_Dallas_from_the_Trinity_River.jpg', 1024, 'CC BY 2.0', 'nthomas76207',
        'Downtown Dallas skyline seen from the Trinity River, the city that runs McCommas Bluff Landfill', 'Downtown Dallas from the Trinity River. McCommas Bluff Landfill sits along the Trinity in southeast Dallas.'),
      IMG('landfill-compactor-on-working-face', 'Landfill_compactor.jpg', 1280, 'Public domain', 'Ropable',
        'Steel-wheeled compactor spreading and packing trash at a landfill working face', 'A landfill compactor packs fresh trash at the working face. Example photo, not taken at McCommas Bluff.'),
      IMG('trash-dumped-into-sanitary-landfill-trench-epa-documerica', 'SOLID_WASTE_IS_DUMPED_INTO_TRENCHES_AT_THIS_SANITARY_LANDFILL_-_NARA_-_543896.jpg', 3000, NARA_PD, 'Jim Olive, EPA Documerica (US National Archives)',
        'Truck dumping solid waste into a trench at a sanitary landfill', 'Trash dumped into a trench at a sanitary landfill, from the EPA’s 1970s Documerica project.'),
    ],
  },

  'tx-2294': {
    checked: CHECKED, operator: 'North Texas Municipal Water District (NTMWD)', phone: '469-626-4452',
    lede: 'Run by the North Texas Municipal Water District. Paid loads are charged by the ton with a 1-ton minimum; residents of six member cities get free drop-offs.',
    about: 'The 121 Regional Disposal Facility near Melissa is one of the North Texas Municipal Water District’s solid waste sites, serving Collin County member cities.',
    public: 'Yes, as a paying customer by card or an NTMWD account. Residents of Allen, Frisco, McKinney, Melissa, Plano and Richardson can also drop off waste free twice a month with a utility bill.',
    hours: [['Monday to Friday', '7:00 AM – 5:00 PM'], ['Saturday', '8:00 AM – 3:00 PM'], ['Sunday', 'Closed']],
    hoursNote: 'Closed New Year’s Day, Memorial Day, July 4, Labor Day, Thanksgiving and Christmas.',
    fees: [
      ['Waste by weight', '$52.00 per ton'],
      ['Minimum charge', '1 ton ($52.00)'],
      ['Tires, 24.5 inches or smaller', '$5.00 each'],
      ['Roofing shingles', '$150.00 extra'],
      ['Pull-off help', '$25.00'],
      ['Leaving after 5:30 PM weekdays or 3:30 PM Saturday', '$100.00 extra'],
      ['Residents of Allen, Frisco, McKinney, Melissa, Plano, Richardson', 'Free, twice a month, with a utility bill'],
    ],
    payment: 'Credit or debit card, or an NTMWD commercial account',
    notFound: ['whether cash or checks are taken', 'fees for mattresses, appliances or uncovered loads'],
    sources: [
      ['NTMWD: Solid waste facilities', 'https://www.ntmwd.com/297/Solid-Waste-Facilities'],
      ['NTMWD: Free waste drop-off', 'https://www.ntmwd.com/428/Free-Waste-Drop-Off'],
    ],
    images: [
      IMG('collin-county-courthouse-mckinney-texas', 'Collin_county_tx_courthouse.jpg', 2173, 'CC BY 4.0', 'Larry D. Moore',
        'Collin County courthouse in McKinney, Texas, the county served by the 121 Regional Disposal Facility', 'The Collin County courthouse in McKinney. The 121 Regional Disposal Facility serves Collin County cities.'),
      IMG('landfill-gas-collection-wells-epa-lmop', 'Landfill_gas_collection_system.JPG', 1541, 'Public domain', 'US EPA Landfill Methane Outreach Program',
        'Landfill gas collection wells and pipes on a closed landfill cell', 'Gas collection wells on a landfill cell. Example photo from the EPA, not taken at this site.'),
      IMG('landfill-working-face-trash-and-machinery', 'Landfill_face.JPG', 3264, 'Public domain', 'Ashley Felton',
        'Open working face of a landfill with fresh trash and a bulldozer', 'The open working face of a landfill, where loads are unloaded. Example photo, not taken at this site.'),
    ],
  },

  'tx-358b': {
    checked: CHECKED,
    operator: "Republic Services, for the City of Arlington",
    phone: "817-354-2300",
    address: {"street":"800 Mosier Valley Rd","city":"Arlington","zip":"76040"},
    lede: "The City of Arlington landfill, run by Republic Services. Arlington water customers get 3 free drop-offs a year.",
    about: "The City of Arlington owns the landfill and contracts with Republic Services to run it. The state facility list gives the mailing city as Euless; the city lists the same address in Arlington. The landfill does not take household hazardous waste; the city sends residents to the Fort Worth Environmental Collection Center.",
    public: "Yes. The city publishes resident rates and gives Arlington water account holders 3 free drop-offs a year with a Texas driver’s license or ID.",
    hours: [["Monday to Saturday","7:00 AM – 4:30 PM"],["Sunday","Closed"]],
    hoursNote: "Weather permitting. Two dated city news posts (December 2025 and June 2026) give these hours. The city's general garbage and recycling page still shows older Monday to Friday, 8 AM to 5 PM hours, so call before you go.",
    fees: [["Arlington water customers, first 3 drop-offs a year","Free"],["Car, pickup or trailer under 8 ft","$21.00 per load"],["Trailer 8 ft or longer, or larger vehicle","$41.00 per ton, 1-ton minimum"],["Grass and leaves, taken out of bags","Free"],["Brush, pickup load","$11.00"],["Brush, single-axle trailer","$60.00"],["Brush, double-axle trailer","$82.00"],["Load not tarped properly","$13.00"],["Car or pickup tire, no rim (limit 4)","$6.00 each"],["Car or pickup tire on a rim","$11.00 each"],["Large truck tire, no rim","$18.00 each"],["Livestock","$9.00 per animal"]],
    feesNote: "These are the city’s rates for Arlington residents. Non-resident rates were not on the city’s pages.",
    notFound: ["payment methods","holiday closures","rates for non-residents","which of the two city phone numbers is the scale house line"],
    blocking: [],
    accepts: ["Household trash and bulky items","Grass, leaves and brush","Tires, with a fee and a limit of 4 car tires"],
    sources: [["City of Arlington: Garbage and recycling rates and fees","https://www.arlingtontx.gov/City-Services/Garbage-Recycling/Garbage-Recycling-Info/Garbage-Recycling-Rates-Fees"],["City of Arlington: 3 free landfill drop-offs a year (June 2026)","https://www.arlingtontx.gov/News-Articles/2026/June/Arlington-Residents-Get-3-Free-Landfill-Drop-Offs-Per-Year"],["City of Arlington: Garbage and recycling","https://www.arlingtontx.gov/City-Services/Garbage-Recycling"],["City of Arlington: Christmas tree recycling at the landfill (December 2025)","https://www.arlingtontx.gov/News-Articles/2025/December/Christmas-Tree-Recycling-Available-Dec.-26-2025-to-Jan.-15-2026"]],
    phoneNote: "The city also lists 817-354-2305 for landfill questions in its June 2026 news post.",
    images: [
      IMG('arlington-texas-entertainment-district-aerial', 'Arlington_Texas_Entertainment_District.jpg', 720, 'CC BY-SA 4.0', 'City of Arlington Office of Communication',
        'Aerial view of the Arlington, Texas entertainment district, the city that owns Arlington Landfill', 'Arlington’s entertainment district. The city owns the landfill on Mosier Valley Road.'),
      IMG('shredded-yard-waste-mulch-pile', 'Mulch_shredded_yard_waste.JPG', 2048, 'CC BY-SA 3.0', 'Dvortygirl',
        'Pile of shredded yard waste turned into mulch', 'Shredded yard waste. Arlington takes de-bagged grass and leaves free. Example photo, not taken at this site.'),
      IMG('trash-piled-at-landfill-before-covering', 'Trash_Landfill.jpg', 3648, 'CC BY 2.0', 'bsabarnowl',
        'Household trash piled at a landfill before it is covered', 'Household trash at a landfill before it is covered with soil. Example photo, not taken at this site.'),
    ],
  },

  'tx-1590b': {
    checked: CHECKED,
    operator: "City of Denton Solid Waste and Recycling",
    lede: "Run by the City of Denton. The city takes card payments only and charges extra for late arrivals and loose loads.",
    public: "Yes, with a driver’s license or state ID. Liquids, paint, batteries, tires and hazardous waste are not accepted. Denton residents get a resident rate with a Denton utility bill.",
    fees: [["Gate rate, City of Denton residents and businesses","$45.50 per ton"],["Gate rate, non-Denton customers","$49.50 per ton"],["Minimum charge","$26.50 per load"],["Construction and demolition debris","$66.50 per ton"],["Shingles","$125.00 per ton"],["Clean concrete","$23.50 per ton"],["Electronics, Denton residents","$11.50 per item"],["Electronics, non-residents","$20.00 per item"],["Appliances","$11.50 per item"],["Arriving after 3:45 PM","$120.00 after-closing fee, paid in advance"],["Unsecured load, first time","$25.00"],["Unsecured load, later times","$30.00"]],
    feesNote: "From the city's solid waste rate ordinance (Ordinance 26-0572, approved September 22, 2026; schedules effective October 1, 2026). The resident rate needs a City of Denton utility bill and a driver's license. Brush and green waste have separate per-ton rates in the same ordinance.",
    payment: "Credit card, debit card or tap only; no cash",
    notFound: ["exact brush and green waste rate tiers (the ordinance text did not read cleanly)","a direct landfill phone number (the page gives only the city's general line, (940) 349-7311)"],
    blocking: [],
    accepts: ["Household and commercial trash","Brush and yard waste"],
    sources: [["City of Denton: Landfill","https://www.cityofdenton.com/359/Landfill"],["City of Denton: Solid Waste Rate Ordinance 26-0572 (effective Oct 1, 2026)","https://www.cityofdenton.com/DocumentCenter/View/782/Fiscal-Year-2022---2023-Solid-Waste-Rate-Ordinance"]],
    address: {"street":"1527 S. Mayhill Rd","city":"Denton","zip":"76208"},
    hours: [["Monday to Saturday","7:00 AM – 4:00 PM (last entry without the after-closing fee 3:45 PM)"],["Sunday","Closed"]],
    hoursNote: "Closed Jan 1, Nov 26 and Dec 25, 2026 and Jan 1, 2027. Open 7 AM to noon on Jan 19, May 25, June 19, July 3, July 4, Sept 7, Nov 11, Nov 27 and Dec 24, 2026. The landfill may close early for weather.",
    images: [
      IMG('denton-county-courthouse-on-the-square', 'Denton_County_Courthouse_On_The_Square.jpg', 5568, 'CC BY-SA 4.0', 'Michael Modecki',
        'Denton County Courthouse on the Square in Denton, Texas, home of the city landfill', 'The Denton County Courthouse on the Square. The City of Denton runs its own landfill on South Mayhill Road.'),
      IMG('landfill-gas-to-energy-plant-california', 'Puente_Hills_Gas-To-Energy_Facility.jpg', 972, 'CC BY 2.0', 'Heidi De Vries',
        'Landfill gas-to-energy plant beside a large landfill', 'A landfill gas-to-energy plant in California. Example photo, not taken at Denton.'),
      IMG('landfill-cell-and-cover-soil-oregon', 'Coffin_Butte_Landfill.jpg', 1737, 'CC BY-SA 4.0', 'Bigcran',
        'Active landfill cell with cover soil and haul roads', 'An active landfill cell with haul roads. Example photo from Oregon, not taken at Denton.'),
    ],
  },

  'tx-2269': {
    checked: CHECKED,
    operator: "City of Corpus Christi Solid Waste Services",
    lede: "The City of Corpus Christi landfill (Cefe Valenzuela Landfill) near Robstown. The city sends residents with small loads to its J.C. Elliott Transfer Station instead.",
    public: "The city lists a $30 charge per visit for commercial customers and sends residents to the J.C. Elliott Transfer Station, which takes small residential loads free.",
    fees: [["Commercial loads, and residential loads over 2 cubic yards or over 100 lbs of construction waste","$30.00 minimum per visit, plus the per-ton rate above the minimum"]],
    notFound: ["a rate by weight","whether residents may unload here","street address (city gives only FM 2444 at County Road 20, 14 miles southwest of City Hall)","direct phone (city says call 3-1-1)"],
    blocking: ["No public hours for Cefe Valenzuela Landfill on any city page (the page only says the state permit allows 24/7 operation), and no per-ton rate is published; the 2027 customer guide PDF has no readable text."],
    sources: [["City of Corpus Christi: Landfill and collection centers","https://www.corpuschristitx.gov/department-directory/solid-waste-services/landfill-and-collection-centers/"]],
    images: [
      IMG('corpus-christi-texas-skyline-bayfront', 'Corpus_Christi_TX_skyline.JPG', 2048, 'CC BY-SA 3.0', 'Simiprof',
        'Corpus Christi, Texas skyline on the bayfront, the city that runs Cefe Valenzuela Landfill', 'The Corpus Christi skyline. The city’s landfill is west of town near Robstown.'),
      IMG('seagulls-over-landfill-epa-documerica', 'ATTRACTED_BY_GARBAGE,_SEAGULLS_FLOCK_BY_THOUSANDS_TO_DUMP_IN_HACKENSACK_MEADOWS_NEAR_FT._LEE_ON_THE_HUDSON_RIVER...._-_NARA_-_549754.jpg', 3000, NARA_PD, 'Gary Miller, EPA Documerica (US National Archives)',
        'Flock of seagulls over an open dump', 'Gulls over an open dump in New Jersey, from the EPA’s 1970s Documerica project. Not this site.'),
      IMG('garbage-truck-peterbilt-320', 'Peterbilt_320_waste_collecting_truck_in_Georgetown.jpg', 4324, 'CC BY-SA 3.0', 'Mr.choppers',
        'Peterbilt 320 garbage collection truck', 'A garbage collection truck. Example photo, not taken in Corpus Christi.'),
    ],
  },

  'tx-79': {
    checked: CHECKED,
    operator: "Republic Services, for the City of San Angelo",
    phone: "325-481-7701",
    lede: "The City of San Angelo landfill on Old Ballinger Highway, run by Republic Services. City residents get one free dump per billing cycle.",
    public: "Yes. City residents can dump once per billing cycle free with their latest water bill and a matching driver’s license; Tom Green County residents once a month with an electric bill.",
    hours: [["Monday to Friday","7:00 AM – 5:30 PM"],["Saturday","7:00 AM – 2:00 PM"],["Sunday","Closed"]],
    hoursNote: "Closed New Year's Day, Martin Luther King Jr. Day, Memorial Day, Independence Day, Labor Day, Thanksgiving and Christmas.",
    fees: [["City residents, once per billing cycle","Free with water bill and matching ID"],["County residents, once a month","Free with electric bill"]],
    notFound: ["payment methods"],
    blocking: ["Paid gate rates are not on the city’s page."],
    accepts: ["Household trash and bulky items","TVs, computers, stereos and cell phones"],
    faq: [["Do I need safety gear at the San Angelo landfill?","Yes, at the working face. The city says anyone unloading there must wear a hard hat and safety vest, and both are available at the scale house."]],
    sources: [["City of San Angelo: Solid waste (landfill tab)","https://www.sanangelo.gov/471/Solid-Waste-Trash-Recycling-Bulk"],["City of San Angelo: Fee schedule","https://www.sanangelo.gov/813/Fee-Schedule"]],
    images: [
      IMG('tom-green-county-courthouse-san-angelo', 'Tom_Green_County_Courthouse,_San_Angelo,_TX_IMG_4399.JPG', 4000, 'CC BY-SA 3.0', 'Billy Hathorn',
        'Tom Green County Courthouse in San Angelo, Texas, where the city landfill is located', 'The Tom Green County Courthouse in San Angelo. County residents can use the city landfill once a month.'),
      IMG('wood-chip-mulch-pile', 'Wood_chip_pile.jpg', 3264, 'CC BY-SA 4.0', 'Geo Lightspeed7',
        'Pile of wood chip mulch', 'Wood chip mulch. The San Angelo landfill gives away free mulch. Example photo, not taken there.'),
      IMG('scrap-metal-items-for-recycling', 'Collection_of_leftover_scrap_metal_items.jpg', 3325, 'CC BY 2.0', 'Anne Lindblom',
        'Pile of scrap metal items sorted for recycling', 'Scrap metal sorted for recycling. Example photo, not taken in San Angelo.'),
    ],
  },

  'tx-73a': {
    checked: CHECKED,
    operator: "City of Amarillo Solid Waste",
    phone: "(806) 359-2056",
    lede: "The City of Amarillo landfill on Bezner Road. Amarillo residents dump normal household waste free; others pay by weight.",
    public: "Yes. City residents unload normal household waste free. Non-residents, businesses and landlords pay by weight, and construction debris is charged even for residents.",
    hours: [["Monday to Saturday","8:00 AM – 5:00 PM (last load 4:30 PM)"],["Sunday","Closed"]],
    hoursNote: "These hours started August 17, 2026. The last load is taken at the scale house at 4:30 PM. The landfill may close on short notice for weather, so call first.",
    fees: [["Amarillo residents, normal household waste","Free"],["Non-residents, businesses, landlords and construction debris","$49.00 per ton, minimum $5.00 per load"],["Loads under 3 cubic yards (when not weighed)","$20.90"],["3 to under 6 cubic yards","$41.79"],["6 to under 12 cubic yards","$83.92"],["12 to under 25 cubic yards","$167.16"],["25 cubic yards or more","$334.33"],["Car bodies, tanks, concrete beams and other large heavy items","$153.24 each"],["Special handling waste","$59.56 per ton, minimum $43.00"],["Tires 12 to 17.5 inches","$1.86 each"],["Tires 18 to 24.5 inches","$5.58 each"],["Tires 25 inches and larger","$11.79 each"]],
    feesNote: "Rates from the City of Amarillo FY 2026-27 budget (Solid Waste Disposal fee schedule, a 24% increase over the old $39.49 per ton), for the fiscal year that began October 1, 2026. The landfill page itself lists no amounts, so ask at the scale house if a rate looks different.",
    notFound: ["payment methods","a mattress fee"],
    blocking: [],
    accepts: ["Household trash","Construction debris, for a fee","Tires and mattresses, for a fee","Appliances only with a Freon removal certificate"],
    sources: [["City of Amarillo: Amarillo Landfill","https://www.amarillo.gov/solid-waste/amarillo-landfill/"],["City of Amarillo: New operating hours for city landfill (Aug 2026)","https://www.amarillo.gov/news/2026/08/03/coa-announces-new-operating-hours-for-city-landfill/"],["City of Amarillo: FY 2026-27 budget, fee changes (PDF)","https://www.amarillo.gov/wp-content/uploads/2026/09/proposed-annual-budget-fiscal-year-2026-2027-after-council-review-09-24-26-compressed.pdf"]],
    images: [
      IMG('amarillo-texas-skyline', 'Amarillo_skyline,_2007.jpg', 1632, 'Public domain', 'Samuel Capps',
        'Amarillo, Texas skyline, the city that runs Amarillo Landfill', 'Downtown Amarillo. The city runs its landfill east of town on Bezner Road.'),
      IMG('trash-dumped-in-sanitary-landfill-trench-documerica', 'SOLID_WASTE_IS_DUMPED_INTO_TRENCHES_AT_A_SANITARY_LANDFILL_(FROM_THE_DOCUMERICA-1_EXHIBITION._FOR_OTHER_IMAGES_IN..._-_NARA_-_553041.jpg', 3000, NARA_PD, 'Jim Olive, EPA Documerica (US National Archives)',
        'Solid waste being dumped into a sanitary landfill trench', 'Trash dumped into a landfill trench, from the EPA’s 1970s Documerica project. Not this site.'),
      IMG('landfill-liner-geomembrane-installation', 'Geomembrane_installation.jpg', 1768, 'CC BY 3.0', 'Werner W. Müller and Fokke Saathoff',
        'Workers installing a plastic geomembrane liner at the base of a landfill cell', 'Installing the plastic liner at the bottom of a new landfill cell. Example photo, not taken in Amarillo.'),
    ],
  },

  'tx-1405b': {
    checked: CHECKED, operator: 'WM, for Williamson County', phone: '(512) 759-8881',
    lede: 'The Williamson County landfill near Hutto, run by WM. Cars and pickups pay a flat rate; trailers and commercial loads pay by the ton.',
    about: 'Williamson County owns the landfill on Landfill Road (County Road 128) east of Hutto and contracts WM to run it. A recycling center on site is for county residents.',
    public: 'Yes. The landfill takes residential and commercial loads. A safety vest is required to unload.',
    hours: [['Monday to Friday', '7:00 AM – 5:00 PM (hand unloading until 4:00 PM)'], ['Saturday', '7:00 AM – 12:00 PM'], ['Sunday', 'Closed']],
    hoursNote: 'Closed Thanksgiving, Christmas and New Year’s Day.',
    fees: [
      ['Commercial or trailered loads', '$52.90 per ton, plus fees'],
      ['Car, SUV or pickup with no trailer', '$45.00 per load, plus fees'],
      ['Brush', '$9.50 per cubic yard'],
      ['Pull-off help', '$30.00'],
      ['Mattress', '$20.00 each'],
      ['Uncovered load', '$30.00'],
      ['Safety vest (required, if you have none)', '$5.31'],
      ['Fridges, freezers, air conditioners (recycling center)', '$40.00 each'],
      ['Latex paint', 'Free up to 10 gallons a day, then $7.50 a gallon'],
    ],
    feesNote: 'WM lists these as the rates in effect from August 1, 2024. Ask at the gate whether a newer rate applies.',
    notFound: ['payment methods'],
    sources: [
      ['WM: Williamson County Landfill', 'https://williamsoncountylandfill.wm.com'],
      ['WM: Williamson County Landfill facility page', 'https://www.wm.com/us/en/facility/williamson-county-landfill'],
    ],
    images: [
      IMG('williamson-county-courthouse-georgetown-texas', 'Williamson_county_courthouse_2008.jpg', 1910, 'CC BY 4.0', 'Larry D. Moore',
        'Williamson County courthouse in Georgetown, Texas; the county owns the Hutto landfill', 'The Williamson County courthouse in Georgetown. The county owns the landfill near Hutto.'),
      IMG('new-landfill-cell-preparation-oregon', 'Knott_Landfill_-_Deschutes_County,_Oregon.jpg', 2576, 'CC BY-SA 4.0', 'Tequask',
        'New landfill cell being prepared with graded slopes and liner', 'A new landfill cell being prepared. Example photo from Oregon, not taken at Hutto.'),
      IMG('dump-truck-at-fresh-kills-landfill-documerica', 'DUMPING_LANDFILL_AT_FRESH_KILLS,_ON_THE_WEST_SHORE_OF_STATEN_ISLAND_-_NARA_-_548348.jpg', 2928, NARA_PD, 'Chester Higgins Jr., EPA Documerica (US National Archives)',
        'Truck dumping trash at the Fresh Kills landfill on Staten Island', 'A truck unloads at the Fresh Kills landfill in New York, from the EPA’s Documerica project. Not this site.'),
    ],
  },

  'tx-956c': {
    checked: CHECKED, operator: 'City of Edinburg Solid Waste Management', phone: '(956) 381-5635',
    address: { street: '8601 N Jasman Rd', city: 'Edinburg', zip: '78542' },
    lede: 'The Edinburg Regional Disposal Facility, run by the City of Edinburg. Residents unload free; businesses and outside haulers pay by the yard or ton.',
    about: 'The city calls the site the Edinburg Regional Disposal Facility. It is north of Edinburg on North Jasman Road in Hidalgo County.',
    public: 'Yes. Edinburg residents unload household trash, brush, appliances and yard waste free with a Texas driver’s license or ID and a city utility bill. Businesses and outside haulers pay.',
    hours: [['Monday to Friday', '7:30 AM – 5:30 PM'], ['Saturday', '7:30 AM – 1:30 PM'], ['Sunday', 'Closed']],
    hoursNote: 'Closed on city holidays. Trailers must be in line 30 minutes before closing.',
    fees: [
      ['Edinburg residents (household, brush, appliances, yard waste)', 'Free with ID and utility bill'],
      ['Businesses and contractors inside the city', '$8.33 per cubic yard or $25.00 per ton'],
      ['Haulers from outside the city', '$11.67 per cubic yard or $35.00 per ton'],
      ['Minimum charge', '$25.00 per load'],
      ['Resident tires', 'First 4 a year free, then $5.00 each'],
      ['Uncovered load', '15% surcharge'],
    ],
    payment: 'Credit cards only; no cash or checks',
    sources: [
      ['City of Edinburg: Landfill disposal services', 'https://cityofedinburg.com/departments/solid_waste_management/landfill_disposal_services.php'],
      ['City of Edinburg: Using the landfill', 'https://cityofedinburg.com/departments/solid_waste_management_landfill/using_the_landfill.php'],
      ['City of Edinburg: Landfill fees (PDF)', 'https://cms7files.revize.com/edinburgtx/revize_photo_gallery/solidwastemanagement/Fees.pdf'],
    ],
    images: [
      IMG('museum-of-south-texas-history-edinburg', 'Old_Hidalgo_County_Jail_Edinburg_Texas_2021.jpg', 2719, 'CC BY 4.0', 'Larry D. Moore',
        'Old Hidalgo County Jail, now the Museum of South Texas History, in Edinburg, Texas', 'The old Hidalgo County jail in downtown Edinburg, now part of the Museum of South Texas History.'),
      IMG('dump-truck-unloading-debris', 'M817_dump_truck_unloads_debris.jpg', 2822, 'Public domain', 'PH2 T. A. Hanes, US Navy',
        'Dump truck raising its bed to unload debris', 'A dump truck unloads debris. Example photo, not taken at the Edinburg landfill.'),
      IMG('hillside-open-dump-epa-documerica', 'HILLSIDE_DUMP_-_NARA_-_542585.jpg', 2019, NARA_PD, 'Gene Daniels, EPA Documerica (US National Archives)',
        'Trash spilling down a hillside open dump', 'An old hillside open dump from the EPA’s 1970s Documerica project. Modern landfills like Edinburg’s are lined and covered daily.'),
    ],
  },
};

// Fixed URL slugs for MVP pages, keyed by facility id.
export const SLUGS = {
  'tx-2294': 'ntmwd-121-regional-disposal-facility', // 121 Regional Disposal Landfill, Melissa
  'tx-956c': 'city-of-edinburg-landfill',
  'tx-1405b': 'hutto-landfill', // Williamson County Recycling and Disposal Facility, Hutto
};

// ---- Maryland and Arizona (Dec 2026) ----
import { CURATED_MDAZ } from './curated_mdaz.js';
import { IMAGES_MDAZ } from './images_mdaz.js';
const normName = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const BY_NAME = {};
for (const [k, c] of Object.entries(CURATED_MDAZ)) {
  c.images = (IMAGES_MDAZ[k] || []).map((a) => IMG(...a));
  CURATED[k] = c; // Arizona keys (az-<name>) never clash with ADEQ ids; they are here so the image build sees them
  if (c.adeqName) BY_NAME['AZ:' + normName(c.adeqName)] = c;
}
// Curated content for a facility row: by id, or for Arizona by the ADEQ name.
export const curOf = (f) => (f.state === 'AZ' ? null : CURATED[f.id]) || BY_NAME[f.state + ':' + normName(f.raw_name || f.name)] || {};
export const imgFrom = (a) => IMG(...a);
