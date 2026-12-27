// Hand-checked content per facility, keyed by facility id ('tx-<TCEQ id>').
// A page is ready to index only with hours, fees, 3 licensed images and nothing in `blocking`.
// Fields:
//   checked (ISO date), operator, lede, about, public, phone, address {street, city, zip} (operator's own),
//   hours [[day, hours]], hoursNote, fees [[item, fee]], feesNote, payment, notFound [...] (looked, not on the
//   operator's pages), blocking [...] (why the page is not ready yet), accepts [...], faq [[q, a]],
//   closed (ISO date, site no longer takes loads), sources [[name, url]], images [...] (see IMG below and QUY_TAC_ANH_SEO.md).
// Images: `commons` is the Wikimedia Commons file name. scripts/fetch_images.mjs downloads it at build time
// on Workers Builds and writes /img/f/<slug>.webp (up to 1200 px wide, 3:2), <slug>-600.webp and, for the
// first image, <slug>-og.jpg (1200x630). `srcW` is the source width, used for width/height attributes.

const CC = {
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 2.5': 'https://creativecommons.org/licenses/by-sa/2.5/',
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
        'Denton County Courthouse on the Square in Denton, Texas, the city that runs Denton Landfill', 'The Denton County Courthouse on the Square. The City of Denton runs its own landfill on South Mayhill Road.'),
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
        'Old Hidalgo County Jail, now the Museum of South Texas History, in Edinburg, Texas, the city that runs Edinburg Landfill', 'The old Hidalgo County jail in downtown Edinburg, now part of the Museum of South Texas History.'),
      IMG('dump-truck-unloading-debris', 'M817_dump_truck_unloads_debris.jpg', 2822, 'Public domain', 'PH2 T. A. Hanes, US Navy',
        'Dump truck raising its bed to unload debris', 'A dump truck unloads debris. Example photo, not taken at the Edinburg landfill.'),
      IMG('hillside-open-dump-epa-documerica', 'HILLSIDE_DUMP_-_NARA_-_542585.jpg', 2019, NARA_PD, 'Gene Daniels, EPA Documerica (US National Archives)',
        'Trash spilling down a hillside open dump', 'An old hillside open dump from the EPA’s 1970s Documerica project. Modern landfills like Edinburg’s are lined and covered daily.'),
    ],
  },
  // ---- Batch 1, checked 2026-12-22 ----
  'tx-2400': {
    checked: '2026-12-22', operator: 'City of Waco Solid Waste Services', phone: '(254) 299-2489',
    address: { street: '4730 TK Parkway', city: 'Axtell', zip: '76624' },
    lede: 'Waco’s new city landfill on TK Parkway near Axtell, open to the public since March 2, 2026. McLennan County residents pay less per ton, and Waco customers get four free one-ton loads a year.',
    about: 'The city opened this landfill east of Waco after its old landfill on Hannah Hill Road reached capacity and closed on February 28, 2026. Its sister site, the Waco transfer station on South University Parks Drive, opened the same day and is the closer option for most people in town.',
    public: 'Yes. Every vehicle is weighed in and out at the scale house. Cars and pickups unloading by hand go to a convenience area; dump trucks and trailers go to the working area. You need a hard hat, safety vest and safety glasses in the dump areas, and the scale house sells all three.',
    hours: [['Monday to Friday', '8:00 AM – 4:30 PM'], ['Saturday', '8:00 AM – 11:30 AM'], ['Sunday', 'Closed']],
    hoursNote: 'Closed on city holidays (for 2026: January 1, May 25, July 4, September 7, November 26 and December 25).',
    fees: [
      ['Household trash, McLennan County residents', '$52.00 per ton'],
      ['Household trash, everyone else', '$75.00 per ton'],
      ['Construction and demolition debris', '$75.00 per ton'],
      ['Minimum charge, all customers', '$20.00'],
      ['Waco solid waste customers', 'Up to 2,000 lb free, four times a year (bring a current Waco utility bill and photo ID)'],
      ['Safety vest / hard hat / safety glasses at the scale house', '$8.00 / $15.00 / $4.00, tax included'],
    ],
    feesNote: 'Rates from the City of Waco landfill page. A 500 lb pickup load of household trash works out to about $13 at the resident rate, so the $20 minimum is what most small loads pay.',
    notFound: ['payment methods', 'tire, mattress and appliance fees'],
    blocking: [],
    accepts: ['Household trash', 'Construction and demolition debris', 'Not accepted: paint, liquids, used oil and filters, certain batteries, household hazardous waste, ammunition and explosives, fluorescent bulbs'],
    faq: [
      ['Is the old Waco landfill on Hannah Hill Road still open?', 'No. It closed on February 28, 2026 after it filled up. Use this landfill near Axtell or the city transfer station on South University Parks Drive.'],
      ['Do I need safety gear to dump here?', 'Yes. The city requires a hard hat, safety vest and safety glasses in the dump areas. If you forget them, the scale house sells a vest for $8, a hard hat for $15 and glasses for $4.'],
    ],
    sources: [
      ['City of Waco: Landfill and transfer station', 'https://www.waco-texas.com/Departments/Solid-Waste/Landfill-Transfer-Station'],
      ['KWTX: Closure of City of Waco landfill prompts new waste disposal options (Feb 2026)', 'https://www.kwtx.com/2026/02/11/waco-landfill-closure-prompts-new-waste-disposal-options/'],
    ],
    images: [
      IMG('waco-suspension-bridge-brazos-river', '2013-11-18SuspensionBridgeWaco.jpg', 3264, 'CC BY-SA 3.0', 'Drdianas',
        'Waco Suspension Bridge over the Brazos River in Waco, Texas, the city that runs Waco Landfill', 'The Waco Suspension Bridge over the Brazos. The city landfill is about 15 miles east, near Axtell.'),
      IMG('landfill-compactor-packing-trash-waco', 'Landfill_compactor.jpg', 1280, 'Public domain', 'Ropable',
        'Landfill compactor driving over and packing down trash', 'A compactor packs trash on a landfill working face. Example photo, not taken at Waco.'),
      IMG('new-landfill-cell-with-liner-example', 'Knott_Landfill_-_Deschutes_County,_Oregon.jpg', 2576, 'CC BY-SA 4.0', 'Tequask',
        'Freshly built landfill cell with graded side slopes', 'A newly built landfill cell, similar to what a new site like Waco’s starts with. Example photo from Oregon.'),
    ],
  },

  'tx-948a': {
    checked: '2026-12-22', closed: '2026-02-28', operator: 'City of Waco Solid Waste Services', phone: '(254) 299-2489',
    lede: 'The old City of Waco landfill off Old McGregor Road and Hannah Hill Road. It filled up and closed to all dumping on February 28, 2026.',
    public: 'Since March 2, 2026, Waco trash goes to the city transfer station at 6171 S. University Parks Dr. or the new city landfill at 4730 TK Parkway near Axtell.',
    notFound: [],
    blocking: ['Closed February 28, 2026. The state permit record still lists it as active.'],
    faq: [['Where do I dump trash in Waco now?', 'At the city transfer station on South University Parks Drive ($72 a ton, open weekdays 6:30 to 5 and Saturday 7 to 11) or the new city landfill on TK Parkway near Axtell ($52 a ton for McLennan County residents). Both charge at least $20.']],
    sources: [['KWTX: Closure of City of Waco landfill prompts new waste disposal options (Feb 2026)', 'https://www.kwtx.com/2026/02/11/waco-landfill-closure-prompts-new-waste-disposal-options/'], ['City of Waco: Landfill and transfer station', 'https://www.waco-texas.com/Departments/Solid-Waste/Landfill-Transfer-Station']],
    images: [],
  },

  'tx-40338': {
    checked: '2026-12-22', operator: 'City of Waco Solid Waste Services', phone: '(254) 299-2489',
    address: { street: '6171 S. University Parks Dr.', city: 'Waco', zip: '76706' },
    lede: 'The City of Waco transfer station on South University Parks Drive. Open earlier and later than the landfill, at one flat rate of $72 a ton.',
    about: 'The transfer station opened on March 2, 2026, when the old city landfill closed. Trash is unloaded here and trucked to the new city landfill near Axtell. It is the closer drop-off for most of Waco.',
    public: 'Yes. Vehicles are weighed in and out. Hand-unloaded loads go to a convenience area. Hard hat, safety vest and safety glasses are required in the dump area and sold at the scale house.',
    hours: [['Monday to Friday', '6:30 AM – 5:00 PM'], ['Saturday', '7:00 AM – 11:00 AM'], ['Sunday', 'Closed']],
    hoursNote: 'Closed on city holidays (for 2026: January 1, May 25, July 4, September 7, November 26 and December 25).',
    fees: [
      ['Household trash', '$72.00 per ton'],
      ['Minimum charge, all customers', '$20.00'],
      ['Waco solid waste customers', 'Up to 2,000 lb free, four times a year (bring a current Waco utility bill and photo ID)'],
      ['Safety vest / hard hat / safety glasses at the scale house', '$8.00 / $15.00 / $4.00, tax included'],
    ],
    feesNote: 'From the City of Waco landfill and transfer station page. Construction debris has no transfer station rate; take it to the landfill near Axtell.',
    notFound: ['payment methods'],
    blocking: [],
    accepts: ['Household trash', 'Not accepted here: brush, yard waste, concrete', 'Not accepted: paint, liquids, used oil and filters, certain batteries, household hazardous waste, ammunition and explosives, fluorescent bulbs'],
    faq: [
      ['Can I bring brush or concrete to the Waco transfer station?', 'No. The city says the transfer station does not take brush, yard waste or concrete.'],
      ['Transfer station or landfill: which is cheaper?', 'For McLennan County residents the landfill is cheaper per ton ($52 against $72). For a small pickup load you will likely pay the $20 minimum at either one, so the closer site usually wins.'],
    ],
    sources: [
      ['City of Waco: Landfill and transfer station', 'https://www.waco-texas.com/Departments/Solid-Waste/Landfill-Transfer-Station'],
      ['KWTX: Closure of City of Waco landfill prompts new waste disposal options (Feb 2026)', 'https://www.kwtx.com/2026/02/11/waco-landfill-closure-prompts-new-waste-disposal-options/'],
    ],
    images: [
      IMG('waco-texas-from-space-station', 'ISS046-E-48176_-_View_of_Waco,_Texas.jpg', 4928, 'Public domain', 'NASA, ISS Expedition 46',
        'Waco, Texas, home of the Waco Transfer Station Facility, seen from the International Space Station', 'Waco from the International Space Station. The transfer station is on the south side of the city.'),
      IMG('garbage-truck-on-collection-route', 'Peterbilt_320_waste_collecting_truck_in_Georgetown.jpg', 4324, 'CC BY-SA 3.0', 'Mr.choppers',
        'Front-loading garbage truck on a collection route', 'A garbage truck like the ones that tip their loads at a transfer station. Example photo.'),
      IMG('trucks-unloading-at-landfill-documerica', 'DUMPING_LANDFILL_AT_FRESH_KILLS,_ON_THE_WEST_SHORE_OF_STATEN_ISLAND_-_NARA_-_548348.jpg', 2928, NARA_PD, 'Chester Higgins Jr., EPA Documerica (US National Archives)',
        'Truck dumping trash at a large landfill', 'Waste from a transfer station ends up at a landfill like this. Fresh Kills, New York, 1970s.'),
    ],
  },

  'tx-1273a': {
    checked: '2026-12-22', operator: 'City of Brownsville', phone: '(956) 546-4357',
    lede: 'The City of Brownsville landfill. You pay by weight bracket, and the rate is lower if you live inside city limits.',
    about: 'Brownsville runs its own landfill northeast of the airport. The city charges a flat price for light loads up to 1,999 pounds, and a per-ton rate above that, with a separate scale for people outside city limits.',
    public: 'Yes. Residents and businesses can use it. Waste from homes billed by the Public Utilities Board for city trash service is free with a current PUB statement, and those accounts also get four tires in free.',
    hours: [['Monday to Saturday', '7:00 AM – 3:45 PM'], ['Sunday', 'Closed']],
    fees: [
      ['Inside city limits, 1 to 300 lb', '$9.73'],
      ['Inside city limits, 301 to 1,000 lb', '$16.22'],
      ['Inside city limits, 1,001 to 1,999 lb', '$22.71'],
      ['Inside city limits, 2,000 lb and up', '$32.45 per ton'],
      ['Outside city limits, 1 to 300 lb', '$17.31'],
      ['Outside city limits, 301 to 1,000 lb', '$27.04'],
      ['Outside city limits, 1,001 to 1,999 lb', '$35.69'],
      ['Outside city limits, 2,000 lb and up', '$45.43 per ton'],
      ['City trash customers (PUB account)', 'Free with PUB statement; 4 tires free'],
    ],
    feesNote: 'From the City of Brownsville landfill page. A typical pickup load of 500 to 1,000 pounds costs $16.22 from inside the city and $27.04 from outside.',
    notFound: ['payment methods', 'fees for extra tires, appliances and brush'],
    blocking: [],
    accepts: ['Household trash', 'Tires (four free for PUB trash customers)', 'The city keeps separate accepted and prohibited waste lists; call before bringing anything unusual'],
    faq: [
      ['How much does it cost to dump a pickup load in Brownsville?', 'Most pickup loads weigh 300 to 1,000 pounds, which the city charges $16.22 inside city limits and $27.04 outside. If your home pays for city trash service through PUB, household waste is free with your statement.'],
    ],
    sources: [
      ['City of Brownsville: Landfill', 'https://www.brownsvilletx.gov/646/Landfill'],
    ],
    images: [
      IMG('downtown-brownsville-texas-aerial', 'Brownsville,_Texas.jpg', 6289, 'CC BY 4.0', 'Quintin Soloviev',
        'Aerial view of downtown Brownsville, Texas, the city that runs Brownsville Landfill', 'Downtown Brownsville on the Rio Grande. The city landfill is northeast of the airport.'),
      IMG('trash-load-dumped-into-landfill-trench', 'SOLID_WASTE_IS_DUMPED_INTO_TRENCHES_AT_THIS_SANITARY_LANDFILL_-_NARA_-_543896.jpg', 3000, NARA_PD, 'Jim Olive, EPA Documerica (US National Archives)',
        'Loads of trash being dumped into a landfill trench', 'Trash going into a landfill trench, from the EPA’s Documerica project in the 1970s. Not this site.'),
      IMG('scrap-and-bulky-items-for-disposal', 'Collection_of_leftover_scrap_metal_items.jpg', 3325, 'CC BY 2.0', 'Anne Lindblom',
        'Pile of scrap metal and old household items for disposal', 'Scrap and bulky items. Brownsville prices them by weight like any other load. Example photo.'),
    ],
  },

  'tx-2252': {
    checked: '2026-12-22', operator: 'City of Lubbock Solid Waste', phone: '(806) 784-6040',
    lede: 'The West Texas Region Disposal Facility near Abernathy is where the public dumps trash in the Lubbock area. Loads pay $40.94 a ton.',
    about: 'The City of Lubbock opened this regional landfill on FM 2528 north of town to replace the Caliche Canyon working face, and expects it to serve the region for about 100 years. The site covers 1,260 acres.',
    public: 'Yes. It is the city landfill open to the public. Every load must be tarped or tied down, and loads can be inspected at random.',
    hours: [['Monday to Friday', '7:00 AM – 5:00 PM'], ['Saturday', '7:00 AM – 12:00 PM'], ['Sunday', 'Closed']],
    hoursNote: 'The city asks you to arrive about an hour before closing; you get a 15-minute warning before the gate closes. May close early in bad weather.',
    fees: [
      ['General waste', '$40.94 per ton, including the state fee'],
      ['Special waste', '$77.64 per ton'],
      ['Load not tarped or tied down', '$15.00'],
    ],
    feesNote: 'Rates from the City of Lubbock landfill FAQ. The city takes a deposit on every load based on its size and type.',
    payment: 'Credit card or cash (no bills over $50). A driver’s license with a City of Lubbock address can also be used; it must match the payment method.',
    notFound: ['a minimum charge', 'tire and appliance fees'],
    blocking: [],
    accepts: ['Household and commercial trash', 'Not accepted: hazardous waste, friable asbestos', 'Tires and appliances: the city sends these to the Southside Citizen Convenience Station, (806) 775-2495'],
    faq: [
      ['Can I still dump at Caliche Canyon in Lubbock?', 'Only small loads of brush. The Caliche Canyon working face is closed to the public, so trash goes to this landfill near Abernathy.'],
      ['How much is a pickup load at the Lubbock landfill?', 'At $40.94 a ton, a 500 lb load is about $10. The city lists no minimum charge, but it will take a deposit when you weigh in.'],
    ],
    sources: [
      ['City of Lubbock: Landfill FAQ', 'https://www.mylubbock.us/m/faq?cat=35'],
      ['City of Lubbock: Landfill disposal', 'https://www.mylubbock.us/418/Landfill-Disposal'],
    ],
    images: [
      IMG('lubbock-texas-skyline', 'Lubbock,_Texas_skyline.jpg', 3648, 'CC BY 4.0', 'Quintin Soloviev',
        'Lubbock, Texas skyline, the city served by West Texas Regional Disposal Landfill', 'The Lubbock skyline. The regional landfill is about 15 miles north, near Abernathy.'),
      IMG('landfill-working-face-with-equipment', 'Landfill_face.JPG', 3264, 'Public domain', 'Ashley Felton',
        'Trash and heavy equipment on a landfill working face', 'A landfill working face. Example photo, not taken at the Lubbock site.'),
      IMG('trash-heaped-before-daily-cover', 'Trash_Landfill.jpg', 3648, 'CC BY 2.0', 'bsabarnowl',
        'Trash heaped at a landfill before it is covered with soil', 'Trash waiting to be covered at the end of the day. Example photo.'),
    ],
  },

  'tx-69': {
    checked: '2026-12-22', operator: 'City of Lubbock Solid Waste', phone: '(806) 784-6040',
    lede: 'Lubbock’s Caliche Canyon landfill on North Avenue P. The public can only bring small loads of brush here; trash goes to the regional landfill near Abernathy.',
    about: 'Caliche Canyon is the city’s older landfill, 318.7 acres on the north side of Lubbock. Its working face is now closed to the public.',
    public: 'Only for small loads of brush. Household trash and construction debris go to the West Texas Region Disposal Facility near Abernathy.',
    hours: [['Monday, Tuesday, Thursday, Friday', '7:00 AM – 5:00 PM'], ['Wednesday and Saturday', 'Closed'], ['Sunday', 'Closed']],
    hoursNote: 'Arrive about an hour before closing. May close early in bad weather.',
    fees: [
      ['City rate', '$33.94 per ton, including the state fee'],
      ['Load not tarped or tied down', '$15.00'],
    ],
    feesNote: 'From the City of Lubbock landfill FAQ. The city takes a deposit on every load.',
    payment: 'Credit card or cash (no bills over $50), or a driver’s license with a City of Lubbock address that matches the payment method.',
    notFound: ['a brush-only rate'],
    blocking: [],
    accepts: ['Small loads of brush only', 'Not accepted from the public: household trash, construction debris, concrete, lumber'],
    faq: [
      ['Where do I take trash instead?', 'To the West Texas Region Disposal Facility, 17304 North FM 2528 near Abernathy. It is open Monday to Friday 7 to 5 and Saturday 7 to noon.'],
    ],
    sources: [
      ['City of Lubbock: Landfill FAQ', 'https://www.mylubbock.us/m/faq?cat=35'],
      ['City of Lubbock: Landfill disposal', 'https://www.mylubbock.us/418/Landfill-Disposal'],
    ],
    images: [
      IMG('downtown-lubbock-broadway-street', 'Downtown_Lubbock_2014_1.JPG', 3348, 'CC BY-SA 3.0', 'Fredlyfish4',
        'Broadway Street in downtown Lubbock, Texas, the city that runs Lubbock Landfill', 'Broadway in downtown Lubbock. Caliche Canyon is on North Avenue P, north of downtown.'),
      IMG('shredded-brush-and-yard-waste-pile', 'Mulch_shredded_yard_waste.JPG', 2048, 'CC BY-SA 3.0', 'Dvortygirl',
        'Pile of shredded brush and yard waste', 'Shredded brush and yard waste, the only load the public can bring to Caliche Canyon. Example photo.'),
      IMG('wood-chips-from-ground-brush', 'Wood_chip_pile.jpg', 3264, 'CC BY-SA 4.0', 'Geo Lightspeed7',
        'Pile of wood chips made from ground brush', 'Brush is often ground into wood chips. Example photo.'),
    ],
  },

  'tx-1522b': {
    checked: '2026-12-22', operator: 'Republic Services, for the City of Victoria', phone: '(361) 489-3611',
    address: { street: '18141 FM 1686', city: 'Bloomington', zip: '77901' },
    lede: 'The City of Victoria landfill south of town near Bloomington, run by Republic Services. City and county residents can drop off what will not fit in their cart.',
    public: 'Yes. The city says City and Victoria County residents can use it to drop off items that do not fit in their trash cart.',
    hours: [['Monday to Friday', '7:00 AM – 5:00 PM'], ['Saturday', '7:00 AM – 11:00 AM (last vehicle 10:30 AM)'], ['Sunday', 'Closed']],
    notFound: ['gate fees', 'whether residents dump free', 'accepted and refused items'],
    blocking: ['Neither the city nor Republic Services publishes gate fees for this landfill.'],
    sources: [
      ['City of Victoria: Tree limb, large item and hazardous waste', 'https://victoriatx.org/321/Tree-Limb-Large-Item-Hazardous-Waste'],
      ['City of Victoria: Solid waste FAQ', 'https://victoriatx.org/m/faq?cat=20'],
    ],
    images: [
      IMG('de-leon-plaza-victoria-texas', 'De_Leon_Plaza.jpg', 5184, 'CC BY-SA 4.0', 'RoadExTx',
        'De Leon Plaza in downtown Victoria, Texas', 'De Leon Plaza in downtown Victoria. The city landfill is south of town on FM 1686.'),
      IMG('landfill-cell-covered-with-soil', 'Coffin_Butte_Landfill.jpg', 1737, 'CC BY-SA 4.0', 'Bigcran',
        'Landfill cell with soil cover', 'A landfill cell with soil cover. Example photo from Oregon.'),
      IMG('seagulls-flock-over-trash-documerica', 'ATTRACTED_BY_GARBAGE,_SEAGULLS_FLOCK_BY_THOUSANDS_TO_DUMP_IN_HACKENSACK_MEADOWS_NEAR_FT._LEE_ON_THE_HUDSON_RIVER...._-_NARA_-_549754.jpg', 3000, NARA_PD, 'Gary Miller, EPA Documerica (US National Archives)',
        'Seagulls flocking over an open dump', 'Gulls over an open dump in the 1970s, from the EPA’s Documerica project. Not this site.'),
    ],
  },

  'tx-1486b': {
    checked: '2026-12-22', operator: 'City of Beaumont Solid Waste', phone: '(409) 842-5686',
    address: { street: '5895 Lafin Rd', city: 'Beaumont', zip: '77705' },
    lede: 'The City of Beaumont municipal landfill at the south end of Lafin Road.',
    public: 'The city lists the landfill under residential service; call before bringing a business load.',
    notFound: ['landfill hours (the city lists only the Solid Waste office hours, Monday to Friday 7 to 4 and Saturday 7 to 1)', 'gate fees'],
    blocking: ['The city does not publish landfill hours or gate fees.'],
    sources: [
      ['City of Beaumont: Solid Waste directory', 'https://www.beaumonttexas.gov/m/directory/department?did=17'],
    ],
    images: [
      IMG('beaumont-texas-downtown', 'BeaumontTX.JPG', 1288, 'Public domain', 'Wbband08',
        'Downtown Beaumont, Texas', 'Downtown Beaumont. The city landfill is at the end of Lafin Road, south of town.'),
      IMG('landfill-gas-wells-on-closed-cell', 'Landfill_gas_collection_system.JPG', 1541, 'Public domain', 'US EPA Landfill Methane Outreach Program',
        'Landfill gas collection wells on a covered landfill', 'Gas collection wells on a covered landfill. Example photo from the EPA.'),
      IMG('dump-truck-tipping-debris', 'M817_dump_truck_unloads_debris.jpg', 2822, 'Public domain', 'PH2 T. A. Hanes, US Navy',
        'Dump truck tipping a load of debris', 'A dump truck tips its load. Example photo.'),
    ],
  },

  'tx-1312b': {
    checked: '2026-12-22', operator: 'Republic Services', phone: '(817) 317-2000',
    address: { street: '580 Huffines Blvd', city: 'Lewisville', zip: '75056' },
    lede: 'Camelot Landfill in Lewisville, run by Republic Services. Lewisville homes with Republic trash service get two free dumps a month.',
    public: 'Lewisville residents whose curbside trash is collected by Republic can dump household waste free twice a month with a current water bill and a driver’s license at the same address. The waste cannot come from a business.',
    fees: [['Lewisville residents with Republic curbside service', 'Free, twice a month (water bill and matching driver’s license)'], ['Uncovered load', 'Fee charged (amount not published)']],
    notFound: ['hours', 'gate fees for everyone else'],
    blocking: ['No hours or paid gate rates are published by Republic or the city.'],
    sources: [
      ['City of Lewisville: Trash and recycling FAQ', 'https://www.cityoflewisville.com/city-hall/city-departments/public-services/trash-and-recycling-information/trash-and-recycling-faq'],
    ],
    images: [
      IMG('lake-lewisville-at-night', 'Lake_Lewisville.jpg', 2816, 'CC BY 2.0', 'Jason Hunter',
        'Lake Lewisville at night', 'Lake Lewisville. Camelot Landfill is on Huffines Boulevard, south of the lake.'),
      IMG('compactor-on-landfill-face-example', 'Landfill_compactor.jpg', 1280, 'Public domain', 'Ropable',
        'Steel-wheeled landfill compactor', 'A landfill compactor. Example photo, not taken at Camelot.'),
      IMG('landfill-liner-being-laid', 'Geomembrane_installation.jpg', 1768, 'CC BY 3.0', 'Werner W. Müller and Fokke Saathoff',
        'Crew laying a plastic liner at the bottom of a landfill cell', 'Laying a landfill liner. Example photo.'),
    ],
  },
  // ---- Batch 2, checked 2026-12-22 ----
  'md-10414': {
    name: 'Eastern Sanitary Landfill', checked: '2026-12-22', operator: 'Baltimore County Department of Public Works and Transportation', phone: '(410) 887-2000',
    address: { street: '6259 Days Cove Road', city: 'White Marsh', zip: '21162' },
    lede: 'Baltimore County’s own landfill in White Marsh, and one of its three resident drop-off centers. County residents unload household trash free up to 10 times a year.',
    about: 'Eastern Sanitary Landfill sits off Days Cove Road between I-95 and the Gunpowder River. Besides the landfill, it runs a resident drop-off center for trash, recycling, yard materials, appliances and tires, and it is where residents go once they have used up their free visits.',
    public: 'Baltimore County residents can use the drop-off center with proof of residency, in a car, passenger van, SUV or standard pickup. Anything bigger needs county approval first. Businesses need a county commercial account.',
    hours: [['Monday to Saturday', '7:30 AM – 3:30 PM (no entry after 3:15 PM)'], ['Sunday', 'Closed']],
    hoursNote: 'Residents must finish unloading by 3:30 PM.',
    fees: [
      ['Baltimore County residents, household waste', 'Free, up to 10 visits a year'],
      ['Residents after the 10th visit', '$125 per ton, prorated by weight'],
      ['Construction or remodeling debris from a home', 'Charged at the county rate'],
    ],
    feesNote: 'The county raised the free limit from 6 to 10 visits a year on January 1, 2025. Commercial rates are set by the county and posted at the scale.',
    notFound: ['the commercial per-ton rate', 'payment methods'],
    blocking: [],
    accepts: ['Household trash and bulky items', 'Yard materials (grass, leaves, brush)', 'Fridges, freezers and other appliances', 'Passenger tires, off the rim, up to 4 per visit', 'Motor oil, antifreeze, gasoline, rechargeable batteries, fluorescent bulbs (10 a day)', 'Clean concrete and asphalt rubble only with prior county approval'],
    faq: [
      ['How many free trips do Baltimore County residents get?', 'Ten a year across the county’s three drop-off centers (this one, Cockeysville and Halethorpe). After that, loads are charged $125 a ton by weight.'],
      ['Can I bring a trailer?', 'Only with county approval. The free resident drop-off is for cars, passenger vans, SUVs and standard pickups.'],
      ['Is there free mulch?', 'Sometimes. The county gives out mulch and compost here first come, first served. Bring your own containers and a shovel.'],
    ],
    sources: [
      ['Baltimore County: Trash and recycling drop-off centers', 'https://baltimorecountymd.gov/departments/publicworks/recycling/countymrf.html'],
      ['Baltimore County: Solid waste disposal regulation (2024, PDF)', 'https://baltimorecountymd.gov/files/departments/public-works-and-transportation/documents/disposalregs.pdf'],
    ],
    images: [
      IMG('i-95-white-marsh-exit-baltimore-county', '2019-06-05_10_41_02_View_south_along_Interstate_95_(J.F.K._Memorial_Highway)_at_Exit_67_(Maryland_State_Route_43,_White_Marsh,_Middle_River)_in_White_Marsh,_Baltimore_County,_Maryland.jpg', 4032, 'CC BY-SA 4.0', 'Famartin',
        'I-95 at the White Marsh exit in Maryland, the way to Eastern Sanitary Landfill', 'I-95 at Exit 67 for White Marsh. Eastern Sanitary Landfill is a few minutes east, off Days Cove Road.'),
      IMG('landfill-working-face-heavy-equipment-md', 'Landfill_face.JPG', 3264, 'Public domain', 'Ashley Felton',
        'Heavy equipment working trash on a landfill face', 'A landfill working face. Example photo, not taken at Eastern Sanitary.'),
      IMG('mulch-pile-from-yard-materials', 'Mulch_shredded_yard_waste.JPG', 2048, 'CC BY-SA 3.0', 'Dvortygirl',
        'Pile of mulch made from shredded yard waste', 'Yard materials ground into mulch, like the free mulch the county sometimes hands out here. Example photo.'),
    ],
  },

  'md-944': {
    name: 'Central Acceptance Facility', checked: '2026-12-22', operator: 'Baltimore County Department of Public Works and Transportation', phone: '(410) 887-2000',
    address: { street: '201 West Warren Road', city: 'Cockeysville', zip: '21030' },
    lede: 'Baltimore County’s resident drop-off center in Cockeysville, off I-83 at Warren Road. Free for county residents up to 10 visits a year, and the only county site that takes household paint and chemicals.',
    about: 'The Central Acceptance Facility is a county transfer station and drop-off center that also houses the county’s single-stream recycling plant. Some map apps put it on the east side of York Road; the entrance is on West Warren Road, west of York Road.',
    public: 'Baltimore County residents with proof of residency, in a car, passenger van, SUV or standard pickup. Larger vehicles need county approval.',
    hours: [['Monday to Saturday', '7:00 AM – 4:00 PM'], ['Sunday', 'Closed']],
    fees: [
      ['Baltimore County residents, household waste', 'Free, up to 10 visits a year (counted across all three county centers)'],
      ['After the 10th visit', 'Loads go to Eastern Sanitary Landfill at $125 per ton, prorated'],
      ['Construction or remodeling debris from a home', 'Charged at the county rate'],
    ],
    feesNote: 'The free limit went from 6 to 10 visits a year on January 1, 2025.',
    notFound: ['payment methods'],
    blocking: [],
    accepts: ['Household trash and bulky items', 'Recycling', 'Household paint, up to 20 gallons a visit', 'Household chemicals, pesticides, cooking oil', 'Motor oil, antifreeze, gasoline', 'Rechargeable batteries, fluorescent bulbs (10 a day), mercury thermometers'],
    faq: [
      ['Where do I take old paint in Baltimore County?', 'Here. Cockeysville is the county drop-off that takes household paint (up to 20 gallons a visit) and household chemicals.'],
      ['Can I tour the recycling plant?', 'Yes, for groups of 10 to 30 people from fourth grade up, on weekdays, if you register first.'],
    ],
    sources: [
      ['Baltimore County: Trash and recycling drop-off centers', 'https://baltimorecountymd.gov/departments/publicworks/recycling/countymrf.html'],
      ['Baltimore County: Solid waste disposal regulation (2024, PDF)', 'https://baltimorecountymd.gov/files/departments/public-works-and-transportation/documents/disposalregs.pdf'],
    ],
    images: [
      IMG('i-83-warren-road-exit-cockeysville', '2019-06-21_10_12_33_View_north_along_Interstate_83_(Baltimore-Harrisburg_Expressway)_at_Exit_18_(Warren_Road,_Cockeysville)_in_Cockeysville,_Baltimore_County,_Maryland.jpg', 4032, 'CC BY-SA 4.0', 'Famartin',
        'I-83 at the Warren Road exit in Cockeysville, Maryland, next to the Central Acceptance Facility', 'I-83 at Exit 18, Warren Road. The county drop-off center is just off this exit on West Warren Road.'),
      IMG('garbage-truck-heading-to-transfer-station', 'Peterbilt_320_waste_collecting_truck_in_Georgetown.jpg', 4324, 'CC BY-SA 3.0', 'Mr.choppers',
        'Garbage truck on its collection route', 'Collection trucks tip their loads at transfer stations like this one. Example photo.'),
      IMG('mixed-scrap-and-old-household-items', 'Collection_of_leftover_scrap_metal_items.jpg', 3325, 'CC BY 2.0', 'Anne Lindblom',
        'Pile of old household items and scrap metal', 'Bulky household items of the kind residents drop off. Example photo.'),
    ],
  },

  'md-10889': {
    name: 'Western Acceptance Facility', checked: '2026-12-22', operator: 'Baltimore County Department of Public Works and Transportation', phone: '(410) 887-2000',
    address: { street: '3310 Transway Road', city: 'Halethorpe', zip: '21227' },
    lede: 'Baltimore County’s resident drop-off center for the west side, on Transway Road in Halethorpe. Free for county residents up to 10 visits a year.',
    about: 'The Western Acceptance Facility is a county transfer station near I-95 and I-695 in southwest Baltimore County. Residents unload trash, recycling and bulky items here, and the waste is trucked on for disposal.',
    public: 'Baltimore County residents with proof of residency, in a car, passenger van, SUV or standard pickup. Larger vehicles need county approval.',
    hours: [['Monday to Saturday', '7:00 AM – 4:00 PM'], ['Sunday', 'Closed']],
    fees: [
      ['Baltimore County residents, household waste', 'Free, up to 10 visits a year (counted across all three county centers)'],
      ['After the 10th visit', 'Loads go to Eastern Sanitary Landfill at $125 per ton, prorated'],
      ['Construction or remodeling debris from a home', 'Charged at the county rate'],
    ],
    feesNote: 'The free limit went from 6 to 10 visits a year on January 1, 2025.',
    notFound: ['payment methods'],
    blocking: [],
    accepts: ['Household trash and bulky items', 'Recycling', 'Motor oil and antifreeze', 'Rechargeable batteries, fluorescent bulbs (10 a day), mercury thermometers', 'Not here: household paint and chemicals (take them to Cockeysville)'],
    faq: [
      ['Can I drop off paint at the Halethorpe center?', 'No. Household paint and chemicals go to the Central Acceptance Facility in Cockeysville.'],
    ],
    sources: [
      ['Baltimore County: Trash and recycling drop-off centers', 'https://baltimorecountymd.gov/departments/publicworks/recycling/countymrf.html'],
      ['Baltimore County: Solid waste disposal regulation (2024, PDF)', 'https://baltimorecountymd.gov/files/departments/public-works-and-transportation/documents/disposalregs.pdf'],
    ],
    images: [
      IMG('old-baltimore-county-courthouse-towson', 'Old_Baltimore_County_Courthouse.jpg', 2599, 'Public domain', 'Marylandstater',
        'Old Baltimore County Courthouse in Towson; the county runs the Western Acceptance Facility', 'The old Baltimore County courthouse in Towson. The county runs three resident drop-off centers, including this one in Halethorpe.'),
      IMG('trucks-tipping-loads-documerica-md', 'DUMPING_LANDFILL_AT_FRESH_KILLS,_ON_THE_WEST_SHORE_OF_STATEN_ISLAND_-_NARA_-_548348.jpg', 2928, NARA_PD, 'Chester Higgins Jr., EPA Documerica (US National Archives)',
        'Truck tipping trash at a landfill', 'Trash from transfer stations ends up at a landfill. Fresh Kills, New York, in the 1970s.'),
      IMG('dump-truck-emptying-debris-load', 'M817_dump_truck_unloads_debris.jpg', 2822, 'Public domain', 'PH2 T. A. Hanes, US Navy',
        'Dump truck emptying a load of debris', 'A dump truck empties a load. Example photo.'),
    ],
  },

  'md-37448': {
    name: 'Frederick County Landfill (Reichs Ford Road)', checked: '2026-12-22', operator: 'Frederick County Division of Solid Waste and Recycling', phone: '(301) 600-9000',
    address: { street: '9031 Reichs Ford Road', city: 'Frederick', zip: '21704' },
    lede: 'Frederick County’s landfill and drop-off site on Reichs Ford Road. Every load pays at least $10, then by weight.',
    public: 'Only waste from Frederick County is accepted. Drivers show a driver’s license; if it does not have a county address, bring a utility bill, lease, tax bill or work order for the county address where the waste came from.',
    hours: [['Monday to Saturday', '7:00 AM – 4:30 PM'], ['Sunday', 'Closed']],
    fees: [
      ['Minimum, every transaction', '$10.00, then charged per 20 lb at the posted rate'],
      ['Citizens’ Convenience Center (household trash, no trailers)', '$10.00 flat per trip, card only, county ID'],
      ['Yard waste not bagged in paper', '$25 per ton (after the $10 minimum)'],
      ['Mattresses and box springs', 'Up to 6 a year at the residential rate, then $28 each'],
      ['Unsecured load', '$100 fine'],
    ],
    feesNote: 'The $10 minimum and the yard waste rate started July 1, 2025. The county began phasing out the flat-rate Convenience Center on February 1, 2026.',
    payment: 'Cash, check, money order, Apple Pay and major credit cards',
    notFound: ['the per-ton rate for household trash and construction debris'],
    blocking: ['The county does not publish its per-ton rate for household trash.'],
    sources: [
      ['Frederick County: Materials accepted, fees and payment options', 'https://frederickcountymd.gov/535/Materials-Accepted-Fees-Payment-Options'],
      ['Frederick County: Location and site hours', 'https://www.frederickcountymd.gov/4896/Location-Site-Hours-Driving-Directions'],
      ['Frederick County: Flat rate trash drop-off', 'https://frederickcountymd.gov/6410/Flat-Rate-Trash-Drop-Off'],
    ],
    images: [
      IMG('downtown-frederick-maryland-skyline', 'Frederick_City_Skyline.JPG', 3237, 'CC BY-SA 4.0', 'Rollbama4',
        'Downtown Frederick, Maryland skyline with church spires', 'Downtown Frederick. The county landfill is east of the city on Reichs Ford Road.'),
      IMG('landfill-trench-dumping-documerica-md', 'SOLID_WASTE_IS_DUMPED_INTO_TRENCHES_AT_A_SANITARY_LANDFILL_(FROM_THE_DOCUMERICA-1_EXHIBITION._FOR_OTHER_IMAGES_IN..._-_NARA_-_553041.jpg', 3000, NARA_PD, 'Jim Olive, EPA Documerica (US National Archives)',
        'Trash dumped into a sanitary landfill trench', 'Trash going into a landfill trench, from the EPA’s 1970s Documerica project. Not this site.'),
      IMG('landfill-cell-soil-cover-example', 'Coffin_Butte_Landfill.jpg', 1737, 'CC BY-SA 4.0', 'Bigcran',
        'Landfill slope covered with soil', 'A landfill cell under soil cover. Example photo from Oregon.'),
    ],
  },

  'tx-40209': {
    name: 'Killeen Transfer Station', checked: '2026-12-22', operator: 'City of Killeen Solid Waste', phone: '(254) 501-8971',
    address: { street: '12200 State Highway 195', city: 'Killeen', zip: '76549' },
    lede: 'The City of Killeen transfer station on State Highway 195. City trash customers drop off up to 500 pounds and four mattresses a month free; everyone else pays by weight.',
    about: 'Killeen runs its own transfer station south of town on SH 195. Trash and bulky items are weighed, unloaded and hauled on to a landfill.',
    public: 'Yes. City of Killeen solid waste customers get the lower rate and the free monthly allowance; bring a current Killeen water bill showing trash service and a photo ID every visit. Non-customers pay the higher rate. Waste from Fort Hood needs approval from the city manager.',
    hours: [['Monday, Tuesday, Thursday, Friday', '8:00 AM – 5:00 PM'], ['Wednesday and Saturday', '8:00 AM – 3:00 PM'], ['Sunday', 'Closed']],
    hoursNote: 'Closed on the fourth Saturday of every month.',
    fees: [
      ['City trash customers, first 500 lb and 4 mattresses each month', 'Free'],
      ['City trash customers, over 500 lb', '$80.00 per ton ($4.00 per 100 lb minimum), plus tax'],
      ['Non-customers', '$137.60 per ton ($6.88 per 100 lb minimum), plus tax'],
      ['Appliances with Freon', '$21.00 each'],
      ['Mattress or box spring (non-customers and businesses)', '$20.00 each'],
      ['Tires: up to 12 in. / passenger 12–22 in. / truck', '$4.00 / $8.00 / $13.00 each'],
      ['Unsecured load', '$26.25'],
    ],
    feesNote: 'Rates from the City of Killeen FY 2026 fee schedule (October 1, 2025 to September 30, 2026). The city’s transfer station page still listed the same rates on December 25, 2026. A 500 lb pickup load from a non-customer costs about $34.',
    notFound: ['payment methods'],
    blocking: [],
    accepts: ['Household trash and furniture', 'Brush, grass, leaves and yard waste', 'Construction and demolition debris', 'Not accepted: asbestos, hazardous waste, liquids, medical waste, pesticides, fertilizer, septic waste, animal carcasses'],
    faq: [
      ['Is the Killeen transfer station free for residents?', 'For city trash customers, the first 500 pounds and up to four mattresses each month are free. Bring your current water bill and ID. Above that it is $4 per 100 pounds.'],
      ['Is it open on Saturday?', 'Yes, 8 to 3, except the fourth Saturday of the month, when it is closed.'],
    ],
    sources: [
      ['City of Killeen: Transfer station', 'https://www.killeentexas.gov/315/Transfer-Station'],
      ['City of Killeen: FY 2026 fee schedule (PDF)', 'https://killeentexas.gov/DocumentCenter/View/11999/FY-2026-Fee-Schedule-PDF'],
    ],
    images: [
      IMG('killeen-downtown-historic-district', 'D_Avenue.JPG', 640, 'CC BY-SA 3.0', 'Victorenriqueagosto',
        'Avenue D in downtown Killeen, Texas, the city that runs Killeen Transfer Station', 'Avenue D in downtown Killeen. The city transfer station is south of town on State Highway 195.'),
      IMG('garbage-truck-collection-route-killeen', 'Peterbilt_320_waste_collecting_truck_in_Georgetown.jpg', 4324, 'CC BY-SA 3.0', 'Mr.choppers',
        'Front-load garbage truck on a city route', 'A garbage truck like those that unload at a city transfer station. Example photo.'),
      IMG('worn-tires-and-scrap-for-disposal', 'Collection_of_leftover_scrap_metal_items.jpg', 3325, 'CC BY 2.0', 'Anne Lindblom',
        'Scrap metal and bulky items set aside for disposal', 'Bulky items and scrap. Killeen charges by weight above the free monthly allowance. Example photo.'),
    ],
  },

  'tx-40331': {
    name: 'Georgetown Transfer Station', checked: '2026-12-22', operator: 'Texas Disposal Systems, for the City of Georgetown', phone: '(512) 930-1715',
    address: { street: '250 W.L. Walden Drive', city: 'Georgetown', zip: '78626' },
    lede: 'The City of Georgetown transfer station on W.L. Walden Drive, run by Texas Disposal Systems. Residents can bring bulky waste for a fee set at the gate.',
    about: 'The city rebuilt the transfer station for about $13 million and reopened it in October 2024. It handles city trash and bulky drop-offs, which are hauled to a landfill.',
    public: 'Yes, for a fee. The city says its rates are no more than 90% of the gate rate at the Williamson County landfill in Hutto.',
    hours: [['Monday to Friday', '8:00 AM – 5:00 PM'], ['Saturday', '8:00 AM – 3:00 PM'], ['Sunday', 'Closed']],
    hoursNote: 'Closed New Year’s Day, July 4, Thanksgiving and Christmas.',
    fees: [['Uncovered load', '$25.00']],
    notFound: ['gate rates'],
    blocking: ['Neither the city nor Texas Disposal Systems publishes the gate rates.'],
    sources: [
      ['City of Georgetown: Citizens’ collection station', 'https://georgetown.org/?p=392'],
      ['City of Georgetown: Collection station rates', 'https://georgetown.org/?p=16321'],
      ['Community Impact: Georgetown transfer station opens after $13M reconstruction', 'https://communityimpact.com/austin/georgetown/development/2024/10/10/georgetown-transfer-station-opens-after-13m-reconstruction'],
    ],
    images: [
      IMG('georgetown-texas-downtown-square', 'Georgetown,_Texas,_2021_-_02.jpg', 3000, 'CC BY-SA 4.0', 'Another Believer',
        'Downtown Georgetown, Texas', 'Downtown Georgetown. The city transfer station is on W.L. Walden Drive.'),
      IMG('compactor-on-landfill-georgetown-example', 'Landfill_compactor.jpg', 1280, 'Public domain', 'Ropable',
        'Landfill compactor', 'Waste from the transfer station is compacted at a landfill. Example photo.'),
      IMG('trash-heap-waiting-for-cover', 'Trash_Landfill.jpg', 3648, 'CC BY 2.0', 'bsabarnowl',
        'Heap of trash at a landfill', 'Trash at a landfill before cover. Example photo.'),
    ],
  },

  'tx-2093b': {
    checked: '2026-12-22', operator: 'WM', phone: '(210) 623-8800',
    address: { street: '8611 Covel Road', city: 'San Antonio', zip: '78252' },
    lede: 'WM’s Covel Gardens Landfill on the southwest side of San Antonio. Residents and cash customers are served weekdays and Saturday mornings.',
    public: 'Yes. WM lists hours for residential and cash customers; commercial customers should call for their hours.',
    hours: [['Monday to Friday', '8:00 AM – 5:00 PM'], ['Saturday', '8:00 AM – 1:00 PM'], ['Sunday', 'Closed']],
    hoursNote: 'Hours for residential and cash customers.',
    notFound: ['gate rates', 'accepted items', 'payment methods'],
    blocking: ['WM does not publish gate rates for Covel Gardens.'],
    sources: [['WM: Covel Gardens Landfill', 'https://covelgardenslandfill.wm.com']],
    images: [],
  },
  // AZ, matched by ADEQ name (see BY_NAME below)
  'az-buckhead-mesa': {
    adeqName: 'BUCKHEAD MESA LANDFILL', name: 'Buckhead Mesa Landfill', checked: '2026-12-22', operator: 'Gila County Recycling and Landfill Management', phone: '(928) 472-5329',
    lede: 'Gila County’s landfill north of Payson. Most car and pickup loads cost $7.50, and county residents pay $1 a load on the second Saturday of the month.',
    public: 'Yes, residents and businesses. Loads must be tarped or tied down. Dollar Dump Day is for Gila County residents only, with proof of residency.',
    hours: [['Open', '8:00 AM – 4:00 PM']],
    hoursNote: 'Open December 24 from 8 AM to 2 PM and closed December 25.',
    fees: [
      ['Residential waste', '$62.51 per ton; $7.50 minimum covers up to 320 lb'],
      ['Non-residential waste', '$71.12 per ton; $7.50 minimum covers up to 280 lb'],
      ['Green waste', '$52.50 per ton; $5.00 minimum covers up to 280 lb'],
      ['Dollar Dump Day (second Saturday, county residents)', '$1 for the first 1,000 lb, then normal rates'],
      ['Passenger tires off the rim', 'First 5 free, then $2.00 each'],
      ['Tires on rims or semi tires', '$5.00 each'],
      ['Appliances (Freon removal)', '$5.00'],
      ['Unsecured load', '$10.00'],
    ],
    feesNote: 'From the Gila County landfill user fee schedule (December 2024).',
    payment: 'Cash; debit and credit cards with an added fee',
    notFound: ['which days of the week the landfill is open'],
    blocking: ['The county lists the daily hours but not the open days.'],
    sources: [
      ['Gila County: Landfill user fee schedule (PDF)', 'https://cms3.revize.com/revize/gilacounty/government/public_works/docs/New%20Landfill%20User%20Fee%20Schedule%20Final%2012-3-24.pdf'],
      ['City of Globe: Gila County landfill and recycling information', 'https://www.globeaz.gov/services/utilities/links/gila-county-landfill-recycle-information'],
    ],
    images: [
      IMG('cypress-trail-payson-arizona', 'Cypress_trail_Payson-AZ.jpg', 4032, 'CC BY-SA 4.0', 'BASlyMan',
        'Cypress Trail through pine forest in Payson, Arizona', 'A trail in Payson. Buckhead Mesa Landfill is in the pines north of town, near Pine.'),
      IMG('green-waste-wood-chips-arizona-example', 'Wood_chip_pile.jpg', 3264, 'CC BY-SA 4.0', 'Geo Lightspeed7',
        'Pile of wood chips from ground green waste', 'Gila County grinds the green waste it takes in. Example photo.'),
      IMG('landfill-face-with-compactor-az', 'Landfill_compactor.jpg', 1280, 'Public domain', 'Ropable',
        'Compactor on a landfill face', 'A compactor at work on a landfill. Example photo, not taken at Buckhead Mesa.'),
    ],
  },

  'az-payson-ts': {
    adeqName: 'PAYSON TRANSFER STATION', name: 'Payson Transfer Station (WM)', checked: '2026-12-22', operator: 'WM',
    address: { street: '902 N Chenault Pkwy', city: 'Payson', zip: '85547' },
    lede: 'WM’s transfer station on Chenault Parkway in Payson, open to the public on weekdays.',
    public: 'Yes. WM lists it as open to the public and says hours can be limited, so call before you come.',
    hours: [['Monday to Friday', '7:00 AM – 3:00 PM'], ['Saturday and Sunday', 'Closed']],
    notFound: ['gate rates', 'accepted items', 'phone'],
    blocking: ['WM does not publish rates for this transfer station.'],
    sources: [['WM: Payson Transfer Station', 'https://www.wm.com/us/en/facility/payson-transfer-station']],
    images: [
      IMG('historic-main-street-payson-arizona', 'Payson_AZ.jpg', 4000, 'CC BY-SA 2.0', 'Ken Lund',
        'Historic Main Street in Payson, Arizona', 'Historic Main Street in Payson. The WM transfer station is on Chenault Parkway near the airport.'),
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
import { curatedB3 } from './curated_b3.js';
import { curatedB4 } from './curated_b4.js';
import { curatedB5 } from './curated_b5.js';
const normName = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const BY_NAME = {};
for (const [k, c] of Object.entries(CURATED_MDAZ)) {
  c.images = (IMAGES_MDAZ[k] || []).map((a) => IMG(...a));
  CURATED[k] = c; // Arizona keys (az-<name>) never clash with ADEQ ids; they are here so the image build sees them
  if (c.adeqName) BY_NAME['AZ:' + normName(c.adeqName)] = c;
}
Object.assign(CURATED, curatedB3(IMG, NARA_PD), curatedB4(IMG, NARA_PD), curatedB5(IMG, NARA_PD));
for (const c of Object.values(CURATED)) if (c.adeqName && !BY_NAME['AZ:' + normName(c.adeqName)]) BY_NAME['AZ:' + normName(c.adeqName)] = c;
// Curated content for a facility row: by id, or for Arizona by the ADEQ name.
export const curOf = (f) => (f.state === 'AZ' ? null : CURATED[f.id]) || BY_NAME[f.state + ':' + normName(f.raw_name || f.name)] || {};
export const imgFrom = (a) => IMG(...a);
