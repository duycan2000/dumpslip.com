// Batch 3 hand-checked entries (Dec 22, 2026). Kept in their own file so curated.js stays small.
// Same fields as curated.js. Arizona entries carry adeqName and are matched by the ADEQ facility name.
export const curatedB3 = (IMG, NARA_PD) => {
  const PHX_FEES = [
    ['Phoenix residents, first ton each calendar month', 'Free (city services bill and matching photo ID)'],
    ['Residents, weight over one ton', '$55 per ton'],
    ['Everyone else', '$55 per ton, $40 minimum'],
    ['CRT TVs from a household', 'First 2 a month free, then $20 each plus disposal'],
    ['Unsecured load', '$20 penalty'],
    ['Boats or spas not cut into four pieces', '$50 penalty'],
  ];
  const PHX_ACCEPTS = ['Household trash and bulky items', 'Appliances, including fridges, washers and dryers', 'Green waste', 'Car tires with rims removed, up to 5 a year for residents',
    'Not accepted: hazardous waste, PCBs, liquids in bulk, friable asbestos, medical waste, off-road, semi or motorcycle tires'];
  const PHX_FAQ = [
    ['Is the Phoenix transfer station free for residents?', 'Up to one ton a month is free for Phoenix residents with an active city services account. Bring a copy of the bill and a photo ID with a matching name or address. Weight above a ton is $55 a ton.'],
    ['Do I need cash?', 'Only for a deposit. Heavy vehicles (over 6,000 lb, or 9,000 lb for residents with their bill) pay a cash deposit of about $65 to $180 at the scale. Disposal fees can be paid by card.'],
  ];
  const PHX_SRC = [['City of Phoenix: Transfer stations', 'https://www.phoenix.gov/transferstations']];
  return {
    'md-29763': {
      name: 'Newland Park Landfill', checked: '2026-12-22', operator: 'Wicomico County Department of Public Works, Solid Waste Division', phone: '(410) 548-4935',
      address: { street: '6948 Brick Kiln Road', city: 'Salisbury', zip: '21801' },
      lede: 'Wicomico County’s landfill on Brick Kiln Road in Salisbury. The tipping fee went up to $88 a ton, with a $10 minimum, on January 1, 2026.',
      about: 'Newland Park is the county’s only landfill. The same campus has a resident convenience center and a brush area. In February 2026 the county closed the whole campus for a few days at the request of the State’s Attorney during a criminal investigation; it reopened afterwards.',
      public: 'Yes. Anyone can pay by weight at the scale. Household trash at the county convenience centers needs a county permit on your windshield, sold at the landfill office.',
      hours: [['Every day', '6:00 AM – 6:00 PM'], ['Brush area, Sunday', '7:00 AM – 6:00 PM']],
      hoursNote: 'Hours from the county convenience center listing. An older county FAQ gives scale hours of 7 AM to 4 PM, Monday to Saturday, so call before bringing a load that has to be weighed.',
      fees: [
        ['Tipping fee (from January 1, 2026)', '$88.00 per ton, $10.00 minimum'],
        ['Commercial brush', '$44.00 per ton, $10.00 minimum'],
        ['Waste from outside Wicomico County', '20% surcharge on the tipping fee'],
        ['Household trash at the convenience centers', 'Annual county permit, sold at the landfill office'],
      ],
      feesNote: 'Set by Resolution 72-2025 and posted by the county in December 2025. A 500 lb pickup load at $88 a ton costs about $22.',
      notFound: ['the current permit price', 'payment methods'],
      blocking: [],
      accepts: ['Household trash', 'Brush and yard waste', 'Electronics (Newland Park is the only county site that takes them)', 'Recycling, used oil, antifreeze, batteries and propane tanks'],
      faq: [
        ['How much does the Wicomico County landfill charge?', '$88 a ton with a $10 minimum since January 1, 2026. Commercial brush is $44 a ton.'],
        ['Do I need a permit to use the landfill?', 'Not if you pay by weight at the scale. The windshield permit is for dropping household trash at the county convenience centers.'],
      ],
      sources: [
        ['Wicomico County: Tipping fee increase notice (Jan 2026)', 'https://www.wicomicocounty.org/DocumentCenter/View/15726/Tipping-Fee-Increase-Memo-Jan-2026'],
        ['Wicomico County: Convenience and recycle center information', 'https://www.wicomicocounty.org/671/ConvenienceRecycle-Center-Information'],
        ['Wicomico County: Solid waste FAQ', 'http://www.wicomicocounty.org/m/faq?cat=35'],
        ['Wicomico County Legislative Bill 2025-11 (PDF)', 'https://mgaleg.maryland.gov/pubs/LegisLegal/County-Legislation/2026-Wicomico-County-2025-11.pdf'],
      ],
      images: [
        IMG('downtown-salisbury-maryland-division-street', 'Downtown_Salisbury_Tour_-_52295174572.jpg', 5658, 'CC BY 2.0', 'Maryland GovPics',
          'North Division Street in downtown Salisbury, Maryland', 'Downtown Salisbury. Newland Park Landfill is on Brick Kiln Road, east of downtown.'),
        IMG('brush-ground-into-chips-wicomico-example', 'Wood_chip_pile.jpg', 3264, 'CC BY-SA 4.0', 'Geo Lightspeed7',
          'Pile of wood chips ground from brush', 'Brush is ground into chips. Example photo, not taken at Newland Park.'),
        IMG('trash-into-landfill-cell-documerica-wicomico', 'SOLID_WASTE_IS_DUMPED_INTO_TRENCHES_AT_THIS_SANITARY_LANDFILL_-_NARA_-_543896.jpg', 3000, NARA_PD, 'Jim Olive, EPA Documerica (US National Archives)',
          'Trash dumped into a landfill trench', 'Trash going into a landfill trench in the 1970s, from the EPA’s Documerica project. Not this site.'),
      ],
    },

    'az-phx-27th': {
      adeqName: 'CITY OF PHOENIX - 27TH AVE TRANSFER STATION', name: '27th Avenue Transfer Station (Phoenix)', checked: '2026-12-22', operator: 'City of Phoenix Public Works', phone: '(602) 262-6251',
      address: { street: '3060 S. 27th Ave.', city: 'Phoenix', zip: '85009' },
      lede: 'The City of Phoenix transfer station on South 27th Avenue. Phoenix residents drop off up to a ton a month free; everyone else pays $55 a ton.',
      about: 'One of two city transfer stations, in southwest Phoenix near the Salt River. It also has a drop-off area for gently used building materials.',
      public: 'Yes, residents and businesses. Residents show a city services bill with an active account and a photo ID. Businesses use a disposal permit decal, or pay a cash deposit and weigh in and out.',
      hours: [['Monday to Friday', '5:30 AM – 5:00 PM'], ['Saturday', '6:00 AM – 3:00 PM'], ['Sunday', 'Closed']],
      hoursNote: 'Closed on city holidays. Christmas Eve: 6 AM to noon.',
      fees: PHX_FEES,
      feesNote: 'From the City of Phoenix transfer station page. A 500 lb load from a non-resident pays the $40 minimum.',
      payment: 'Cash, credit or debit card; deposits in cash only. No checks or money orders.',
      notFound: [],
      blocking: [],
      accepts: [...PHX_ACCEPTS, 'Gently used building materials (drop-off area here only)'],
      faq: PHX_FAQ,
      sources: PHX_SRC,
      images: [
        IMG('phoenix-skyline-from-south-mountain', 'South_Mountain_Park,_Phoenix,_Arizona,_USA_(54403134809).jpg', 6000, 'CC BY-SA 2.0', 'Domenico Convertini',
          'Phoenix seen from South Mountain Park with saguaro cactus', 'Phoenix from South Mountain Park. The 27th Avenue station is north of the mountain, near the Salt River.'),
        IMG('transfer-station-garbage-truck-phoenix-example', 'Peterbilt_320_waste_collecting_truck_in_Georgetown.jpg', 4324, 'CC BY-SA 3.0', 'Mr.choppers',
          'Garbage truck on a collection route', 'City trucks tip their loads at transfer stations like this one. Example photo.'),
        IMG('old-appliances-and-scrap-phoenix-example', 'Collection_of_leftover_scrap_metal_items.jpg', 3325, 'CC BY 2.0', 'Anne Lindblom',
          'Old appliances and scrap metal set out for disposal', 'Appliances and scrap are accepted here. Example photo.'),
      ],
    },

    'az-phx-north-gateway': {
      adeqName: 'CITY OF PHOENIX - NORTH GATEWAY TRANSFER STATION', name: 'North Gateway Transfer Station (Phoenix)', checked: '2026-12-22', operator: 'City of Phoenix Public Works', phone: '(602) 262-6251',
      address: { street: '30205 N. Black Canyon Hwy.', city: 'Phoenix', zip: '85085' },
      lede: 'The City of Phoenix transfer station off I-17 in north Phoenix. Phoenix residents drop off up to a ton a month free; everyone else pays $55 a ton.',
      about: 'The northern of the city’s two transfer stations, on the Black Canyon Highway south of Anthem. Maricopa County also sends waste from its Cave Creek station here.',
      public: 'Yes, residents and businesses. Residents show a city services bill with an active account and a photo ID. Businesses use a disposal permit decal, or pay a cash deposit and weigh in and out.',
      hours: [['Monday to Friday', '5:30 AM – 5:00 PM'], ['Saturday', '6:00 AM – 3:00 PM'], ['Sunday', 'Closed']],
      hoursNote: 'Closed on city holidays. Christmas Eve: 6 AM to noon.',
      fees: PHX_FEES,
      feesNote: 'From the City of Phoenix transfer station page. A 500 lb load from a non-resident pays the $40 minimum.',
      payment: 'Cash, credit or debit card; deposits in cash only. No checks or money orders.',
      notFound: [],
      blocking: [],
      accepts: PHX_ACCEPTS,
      faq: PHX_FAQ,
      sources: [...PHX_SRC, ['Maricopa County: Waste transfer stations', 'https://www.maricopa.gov/6829/Waste-Transfer-Station']],
      images: [
        IMG('anthem-arizona-aerial-i-17', 'Anthem,_Arizona.jpg', 6268, 'CC BY 4.0', 'Quintin Soloviev',
          'Aerial view of Anthem, Arizona with Interstate 17', 'Anthem and I-17 in north Maricopa County. North Gateway is a few miles south on the Black Canyon Highway.'),
        IMG('truck-tipping-at-landfill-documerica-phoenix', 'DUMPING_LANDFILL_AT_FRESH_KILLS,_ON_THE_WEST_SHORE_OF_STATEN_ISLAND_-_NARA_-_548348.jpg', 2928, NARA_PD, 'Chester Higgins Jr., EPA Documerica (US National Archives)',
          'Truck tipping trash at a landfill', 'Waste from a transfer station ends up at a landfill. Fresh Kills, New York, 1970s.'),
        IMG('green-waste-mulch-phoenix-example', 'Mulch_shredded_yard_waste.JPG', 2048, 'CC BY-SA 3.0', 'Dvortygirl',
          'Shredded green waste', 'Green waste is accepted and ground up. Example photo.'),
      ],
    },

    'tx-2387': {
      name: 'Huntsville Transfer Station', checked: '2026-12-22', operator: 'City of Huntsville Solid Waste', phone: '(936) 294-5712',
      address: { street: '590 Interstate 45 N', city: 'Huntsville', zip: '77320' },
      lede: 'The City of Huntsville transfer station on I-45 North. City residents drop yard waste free with a water bill; trash is charged by the ton.',
      public: 'Yes. Inside-city residents get the lower rate and free yard waste with a City of Huntsville water bill. Customers are limited to 10 tires.',
      hours: [['Monday to Saturday', '7:30 AM – 5:00 PM'], ['Sunday', 'Closed']],
      hoursNote: 'Last load 4:30 PM for trailers and 4:45 PM for other vehicles; you must finish unloading by 5:00 PM.',
      fees: [
        ['Inside city limits', '$78.00 per ton, $15.00 minimum (FY 2025-26)'],
        ['Outside city limits, TDCJ and SHSU', '$97.41 per ton, $20.00 minimum (FY 2025-26)'],
        ['Yard waste and limbs under 4 in., city residents', 'Free with water bill'],
        ['Car or pickup tires', '$4.54 inside city / $5.68 outside (FY 2025-26)'],
      ],
      payment: 'Cash, local checks and credit cards',
      notFound: ['FY 2026-27 rates in readable form'],
      blocking: ['The city’s FY 2026-27 fee schedule is a scanned PDF; the rates shown are from FY 2025-26 and may have changed on October 1, 2026.'],
      accepts: ['Household trash', 'Yard waste and small brush', 'Metal: appliances, BBQ pits, water heaters, tin roofing', 'Tires, up to 10', 'Not accepted: hazardous waste, PCBs, car batteries, liquids, asbestos, medical waste'],
      sources: [
        ['City of Huntsville: Transfer station facility', 'https://huntsvilletx.gov/565/Transfer-Station-Facility'],
        ['City of Huntsville: FY 2025-26 fee schedule (PDF)', 'https://www.huntsvilletx.gov/DocumentCenter/View/25415/FY-26-Fee-Schedule-Amended-12162025'],
      ],
      images: [
        IMG('downtown-huntsville-texas', 'Downtown_Huntsville_Texas_2_Wiki_(1_of_1).jpg', 1800, 'CC BY-SA 4.0', 'Renelibrary',
          'Downtown Huntsville, Texas', 'Downtown Huntsville. The city transfer station is on I-45 North.'),
      ],
    },
  };
};
