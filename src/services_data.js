// City and county service pages (bulk trash, trash pickup, recycling and drop-off) for Texas, Maryland and Arizona,
// researched 2026-12-15 from the official city or county pages listed in each entry. Facts only, in our own words;
// no text, maps or logos copied. Images are added from images_mdaz.js by key.
import { BULK2 } from './services_bulk2.js';
import { BULK3 } from './services_bulk3.js';
import { trash1 } from './services_trash1.js';
import { RECYCLING_TX } from './services_recycling_tx.js';
import { trash2 } from './services_trash2.js';
import { RECYCLING_TX2 } from './services_recycling_tx2.js';
const BASE = [
 {
  "key": "/trash-pickup/anne-arundel-county-md/",
  "path": "/trash-pickup/anne-arundel-county-md/",
  "state": "MD",
  "place": "Anne Arundel County",
  "placeFull": "Anne Arundel County, Maryland",
  "kind": "trash-pickup",
  "checked": "2026-12-15",
  "provider": "Anne Arundel County Department of Public Works, Bureau of Waste Management Services",
  "phone": "(410) 222-6100",
  "website": "https://www.aacounty.org/public-works/waste-management/curbside-collection",
  "title": "Anne Arundel County Trash Pickup: Days, Rules and Holidays",
  "h1": "Anne Arundel County Trash, Recycling and Yard Waste Pickup",
  "lede": "Anne Arundel County collects trash, recycling and yard waste at the curb for most homes, using contract haulers. Each material goes in a separate truck on your weekly collection day.",
  "shortAnswer": "In Anne Arundel County, trash, recycling and yard waste are each picked up once a week on your assigned collection day. Set containers at the curb before 6:00 AM, or the night before. You may put out up to 4 trash containers a week, each 40 pounds or less, plus up to 3 large trash items such as a sofa or mattress. Large metal items and appliances need a scheduled pickup by calling (410) 222-6100.",
  "keyFacts": [
   [
    "Frequency",
    "Trash, recycling and yard waste once a week each"
   ],
   [
    "Set-out time",
    "Before 6:00 AM on collection day (night before is allowed)"
   ],
   [
    "Collection hours",
    "Crews run from 6:00 AM to 6:00 PM"
   ],
   [
    "Trash limit",
    "4 containers per week, 40 pounds or less each"
   ],
   [
    "Large trash items",
    "Up to 3 per week beside your trash (sofas, mattresses, tables)"
   ],
   [
    "Recycling limit",
    "No limit; one County cart per household"
   ],
   [
    "Metal items and appliances",
    "By appointment only: (410) 222-6100 or the AA County 311 app"
   ],
   [
    "Find your day",
    "County map viewer, Recycle Coach app or (410) 222-6100"
   ]
  ],
  "schedule": {
   "intro": "Collection shifts only when your day falls on certain holidays, and only the affected days move. These are the 2026 changes from the county holiday schedule. County landfill and recycling centers close on every listed holiday.",
   "headers": [
    "Holiday (2026)",
    "Curbside change"
   ],
   "rows": [
    [
     "New Year's Day, Thu Jan 1",
     "Thursday pickup moves to Friday, Friday pickup moves to Saturday"
    ],
    [
     "Memorial Day, Mon May 25",
     "Monday pickup moves to Tuesday, Tuesday pickup moves to Wednesday; Thursday and Friday stay the same"
    ],
    [
     "Independence Day, Sat Jul 4 (observed Fri Jul 3)",
     "No change"
    ],
    [
     "Labor Day, Mon Sep 7",
     "Monday pickup moves to Tuesday, Tuesday pickup moves to Wednesday; Thursday and Friday stay the same"
    ],
    [
     "Thanksgiving, Thu Nov 26",
     "Thursday pickup moves to Friday, Friday pickup moves to Saturday"
    ],
    [
     "Christmas, Fri Dec 25",
     "Friday pickup moves to Saturday"
    ]
   ]
  },
  "steps": [
   "Look up your collection day with the county's Find My Collection Day map, the Recycle Coach app, or by calling (410) 222-6100.",
   "Bag and tie your trash and place it in sturdy cans with handles and tight lids. Keep each can at 40 pounds or less.",
   "Put recyclables loose and unbagged in your yellow County cart or an extra container marked with a large X.",
   "Put yard waste in paper yard bags, X-marked rigid containers, or tied bundles under 4 feet long.",
   "Set everything at the curb before 6:00 AM, away from mailboxes and parked cars.",
   "For metal items or appliances, call (410) 222-6100 to book a pickup and set the items out by 6:00 AM on that date."
  ],
  "accepted": [
   "Bagged household trash in cans with lids (up to 4 cans)",
   "Up to 3 large trash items per week, such as sofas, mattresses, tables, plastic dishwashers and rolled carpet",
   "Recycling: paper, cardboard, cartons, pizza boxes, plastic bottles and tubs, aluminum and steel cans, foil, empty aerosol cans, glass bottles and jars",
   "Large plastic items such as toys, buckets, lawn furniture and playsets, set beside the recycling cart",
   "Yard waste: grass, leaves, and limbs under 4 feet long and up to 4 inches across",
   "Christmas trees, wreaths and garland with decorations removed"
  ],
  "notAccepted": [
   [
    "Wood, lumber, pallets and construction debris",
    "Not collected at the curb. See the county What Goes Where tool or Millersville Landfill."
   ],
   [
    "Plastic bags and film",
    "Grocery store drop-off or any County recycling center"
   ],
   [
    "Styrofoam",
    "Trash; not recycled at the curb"
   ],
   [
    "Tires and auto parts",
    "County recycling centers take up to 4 passenger tires free"
   ],
   [
    "Paint, chemicals, fuel and batteries",
    "County household hazardous waste program; not at the curb"
   ],
   [
    "Refrigerators and large metal items",
    "Scheduled metal pickup at (410) 222-6100, or a County recycling center"
   ],
   [
    "Toilets, sinks, mirrors and window glass",
    "Not collected at the curb; check the county What Goes Where tool"
   ]
  ],
  "dropoff": [
   {
    "name": "Northern Recycling Center",
    "address": "100 Dover Road NE, Glen Burnie, MD 21060",
    "hours": "Monday to Saturday 8:00 AM – 4:00 PM, closed holidays",
    "note": "Free household recycling. Bring an Anne Arundel County driver's license and vehicle registration. Firewood reuse area."
   },
   {
    "name": "Central Recycling Center",
    "address": "389 Burns Crossing Road, Severn, MD 21144",
    "hours": "Monday to Saturday 8:00 AM – 4:00 PM, closed holidays",
    "note": "Same site as Millersville Landfill. County ID and registration required. Medical equipment reuse area."
   },
   {
    "name": "Southern Recycling Center",
    "address": "5400 Nutwell Sudley Road, Deale, MD 20751",
    "hours": "Monday to Saturday 8:00 AM – 4:00 PM, closed holidays",
    "note": "County ID and registration required. Firewood reuse area."
   }
  ],
  "missed": "If your pickup has not come within 48 hours of your scheduled day, report it through the AA County 311 app, the county's online missed collection page, or by calling (410) 222-6100 from 7:30 AM to 4:00 PM. Check the holiday schedule first, and leave your items at the curb until crews finish.",
  "report": "Report collection problems, or anyone other than the county hauler taking your recyclables, to Waste Management customer service at (410) 222-6100. The AA County 311 app also takes service requests.",
  "extra": [
   [
    "Metal and appliance pickup",
    "Large metal items and refrigerated appliances, such as swing sets, refrigerators and lawn mowers, are picked up only by appointment. Call (410) 222-6100 on a weekday or use the 311 app. Only the items you booked are taken, and you must cancel at least 48 hours ahead. Do not set metal out on your normal pickup day."
   ],
   [
    "Recycling carts",
    "The county issues one wheeled yellow recycling cart per household, in 35, 65 or 95 gallon sizes, and delivers it to your home. You can add your own containers if you mark them with a large X. Leave the cart behind if you move, and do not use it for trash."
   ],
   [
    "Yard waste rules",
    "Yard waste is picked up year-round with no quantity limit. Use paper yard bags or rigid X-marked containers, never plastic bags or the yellow recycling cart. Each bag or bundle must weigh 40 pounds or less. Stumps, dirt, sod, bamboo, mulch in paper bags and sweetgum balls are not taken."
   ]
  ],
  "faq": [
   [
    "How many trash cans can I put out in Anne Arundel County?",
    "Up to 4 containers a week. Each must have handles and a tight lid, and weigh 40 pounds or less when full."
   ],
   [
    "Does Anne Arundel County pick up couches and mattresses?",
    "Yes. Set up to 3 large trash items next to your trash on your normal day. No appointment is needed for non-metal items."
   ],
   [
    "How do I get rid of a refrigerator or washer?",
    "Call (410) 222-6100 or use the 311 app to book a metal pickup. You can also take it to a County recycling center."
   ],
   [
    "What time should I put my trash out?",
    "Before 6:00 AM on your collection day. You can set it out the night before."
   ],
   [
    "Is trash pickup delayed on holidays?",
    "Only on New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving and Christmas, when they fall on a weekday. Only the affected collection days move one day later; for a Monday holiday, Monday moves to Tuesday and Tuesday to Wednesday, and later days stay the same."
   ],
   [
    "Can I put plastic bags in my recycling?",
    "No. Keep recyclables loose. Take clean bags and film to a grocery store drop-off or a County recycling center."
   ]
  ],
  "notFound": [
   "Official statement on how to report illegal dumping (separate from collection problems)",
   "Fee or cost for scheduled metal/appliance pickup (page does not mention one)",
   "Numeric limit on metal items per appointment",
   "Cart price, if any"
  ],
  "blocking": [],
  "sources": [
   [
    "Anne Arundel County Curbside Collection",
    "https://www.aacounty.org/node/4070"
   ],
   [
    "Anne Arundel County Bulk Item Pickup",
    "https://www.aacounty.org/services-and-programs/schedule-bulk-metal-item-pickup"
   ],
   [
    "Anne Arundel County Yard Waste",
    "https://www.aacounty.org/node/4093"
   ],
   [
    "Anne Arundel County Recycling Information",
    "https://aacounty.org/node/4088"
   ],
   [
    "Anne Arundel County Recycling FAQs",
    "https://www.aacounty.org/node/4848"
   ],
   [
    "2026 Facility and Curbside Holiday Schedule (PDF)",
    "https://www.aacounty.org/sites/default/files/2025-12/facility-curbside-holiday-schedule-cy26.pdf"
   ],
   [
    "Report Missed Curbside Collection",
    "https://www.aacounty.org/public-works/waste-management/curbside-collection/report-missed-curbside-collection"
   ],
   [
    "Recycling Containers and Composting Kits",
    "https://aacounty.org/public-works/waste-management/curbside-collection/recycling-containers"
   ],
   [
    "County Recycling Centers",
    "https://www.aacounty.org/public-works/waste-management/recycling-centers"
   ],
   [
    "Know Before You Go: Landfill and Recycling Centers",
    "https://aacounty.org/public-works/waste-management/know-you-go"
   ],
   [
    "Anne Arundel County Curbside Holiday Collection Schedule",
    "https://www.aacounty.org/curbside-holiday-collection-schedule"
   ]
  ]
 },
 {
  "key": "/trash-pickup/howard-county-md/",
  "path": "/trash-pickup/howard-county-md/",
  "state": "MD",
  "place": "Howard County",
  "placeFull": "Howard County, Maryland",
  "kind": "trash-pickup",
  "checked": "2026-12-15",
  "provider": "Howard County Department of Public Works, Bureau of Environmental Services, Recycling Division",
  "phone": "(410) 313-6444",
  "website": "https://www.howardcountymd.gov/CurbsideCollections",
  "title": "Howard County Trash Pickup: Bulk Items, Yard Trim, Holidays",
  "h1": "Howard County Trash, Recycling and Bulk Item Pickup",
  "lede": "Howard County runs weekly curbside trash, recycling and yard trim pickup for homes that pay the yearly trash and recycling fee on the property tax bill. Bulk items and scrap metal are picked up by request.",
  "shortAnswer": "Howard County picks up trash and recycling once a week for homes that pay the county trash and recycling fee. You can set out up to 4 trash cans, bags or bundles a week, each under 40 pounds. Yard trim is collected on recycling day from April 1 to mid-January, and homes in the Feed the Green Bin area get year-round food scrap and yard trim pickup. Bulk items and scrap metal must be scheduled in advance, with up to 4 bulk items per pickup.",
  "keyFacts": [
   [
    "Who qualifies",
    "Homes that pay the yearly trash and recycling fee on the property tax bill"
   ],
   [
    "Frequency",
    "Trash and recycling weekly; yard trim weekly in season"
   ],
   [
    "Set-out time",
    "Out by 6:00 AM; crews run 6:00 AM to 7:00 PM"
   ],
   [
    "Trash limit",
    "Up to 4 cans, bags or bundles a week, each under 40 pounds"
   ],
   [
    "Yard trim season",
    "April 1 to mid-January, on recycling day"
   ],
   [
    "Bulk pickup",
    "By request, up to 4 items per pickup"
   ],
   [
    "Placement",
    "Within 5 feet of the road, clear of mailboxes, cars and hydrants"
   ],
   [
    "Find your day",
    "County Check Your Collection Day tool"
   ]
  ],
  "schedule": {
   "intro": "There is no pickup on six major holidays. Pickups on or after the holiday move one day later that week. These are the county's listed dates.",
   "headers": [
    "Holiday",
    "Curbside change"
   ],
   "rows": [
    [
     "New Year's Day, Thu Jan 1, 2026",
     "Thursday moves to Friday, Friday moves to Saturday"
    ],
    [
     "Memorial Day, Mon May 25, 2026",
     "Monday through Friday each move one day later"
    ],
    [
     "Independence Day, Sat Jul 4, 2026",
     "No change"
    ],
    [
     "Labor Day, Mon Sep 7, 2026",
     "Monday through Friday each move one day later"
    ],
    [
     "Thanksgiving, Thu Nov 26, 2026",
     "Thursday moves to Friday, Friday moves to Saturday"
    ],
    [
     "Christmas, Fri Dec 25, 2026",
     "Friday moves to Saturday"
    ],
    [
     "New Year's Day, Fri Jan 1, 2027",
     "Friday moves to Saturday"
    ]
   ]
  },
  "steps": [
   "Check your collection day with the county's online Check Your Collection Day tool.",
   "Use your own metal or sturdy plastic cans with lids, or heavy tied plastic bags, for trash. Keep each item under 40 pounds.",
   "Put clean, empty recyclables loose in your county blue recycling container. Do not bag them.",
   "From April to mid-January, set yard trim in paper bags or open-top containers on recycling day.",
   "For bulk items or scrap metal, submit a request through the county's online recycling request form before your pickup. Call (410) 313-6444 if you have questions.",
   "Set everything out by 6:00 AM within 5 feet of the road."
  ],
  "accepted": [
   "Household trash in cans or tied heavy plastic bags",
   "Recycling: newspaper, office paper, junk mail, milk cartons, flattened cardboard, plastic bottles, jars, tubs and trays, aluminum, steel and empty aerosol cans, glass bottles and jars",
   "Yard trim: grass, leaves, weeds, hedge clippings, bamboo, pine cones, sweetgum balls, limbs under 4 inches across and 4 feet long",
   "Food scraps in the green cart (Feed the Green Bin area only)",
   "Bulk items: furniture, dressers, tables, mattresses, box springs, appliances, lawn mowers"
  ],
  "notAccepted": [
   [
    "Construction and demolition debris",
    "Alpha Ridge Landfill, 2350 Marriottsville Road (tip fee applies)"
   ],
   [
    "Tires and stumps or logs",
    "Alpha Ridge Landfill"
   ],
   [
    "Batteries, paint and light bulbs",
    "Alpha Ridge Landfill household hazardous waste area"
   ],
   [
    "Plastic bags, film and Styrofoam",
    "Not taken in the blue bin; Alpha Ridge takes #6 foam"
   ],
   [
    "Electronics and TVs",
    "Alpha Ridge Landfill electronics recycling"
   ],
   [
    "Carpets, sofa beds, mirrors, pallets and gas tanks",
    "Not taken as bulk; pallets and gas tanks can go to Alpha Ridge Landfill"
   ]
  ],
  "dropoff": [
   {
    "name": "Alpha Ridge Landfill Residents' Convenience Center",
    "address": "2350 Marriottsville Road, Marriottsville, MD 21104",
    "hours": "Monday to Saturday 8:00 AM – 4:00 PM; closed New Year's Day, Memorial Day, Labor Day, Thanksgiving and Christmas",
    "note": "Howard County residents only, proof of residency required. Small amounts of household trash and unlimited recyclables. Construction debris pays a tip fee at the scale. A 2.45% fee applies to card payments from May 1, 2026."
   }
  ],
  "missed": "Submit a Collections Complaints request on the county website, or call the Recycling Division at (410) 313-6444. Check the holiday and weather slide schedule first. Crews will not come back for items set out after the truck has passed.",
  "report": "Use the county's Collections Complaints online form or call (410) 313-6444. General questions can go to Help@HowardCountyRecycles.org.",
  "extra": [
   [
    "Bulk item and scrap metal pickup",
    "Homes with county collection can request bulk trash and scrap metal pickups through the county's online request form; scrap metal must always be scheduled. Up to 4 bulk items are taken per pickup, and two workers must be able to lift each one. Items that are too big or not allowed get tagged and left. The county asks you to try donating usable items first, since bulk trash goes to the landfill."
   ],
   [
    "Feed the Green Bin food scraps",
    "In the Feed the Green Bin service area, including parts of Ellicott City and Marriottsville, homes get a free green cart for food scraps and yard trim, collected year-round. Use compostable BPI-labeled bags or paper bags, never plastic. A free countertop pail is available at 9801 Broken Land Parkway."
   ],
   [
    "Trash container rules",
    "The county does not supply trash cans. Containers over 40 gallons are counted by the number of bags inside, and over-size cans with loose trash are skipped. Bundles must be under 4 feet long and 18 inches across."
   ],
   [
    "Scheduling method",
    "The county's current bulk trash and scrap metal web pages send residents to the online request form. An older printed curbside guide tells residents to call (410) 313-6444 instead; that number still reaches the Recycling Division for questions."
   ]
  ],
  "faq": [
   [
    "How many trash bags can I put out in Howard County?",
    "Up to 4 cans, bags or bundles each week. Each one must weigh under 40 pounds."
   ],
   [
    "How do I schedule a bulk trash pickup in Howard County?",
    "Use the county's online recycling request form, which is linked from the bulk trash and scrap metal pages. For questions, call the Recycling Division at (410) 313-6444."
   ],
   [
    "How many bulk items can I put out?",
    "Up to 4 bulk items per pickup. Each must be light enough for two crew members to lift."
   ],
   [
    "When is yard trim collected?",
    "From April 1 to mid-January, on your recycling day. Homes in the green bin area get year-round pickup."
   ],
   [
    "Is there trash pickup on holidays?",
    "No pickup on New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving and Christmas. Pickups that week move one day later."
   ],
   [
    "Do I pay for trash pickup in Howard County?",
    "Yes. A yearly trash and recycling fee appears on your property tax bill."
   ]
  ],
  "notFound": [
   "Amount of the yearly trash and recycling fee",
   "Fee for bulk pickup (none stated)",
   "Yearly limit on number of bulk pickups",
   "Full list of accepted food scraps for the green cart",
   "Current-dated Alpha Ridge hours page (hours come from the county landfill guide dated August 2019)"
  ],
  "blocking": [],
  "sources": [
   [
    "Howard County Curbside Collections",
    "https://www.howardcountymd.gov/CurbsideCollections"
   ],
   [
    "Howard County Trash Collection",
    "https://www.howardcountymd.gov/bureau-environmental-services/trash-collection"
   ],
   [
    "Howard County Recycling Collection",
    "https://www.howardcountymd.gov/bureau-environmental-services/recycling-collection"
   ],
   [
    "Howard County Feed the Green Bin",
    "https://www.howardcountymd.gov/bureau-environmental-services/feed-green-bin"
   ],
   [
    "Howard County Bulk Trash and Scrap Metal Collection",
    "https://www.howardcountymd.gov/bureau-environmental-services/bulk-trash-scrap-metal-collection"
   ],
   [
    "Howard County Bulk Item/Scrap Metal",
    "https://www.howardcountymd.gov/resource/bulk-itemscrap-metal"
   ],
   [
    "Howard County Yard Trim Collection",
    "https://www.howardcountymd.gov/resource/yard-trim-collection"
   ],
   [
    "Howard County Curbside Guide (PDF)",
    "https://howardcountymd.gov/environment-community-sustainability/resource/curbside-guide-english-final"
   ],
   [
    "Howard County Holiday Slide Schedule",
    "https://www.howardcountymd.gov/HolidaySchedule"
   ],
   [
    "Alpha Ridge Landfill Residential Customers",
    "https://www.howardcountymd.gov/alpha-ridge-landfill/residential-landfill-customers"
   ],
   [
    "Howard County Landfill Guide",
    "https://www.howardcountymd.gov/environment-community-sustainability/resource/howard-county-landfill-guide"
   ]
  ]
 },
 {
  "key": "/trash-pickup/rockville-md/",
  "path": "/trash-pickup/rockville-md/",
  "state": "MD",
  "place": "Rockville",
  "placeFull": "City of Rockville",
  "kind": "trash-pickup",
  "checked": "2026-12-15",
  "provider": "City of Rockville Department of Public Works, Recycling and Refuse Division",
  "phone": "(240) 314-8568",
  "website": "https://rockvillemd.gov/301/Holiday-Schedules",
  "title": "Rockville Trash Pickup: Schedule, Carts and Bulk Collection",
  "h1": "Rockville Trash, Recycling and Yard Waste Pickup",
  "lede": "The City of Rockville picks up trash, recycling and yard waste every week for single-family homes and most townhouses in city limits. Apartments, condos and businesses use Montgomery County rules instead.",
  "shortAnswer": "Rockville collects trash, recycling and yard waste once a week, Monday through Thursday depending on your address. Put the gray trash cart and brown recycling cart at the curb or alley by 6:00 AM, and bring them in within 24 hours. Up to 5 extra trash bags can sit beside the cart. Bulk items, metal, electronics and large branches are picked up by appointment through the city's special collection form.",
  "keyFacts": [
   [
    "Who qualifies",
    "Single-family homes and most townhouses in city limits"
   ],
   [
    "Frequency",
    "Weekly trash, recycling and yard waste"
   ],
   [
    "Collection days",
    "Monday to Thursday, by address"
   ],
   [
    "Set-out time",
    "By 6:00 AM; remove carts within 24 hours"
   ],
   [
    "Carts",
    "Gray cart for trash, brown cart for recycling"
   ],
   [
    "Extra trash",
    "Up to 5 bags beside the cart"
   ],
   [
    "Bulk pickup",
    "By appointment, up to 6 bulk collections per household per year"
   ],
   [
    "Billing",
    "Fee appears on the Montgomery County property tax bill"
   ]
  ],
  "schedule": {
   "intro": "Some holidays push collection back. The city posts printable 2026 and 2027 calendars for each collection day.",
   "headers": [
    "Holiday",
    "What changes"
   ],
   "rows": [
    [
     "New Year's Day, Thanksgiving",
     "Thursday pickup moves to Friday"
    ],
    [
     "MLK Day, Presidents Day, Memorial Day, Labor Day",
     "All pickups that week move one day later"
    ],
    [
     "Veterans Day 2026 (Nov 11)",
     "Only Wednesday and Thursday pickups change"
    ],
    [
     "Juneteenth, July 4 observed, Columbus Day, Day after Thanksgiving, Christmas",
     "No change"
    ]
   ]
  },
  "steps": [
   "Check that the city serves your address and find your day with the city's pickup day map.",
   "Put trash in the gray cart and recyclables loose in the brown cart.",
   "Roll carts to the curb or alley by 6:00 AM, wheels toward the curb and lids opening to the street.",
   "Put yard waste at the curb (not the alley) in paper lawn bags or 32-gallon cans, 50 pounds or less each.",
   "For bulk items, metal, electronics or large branches, fill out the city's Special Collection Request Form. Staff email you a date within 1 to 2 business days.",
   "Bring carts back in within 24 hours of pickup."
  ],
  "accepted": [
   "Recycling: aluminum and tin cans, glass bottles and jars, rigid plastic bottles, tubs, jars and jugs, clean paper, mixed paper, cartons, cardboard, polypropylene to-go cups",
   "Household trash in the gray cart, plus up to 5 extra bags",
   "Yard waste: leaves, grass, weeds, shrubs, hay, straw, old mulch, branches under 8 feet long and 2 feet across",
   "Holiday trees and wreaths with stands and decorations removed",
   "By appointment: bulk items, metal and appliances, electronics, large branches"
  ],
  "notAccepted": [
   [
    "Paint, oils, pesticides and other hazardous waste",
    "Montgomery County Shady Grove Transfer Station, 16101 Frederick Road, Derwood"
   ],
   [
    "Batteries and CFL bulbs",
    "Montgomery County Shady Grove Transfer Station"
   ],
   [
    "Electronics and metal in the trash",
    "City special collection by appointment"
   ],
   [
    "Construction debris and shingles",
    "Montgomery County Shady Grove Transfer Station"
   ],
   [
    "Plastic bags, film and Styrofoam",
    "Trash; not taken in the brown cart"
   ],
   [
    "Propane, helium and fire extinguisher tanks",
    "Not taken in city metal pickup; ask Montgomery County Transfer Station"
   ],
   [
    "Medications",
    "Trash, or the drug drop box in the Rockville City Police Station lobby"
   ]
  ],
  "dropoff": [
   {
    "name": "Shady Grove Processing Facility and Transfer Station (Montgomery County)",
    "address": "16101 Frederick Road, Derwood, MD 20855",
    "hours": "Residents: Monday to Saturday 7:00 AM – 5:00 PM",
    "note": "Run by Montgomery County. Takes household hazardous waste the city no longer collects. Call 311 or (240) 777-0311."
   },
   {
    "name": "Rockville city maintenance facility (free wood chips)",
    "address": "14625 Rothgeb Drive, Rockville, MD",
    "hours": "Not listed",
    "note": "Free wood and wood chips for residents."
   }
  ],
  "missed": "Report a missed pickup with the city's online Missed Collection Report Form or call (240) 314-8568, Monday to Friday 7:00 AM to 4:30 PM. Leave items out until staff decide. Crews only return on regular collection days, so a missed Thursday pickup is usually picked up the next Monday.",
  "report": "Contact the Recycling and Refuse Division at (240) 314-8568 or recyclingrefuse@rockvillemd.gov, Monday to Friday 7:00 AM to 4:30 PM.",
  "extra": [
   [
    "Special collection limits",
    "Bulk waste pickups are limited to 6 per household each calendar year. Each item must weigh under 500 pounds and be under 60 cubic feet. Lumber must be cut into bundles no longer than 4 feet, with up to 5 bundles per visit. Set items at the front curb by 6:00 AM, grouped by type, never in the alley."
   ],
   [
    "Appliances and metal",
    "Metal collection takes refrigerators and freezers with doors removed, stoves, washers, dryers, water heaters, air conditioners, microwaves and grills without propane tanks. Gas mowers must be drained of oil and gas. Book it as a metal special collection."
   ],
   [
    "Yard waste delays",
    "The city has posted that yard waste pickup is running late due to staffing shortages. Leave yard waste at the curb and crews will get to it, including on Fridays and Saturdays. Leaf collection runs as a separate program in spring and fall."
   ]
  ],
  "faq": [
   [
    "What day is trash pickup in Rockville?",
    "Collection runs Monday through Thursday. Use the city's pickup day map to find the day for your address."
   ],
   [
    "How do I get bulk trash picked up in Rockville?",
    "Submit the city's Special Collection Request Form. Staff email you a pickup date within 1 to 2 business days."
   ],
   [
    "How many extra trash bags can I put out?",
    "Up to 5 bags beside your gray cart. More than that needs a bulk collection request."
   ],
   [
    "Does Rockville pick up trash for apartments?",
    "No. Apartments, condos and businesses are not served by the city and follow Montgomery County requirements."
   ],
   [
    "Where do I take paint and batteries in Rockville?",
    "The city no longer collects hazardous waste. Take it to the Montgomery County Shady Grove Transfer Station in Derwood."
   ],
   [
    "Why was my cart skipped?",
    "Common reasons are a holiday delay, banned items in the cart, a cart over 165 pounds, a lid that will not close, or a cart not set at the curb."
   ]
  ],
  "notFound": [
   "Cost of special (bulk) collections, if any",
   "Amount of the city refuse fee on the tax bill",
   "Food scrap collection (not mentioned)",
   "Hours of the Rothgeb Drive wood chip area",
   "City method to report illegal dumping"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Rockville Recycling, Trash and Yard Waste Collection",
    "https://rockvillemd.gov/301/Holiday-Schedules"
   ],
   [
    "City of Rockville Request a Special Collection",
    "https://www.rockvillemd.gov/?p=38510"
   ],
   [
    "City of Rockville Report a Missed Collection",
    "https://www.rockvillemd.gov/report-a-missed-collection/"
   ],
   [
    "Montgomery County Shady Grove Processing Facility and Transfer Station",
    "https://www.montgomerycountymd.gov/department-environmental-protection/trash-recycling-yard-trim/trash-recycling-facilities/shady-grove-processing-facility-transfer-station"
   ]
  ]
 },
 {
  "key": "/recycling-centers/maryland/frederick-county/",
  "path": "/recycling-centers/maryland/frederick-county/",
  "state": "MD",
  "place": "Frederick County",
  "placeFull": "Frederick County, Maryland",
  "kind": "recycling",
  "checked": "2026-12-15",
  "provider": "Frederick County Division of Solid Waste and Recycling",
  "phone": "(301) 600-2960",
  "website": "https://frederickcountymd.gov/1764/Recycling-Information",
  "title": "Frederick County Recycling Schedule and Reichs Ford Drop-Off",
  "h1": "Frederick County Recycling Schedule and Drop-Off Center",
  "lede": "Frederick County picks up blue cart recycling every other week at single-family homes. Anyone without curbside service can use the free Recycling Center at 9031 Reichs Ford Road.",
  "shortAnswer": "Frederick County collects curbside recycling every other week, and your assigned day stays the same each year. Find your week with the county's online schedule tool or the Recycle Coach app, and set the blue cart out by 6:00 AM. Single-family homes also get a printed schedule in the mail each December. The county does not pick up trash; that is handled by towns, HOAs or private haulers.",
  "keyFacts": [
   [
    "Curbside frequency",
    "Every other week (biweekly)"
   ],
   [
    "Who gets it",
    "Single-family homes, townhomes and row houses"
   ],
   [
    "Set-out time",
    "By 6:00 AM on collection day"
   ],
   [
    "Find your week",
    "Online schedule tool, Recycle Coach app, or mailed December schedule"
   ],
   [
    "Drop-off center",
    "9031 Reichs Ford Road, Monday to Saturday 7:00 AM – 4:30 PM"
   ],
   [
    "Drop-off cost",
    "Free for recyclables at the Recycling Center"
   ],
   [
    "Trash pickup",
    "Not provided by the county"
   ],
   [
    "Missed pickup",
    "Report within 24 hours"
   ]
  ],
  "steps": [
   "Look up your biweekly recycling day with the county's online schedule tool or the free Recycle Coach app.",
   "Fill the blue cart with loose, clean bottles, jars, tubs, cans and paper. No plastic bags.",
   "Set the cart at the curb by 6:00 AM on your recycling day.",
   "For items the cart cannot take, drive to the Recycling Center at 9031 Reichs Ford Road and use the Recycle Road entrance.",
   "If your cart was missed, report it within 24 hours with the county form or by calling (301) 600-2960."
  ],
  "accepted": [
   "Plastic bottles, jars with screw lids, jugs with handles and tubs with snap lids",
   "Metal cans",
   "Glass bottles and jars",
   "Clean paper",
   "At the Recycling Center: appliances, scrap metal, bulky rigid plastics, motor oil and filters, antifreeze, lead-acid batteries, cooking oil, textiles, loose lithium-ion batteries"
  ],
  "notAccepted": [
   [
    "Plastic bags of any kind",
    "Not in the blue cart; trash"
   ],
   [
    "Clamshells, takeout containers and Styrofoam",
    "Trash"
   ],
   [
    "Shredded paper and soiled paper",
    "Trash"
   ],
   [
    "Hoses, cords, wires and hangers",
    "Trash, or the Recycling Center if 75% or more metal"
   ],
   [
    "Electronics",
    "Reichs Ford Road site, charged at $83.76 per ton"
   ],
   [
    "Yard waste",
    "Reichs Ford Road yard waste area"
   ],
   [
    "Paint",
    "See the county Paint Disposal page"
   ]
  ],
  "fees": [
   [
    "Recyclables at the Recycling Center",
    "Free"
   ],
   [
    "Yard waste, up to 5 bags (about 30 to 32 gallons each) per day",
    "Free"
   ],
   [
    "Yard waste beyond the free limit",
    "$25.00 per ton"
   ],
   [
    "Household trash (MSW)",
    "$83.76 per ton"
   ],
   [
    "Construction and demolition debris",
    "$92.76 per ton"
   ],
   [
    "Electronics",
    "$83.76 per ton"
   ],
   [
    "Minimum charge per scale transaction",
    "$10.00, then billed in 20-pound steps"
   ],
   [
    "Mattresses after 6 per year",
    "$28.00 each plus the trash rate"
   ]
  ],
  "dropoff": [
   {
    "name": "Frederick County Recycling Center (Recycle Road entrance)",
    "address": "9031 Reichs Ford Road, Frederick, MD 21704",
    "hours": "Monday to Saturday 7:00 AM – 4:30 PM; Sunday not listed",
    "note": "Free drop-off for recyclables, appliances, scrap metal, oils, batteries and textiles. Use the first entrance, Recycle Road."
   },
   {
    "name": "Reichs Ford Road Transfer Station and Yard Waste (Entrance Road)",
    "address": "9031 Reichs Ford Road, Frederick, MD 21704",
    "hours": "Monday to Saturday 7:00 AM – 4:30 PM",
    "note": "Fee-based trash, debris and yard waste over the free limit. Driver's license and proof of Frederick County address required. Phone (301) 600-1848."
   }
  ],
  "holidays": [
   [
    "Thanksgiving 2026 (Thu Nov 26)",
    "Facility closed. Thursday recycling moved to Friday and Friday moved to Saturday."
   ]
  ],
  "missed": "Report a missed recycling pickup within 24 hours of your scheduled day using the county's online form, or call (301) 600-2960. If a cart is missing, wait a day or two before asking for a replacement, since carts often turn up.",
  "report": "Call the recycling office at (301) 600-2960, text (301) 900-7010 for non-emergencies, or email recycle@FrederickCountyMD.gov. Large items left on county roads can be reported at (301) 600-1564 or through FCG FixIt.",
  "extra": [
   [
    "Payment and ID at the scale",
    "A driver's license is needed for every scale transaction. If it does not show a Frederick County address, bring a lease, utility bill, tax bill or contract showing where the waste came from. Payment can be cash, check, money order, Apple Pay or major credit card."
   ],
   [
    "Compost and mulch",
    "The county sells compost and mulch at the Reichs Ford Road site on a first-come basis. In late November 2026 the county listed both Revive Compost and Double Grind Mulch as regularly available."
   ],
   [
    "New carts",
    "A cart ordered for a newly built home is delivered on the first recycling day of the next month, which can take 2 to 5 weeks. You can also request a different size, a repair or a removal online or by phone."
   ],
   [
    "Yard waste bag size",
    "Residents can drop off up to five bags of yard waste a day free of charge. One county page describes these as 30-gallon bags and another as 32-gallon bags, so a standard 30-gallon or 32-gallon lawn bag fits either way. Larger amounts go through the main entrance and are charged by weight."
   ]
  ],
  "faq": [
   [
    "Is Frederick County recycling every week or every other week?",
    "Every other week. Your assigned recycling day does not change from year to year."
   ],
   [
    "How do I find my Frederick County recycling week?",
    "Use the county's online collection schedule tool or the Recycle Coach app. Single-family homes also get a printed schedule each December."
   ],
   [
    "Does Frederick County pick up trash?",
    "No. Contact your town or HOA, or hire a private hauler."
   ],
   [
    "Is the Reichs Ford Road Recycling Center free?",
    "Yes for recyclables, appliances, scrap metal, oils, batteries and textiles. Trash, debris and electronics are charged by weight at the scale."
   ],
   [
    "Is the Recycling Center open on Saturday?",
    "Yes. It is open Monday to Saturday, 7:00 AM to 4:30 PM."
   ],
   [
    "Can I put plastic bags in my blue cart?",
    "No. All plastic bags, wraps and Styrofoam stay out of the cart."
   ]
  ],
  "notFound": [
   "Meaning of the 'Red Week' and 'Blue Week' labels used on county pages",
   "Full 2026/2027 curbside recycling calendar dates",
   "General holiday slide rule (only Thanksgiving 2026 notice found)",
   "Recycle cart sizes",
   "Sunday hours (only Monday to Saturday is listed)",
   "Tire fee for residents (commercial rate $167.76 per ton listed only)",
   "Exact bag size for the free yard waste limit (county pages say 30 gallons in one place and 32 gallons in another)",
   "Current number of homes served by curbside recycling (county pages give both 86,000+ and 88,000+)"
  ],
  "blocking": [],
  "sources": [
   [
    "Frederick County Recycling Information",
    "https://frederickcountymd.gov/1764/Recycling-Information"
   ],
   [
    "Frederick County Curbside Collection Schedule",
    "https://frederickcountymd.gov/3447/Curbside-Collection-Schedule"
   ],
   [
    "Frederick County Drop-Off Center for Recycling",
    "https://frederickcountymd.gov/3955/Drop-Off-Center-for-Recycling-Various-Ma"
   ],
   [
    "Frederick County Waste Management Trash and Recycling",
    "https://frederickcountymd.gov/5634/Waste-Management-Trash-and-Recycling"
   ],
   [
    "Frederick County Landfill Information (tipping fees)",
    "https://frederickcountymd.gov/529/Landfill-Information"
   ],
   [
    "Frederick County Materials Accepted, Fees and Payment Options",
    "https://frederickcountymd.gov/535/Materials-Accepted-Fees-Payment-Options"
   ],
   [
    "Frederick County Location, Site Hours and Directions",
    "https://frederickcountymd.gov/4896/Location-Site-Hours-Driving-Directions"
   ],
   [
    "Frederick County Recycle Right",
    "https://frederickcountymd.gov/3939/Recycle-Right"
   ],
   [
    "Frederick County Carts and Bins",
    "https://frederickcountymd.gov/6842/Carts-Bins-for-Collecting-Recyclables"
   ],
   [
    "Frederick County Who Can Recycle",
    "https://frederickcountymd.gov/3453/Who-Can-Recycle"
   ],
   [
    "Frederick County Trash Removal",
    "https://frederickcountymd.gov/1706/Trash-Removal"
   ],
   [
    "Frederick County Thanksgiving 2026 closure notice",
    "https://frederickcountymd.gov/m/newsflash/home/detail/5927"
   ]
  ]
 },
 {
  "key": "/bulk-trash/montgomery-county-md/",
  "path": "/bulk-trash/montgomery-county-md/",
  "state": "MD",
  "place": "Montgomery County",
  "placeFull": "Montgomery County, Maryland",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "Montgomery County Department of Environmental Protection (DEP), Recycling and Resource Management Division",
  "phone": "311 (240-777-0311)",
  "website": "https://montgomerycountymd.gov/bulktrash",
  "title": "Montgomery County MD Bulk Trash Pickup: How to Schedule",
  "h1": "Montgomery County, MD Bulk Trash Pickup",
  "lede": "Montgomery County picks up large household items at the curb, but only after you book a pickup through MC311. Homes with County trash service get five bulk pickups per calendar year.",
  "shortAnswer": "If your home gets County trash collection, you can book up to five bulk trash pickups each calendar year. Request one online through MC311 by 11:59 PM the day before your trash day, or call 311 by 7:00 PM the business day before. Put the items at the curb by 7:00 AM next to your regular trash. The County lists no fee for this pickup, and you can also drop loads under 500 pounds at the Shady Grove Transfer Station at no charge.",
  "keyFacts": [
   [
    "Who qualifies",
    "Homes that receive County trash collection. Homes with private or HOA-contracted trash service do not qualify."
   ],
   [
    "How often",
    "Up to 5 bulk pickups per calendar year"
   ],
   [
    "How to schedule",
    "MC311 online form or call 311 (240-777-0311)"
   ],
   [
    "Booking deadline",
    "Online by 11:59 PM the day before your trash day; by phone by 7:00 PM the business day before"
   ],
   [
    "Set-out time",
    "At the curb by 7:00 AM on your trash day; crews collect between 7:00 AM and 9:00 PM"
   ],
   [
    "Size rule",
    "Take apart large items so at least one side is under 4 feet wide"
   ],
   [
    "Cost",
    "No fee listed for County bulk pickup"
   ],
   [
    "Metal items",
    "Booked separately as scrap metal pickup, with no yearly limit"
   ]
  ],
  "steps": [
   "Check that your home gets County trash collection. If you live in a city or town with its own service, or pay a private hauler, ask them instead.",
   "Make a list of the non-metal items you want picked up.",
   "Book the pickup through the MC311 online form by 11:59 PM the day before your trash day, or call 311 by 7:00 PM the business day before.",
   "Break down large items so one side is less than 4 feet wide, and cover any mirror or glass top with newspaper and tape.",
   "Set the items at the curb next to your regular trash by 7:00 AM, apart from recycling, yard trim and scrap metal.",
   "To change or cancel, call 311 by 7:00 PM the business day before. Changes cannot be made online."
  ],
  "accepted": [
   "Non-metal furniture such as sofas and bookcases",
   "Mattresses and box springs",
   "Rugs and carpet, rolled and tied",
   "Large non-metal toys",
   "Mirrors and glass tabletops, covered with newspaper and taped",
   "Non-metal bathroom fixtures such as tubs, sinks and toilets",
   "A single item from a small home repair, such as a wood door or vanity",
   "Plastic trash cans",
   "Five or more bags or cans of trash"
  ],
  "notAccepted": [
   [
    "Items that are mostly metal",
    "Book a free County scrap metal pickup through MC311"
   ],
   [
    "Construction, remodeling and demolition debris (lumber, drywall, bricks, concrete, shingles, sod, cabinets, sheds)",
    "Shady Grove Transfer Station or the Poolesville Beauty Spot (shingles are not taken at the Transfer Station)"
   ],
   [
    "Propane tanks",
    "Follow the County's propane tank guidance via MC311"
   ],
   [
    "Hazardous materials",
    "Household hazardous waste area at the Shady Grove Transfer Station"
   ],
   [
    "Uncovered mirrors or glass tops",
    "Cover and tape them, then set out again"
   ],
   [
    "Grand pianos and items too big or unsafe for the truck",
    "Shady Grove Transfer Station or a private hauler"
   ],
   [
    "County recycling bins and carts",
    "Request a damaged-container pickup through MC311"
   ]
  ],
  "fees": [
   [
    "County bulk pickup",
    "No fee listed"
   ],
   [
    "Drop-off at Shady Grove Transfer Station, under 500 pounds",
    "Free"
   ],
   [
    "Drop-off of 500 pounds or more",
    "Charged at the scales per the County fee schedule"
   ]
  ],
  "dropoff": [
   {
    "name": "Shady Grove Processing Facility and Transfer Station (residential entrance)",
    "address": "16101 Frederick Road, Derwood, MD 20855",
    "hours": "Monday to Saturday 7:00 AM – 5:00 PM; Sunday 9:00 AM – 5:00 PM at the Shady Grove Road entrance",
    "note": "County residents only, with proof of residency. Loads under 500 pounds are free. Loads of 500 pounds or more use the 16055 Shady Grove Road entrance and pay at the scales by card only (no cash or checks). Trailers up to 5 by 9 feet may use the Frederick Road entrance; loads must be covered."
   },
   {
    "name": "Poolesville Beauty Spot",
    "address": "19200 Jerusalem Road, Poolesville, MD 20837",
    "hours": "Saturday 8:00 AM – 4:00 PM",
    "note": "County residents with bulk trash loads up to 499 pounds."
   }
  ],
  "missed": "The County pages give no separate missed-pickup process. If your booked items are still at the curb after 9:00 PM on collection day, contact MC311 at 311 or 240-777-0311.",
  "report": "Report illegal dumping to DEP through MC311 at 240-777-0311. Note the tag number, vehicle, date, time and place, and take a photo if you safely can. Fines can reach $1,000 per violation.",
  "extra": [
   [
    "Scrap metal and appliances",
    "Items that are mostly metal, including refrigerators, freezers, air conditioners and dehumidifiers, go out as a separate scrap metal pickup. Homes with County recycling service can book as many as they need through MC311. Set them out by 7:00 AM on your recycling day, empty fridges and freezers, and tape or remove the doors. Items must be no longer than 8 feet."
   ],
   [
    "Cities with their own service",
    "Some municipalities, such as Gaithersburg and Rockville, run their own trash and bulk programs. If the County does not collect your trash, the County bulk service does not apply to you."
   ]
  ],
  "faq": [
   [
    "How many bulk pickups do I get in Montgomery County?",
    "Each home with County trash collection gets five bulk pickups per calendar year. Scrap metal pickups do not count toward that limit."
   ],
   [
    "Do I have to schedule bulk trash pickup?",
    "Yes. Items set out without a request are not collected. Book online by 11:59 PM the day before your trash day or call 311 by 7:00 PM the business day before."
   ],
   [
    "Does Montgomery County charge for bulk pickup?",
    "The County pages list no fee for scheduled bulk pickup for eligible homes. Private haulers may charge extra."
   ],
   [
    "What if I book too late?",
    "A late request is picked up on your collection day the following week."
   ],
   [
    "Can I take bulk items to the dump myself?",
    "Yes. County residents can bring loads under 500 pounds to the Shady Grove Transfer Station in Derwood at no charge. Bring proof of residency."
   ],
   [
    "Will they take a mattress?",
    "Yes. Mattresses and box springs are on the County's list of accepted bulk items."
   ]
  ],
  "notFound": [
   "Maximum number of items per bulk pickup",
   "Formal missed bulk pickup procedure",
   "Current Transfer Station fee amounts for loads of 500 pounds or more (fee schedule not shown on fetched pages)",
   "Holiday shifts for bulk pickup"
  ],
  "blocking": [],
  "sources": [
   [
    "Montgomery County DEP: Scrap Metal and Bulk Trash Collection",
    "https://montgomerycountymd.gov/bulktrash"
   ],
   [
    "Montgomery County DEP: What does my County-provided trash service include?",
    "https://montgomerycountymd.gov/DEP/trash-recycling/trash/service-details.html"
   ],
   [
    "Montgomery County DEP How Do I: Bulk Trash",
    "https://apps.montgomerycountymd.gov/DepHowDoI/material.aspx?tag=bulk-trash&material_key=41"
   ],
   [
    "Montgomery County DEP How Do I: Scrap Metal",
    "https://apps.montgomerycountymd.gov/DepHowDoI/material.aspx?tag=scrap-metal&material_key=69"
   ],
   [
    "MC311: Bulk Trash Collection request",
    "https://www3.montgomerycountymd.gov/311/SolutionView.aspx?SolutionId=1-17LFVN"
   ],
   [
    "Montgomery County DEP: Drop-off Hours",
    "https://montgomerycountymd.gov/dep/trash-recycling/drop-off-hours-events.html"
   ],
   [
    "Montgomery County DEP: Transfer Station drop-off site map",
    "https://montgomerycountymd.gov/sws/dropoff/site-map.html"
   ],
   [
    "Montgomery County DEP: Illegal Dumping flyer (PDF)",
    "https://www.montgomerycountymd.gov/DEP/Resources/Files/topics/illegal-dumping/illegal-dumping.pdf"
   ]
  ]
 },
 {
  "key": "/bulk-trash/prince-georges-county-md/",
  "path": "/bulk-trash/prince-georges-county-md/",
  "state": "MD",
  "place": "Prince George's County",
  "placeFull": "Prince George's County, Maryland",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "Prince George's County Department of the Environment (DoE), Sustainable Waste Management Division",
  "phone": "311 (301-883-4748 from outside the County)",
  "website": "https://www.princegeorgescountymd.gov/departments-offices/environment/waste-recycling/residential-collections/bulky-trash",
  "title": "PG County Bulk Trash Pickup: Limits, Rules and Drop-off",
  "h1": "Prince George's (PG) County Bulk Trash Pickup",
  "lede": "Homes with County-contracted trash service can set out up to four bulky items each week on their regular trash day. Appliances, tires and some other items still need an appointment through PGC311.",
  "shortAnswer": "In Prince George's County, most bulky items no longer need an appointment. If your home has County-contracted trash service, put up to four bulky items, or four tied bags of small household items, at the curb by 5:00 AM on your trash day. Appliances (white goods) and car tires must be booked through PGC311 at 311 or 301-883-4748. You can also drop furniture and other bulky items at the Brown Station Road convenience center in Upper Marlboro.",
  "keyFacts": [
   [
    "Who qualifies",
    "Homes with County-contracted trash and recycling collection"
   ],
   [
    "How often",
    "Every week, on your regular trash day"
   ],
   [
    "Item limit",
    "4 bulky items or 4 tightly tied bags of small household items per week"
   ],
   [
    "Appointment needed?",
    "No for standard bulky items; yes for appliances, car tires, scrap metal and electronics through PGC311"
   ],
   [
    "Set-out time",
    "At the curb by 5:00 AM on your trash day, next to your trash cart"
   ],
   [
    "Mattresses",
    "Must be fully wrapped in plastic for curbside pickup"
   ],
   [
    "PGC311 contact",
    "311, or 301-883-4748; Monday to Friday 7:00 AM – 7:00 PM"
   ],
   [
    "Cost",
    "No fee listed for curbside bulky pickup"
   ]
  ],
  "steps": [
   "Confirm your home has County-contracted trash service. Townhome residents must set items in front of their own home or assigned parking space, not in common areas.",
   "Pick up to four bulky items, or up to four heavy-duty bags of small items under 60 pounds each.",
   "Wrap mattresses and box springs completely in plastic, roll and tie carpet, and remove propane tanks, charcoal, gas and oil from grills and mowers.",
   "For appliances or car tires, book an appointment through PGC311 online or by calling 311.",
   "Set items at the curb next to your trash cart by 5:00 AM on your trash day. Keep household trash separate.",
   "Bring back anything over the limit and set it out the next week."
  ],
  "accepted": [
   "Furniture such as sofas, tables, chairs, dressers and bed frames",
   "Mattresses and box springs wrapped in plastic",
   "Carpet and padding, rolled and tied, up to 324 square feet (18 by 18 feet)",
   "Console or tube TVs",
   "Doors and cabinets",
   "Grills, with charcoal and propane tank removed",
   "Kitchen or bathroom sinks and toilets",
   "Water heaters",
   "Push lawnmowers, with gas and oil removed",
   "Bags of small household items such as lamps and small kitchen appliances",
   "By appointment: washers, dryers, stoves, furnaces and refrigerant appliances (doors taped shut)",
   "By appointment: car tires (no truck tires)"
  ],
  "notAccepted": [
   [
    "Construction, remodeling and demolition debris, roofing, windows, siding, pallets",
    "Brown Station Road Sanitary Landfill: one free pickup or trailer load per property per year with proof of residency"
   ],
   [
    "Flat-screen TVs and computers",
    "Brown Station Road Residential Drop-Off Convenience Center electronics area"
   ],
   [
    "Household hazardous waste, paint and chemicals",
    "County mobile household hazardous waste events"
   ],
   [
    "Household trash mixed with bulky items",
    "Regular weekly trash collection"
   ],
   [
    "Tree stumps and logs",
    "Contact PGC311 for options"
   ],
   [
    "Mirrors and glass",
    "Contact PGC311 for options"
   ],
   [
    "Items from evictions, foreclosures, rentals, apartments or businesses",
    "The owner, landlord or business must arrange disposal"
   ]
  ],
  "fees": [
   [
    "Curbside bulky pickup (eligible homes)",
    "No fee listed"
   ],
   [
    "Convenience center drop-off (cars, pickups and vans up to 3/4 ton)",
    "Free"
   ],
   [
    "One residential construction debris load per year at the landfill",
    "Free"
   ],
   [
    "Brown Station Road Landfill standard rate (loads that do not qualify for free disposal)",
    "$90.00 per ton, effective July 1, 2026"
   ]
  ],
  "dropoff": [
   {
    "name": "Brown Station Road Residential Drop-Off Convenience Center",
    "address": "3501 Brown Station Road, Upper Marlboro, MD 20774",
    "hours": "Monday to Saturday 7:30 AM – 3:30 PM; closed Sunday and County holidays",
    "note": "Free for County residents in cars, pickups and vans up to 3/4 ton. No trailers. Takes furniture and bulky items, appliances, metal, electronics, up to five car tires and yard trim."
   },
   {
    "name": "Missouri Avenue Residential Drop-Off Convenience Center",
    "address": "12701 Missouri Avenue, Brandywine, MD 20613",
    "hours": "Monday, Wednesday and Friday 6:30 AM – 3:00 PM; Tuesday and Thursday 10:00 AM – 6:30 PM; Saturday 7:30 AM – 4:00 PM; closed Sunday and County holidays",
    "note": "Free for residents. Takes household trash, recyclables, cardboard, large rigid plastics, motor oil and antifreeze. The County list does not show furniture here."
   },
   {
    "name": "Brown Station Road Sanitary Landfill",
    "address": "11611 White House Road, Upper Marlboro, MD 20772",
    "hours": "Monday to Saturday 8:00 AM – 3:30 PM for hand-unloaded vehicles; Sunday closed",
    "note": "Disposal area is for commercial trucks. Residents may bring one free construction debris load per year (pickup or trailer up to 4 by 8 feet) with proof of residency. Phone 301-952-7625."
   }
  ],
  "missed": "Report missed bulky items to PGC311 online or by calling 311 (301-883-4748 from outside the County). You can report a missed collection starting at noon on your collection day.",
  "report": "Use PGC311, online or by phone at 311 (301-883-4748), to report problems with collection.",
  "extra": [
   [
    "Mattress wrapping rule",
    "Since February 1, 2019, mattresses and box springs set out at the curb must be fully sealed in plastic. Zippered mattress bags are sold at many stores. Mattresses you haul to the landfill yourself do not need a cover."
   ],
   [
    "Limit raised in 2024",
    "On July 1, 2024 the weekly curbside limit went up from two items to four. Anything over four stays at the curb and is not taken, so bring it back in until the next week."
   ],
   [
    "Homes without County trash service",
    "Residents who pay only for bulky trash service, and do not get County-contracted trash pickup, must request bulky collection through PGC311."
   ],
   [
    "Landfill address and rate notes",
    "The County landfill page gives the landfill entrance as 11611 White House Road and its hours as Monday to Saturday 8:00 AM to 3:30 PM for hand-unloaded vehicles; 3501 Brown Station Road is the address of the residential drop-off convenience center. The County's facilities list shows the landfill at the Brown Station Road address with 7:30 AM to 3:30 PM hours. The landfill page headline gives a $90 per ton standard rate from July 1, 2026, while a lower line on the same page still shows $85 per ton with a $10 minimum. Call 301-952-7625 before a paid trip."
   ]
  ],
  "faq": [
   [
    "Do I need an appointment for bulk trash in PG County?",
    "Not for standard bulky items if you have County-contracted trash service. You still need a PGC311 appointment for appliances, car tires, scrap metal and electronics."
   ],
   [
    "How many bulky items can I put out?",
    "Four bulky items, or four tied bags of small household items, each week. Extra items are left behind."
   ],
   [
    "What time should bulky items be out?",
    "By 5:00 AM on your regular trash day, next to your trash cart."
   ],
   [
    "Will the County take my mattress?",
    "Yes, if it is fully wrapped in plastic. Unwrapped mattresses are not collected at the curb."
   ],
   [
    "Where can I drop off furniture myself?",
    "Residents can bring furniture and bulky items to the Brown Station Road convenience center at 3501 Brown Station Road in Upper Marlboro, Monday to Saturday. Trailers are not allowed."
   ],
   [
    "Can I get rid of renovation debris?",
    "Not at the curb. Each property owner may bring one free pickup or small trailer load of residential construction debris per year to the Brown Station Road landfill."
   ]
  ],
  "notFound": [
   "Yearly cap on curbside bulky pickups (none stated)",
   "Fee for bulky-only service customers",
   "Specific illegal dumping reporting channel on fetched pages",
   "Holiday changes for bulky pickup",
   "Whether the $10 minimum charge still applies under the $90 per ton rate (landfill page also shows an older $85 per ton line)",
   "One consistent landfill opening time (landfill page says 8:00 AM; facilities list says 7:30 AM)"
  ],
  "blocking": [],
  "sources": [
   [
    "Prince George's County DoE: Bulky Trash",
    "https://www.princegeorgescountymd.gov/departments-offices/environment/waste-recycling/residential-collections/bulky-trash"
   ],
   [
    "Prince George's County DoE: Acceptable and Non-acceptable Bulky Trash",
    "https://www.princegeorgescountymd.gov/departments-offices/environment/waste-recycling/residential-collections/bulky-trash/acceptable-non-acceptable-bulky-trash"
   ],
   [
    "Prince George's County FAQ: More than four bulky items",
    "https://www.princegeorgescountymd.gov/departments-offices/faq/clear-curb-environment/what-will-happen-if-i-set-out-more-four-4-standard-bulky-items-my-trash-collection-day"
   ],
   [
    "Prince George's County FAQ: Missed bulky items",
    "https://www.princegeorgescountymd.gov/departments-offices/faq/clear-curb-environment/what-happens-if-my-bulky-items-are-missed"
   ],
   [
    "Prince George's County DoE: Brown Station Road Sanitary Landfill",
    "https://www.princegeorgescountymd.gov/departments-offices/environment/waste-recycling/facilities/brown-station-road-sanitary-landfill"
   ],
   [
    "Prince George's County DoE: Waste and Recycling Disposal Facilities",
    "https://www.princegeorgescountymd.gov/departments-offices/environment/waste-recycling/facilities/list-prince-georges-county-waste-recycling-disposal-facilities"
   ]
  ]
 },
 {
  "key": "/bulk-trash/baltimore-county-md/",
  "path": "/bulk-trash/baltimore-county-md/",
  "state": "MD",
  "place": "Baltimore County",
  "placeFull": "Baltimore County, Maryland",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "Baltimore County Department of Public Works and Transportation, Bureau of Solid Waste Management",
  "phone": "(410) 887-2000",
  "website": "https://www.baltimorecountymd.gov/departments/public-works/solid-waste/bulk-items",
  "title": "Baltimore County Bulk Trash Pickup: Dates, Limits, Rules",
  "h1": "Baltimore County Bulk Trash Pickup",
  "lede": "Baltimore County collects bulk items from single-family homes and townhomes on set dates, with no call needed. Each home gets two bulk pickups a year, with up to three items each time.",
  "shortAnswer": "Baltimore County runs scheduled bulk item collection for single-family homes and townhomes. Each home gets two pickup dates a year, and you can put out up to three bulk items on each date. You do not need to call; your dates come on a County mailer, or ask the Bureau of Solid Waste Management at 410-887-2000. Set items out after 6:00 PM the night before, where your trash normally goes.",
  "keyFacts": [
   [
    "Who qualifies",
    "Single-family homes and townhomes in Baltimore County"
   ],
   [
    "How often",
    "2 scheduled bulk pickups per year"
   ],
   [
    "Item limit",
    "3 bulk items per pickup"
   ],
   [
    "How to schedule",
    "No request needed; dates are assigned and mailed to residents"
   ],
   [
    "Set-out time",
    "After 6:00 PM the night before your bulk date"
   ],
   [
    "Where to set out",
    "Your usual trash and recycling spot"
   ],
   [
    "Length limit",
    "No item over 8 feet long"
   ],
   [
    "Cost",
    "No fee listed for scheduled bulk pickup"
   ]
  ],
  "steps": [
   "Find your two bulk dates on the County mailer. If you lost it, call 410-887-2000 or email solidwaste@baltimorecountymd.gov.",
   "Choose up to three bulk items for each date.",
   "Prepare items: take apart large items, roll and tie carpet, remove gas tanks and wheels from mowers, and break down sheds and awnings.",
   "Set items out after 6:00 PM the night before, at your usual trash spot.",
   "Expect a separate truck from your regular trash, so items may be picked up at a different time.",
   "If bad weather cancels collection, a make-up pickup is usually the next business day."
  ],
  "accepted": [
   "Household appliances such as washers, dryers, refrigerators, stoves and water heaters",
   "Outdoor appliances such as grills",
   "Furniture such as tables, chairs, sofas, entertainment centers and mattresses",
   "Items not taken in weekly trash, such as mops, brooms, sewing machines and game tables",
   "Sinks, toilets, bathtubs and carpet",
   "Electronics such as TVs, monitors, computers, laptops and printers",
   "Metal sheds and playhouses, broken down and bundled",
   "Metal swing sets and play sets, taken apart",
   "Lawn mowers with gas tank and wheels removed"
  ],
  "notAccepted": [
   [
    "Tires",
    "Residential drop-off centers take up to four clean passenger tires"
   ],
   [
    "Pianos, boats and pool tables",
    "Private hauler"
   ],
   [
    "Stumps and logs",
    "Private hauler"
   ],
   [
    "Propane and other gas tanks",
    "Residential drop-off centers take emptied propane tanks up to 20 pounds with the valve removed"
   ],
   [
    "Mirrors and plate glass",
    "Private hauler or County drop-off center (call 410-887-2000 first)"
   ],
   [
    "Cast iron furnaces, stone items, drums and fuel tanks",
    "Call the Bureau of Solid Waste Management at 410-887-2000"
   ],
   [
    "Items with liquids, items not taken apart, items over 8 feet",
    "Prepare the item or take it to a County drop-off center"
   ]
  ],
  "fees": [
   [
    "Scheduled bulk pickup",
    "No fee listed"
   ],
   [
    "Bulk items at County drop-off centers",
    "Free for County residents (counts toward 10 free visits a year)"
   ]
  ],
  "dropoff": [
   {
    "name": "Eastern Sanitary Landfill",
    "address": "6259 Days Cove Road, White Marsh, MD 21162",
    "hours": "Monday to Saturday 7:30 AM – 3:30 PM (no entry after 3:15 PM); Sunday closed",
    "note": "Free for residents up to 10 visits a year; $125.00 per ton prorated after that."
   },
   {
    "name": "Central Acceptance Facility",
    "address": "201 West Warren Road, Cockeysville, MD 21030",
    "hours": "Monday to Saturday 7:00 AM – 4:00 PM; Sunday closed",
    "note": "Free for residents within 10 visits a year. Enter from Drop Off Drive off Warren Road."
   },
   {
    "name": "Western Acceptance Facility",
    "address": "3310 Transway Road, Halethorpe, MD 21227",
    "hours": "Monday to Saturday 7:00 AM – 4:00 PM; Sunday closed",
    "note": "Free for residents within 10 visits a year. Off the 4500 block of Hollins Ferry Road."
   }
  ],
  "missed": "If items were set out correctly the night before and are still there at the end of the scheduled day, leave them out and report it online on the County solid waste page or call 410-887-2000.",
  "report": "Report collection problems to the Bureau of Solid Waste Management at 410-887-2000 (Monday to Friday, 7:30 AM – 4:00 PM), by email to solidwaste@baltimorecountymd.gov, or through the BaltCoGo 311 app.",
  "extra": [
   [
    "Bulk items at the drop-off centers",
    "If your two pickups are used up, County residents can bring bulk items to the three drop-off centers for free. Staff do not help unload, so bring help. Each free trip counts toward the limit of 10 free visits per home each year."
   ],
   [
    "Donate first",
    "The County keeps a Reuse Directory of groups that take furniture, beds, appliances, building materials and rugs in good shape. Donating can save one of your two pickup dates."
   ]
  ],
  "faq": [
   [
    "Does Baltimore County have bulk trash pickup?",
    "Yes. Single-family homes and townhomes get two scheduled bulk pickups a year with up to three items each time."
   ],
   [
    "Do I need to call to schedule bulk pickup?",
    "No. Pickup dates are assigned and mailed to residents. Call 410-887-2000 if you cannot find your dates."
   ],
   [
    "When can I put bulk items out?",
    "After 6:00 PM the night before your scheduled date, at your normal trash spot."
   ],
   [
    "Will the County take appliances?",
    "Yes. Washers, dryers, refrigerators, stoves and water heaters are on the accepted list."
   ],
   [
    "Are tires picked up with bulk?",
    "No. Tires are not taken at the curb. Residents can bring up to four clean passenger tires to a County drop-off center."
   ],
   [
    "Does this apply to Baltimore City?",
    "No. Baltimore City runs a separate bulk trash program. This page covers Baltimore County only."
   ]
  ],
  "notFound": [
   "Specific 2026 bulk pickup dates or rounds",
   "Whether apartments or condos qualify (program names only single-family homes and townhomes)",
   "Holiday shifts specific to bulk collection"
  ],
  "blocking": [],
  "sources": [
   [
    "Baltimore County DPWT: Bulk Item Collection",
    "https://www.baltimorecountymd.gov/departments/public-works/solid-waste/bulk-items"
   ],
   [
    "Baltimore County DPWT: Collection Schedule",
    "https://www.baltimorecountymd.gov/departments/public-works/solid-waste/collection-schedule"
   ],
   [
    "Baltimore County 2025 Trash and Recycling Guide (PDF)",
    "https://baltimorecountymd.gov/files/departments/public-works-and-transportation/documents/trashrecyclingguideenglish.pdf"
   ],
   [
    "Baltimore County: Trash and Recycling Drop-Off Centers",
    "https://baltimorecountymd.gov/departments/publicworks/recycling/countymrf.html"
   ]
  ]
 },
 {
  "key": "/landfills/maryland/baltimore-county-drop-off-centers/",
  "path": "/landfills/maryland/baltimore-county-drop-off-centers/",
  "state": "MD",
  "place": "Baltimore County",
  "placeFull": "Baltimore County, Maryland",
  "kind": "drop-off",
  "checked": "2026-12-15",
  "provider": "Baltimore County Department of Public Works and Transportation, Bureau of Solid Waste Management",
  "phone": "(410) 887-2000",
  "website": "https://baltimorecountymd.gov/departments/publicworks/recycling/countymrf.html",
  "title": "Baltimore County Dump Sites: Drop-Off Centers and Hours",
  "h1": "Baltimore County Dump Sites and Residential Drop-Off Centers",
  "lede": "Baltimore County runs three drop-off sites where residents can bring trash, recyclables, yard material and bulk items. Residents get 10 free visits per home each year.",
  "shortAnswer": "Baltimore County residents can use three County drop-off sites: Eastern Sanitary Landfill in White Marsh, the Central Acceptance Facility in Cockeysville and the Western Acceptance Facility in Halethorpe. All are open Monday to Saturday and closed Sunday. Each home gets 10 free visits a year in a car, SUV, minivan or pickup; after that, or with a larger vehicle, a fee of about $125.00 per ton applies. Bring proof of residency.",
  "keyFacts": [
   [
    "Who may use",
    "Baltimore County residents hauling from their own primary home; proof of residency required"
   ],
   [
    "Free visits",
    "10 loads per home per calendar year (raised from 6 on January 1, 2025)"
   ],
   [
    "Vehicles allowed",
    "Cars, SUVs, minivans, vans and pickups of 1 ton or less (per the 2025 regulation)"
   ],
   [
    "Vehicles not allowed",
    "Commercial or signed vehicles, dump bodies, box trucks, dual-wheel pickups, vehicles with sideboards or ladder racks"
   ],
   [
    "Trailers",
    "Single-axle only; load no taller than the towing vehicle"
   ],
   [
    "After 10 visits",
    "Take loads to Eastern Sanitary Landfill; $125.00 per ton, prorated"
   ],
   [
    "Commercial haulers",
    "Need a County commercial account"
   ],
   [
    "Yard material",
    "Must be in paper bags"
   ]
  ],
  "steps": [
   "Pick the closest site and check it is open (Monday to Saturday only).",
   "Bring a driver's license or other proof of Baltimore County residency.",
   "Sort trash and recyclables before you arrive.",
   "Stop at the attendant, show proof of residency and follow directions to the right container.",
   "Unload yourself; staff do not help. Keep children and pets in the vehicle.",
   "Leave before closing. At Eastern Sanitary Landfill, entry ends at 3:15 PM."
  ],
  "accepted": [
   "Household trash",
   "Recyclables, including items not taken in curbside recycling",
   "Bulk items such as furniture",
   "Scrap metal and metal appliances",
   "Yard material in paper bags; branches up to 8 inches by 6 feet",
   "Up to four clean passenger tires",
   "Emptied propane tanks up to 20 pounds with the valve removed",
   "Motor oil and antifreeze",
   "Fluorescent bulbs (10 per day) and rechargeable batteries",
   "Household paint and chemicals (Central Acceptance Facility only)"
  ],
  "notAccepted": [
   [
    "Hazardous waste and chemicals (except at the CAF hazardous waste area)",
    "Central Acceptance Facility household hazardous waste area"
   ],
   [
    "Propane, oxygen, freon and other pressurized tanks over 20 pounds",
    "Call the Bureau of Solid Waste Management at 410-887-2000"
   ],
   [
    "Auto parts, drums and tanks",
    "Private recycler"
   ],
   [
    "Asbestos, including asbestos shingles",
    "Licensed asbestos contractor"
   ],
   [
    "Tree stumps, concrete, brick, block, earth, structural steel, rebar",
    "Private hauler or rubble landfill; call 410-887-2000 to ask about a Refuse Disposal Authorization for small amounts of concrete"
   ],
   [
    "Medical waste and dead animals",
    "Call 410-887-2000 for guidance"
   ]
  ],
  "fees": [
   [
    "Residents, first 10 visits per year",
    "Free"
   ],
   [
    "Residents after 10 visits, or larger vehicles",
    "$125.00 per ton (prorated, at Eastern Sanitary Landfill)"
   ],
   [
    "Commercial trash (non-special)",
    "$125.00 per ton"
   ],
   [
    "Commercial special handling",
    "$200.00 per ton"
   ],
   [
    "Commercial organics and brush",
    "$65.00 per ton"
   ],
   [
    "Non-account customers",
    "$10.00 minimum per transaction"
   ]
  ],
  "dropoff": [
   {
    "name": "Eastern Sanitary Landfill (ESL)",
    "address": "6259 Days Cove Road, White Marsh, MD 21162",
    "hours": "Monday to Saturday 7:30 AM – 3:30 PM (no entry after 3:15 PM); Sunday closed",
    "note": "Residential drop-off plus the only site for loads past the 10 free visits ($125.00 per ton prorated) and commercial loads. Takes grass clippings. Free mulch and compost when available, self-loaded. Also takes motor oil, antifreeze, gasoline, fluorescent bulbs and rechargeable batteries."
   },
   {
    "name": "Central Acceptance Facility (CAF)",
    "address": "201 West Warren Road, Cockeysville, MD 21030",
    "hours": "Monday to Saturday 7:00 AM – 4:00 PM; Sunday closed",
    "note": "Free for residents within 10 visits a year. The only site for household hazardous waste: paint up to 20 gallons per visit, chemicals, pesticides, cooking oil, mercury items. Also takes durable medical equipment. Enter from Drop Off Drive off Warren Road. No commercial material."
   },
   {
    "name": "Western Acceptance Facility (WAF)",
    "address": "3310 Transway Road, Halethorpe, MD 21227",
    "hours": "Monday to Saturday 7:00 AM – 4:00 PM; Sunday closed",
    "note": "Free for residents within 10 visits a year. Takes motor oil, antifreeze, fluorescent bulbs and rechargeable batteries; used oil filters go in with trash. Reach it from the end of Transway Road off Hollins Ferry Road (Beltway Exit 9). No commercial material."
   }
  ],
  "missed": "Not applicable to drop-off. For curbside problems call 410-887-2000.",
  "report": "Report problems at a site or with collection to the Bureau of Solid Waste Management at 410-887-2000, by email to solidwaste@baltimorecountymd.gov, or through the BaltCoGo 311 app.",
  "extra": [
   [
    "Construction debris",
    "Small amounts of residential building debris are taken by weight at Eastern Sanitary Landfill, and free residential disposal needs a Refuse Disposal Authorization. Shingles are limited to two cubic yards. Large amounts of building material count as a fee load. The County's drop-off centers page lists $125.00 per ton for non-special loads; an older materials directory still shows $100 per ton."
   ],
   [
    "Free mulch at Eastern Sanitary Landfill",
    "When available, residents can load free mulch and compost at the White Marsh site. Bring your own shovel and containers, and call ahead to check supply."
   ],
   [
    "Holidays",
    "The County says all three sites follow its usual holiday schedule. Check the County holiday page or call 410-887-2000 before a holiday trip."
   ],
   [
    "Concrete and rubble",
    "The 2025 drop-off regulation does not allow concrete, brick, block or earth in residential drop-off loads. The County materials directory says residents may dispose of up to three-quarters of a ton of concrete free, with no steel reinforcement, but a Refuse Disposal Authorization may be needed. Call 410-887-2000 before bringing concrete, or use Honeygo Run Reclamation Center (410-335-9500) or Days Cove Rubble Landfill (410-335-3778)."
   ]
  ],
  "faq": [
   [
    "Where can I dump trash in Baltimore County?",
    "Residents can use Eastern Sanitary Landfill in White Marsh, the Central Acceptance Facility in Cockeysville or the Western Acceptance Facility in Halethorpe."
   ],
   [
    "Is the Baltimore County dump free?",
    "Yes for residents, up to 10 visits per home per year in a personal vehicle. After that the charge is $125.00 per ton, prorated, at Eastern Sanitary Landfill."
   ],
   [
    "Are the drop-off centers open on Sunday?",
    "No. All three are open Monday to Saturday only."
   ],
   [
    "Can I bring a trailer?",
    "Only a single-axle trailer with a load no taller than the towing vehicle. Larger vehicles must use a County disposal facility and may pay a fee."
   ],
   [
    "Where do I take paint and chemicals?",
    "Only the Central Acceptance Facility in Cockeysville takes household hazardous waste, with a limit of 20 gallons of paint per visit."
   ],
   [
    "Can contractors or landlords use these sites?",
    "No free use. Anyone paid to haul, landlords and apartment managers count as commercial and need a County commercial account."
   ]
  ],
  "notFound": [
   "Illegal dumping reporting channel on fetched pages",
   "Individual phone numbers for each site (all calls go to 410-887-2000)",
   "Specific 2026 holiday closure dates",
   "Payment methods accepted for fee loads",
   "Clear official statement of which bulk items and appliances each site takes",
   "Pickup bed size limit (the 2025 guide mentions a bed of 4 by 8 feet or less; the 2025 regulation states only pickups of 1 ton or less)",
   "Which County site takes concrete under the directory's free three-quarter-ton allowance"
  ],
  "blocking": [],
  "sources": [
   [
    "Baltimore County: Trash and Recycling Drop-Off Centers",
    "https://baltimorecountymd.gov/departments/publicworks/recycling/countymrf.html"
   ],
   [
    "Baltimore County Residential Drop-Off Center Regulations (PDF)",
    "https://baltimorecountymd.gov/files/departments/public-works-and-transportation/documents/rdocregs.pdf"
   ],
   [
    "Baltimore County Accepted Materials Directory",
    "https://www.baltimorecountymd.gov/departments/public-works/solid-waste/hhw/accepted-materials"
   ],
   [
    "Baltimore County 2025 Trash and Recycling Guide (PDF)",
    "https://baltimorecountymd.gov/files/departments/public-works-and-transportation/documents/trashrecyclingguideenglish.pdf"
   ],
   [
    "Baltimore County DPWT: Bulk Item Collection",
    "https://www.baltimorecountymd.gov/departments/public-works/solid-waste/bulk-items"
   ],
   [
    "Baltimore County DPWT: Collection Schedule",
    "https://www.baltimorecountymd.gov/departments/public-works/solid-waste/collection-schedule"
   ]
  ]
 },
 {
  "key": "/bulk-trash/phoenix-az/",
  "path": "/bulk-trash/phoenix-az/",
  "state": "AZ",
  "place": "Phoenix",
  "placeFull": "City of Phoenix",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Phoenix Public Works Department",
  "phone": "(602) 262-6251",
  "website": "https://www.phoenix.gov/administration/departments/publicworks/residential-trash-recycling/bulk-trash-pickup.html",
  "title": "Phoenix Bulk Trash Pickup: Appointments, Limits and Rules",
  "h1": "Phoenix Bulk Trash Pickup",
  "lede": "Phoenix Public Works collects bulk trash from homes with city trash service, but only on a booked appointment. Each home gets four bulk pickups a year, and the pile must stay within strict size and placement rules.",
  "shortAnswer": "Phoenix no longer runs a rolling neighborhood bulk schedule. You book a bulk pickup online or by calling (602) 262-6251, at least 3 business days ahead, and you get four appointments per year. Set the pile out no more than 7 days before your date and have it at the curb by 5:30 AM on the day. One pile per home, up to 10 cubic yards.",
  "keyFacts": [
   [
    "How to schedule",
    "Book online on the city bulk trash page or call (602) 262-6251"
   ],
   [
    "How often",
    "4 appointments per home per year"
   ],
   [
    "Booking window",
    "As late as 3 business days before, and up to one year ahead"
   ],
   [
    "Set-out time",
    "No more than 7 days before your appointment, and by 5:30 AM on the day"
   ],
   [
    "Pile limit",
    "One pile per home, up to 10 cubic yards (about 17 ft long, 4 ft wide, 4 ft high)"
   ],
   [
    "Placement",
    "Within 5 ft of the curb or front property edge, 5 ft from fixed objects, not in the alley"
   ],
   [
    "Cancel",
    "At least 2 business days before, or it counts toward your yearly limit"
   ],
   [
    "Holiday blackout",
    "No appointments on Halloween, Thanksgiving, Christmas and New Year's Day or the 7 days after each"
   ]
  ],
  "steps": [
   "Check the city's community appointment list first. Some neighborhoods and HOAs book one shared bulk date.",
   "Book your own appointment online on the Phoenix bulk trash page or by phone at (602) 262-6251, at least 3 business days ahead.",
   "Keep your confirmation email. It has the link you need to cancel.",
   "Set items out no earlier than 7 days before the date, in one neat pile within 5 feet of the curb or front property edge.",
   "Bag loose yard waste, cut branches to under 4 feet long and 12 inches thick, and keep the pile off water meters.",
   "Have everything out by 5:30 AM on the appointment day, then sweep up the spot after the crew leaves."
  ],
  "accepted": [
   "Furniture",
   "Small appliances without refrigerant",
   "Toilets",
   "Large amounts of yard waste, bagged and tied",
   "Tree trimmings under 12 inches thick and under 4 feet long",
   "Up to 2 wooden pallets"
  ],
  "notAccepted": [
   [
    "Refrigerators, freezers and air conditioners",
    "City of Phoenix appliance recycling, or the 27th Avenue or North Gateway transfer station"
   ],
   [
    "Tires of any kind",
    "Phoenix transfer stations take up to 5 car tires per home per year, rims removed"
   ],
   [
    "Paint, oil, antifreeze, pool chemicals, batteries",
    "City of Phoenix household hazardous waste collection"
   ],
   [
    "Bricks, concrete, dirt, rock, asphalt, roof shingles or tiles",
    "City of Phoenix dumpster rental or a private hauler"
   ],
   [
    "Glass: windows, mirrors, shower and patio doors, fluorescent tubes",
    "Phoenix transfer stations or a private hauler"
   ],
   [
    "Loose yard waste, loose litter and regular household trash",
    "Your city trash container, or bag yard waste for your bulk appointment"
   ],
   [
    "Construction or demolition pieces over 25 lb or 4 ft long",
    "City of Phoenix dumpster rental or a private hauler"
   ],
   [
    "Metal or car parts over 20 lb or 4 ft long",
    "Phoenix transfer stations or a scrap metal recycler"
   ],
   [
    "Tree trunks or stumps over 4 ft long and 12 in thick",
    "Phoenix transfer stations"
   ],
   [
    "Piles over 10 cubic yards, piles from several homes, Bagster bags",
    "City of Phoenix dumpster rental or a transfer station"
   ]
  ],
  "fees": [
   [
    "Bulk appointment (4 per year)",
    "No separate fee listed"
   ],
   [
    "Transfer station load for a resident with a valid city bill",
    "Free up to 1 ton per calendar month"
   ],
   [
    "Transfer station load over the free ton or for non-residents",
    "$55.00 per ton"
   ],
   [
    "Transfer station minimum charge",
    "$40.00 per load"
   ],
   [
    "Unsecured load at a transfer station",
    "$20.00 penalty"
   ]
  ],
  "holidays": [
   [
    "Halloween",
    "No bulk appointments that day or the 7 days after"
   ],
   [
    "Thanksgiving",
    "No bulk appointments that day or the 7 days after"
   ],
   [
    "Christmas",
    "No bulk appointments that day or the 7 days after"
   ],
   [
    "New Year's Day",
    "No bulk appointments that day or the 7 days after"
   ]
  ],
  "dropoff": [
   {
    "name": "27th Avenue Transfer Station",
    "address": "3060 S. 27th Ave., Phoenix, AZ 85009",
    "hours": "Monday to Friday 5:30 AM – 5:00 PM; Saturday 6:00 AM – 3:00 PM; Sunday Closed",
    "note": "Residents with a current city services bill that pays full trash fees, plus matching photo ID, get 1 ton free per month. Over that, $55.00 per ton, $40.00 minimum. Cash or card, no checks. Has a reuse drop-off for used building materials."
   },
   {
    "name": "North Gateway Transfer Station",
    "address": "30205 N. Black Canyon Hwy., Phoenix, AZ 85085",
    "hours": "Monday to Friday 5:30 AM – 5:00 PM; Saturday 6:00 AM – 3:00 PM; Sunday Closed",
    "note": "Same resident free ton and fee rules as 27th Avenue. Near the Dixileta Drive exit of I-17."
   }
  ],
  "missed": "The bulk trash page gives no missed-pickup process. Call Public Works at (602) 262-6251 with your appointment details and ask them to check it.",
  "report": "If you see someone dumping right now and it is an emergency, call 911. For non-emergency reports call Crime Stop at (602) 262-6151, or call Public Works at (602) 262-6251. Other service problems can be reported through myPHX311. Reports are kept confidential.",
  "extra": [
   [
    "Using the transfer stations instead",
    "If you cannot wait for an appointment, Phoenix runs two transfer stations open six days a week. Residents get one free ton per calendar month by showing a current city services bill and a photo ID with a matching name or address. Trucks or trailers heavier than set limits must leave a cash deposit at the scale house first."
   ],
   [
    "Appliances, TVs and tires",
    "Fridges, freezers and AC units are not picked up at the curb because they hold refrigerant. The transfer stations take large appliances and TVs, with up to two CRT TVs free per home per month and $20.00 for each extra CRT. Residents may bring up to five car tires a year with rims removed."
   ],
   [
    "Neighborhood appointments",
    "Some HOAs and neighborhoods book a shared bulk date for the whole area. The city keeps a list of these community appointments. Check it before booking so you do not use one of your four yearly slots."
   ]
  ],
  "faq": [
   [
    "How many bulk trash pickups does Phoenix allow?",
    "Four appointments per home each year. An appointment you cancel at least 2 business days ahead does not count against that number."
   ],
   [
    "Can I put bulk trash out before I book?",
    "No. You must book first, and the items can only go out up to 7 days before your appointment. Putting them out earlier breaks city code."
   ],
   [
    "How big can my Phoenix bulk pile be?",
    "One pile per home, no more than 10 cubic yards. The city flyer describes that as roughly 17 feet long, 4 feet wide and 4 feet high."
   ],
   [
    "Does Phoenix bulk trash take refrigerators or tires?",
    "No. Fridges, freezers and AC units go through the city appliance recycling option or a transfer station. Tires are not taken at the curb, but the transfer stations accept up to five car tires per home per year."
   ],
   [
    "Can I book bulk pickup around the holidays?",
    "Not right after them. The scheduler blocks Halloween, Thanksgiving, Christmas and New Year's Day and the 7 days after each."
   ],
   [
    "Is there a free place to dump bulk trash in Phoenix?",
    "Yes. Residents with a current city services bill and matching photo ID can drop up to 1 ton free per month at the 27th Avenue or North Gateway transfer station."
   ]
  ],
  "notFound": [
   "A published region-to-weekday collection table (the city's collection-day flyer is a map without readable region labels)",
   "A missed bulk pickup procedure",
   "A separate fee for bulk appointments",
   "Separate phone numbers for each transfer station"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Phoenix: Bulk Trash Pickup",
    "https://www.phoenix.gov/administration/departments/publicworks/residential-trash-recycling/bulk-trash-pickup.html?os=os%2F"
   ],
   [
    "City of Phoenix: Appointment-Based Bulk Trash flyer (PDF)",
    "https://www.phoenix.gov/content/dam/phoenix/publicworkssite/documents/Flyer_English_Appointment_Bulk_Trash.pdf"
   ],
   [
    "City of Phoenix: Bulk Trash collection day flyer (PDF)",
    "https://www.phoenix.gov/content/dam/phoenix/publicworkssite/documents/Bulk_Trash_Flyer_English.pdf"
   ],
   [
    "City of Phoenix: Transfer Stations",
    "https://www.phoenix.gov/administration/departments/publicworks/about-us/transfer-stations.html"
   ]
  ]
 },
 {
  "key": "/bulk-trash/gilbert-az/",
  "path": "/bulk-trash/gilbert-az/",
  "state": "AZ",
  "place": "Gilbert",
  "placeFull": "Town of Gilbert",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "Town of Gilbert Public Works, Solid Waste",
  "phone": "(480) 503-6400",
  "website": "https://www.gilbertaz.gov/departments/public-works/solid-waste/bulk-trash",
  "title": "Gilbert Bulk Trash Pickup: Schedule, Limits and Fees",
  "h1": "Gilbert Bulk Trash Pickup",
  "lede": "The Town of Gilbert picks up uncontained bulk trash from the curb on a zone schedule, about every five weeks. There is no booking for a standard pile, but oversized piles and appliances need a paid special pickup.",
  "shortAnswer": "Gilbert collects bulk trash every five weeks by zone, with no bulk service in Thanksgiving and Christmas weeks. Put your pile in the street against the curb no earlier than the Saturday before your collection week and no later than 5 AM Monday. A standard pile must fit within 10 ft by 5 ft by 5 ft. Bigger piles up to 20 ft by 5 ft by 5 ft can be picked up for $100.",
  "keyFacts": [
   [
    "How often",
    "Every five weeks, by zone"
   ],
   [
    "No service",
    "Thanksgiving week and Christmas week"
   ],
   [
    "Set-out window",
    "From the Saturday before your collection week until 5:00 AM Monday"
   ],
   [
    "Pickup day",
    "Any day during your collection week"
   ],
   [
    "Pile limit",
    "10 ft long, 5 ft wide, 5 ft high"
   ],
   [
    "Placement",
    "In the street against the curb, at least 5 ft from carts, cars and other obstacles"
   ],
   [
    "Cost",
    "Included for regular piles; $100 special pickup for piles up to 20 ft by 5 ft by 5 ft"
   ],
   [
    "Appliances",
    "Up to 2 per trip for $16 in your bulk week, $85 outside it"
   ]
  ],
  "schedule": {
   "intro": "Gilbert is split into bulk zones A through E. The town posts a zone map and a table of placement and collection weeks. Look up your zone on the town's trash, recycle and bulk pickup schedule page, then use that zone's dates.",
   "headers": [
    "Rule",
    "Detail"
   ],
   "rows": [
    [
     "Zones",
     "A, B, C, D and E"
    ],
    [
     "Cycle",
     "Each zone is served once every five weeks"
    ],
    [
     "Skipped weeks",
     "No bulk pickup in Thanksgiving week or Christmas week"
    ],
    [
     "Start placing",
     "The Saturday before your collection week"
    ],
    [
     "Latest placement",
     "5:00 AM Monday of your collection week"
    ]
   ]
  },
  "steps": [
   "Find your bulk zone on the town's trash, recycle and bulk pickup schedule page.",
   "Check that each item is on the town's bulk list. Appliances need a separate paid pickup.",
   "Prepare yard waste: cut branches under 5 ft long and 12 in thick, bag and tie grass and leaves, and box and label cacti.",
   "From the Saturday before your collection week, place the pile in the street against the curb, within 10 ft by 5 ft by 5 ft.",
   "Keep the pile at least 5 ft from trash carts, recycling carts and parked cars, and have it out by 5:00 AM Monday.",
   "If the crew misses you, call (480) 503-6400."
  ],
  "accepted": [
   "Items too large for your black trash cart",
   "Furniture that cannot be donated",
   "Mattresses",
   "Microwaves and dishwashers",
   "Toilets",
   "CRT, DLP and rear-projection TVs (not flat screens)",
   "Glass that is boxed, sealed and labeled",
   "Tree and shrub trimmings under 5 ft long and 12 in thick",
   "Grass, leaves and weeds in tied bags",
   "Cacti in a labeled box or container",
   "Basketball hoops broken into at least 2 pieces with a paper sign marked bulk trash"
  ],
  "notAccepted": [
   [
    "Washers, dryers, refrigerators, stoves, water heaters",
    "Town of Gilbert paid appliance pickup, call (480) 503-6400"
   ],
   [
    "Flat screen TVs and other electronics",
    "Town of Gilbert Household Hazardous Waste Facility"
   ],
   [
    "Paint, vehicle fluids, pool chemicals, propane tanks, cleaners",
    "Town of Gilbert Household Hazardous Waste Facility, 2224 E Queen Creek Road"
   ],
   [
    "Lumber, drywall, tile, carpet, cabinets, tubs, showers, glass doors",
    "A roll-off container or private hauler"
   ],
   [
    "Rock, dirt, sod, concrete",
    "A roll-off container or private hauler"
   ],
   [
    "Engines, tires, rims",
    "An auto parts recycler or tire dealer"
   ],
   [
    "Pallets and skids",
    "A private hauler or pallet recycler"
   ],
   [
    "Household garbage and food waste",
    "Bag it and use your black curbside trash cart"
   ]
  ],
  "fees": [
   [
    "Regular bulk pickup in your zone week",
    "No extra charge"
   ],
   [
    "Special bulk pickup, pile up to 20 ft by 5 ft by 5 ft",
    "$100.00"
   ],
   [
    "Appliance pickup in your bulk week (up to 2)",
    "$16.00"
   ],
   [
    "Appliance pickup outside your bulk week",
    "$85.00"
   ],
   [
    "Crew return when the pile was set out late",
    "$50.00"
   ],
   [
    "Bulk pickup the town missed",
    "Free"
   ]
  ],
  "holidays": [
   [
    "Thanksgiving week",
    "No bulk pickup"
   ],
   [
    "Christmas week",
    "No bulk pickup"
   ],
   [
    "Other holidays",
    "Weekly trash and recycling days do not change"
   ]
  ],
  "dropoff": [
   {
    "name": "Town of Gilbert Household Hazardous Waste Facility",
    "address": "2224 E Queen Creek Road, Gilbert, AZ 85297",
    "hours": "Wednesday, Friday and Saturday 7:00 AM – 2:30 PM; Monday, Tuesday, Thursday and Sunday Closed",
    "note": "Gilbert residents only, with a state or federal ID and a town utility bill. For hazardous items, not bulk furniture. Closed on town holidays. Phone (480) 503-6800."
   }
  ],
  "missed": "Call Town of Gilbert customer service at (480) 503-6400. A pickup the town missed is redone at no charge. If your pile went out after the 5 AM Monday cutoff, the town charges $50 for a crew to come back.",
  "report": "Call (480) 503-6400 to report bulk piles set out in the wrong week. Missed trash or recycling can be reported online through Gilbert 311 at glbrt.is/MissedTrash. HOA managers should contact the town about out-of-week piles in common areas.",
  "extra": [
   [
    "Appliance pickup",
    "Large appliances are not part of the regular bulk pile. Call (480) 503-6400 to book an appliance pickup of up to two units. It costs $16 when booked for your bulk week and $85 at any other time."
   ],
   [
    "Special and HOA pickups",
    "If a pile is larger than the standard size, the town can collect piles up to 20 ft by 5 ft by 5 ft for a $100 fee outside the regular week. HOA or community managers can also pay for a one-time pickup of a pile left outside the schedule, and staff confirm the cost by phone."
   ],
   [
    "Where bulk trash goes",
    "Everything collected as bulk trash goes to a landfill. The town suggests donating usable furniture and recycling flattened cardboard in your blue cart before putting items in a bulk pile."
   ]
  ],
  "faq": [
   [
    "How often is bulk trash picked up in Gilbert?",
    "Every five weeks by zone. There is no bulk pickup in Thanksgiving or Christmas week."
   ],
   [
    "When can I put bulk trash out in Gilbert?",
    "No earlier than the Saturday before your collection week and no later than 5 AM on that Monday. The crew can come any day that week."
   ],
   [
    "How big can a Gilbert bulk pile be?",
    "It must fit in a space 10 ft long, 5 ft wide and 5 ft high. Larger piles up to 20 ft by 5 ft by 5 ft need a $100 special pickup."
   ],
   [
    "Does Gilbert pick up old appliances?",
    "Yes, but not in the bulk pile. Call (480) 503-6400 to book an appliance pickup of up to two units for $16 in your bulk week or $85 outside it."
   ],
   [
    "What happens if I miss my bulk week?",
    "You can wait for your next turn five weeks later, or call (480) 503-6400 to ask about an extra pickup. Piles set out after the 5 AM Monday cutoff cost $50 for a return trip."
   ],
   [
    "Can I put construction debris in my Gilbert bulk pile?",
    "No. Lumber, drywall, tile, carpet, concrete, rock and dirt are not taken. Use a roll-off container or a private hauler."
   ]
  ],
  "notFound": [
   "Current zone placement and collection dates for 2026 and 2027 (the schedule page tables found were for 2024 and 2025)",
   "A current official haul-it-yourself or free transfer station program (named on the bulk page, details not loaded)",
   "How to book a special bulk pickup online",
   "Fee effective date newer than July 1, 2022",
   "A newer dated rate table for special bulk, appliance and return-trip fees (amounts match the current trash FAQ page)"
  ],
  "blocking": [],
  "sources": [
   [
    "Town of Gilbert: Bulk Trash",
    "https://www.gilbertaz.gov/departments/public-works/solid-waste/bulk-trash"
   ],
   [
    "Town of Gilbert: Bulk Trash (alternate address)",
    "https://gilbertaz.gov/?navid=378"
   ],
   [
    "Town of Gilbert: Frequently Asked Trash Questions",
    "https://gilbertaz.gov/trash"
   ],
   [
    "Town of Gilbert: Trash and Recycling FAQs",
    "https://www.gilbertaz.gov/departments/public-works/solid-waste/trash-recycling-pickup-schedules"
   ],
   [
    "Town of Gilbert: Trash, Recycle and Bulk Pickup Schedules",
    "https://gilbertaz.gov/how-do-i/view/trash-recycling-pickup-schedules"
   ],
   [
    "Town of Gilbert: Bulk trash flyer",
    "https://gilbertaz.gov/home/showpublisheddocument/46813/638550993896230000"
   ],
   [
    "Town of Gilbert: Previous Rate Changes",
    "https://gilbertaz.gov/departments/finance-mgmt-services/utilities/rates/previous-rate-changes"
   ],
   [
    "Town of Gilbert: Household Hazardous Waste",
    "https://www.gilbertaz.gov/departments/public-works/solid-waste/household-hazardous-waste"
   ],
   [
    "Town of Gilbert: HHW flyer",
    "https://gilbertaz.gov/home/showpublisheddocument/48629/638466193341370000"
   ],
   [
    "Town of Gilbert blog: Bulk trash",
    "https://alex.gilbertaz.gov/2020/10/22/bulktrash2020/"
   ],
   [
    "Town of Gilbert: Solid Waste Tips (bulk trash)",
    "https://gilbertaz.gov/?navid=378"
   ]
  ]
 },
 {
  "key": "/bulk-trash/glendale-az/",
  "path": "/bulk-trash/glendale-az/",
  "state": "AZ",
  "place": "Glendale",
  "placeFull": "City of Glendale",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Glendale Solid Waste (Field Operations)",
  "phone": "(623) 930-2660",
  "website": "https://www.glendaleaz.gov/Community/City-Services/Trash-and-Recycling/Bulk-Trash",
  "title": "Glendale AZ Bulk Trash Pickup: 2026 Schedule and Rules",
  "h1": "Glendale, AZ Bulk Trash Pickup",
  "lede": "Glendale picks up bulk trash once a month from homes with city trash service, working through four sections of the city in turn. Piles have to follow size and placement rules, and the city fines piles that go out at the wrong time.",
  "shortAnswer": "Glendale homes get one bulk trash pickup per month during their section's collection week. Set items out no earlier than the Thursday before that week and no later than 6:00 AM on its Monday. Keep the pile within 4 feet of the sidewalk, no taller than 6 feet, with items cut to 4 feet. Piles set out early, late or wrong can bring a $99 fine on your utility bill.",
  "keyFacts": [
   [
    "How often",
    "Once a month, in your section's collection week"
   ],
   [
    "How to find your week",
    "City section map and the 2026 bulk trash schedule"
   ],
   [
    "Set-out window",
    "From the Thursday before your week until 6:00 AM Monday"
   ],
   [
    "Pile height",
    "No more than 6 ft"
   ],
   [
    "Item length",
    "Up to 4 ft, except bulky furniture such as couches"
   ],
   [
    "Placement",
    "Within 4 ft of the sidewalk on your side, at least 2 ft from fixed objects"
   ],
   [
    "Penalty",
    "$99 fine for piles set out early, late or wrong"
   ],
   [
    "Cost",
    "Included in city trash service"
   ]
  ],
  "schedule": {
   "intro": "Glendale is divided into four bulk trash sections. Find your section on the city section map, then use your section's week. Weeks below are the city's 2026 collection weeks, Monday to Friday. The city also posts a holiday-corrected PDF, so check it before setting items out in holiday weeks.",
   "headers": [
    "Month (2026)",
    "Section 1",
    "Section 2",
    "Section 3",
    "Section 4"
   ],
   "rows": [
    [
     "January",
     "Jan 5–9",
     "Jan 12–16",
     "Jan 19–23",
     "Jan 26–30"
    ],
    [
     "February",
     "Feb 2–6",
     "Feb 9–13",
     "Feb 16–20",
     "Feb 23–27"
    ],
    [
     "March",
     "Mar 2–6",
     "Mar 9–13",
     "Mar 16–20",
     "Mar 23–27"
    ],
    [
     "April",
     "Apr 6–10",
     "Apr 13–17",
     "Apr 20–24",
     "Apr 27–May 1"
    ],
    [
     "May",
     "May 4–8",
     "May 11–15",
     "May 18–22",
     "May 25–29"
    ],
    [
     "June",
     "Jun 1–5",
     "Jun 8–12",
     "Jun 15–19",
     "Jun 22–26"
    ],
    [
     "July",
     "Jul 6–10",
     "Jul 13–17",
     "Jul 20–24",
     "Jul 27–31"
    ],
    [
     "August",
     "Aug 3–7",
     "Aug 10–14",
     "Aug 17–21",
     "Aug 24–28"
    ],
    [
     "September",
     "Sep 7–11",
     "Sep 14–18",
     "Sep 21–25",
     "Sep 28–Oct 2"
    ],
    [
     "October",
     "Oct 5–9",
     "Oct 12–16",
     "Oct 19–23",
     "Oct 26–30"
    ],
    [
     "November",
     "Nov 2–6",
     "Nov 9–13",
     "Nov 16–20",
     "Nov 23–27"
    ],
    [
     "December",
     "Dec 7–11",
     "Dec 14–18",
     "Dec 21–25",
     "Dec 28–Jan 1"
    ]
   ]
  },
  "steps": [
   "Find your section on the city's bulk trash section map and check the 2026 schedule for your week.",
   "Sort the pile into groups: appliances, tree limbs and green waste each in their own pile.",
   "Cut limbs to 4 ft lengths under 12 in thick, bag and tie yard clippings, and box glass and cacti in taped boxes no bigger than 2 ft on each side.",
   "From the Thursday before your week, stack the pile along your property line within 4 ft of the sidewalk, at least 2 ft from walls, meters, hydrants and city carts.",
   "Have it all out by 6:00 AM Monday, keep cars 10 ft away and do not block the pile with your trash or recycling carts.",
   "Check the city's live collection status map if you want to see whether your street is done."
  ],
  "accepted": [
   "Furniture, including couches",
   "Tree limbs cut to 4 ft and under 12 in thick",
   "Bagged and tied yard clippings",
   "Glass in taped, labeled boxes no larger than 2 ft by 2 ft by 2 ft",
   "Cacti in sturdy boxes no larger than 2 ft by 2 ft by 2 ft; saguaro pieces up to 3 ft",
   "Wood panels and fencing cut to 4 square feet or less",
   "Appliances, in their own pile (refrigerant units need a paid special crew)"
  ],
  "notAccepted": [
   [
    "Dirt, rock, gravel, concrete, brick, block, drywall, tile, shingles, sod",
    "Glendale Municipal Landfill"
   ],
   [
    "Whole tree trunks and stumps",
    "Glendale Municipal Landfill (hard-to-handle rate)"
   ],
   [
    "Tires",
    "Glendale Municipal Landfill, up to 5 free for residents with rims removed"
   ],
   [
    "Oil, paint, car batteries, pool chemicals",
    "City of Glendale Household Hazardous Waste program"
   ],
   [
    "Garbage that fits in your city cart",
    "Your regular weekly garbage container"
   ],
   [
    "Styrofoam and packing peanuts",
    "Your regular garbage container"
   ],
   [
    "Containers you want back",
    "Do not use them; containers set out with bulk trash are kept"
   ]
  ],
  "fees": [
   [
    "Regular monthly bulk pickup",
    "Included in city trash service"
   ],
   [
    "Special pickup outside your week (first 30 minutes)",
    "$99.00"
   ],
   [
    "Refrigerator or Freon unit",
    "$25.00 per unit, billed to your water bill"
   ],
   [
    "Fine for wrong timing or placement",
    "$99.00, billed to your utility bill"
   ]
  ],
  "holidays": [
   [
    "Thanksgiving (Thu, Nov 26, 2026)",
    "Garbage and recycling: Thursday moves to Friday, Friday moves to Saturday"
   ],
   [
    "Christmas (Fri, Dec 25, 2026)",
    "Garbage and recycling: Friday moves to Saturday, Dec 26"
   ],
   [
    "New Year's Day (Fri, Jan 1, 2027)",
    "Garbage and recycling: Friday moves to Saturday, Jan 2"
   ]
  ],
  "dropoff": [
   {
    "name": "Glendale Municipal Landfill",
    "address": "11480 W. Glendale Ave., Glendale, AZ 85307",
    "hours": "Monday to Friday 7:30 AM – 4:00 PM; Saturday 7:00 AM – 3:00 PM; Sunday Closed; closed on city holidays",
    "note": "Glendale single-family and duplex homes with city trash service get one free load a month up to 2,000 lb. Bring a current city utility bill and photo ID. Others pay $55.58 per ton, $50.58 minimum. Cards only."
   }
  ],
  "missed": "Check the city's collection status map first to see whether crews have reached your street. If the week ends and your pile is still there, call Solid Waste at (623) 930-2660. The city checks claims against truck GPS records.",
  "report": "Report people picking through bulk piles to Glendale Police non-emergency at (623) 930-3000. For other bulk trash problems call Solid Waste at (623) 930-2660, or file a service request through GlendaleOne.",
  "extra": [
   [
    "Regular garbage pickup basics",
    "Glendale picks up garbage and recycling weekly on the same day. Use the city's Where are my services map to find your day. Carts go out by 6:00 AM on pickup day or after 5:00 PM the night before, and come back in by 6:00 AM the next day. Base service is $31.00 a month for one 95-gallon garbage cart and one 95-gallon recycling cart, as of January 1, 2026."
   ],
   [
    "Refrigerators and special pickups",
    "Fridges, freezers and other Freon units need a special crew. Call (623) 930-2660 to set it up, and the city adds $25.00 per unit to your water bill. If you cannot wait for your bulk week, a special pickup costs $99.00 for the first 30 minutes."
   ],
   [
    "Free landfill load",
    "Glendale residents with city trash service can haul one load a month of up to 2,000 lb to the city landfill at no charge. Bring your utility bill and photo ID. Extra weight is billed at $15.79 per ton."
   ]
  ],
  "faq": [
   [
    "How often is bulk trash picked up in Glendale, AZ?",
    "Once a month. Each of the city's four sections has one collection week per month."
   ],
   [
    "When can I put out bulk trash in Glendale?",
    "No earlier than the Thursday before your section's week and no later than 6:00 AM that Monday. Early or late piles can bring a $99 fine."
   ],
   [
    "How big can my Glendale bulk pile be?",
    "No taller than 6 feet, and items should be cut to 4 feet or less, except large furniture such as couches. Keep it within 4 feet of the sidewalk."
   ],
   [
    "Does Glendale take refrigerators in bulk trash?",
    "Only through a special crew. Call (623) 930-2660, and $25 per unit is added to your water bill."
   ],
   [
    "Can I get a bulk pickup outside my week?",
    "Yes. Call (623) 930-2660 for a special pickup. It costs $99 for the first 30 minutes of crew time."
   ],
   [
    "Where do tires and concrete go in Glendale?",
    "Not in bulk trash. Take them to the Glendale Municipal Landfill. Residents can bring up to five car tires free, with rims removed."
   ]
  ],
  "notFound": [
   "A dedicated illegal dumping report channel on the bulk trash page",
   "Bulk trash weeks for 2027",
   "Whether holiday weeks change bulk collection (the holiday-corrected PDF shading could not be read)",
   "Who qualifies for bulk service (single-family only or all city trash customers)"
  ],
  "blocking": [
   "The city has not posted its 2027 bulk trash schedule yet (the 2026 table ends with Section 4 on Dec 28–Jan 1). This page goes live once the 2027 weeks are published."
  ],
  "sources": [
   [
    "City of Glendale: Bulk Trash",
    "https://www.glendaleaz.gov/Community/City-Services/Trash-and-Recycling/Bulk-Trash"
   ],
   [
    "City of Glendale: Bulk Trash (Live path)",
    "https://www.glendaleaz.gov/Live/City-Services/Trash-and-Recycling/Bulk-Trash"
   ],
   [
    "City of Glendale: 2026 Bulk Trash Schedule, holiday corrected (PDF)",
    "https://www.glendaleaz.gov/files/assets/city/v/1/fieldops/documents/2026-bulk-trash-holiday-corrected-5-11.pdf"
   ],
   [
    "City of Glendale: Residential Services",
    "https://www.glendaleaz.gov/Community/City-Services/Trash-and-Recycling/Residential-Services"
   ],
   [
    "City of Glendale: Holiday Schedule",
    "https://www.glendaleaz.gov/Community/City-Services/Trash-and-Recycling/Holiday-Schedule"
   ],
   [
    "City of Glendale: Landfill",
    "https://www.glendaleaz.gov/Community/City-Services/Trash-and-Recycling/Landfill"
   ],
   [
    "City of Glendale: Clean and Green 2026 calendar (PDF)",
    "https://www.glendaleaz.gov/files/assets/city/v/1/water/documents/water-services/water-conservation-and-sustainable-living/clean-green-2026-web.pdf"
   ],
   [
    "City of Glendale: Holiday Hours, Christmas and New Year's Day (Dec 22, 2025)",
    "https://www.glendaleaz.gov/News/Whats-New/Holiday-Hours-Christmas-New-Years-Day"
   ]
  ]
 },
 {
  "key": "/bulk-trash/scottsdale-az/",
  "path": "/bulk-trash/scottsdale-az/",
  "state": "AZ",
  "place": "Scottsdale",
  "placeFull": "City of Scottsdale",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Scottsdale Solid Waste Services",
  "phone": "(480) 312-5600",
  "website": "https://www.scottsdaleaz.gov/solid-waste/collection-services/brush-and-bulk-collection",
  "title": "Scottsdale Bulk Trash Pickup: Brush and Bulk Schedule",
  "h1": "Scottsdale Brush and Bulk Trash Pickup",
  "lede": "Scottsdale Solid Waste collects brush and bulk items once a month from homes that pay for city trash service. The city is split into four areas from north to south, and each area has one collection week per month.",
  "shortAnswer": "Scottsdale picks up brush and bulk trash monthly, Monday to Friday of your area's collection week, with no booking needed. Put items out no sooner than 3 days before that Monday and by 5:00 AM Monday, because crews pass each street once. Keep each pile within 10 ft long, 6 ft wide and 4 ft high, with green waste in a separate pile.",
  "keyFacts": [
   [
    "How often",
    "Monthly, one collection week per area"
   ],
   [
    "Who qualifies",
    "Homes that pay for Scottsdale residential collection"
   ],
   [
    "Set-out window",
    "No sooner than 3 days before your collection Monday, and by 5:00 AM Monday"
   ],
   [
    "Pile limit",
    "10 ft long, 6 ft wide, 4 ft high"
   ],
   [
    "Separation",
    "Green waste and bulk items in separate piles at least 3 ft apart"
   ],
   [
    "Placement",
    "At least 4 ft from meters, hydrants, walls, utility boxes and city carts"
   ],
   [
    "Oversized piles",
    "Crew spends 20 minutes per pile; you remove the rest within 72 hours of notice"
   ],
   [
    "Return trips",
    "None; crews do not come back for late piles"
   ]
  ],
  "schedule": {
   "intro": "Scottsdale is divided into four brush and bulk areas. Each collection week runs Monday to Friday. Dates below are from the city's current schedule.",
   "headers": [
    "Area",
    "Boundaries",
    "Upcoming collection weeks"
   ],
   "rows": [
    [
     "Area 1",
     "North city limits to Deer Valley Road",
     "Dec 28, 2026–Jan 1, 2027; Jan 25–29; Feb 22–26; Mar 22–26; Apr 19–23; May 17–21; Jun 21–25; Jul 26–30; Aug 23–27; Sep 27–Oct 1; Oct 25–29; Nov 29–Dec 3; Dec 27–31, 2027"
    ],
    [
     "Area 2",
     "Deer Valley Road to Cactus Road / Via Linda",
     "Jan 4–8, 2027; Feb 1–5; Mar 1–5; Mar 29–Apr 2; Apr 26–30; May 24–28; Jun 28–Jul 2; Aug 2–6; Sep 6–10; Oct 4–8; Nov 1–5; Dec 6–10, 2027"
    ],
    [
     "Area 3",
     "Cactus Road / Via Linda to Indian Bend Road",
     "Dec 14–18, 2026; Jan 11–15, 2027; Feb 8–12; Mar 8–12; Apr 5–9; May 3–7; Jun 7–11; Jul 12–16; Aug 9–13; Sep 13–17; Oct 11–15; Nov 8–12; Dec 13–17, 2027"
    ],
    [
     "Area 4",
     "Indian Bend Road to south city limits",
     "Dec 21–25, 2026; Jan 18–22, 2027; Feb 15–19; Mar 15–19; Apr 12–16; May 10–14; Jun 14–18; Jul 19–23; Aug 16–20; Sep 20–24; Oct 18–22; Nov 15–19; Dec 20–24, 2027"
    ]
   ]
  },
  "steps": [
   "Find your area on the city's collection map or the Find My Pickup Schedule tool.",
   "Split your items into a bulk pile and a separate green waste pile, at least 3 ft apart.",
   "Cut limbs to 6 ft or less and under 12 in thick, stacked with cut ends the same way. Bag and tie leaves, grass and other loose yard waste.",
   "Box glass and cacti in labeled boxes no larger than 2 ft on each side.",
   "Place the piles no sooner than 3 days before your collection Monday, at least 4 ft from fixed objects and not in vacant lots, washes or HOA common areas.",
   "Have everything out by 5:00 AM Monday. Crews make one pass per street that week."
  ],
  "accepted": [
   "Furniture",
   "Mattresses",
   "Tree limbs and branches up to 6 ft long and under 12 in thick",
   "Bagged and tied grass, leaves and other loose yard material",
   "CRT or projection TVs",
   "Boxed cacti and century plants",
   "Boxed and labeled glass"
  ],
  "notAccepted": [
   [
    "Dirt, rocks, sod, sand, concrete",
    "A private hauler or the Salt River Landfill"
   ],
   [
    "Construction and remodel debris (lumber, drywall, roofing, carpet, tile, counters, mirrors)",
    "Have your contractor haul it away"
   ],
   [
    "Fiberglass tubs, showers, pool equipment, insulation",
    "A private hauler"
   ],
   [
    "Engines, body panels, tires, rims",
    "An auto parts or tire recycler"
   ],
   [
    "Household trash",
    "Your black residential trash cart"
   ],
   [
    "Hazardous waste",
    "Scottsdale Household Hazardous Waste collection sign-up"
   ],
   [
    "Major appliances and moving boxes",
    "Scottsdale Boxes and Appliance Collection, booked online each month"
   ],
   [
    "Lithium batteries",
    "Scottsdale Household Hazardous Waste or electronics recycling events"
   ]
  ],
  "fees": [
   [
    "Monthly brush and bulk pickup",
    "Included for residential collection customers"
   ],
   [
    "Salt River Landfill trip for residents with proof, up to 2,000 lb once per week",
    "Free"
   ],
   [
    "Extra landfill trips in the same week",
    "Billed to your next utility bill"
   ]
  ],
  "holidays": [
   [
    "Christmas Day (Fri, Dec 25, 2026)",
    "City holiday; check the holiday collection schedule"
   ],
   [
    "New Year's Day (Fri, Jan 1, 2027)",
    "Curbside collection moves to the next day"
   ],
   [
    "Thanksgiving (Thu, Nov 25, 2027)",
    "Curbside collection moves to the next day"
   ],
   [
    "Other 2027 city holidays",
    "No change to curbside collection"
   ]
  ],
  "dropoff": [
   {
    "name": "Salt River Landfill",
    "address": "4660 N. Beeline Highway, Scottsdale, AZ 85256",
    "hours": "Monday to Friday 6:00 AM – 4:00 PM; Saturday 6:00 AM – 3:30 PM; Sunday Closed",
    "note": "Run by the Salt River Pima-Maricopa Indian Community. Scottsdale residential customers may bring up to 2,000 lb free once per calendar week in a non-commercial vehicle of 3/4 ton or less. Bring the top part of a current city utility bill and a matching driver's license. Without them, or over 2,000 lb, the load is $60.00 per ton, $35.00 minimum."
   }
  ],
  "missed": "Crews make one pass per street in the collection week and do not return for piles set out late. If your pile was out on time and was not picked up by Friday, call Solid Waste at (480) 312-5600.",
  "report": "Call Scottsdale Solid Waste at (480) 312-5600 about bulk problems, or the city main line at (480) 312-3111. Placing concrete, dirt, rocks or construction debris in alleys or city containers is illegal.",
  "extra": [
   [
    "Boxes and appliance pickup",
    "Major appliances and empty, flattened moving boxes are not part of brush and bulk. Scottsdale runs a separate monthly pickup for them that you book through the city's online service request system. Sign-ups open on the third Wednesday of each month. Fridges and freezers are only taken after a certified technician removes the Freon, and their doors must be taken off."
   ],
   [
    "Alleys",
    "If you live on an alley, keep your bulk pile on your side of the alley along your property line. Residents are responsible for keeping alleys clear so crews can get through."
   ],
   [
    "Free landfill trips",
    "Scottsdale trash customers can haul up to 2,000 lb of trash, brush or bulk to the Salt River Landfill once a week for free. Extra trips that week are added to your next utility bill. Freon appliances cost extra unless you have a technician's receipt."
   ]
  ],
  "faq": [
   [
    "How often does Scottsdale pick up bulk trash?",
    "Once a month. Each of the four areas has one collection week, Monday to Friday."
   ],
   [
    "Do I need to schedule Scottsdale bulk pickup?",
    "No. Put the pile out in your area's collection week. Only appliance and moving box pickups need a sign-up."
   ],
   [
    "When can I put bulk items out in Scottsdale?",
    "No sooner than 3 days before the Monday of your collection week, and by 5:00 AM that Monday. Crews pass once and do not come back."
   ],
   [
    "How big can my Scottsdale bulk pile be?",
    "Up to 10 ft long, 6 ft wide and 4 ft high. For bigger piles the crew spends 20 minutes, and you must clear what is left within 72 hours of notice."
   ],
   [
    "Does Scottsdale bulk trash take mattresses?",
    "Yes. Furniture, mattresses and CRT TVs are on the accepted list. Construction debris, dirt, rock and auto parts are not."
   ],
   [
    "Where can Scottsdale residents dump trash for free?",
    "At the Salt River Landfill, up to 2,000 lb once per week, with a current Scottsdale utility bill and a matching driver's license."
   ]
  ],
  "notFound": [
   "A fee amount for oversized piles (the schedule PDF says larger piles may be left for removal at a fee, with no amount)",
   "Area 2 collection week for December 2026",
   "A dedicated illegal dumping report channel on the brush and bulk page",
   "Whether holidays shift brush and bulk weeks (holiday notes cover curbside containers)"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Scottsdale: Brush and Bulk Collection",
    "https://www.scottsdaleaz.gov/solid-waste/collection-services/brush-and-bulk-collection"
   ],
   [
    "City of Scottsdale: 2027 Brush and Bulk schedule (PDF)",
    "https://www.scottsdaleaz.gov/docs/default-source/scottsdaleaz/solid-waste/bulk-brush-schedule.pdf?sfvrsn=6353b5c7_9"
   ],
   [
    "City of Scottsdale: Resident Landfill Program",
    "https://www.scottsdaleaz.gov/solid-waste/collection-services/resident-landfill-program"
   ],
   [
    "City of Scottsdale: Boxes and Appliance Collection",
    "https://www.scottsdaleaz.gov/solid-waste/collection-services/boxes-and-appliance-collection"
   ],
   [
    "Salt River Landfill",
    "https://saltriverlandfill.com"
   ]
  ]
 },
 {
  "key": "/bulk-trash/buckeye-az/",
  "path": "/bulk-trash/buckeye-az/",
  "state": "AZ",
  "place": "Buckeye",
  "placeFull": "City of Buckeye",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Buckeye Public Works, Solid Waste (Environmental Services)",
  "phone": "(623) 349-6100",
  "website": "https://buckeyeaz.gov/residents/trash-and-recycling/bulk-trash",
  "title": "Buckeye Bulk Trash Pickup: Schedule, Limits and Rules",
  "h1": "Buckeye, AZ Bulk Trash Pickup",
  "lede": "The City of Buckeye collects bulk trash by request for homes with an active city trash account, up to four times a year. Piles must fit within a 6 by 6 by 6 foot space and follow the city's item rules.",
  "shortAnswer": "Buckeye collects bulk trash by appointment for active city trash account holders, up to four pickups a year. Request a pickup with the city's online form at least two business days before your regular trash day, and crews collect it on that trash day. Keep the pile within 6 feet long, 6 feet wide and 6 feet high, at the front of your property beside the sidewalk and out of the street. Concrete, dirt, tires, glass, refrigerant appliances and hazardous waste are not taken.",
  "keyFacts": [
   [
    "Who qualifies",
    "Households with an active City of Buckeye trash (solid waste) account"
   ],
   [
    "How to get a pickup",
    "Online request form, at least 2 business days before your regular trash day; up to 4 pickups a year"
   ],
   [
    "Pickup day",
    "Your next regular trash day after the request"
   ],
   [
    "Pile size",
    "About 6 ft long x 6 ft wide x 6 ft high"
   ],
   [
    "Placement",
    "Front of your property beside the sidewalk, not in the street; alley homes use the alley endcap; keep more than 5 ft from fixed objects"
   ],
   [
    "Item weight",
    "Each item should be light enough for one person to lift"
   ],
   [
    "Branches",
    "Cut to 3-ft lengths and tied; box thorny branches"
   ],
   [
    "Not for",
    "Commercial trash or construction and demolition debris"
   ],
   [
    "Private option",
    "Republic Services bulk pickup for $145.00, (602) 605-4009"
   ]
  ],
  "steps": [
   "Make sure your home has an active City of Buckeye trash account.",
   "Submit the city's online bulk trash request form at least two business days before your regular trash day. Requests sent one business day or less ahead move to the following week.",
   "Sort out items the city will not take, such as concrete, dirt, tires, glass and hazardous waste.",
   "Bag small loose items, bundle landscape waste and cut branches into 3-foot tied bundles.",
   "Build one neat pile no bigger than 6 by 6 by 6 feet at the front of your property beside the sidewalk, not in the street. Alley-served homes use the alley endcap.",
   "Leave the pile out for collection on your regular trash day. Call (623) 349-6100 with questions."
  ],
  "accepted": [
   "Household furniture and large household items",
   "Bagged small household items",
   "Tree limbs and branches cut to 3 feet and tied",
   "Bundled landscaping waste",
   "Thorny branches in boxes",
   "Small amounts of household construction material under 25 pounds and under 3 feet long"
  ],
  "notAccepted": [
   [
    "Household hazardous waste",
    "City HHW program, call (623) 349-6802 or (623) 349-6821"
   ],
   [
    "Loose grass, leaves, weeds and twigs",
    "Bag or box it for your trash cart, or haul it to Southwest Regional Landfill"
   ],
   [
    "Bricks, concrete, asphalt, dirt and rocks",
    "Private hauler, or call Southwest Regional Landfill (24427 S. Highway 85) to ask if it takes the item"
   ],
   [
    "Roofing and similar materials",
    "Private hauler, or call Southwest Regional Landfill (24427 S. Highway 85) to ask if it takes the item"
   ],
   [
    "Contractor construction debris or pieces over 25 lb or 3 ft",
    "Private hauler, or call Southwest Regional Landfill (24427 S. Highway 85) to ask if it takes the item"
   ],
   [
    "Metal, rebar and fence posts",
    "Private hauler, or call Southwest Regional Landfill (24427 S. Highway 85) to ask if it takes the item"
   ],
   [
    "Tires, rims and auto parts",
    "Private hauler, or call Southwest Regional Landfill (24427 S. Highway 85) to ask if it takes the item"
   ],
   [
    "Glass, windows, mirrors, shower and patio doors",
    "Private hauler, or call Southwest Regional Landfill (24427 S. Highway 85) to ask if it takes the item"
   ],
   [
    "Appliances with refrigerant",
    "Call the city at (623) 349-6100 for options"
   ]
  ],
  "fees": [
   [
    "City bulk pickup for account holders",
    "No separate fee listed by the city"
   ],
   [
    "Republic Services private bulk pickup",
    "$145.00"
   ],
   [
    "Southwest Regional Landfill drop-off (residents with trash bill)",
    "Small fee for the first 600 lb; more for extra weight"
   ]
  ],
  "dropoff": [
   {
    "name": "Southwest Regional Landfill (Republic Services)",
    "address": "24427 S. Highway 85, Buckeye, AZ 85326",
    "hours": "Call the landfill for current hours",
    "note": "Buckeye residents pay a reduced fee for the first 600 pounds when they show a current city trash bill; extra weight costs more."
   }
  ],
  "missed": "If your bulk pile was not collected, call Buckeye solid waste customer service at (623) 349-6100, Monday to Friday, 8:00 AM to 5:00 PM, or use the city's online report-a-concern form. Have your address and account number ready.",
  "report": "Report service problems to (623) 349-6100. For hazardous materials questions, the city's environmental compliance line is (623) 349-6802. The city pages we checked do not give a separate illegal dumping hotline.",
  "extra": [
   [
    "Alley homes and Verrado",
    "Under the appointment service, homes served from an alley place the pile at the alley endcap rather than in the alley itself. The city has separate tips for Verrado alley-service homes, so check with customer service if you live there."
   ],
   [
    "How the service changed",
    "Buckeye ran bulk trash on a quarterly zone calendar (zones B1 to B9) through 2024. In August 2025 the city announced appointment-based collection, with an online scheduling form in early September 2025, so the old zone calendars no longer apply. The older bulk trash page still describes the zone system and placing piles on your property off the sidewalk; this page follows the newer city announcement."
   ],
   [
    "Reduced-rate landfill trips",
    "If you have more than the city will take, Buckeye account holders get a lower rate at Southwest Regional Landfill. Bring your current trash bill as proof of service."
   ]
  ],
  "faq": [
   [
    "How many bulk pickups do I get in Buckeye?",
    "Up to four a year if you have an active city trash account. Request each one online at least two business days before your regular trash day."
   ],
   [
    "Does Buckeye charge for bulk trash pickup?",
    "The city does not list a separate fee for bulk pickup for homes with a solid waste account. A private pickup through Republic Services costs $145.00."
   ],
   [
    "How big can my bulk pile be?",
    "Keep it to about 6 feet long, 6 feet wide and 6 feet high. Each piece should be light enough for one person to lift."
   ],
   [
    "Can I put bulk trash in the street?",
    "No. Place it at the front of your property beside the sidewalk, out of the street, and more than five feet from mailboxes, poles and other fixed objects. Alley homes use the alley endcap."
   ],
   [
    "Will Buckeye take construction debris?",
    "Only small household pieces under 25 pounds and under 3 feet long. Contractor debris, concrete, bricks, roofing and dirt are not accepted."
   ],
   [
    "What do I do with yard waste?",
    "Cut branches to 3-foot lengths and tie them, box thorny material and bundle other landscape waste. Loose grass and leaves are not picked up as bulk."
   ],
   [
    "Who do I call with questions?",
    "Call City of Buckeye solid waste customer service at (623) 349-6100, Monday to Friday, 8:00 AM to 5:00 PM."
   ]
  ],
  "notFound": [
   "Southwest Regional Landfill hours and exact resident fee",
   "Appliance and refrigerant disposal option",
   "Holiday changes for bulk trash",
   "Illegal dumping reporting line",
   "Direct link to the online bulk request form (city news item says it is on the city website)"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Buckeye: Bulk Trash Information",
    "https://buckeyeaz.gov/residents/trash-and-recycling/bulk-trash"
   ],
   [
    "City of Buckeye: 2024 Bulk Trash Collection schedule (PDF)",
    "https://buckeyeaz.gov/home/showpublisheddocument/13097/638430001952600000"
   ],
   [
    "City of Buckeye: Trash Services",
    "https://buckeyeaz.gov/residents/trash-and-recycling/start-stop-service-142"
   ],
   [
    "City of Buckeye: Recycling Services",
    "https://www.buckeyeaz.gov/residents/trash-and-recycling/holiday-schedule-140"
   ],
   [
    "City of Buckeye: Trash and Recycling Contact Us",
    "https://www.buckeyeaz.gov/residents/trash-and-recycling/contact-us"
   ],
   [
    "City of Buckeye news: Buckeye to launch appointment-based bulk trash collection service (Aug 18, 2025)",
    "https://www.buckeyeaz.gov/Home/Components/News/News/2800/18?npage=4"
   ]
  ]
 },
 {
  "key": "/bulk-trash/surprise-az/",
  "path": "/bulk-trash/surprise-az/",
  "state": "AZ",
  "place": "Surprise",
  "placeFull": "City of Surprise",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Surprise Public Works, Solid Waste",
  "phone": "(623) 222-1900",
  "website": "https://surpriseaz.gov/bulk-trash-information",
  "title": "Surprise Bulk Trash Pickup: Appointments, Limits, Rules",
  "h1": "Surprise, AZ Bulk Trash Pickup",
  "lede": "The City of Surprise picks up bulk trash by appointment for homes on city trash service. Each home gets up to 20 cubic yards a year at no added charge.",
  "shortAnswer": "To get bulk trash picked up in Surprise, call the city at (623) 222-1900 to book an appointment. You can set out up to 10 cubic yards per pickup and 20 cubic yards per year at no extra cost. Put the pile in the street against the curb in front of your home before 6:00 AM on your date, no earlier than the weekend before. You do not need to be home.",
  "keyFacts": [
   [
    "Who qualifies",
    "Homes served by the city Solid Waste Department"
   ],
   [
    "How to schedule",
    "Call (623) 222-1900 for an appointment"
   ],
   [
    "Per pickup limit",
    "10 cubic yards (about 6 ft x 4 ft x 4 ft)"
   ],
   [
    "Yearly limit",
    "20 cubic yards per household at no added charge"
   ],
   [
    "Set-out time",
    "Before 6:00 AM on pickup day; not before the weekend prior"
   ],
   [
    "Placement",
    "In the street against the curb, 10 ft from fixed objects"
   ],
   [
    "Appliances",
    "Separate appointment, $21 per pickup on your utility bill"
   ],
   [
    "Home during pickup",
    "Not required"
   ]
  ],
  "schedule": {
   "intro": "Regular trash pickup in Surprise runs by color zone. Bulk trash is by appointment, but your zone helps customer service book a date.",
   "headers": [
    "Zone",
    "Regular trash day"
   ],
   "rows": [
    [
     "Red",
     "Monday"
    ],
    [
     "Blue",
     "Tuesday"
    ],
    [
     "Orange",
     "Wednesday"
    ],
    [
     "Green",
     "Thursday"
    ]
   ]
  },
  "steps": [
   "Confirm your home is on City of Surprise trash service.",
   "Call (623) 222-1900 to book a bulk trash appointment, or a separate appliance pickup.",
   "Sort out items the city will not take, such as dirt, concrete, tires, glass and hazardous waste.",
   "Cut branches to 4-foot pieces, bag or box small items and loose yard waste, and break down cardboard.",
   "Place the pile in the street against the curb in front of your home before 6:00 AM on your date, at least 10 feet from fixed objects.",
   "If you live on an arterial or collector road, put the pile on your property and sign the city release of liability form first."
  ],
  "accepted": [
   "Household items and furniture",
   "Yard debris",
   "Tree branches and large items cut into 4-foot sections",
   "Cacti in sturdy cardboard boxes",
   "Flattened, stacked cardboard",
   "Bagged clothing, toys and other small items in quantity",
   "Bagged or boxed grass, leaves and small yard debris",
   "Small construction debris under 25 pounds and under 4 feet long"
  ],
  "notAccepted": [
   [
    "Household garbage and food waste",
    "Your weekly trash cart"
   ],
   [
    "Batteries and hazardous materials",
    "City HHW driveway pickup, (623) 222-1920"
   ],
   [
    "Flat-screen TVs",
    "City HHW electronics pickup, (623) 222-1920"
   ],
   [
    "Tires",
    "Not taken at city cleanup events either (special waste); ask a tire retailer or private hauler"
   ],
   [
    "Dirt, rocks, concrete, block, brick and roofing",
    "Private hauler"
   ],
   [
    "Contractor debris or pieces 25 lb or more, or over 4 ft",
    "Private hauler or a residential cleanup event at Northwest Regional Landfill"
   ],
   [
    "Glass, windows, mirrors and shower doors",
    "Private hauler"
   ],
   [
    "Metal or car parts over 25 lb or 4 ft",
    "Private hauler or metal recycler"
   ],
   [
    "Branches longer than 4 ft and loose unbagged yard waste",
    "Cut and bag it, then rebook"
   ]
  ],
  "fees": [
   [
    "Bulk pickup up to 20 cubic yards a year",
    "No added charge"
   ],
   [
    "Appliance pickup",
    "$21 per pickup, billed on your city utility bill"
   ]
  ],
  "holidays": [
   [
    "Veterans Day (Wed, Nov 11, 2026)",
    "Wednesday trash moves to Thursday and Thursday to Friday"
   ],
   [
    "Thanksgiving (Thu, Nov 26, 2026)",
    "Thursday trash moves to Friday"
   ],
   [
    "Christmas (Fri, Dec 25, 2026)",
    "No change"
   ]
  ],
  "dropoff": [
   {
    "name": "Residential Waste Cleanup Event at Northwest Regional Landfill",
    "address": "19401 W Deer Valley Road, Surprise, AZ",
    "hours": "7:00 AM – 1:00 PM on March 13, 2027 and September 18, 2027",
    "note": "Free for Surprise residents, one load up to 2,000 lb per household. Bring a driver's license and a utility bill with a Surprise address. No appliances, tires, batteries or hazardous waste."
   }
  ],
  "missed": "If your appointment was missed, call Surprise customer service at (623) 222-1900, or submit a request in the My Surprise app. Crews may skip piles that are badly placed, unsafe or hold items not allowed, so check the rules before you call.",
  "report": "Report illegal dumping, blocked streets or other problems through the My Surprise app or online service request system, or call Public Works at (623) 222-6000. TRS users can dial 711.",
  "extra": [
   [
    "Appliance pickup",
    "The city collects stoves, washers, dryers, refrigerators, trash compactors, air conditioners and empty water heaters by separate appointment. Call (623) 222-1900 to book. The $21 fee is added to your next city utility bill."
   ],
   [
    "Household hazardous waste and e-waste",
    "Surprise picks up hazardous waste from your driveway on set weeks from February to November. Electronics such as flat-screen TVs and computers need their own appointment. Book through the My Surprise app or call (623) 222-1920."
   ],
   [
    "Main roads need a waiver",
    "Piles cannot go on arterial or collector streets such as Bell Road or Litchfield Road. Homes on those roads place items on their own property and sign the city's bulk trash release of liability form before pickup."
   ]
  ],
  "faq": [
   [
    "How much bulk trash can I set out in Surprise?",
    "Up to 10 cubic yards per pickup and 20 cubic yards per year at no added cost. A pile of about 6 by 4 by 4 feet is the per-pickup limit; one cubic yard is roughly a washer."
   ],
   [
    "Do I need to be home for bulk pickup?",
    "No. Just have the pile set out correctly by 6:00 AM on your appointment date."
   ],
   [
    "When can I put my bulk pile out?",
    "As early as the weekend before your appointment and no later than 6:00 AM on the day."
   ],
   [
    "Will Surprise take my old refrigerator?",
    "Yes, through a separate appliance appointment at (623) 222-1900. The $21 fee goes on your utility bill."
   ],
   [
    "Can I leave bulk trash on the sidewalk?",
    "No. Put it in the street against the curb, or at the street edge if there is no curb, and keep it 10 feet from mailboxes, hydrants and other fixed objects."
   ],
   [
    "Where can I take a big load myself?",
    "Surprise holds free residential cleanup days at Northwest Regional Landfill. Each household may bring one load up to 2,000 pounds with proof of residency."
   ]
  ],
  "notFound": [
   "How far ahead to book a bulk appointment",
   "Fee for bulk volume over 20 cubic yards a year",
   "Online booking option for bulk trash (phone is the only method listed)",
   "Roll-off container sizes and prices",
   "Holiday effect on bulk appointments"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Surprise: Bulk Trash Information",
    "https://surpriseaz.gov/bulk-trash-information"
   ],
   [
    "City of Surprise: Trash and Recycling Information",
    "https://surpriseaz.gov/trash-recycling-information"
   ],
   [
    "City of Surprise: Trash and Recycling Collection Schedule",
    "https://surpriseaz.gov/collection-schedule"
   ],
   [
    "City of Surprise: Holiday Trash and Recycle Collection Schedule",
    "https://surpriseaz.gov/trash-collection-holiday-schedule"
   ],
   [
    "City of Surprise: Residential Waste Cleanup Events",
    "https://surpriseaz.gov/cleanup-events"
   ],
   [
    "City of Surprise: Household Hazardous Waste",
    "https://surpriseaz.gov/household-hazardous-waste"
   ],
   [
    "City of Surprise: Roll Off Services",
    "https://surpriseaz.gov/roll-off-services"
   ]
  ]
 },
 {
  "key": "/bulk-trash/mesa-az/",
  "path": "/bulk-trash/mesa-az/",
  "state": "AZ",
  "place": "Mesa",
  "placeFull": "City of Mesa",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Mesa Solid Waste Management",
  "phone": "(480) 644-6789",
  "website": "https://mesaaz.gov/residents/trash-recycling/trash-recycling-for-single-family-homes/bulk-item-collection-program",
  "title": "Mesa Bulk Trash Pickup: Cost, Scheduling and Rules",
  "h1": "Mesa, AZ Bulk Trash Pickup",
  "lede": "Mesa picks up bulky items at the curb for a fee, by appointment only. Each load is about 4 by 8 by 4 feet and you can book up to four loads per visit.",
  "shortAnswer": "Mesa bulk item pickup is a paid service that you book ahead online or by calling (480) 644-6789. City trash customers pay from $31.00 per load, and non-customers from $39.59 per load, with up to 4 loads per pickup. Set items at the end of your driveway after 6:00 PM the night before and by 6:00 AM on pickup day. Appliances, building materials and hazardous waste are not taken.",
  "keyFacts": [
   [
    "How to schedule",
    "Online request form or (480) 644-6789"
   ],
   [
    "Cost for Mesa customers",
    "From $31.00 per load"
   ],
   [
    "Cost for non-customers",
    "From $39.59 per load"
   ],
   [
    "Load size",
    "About 4 ft x 8 ft x 4 ft; up to 4 loads per pickup"
   ],
   [
    "Set-out time",
    "After 6:00 PM the night before, by 6:00 AM on pickup day"
   ],
   [
    "Placement",
    "End of driveway, not on the sidewalk"
   ],
   [
    "Trip charge",
    "$31.00 if items are not out, not prepared or mixed with banned items"
   ],
   [
    "Account",
    "Past-due balances must be paid before booking"
   ]
  ],
  "schedule": {
   "intro": "Regular trash and recycling in Mesa runs once a week. Use the city's Explore Mesa address lookup to find your day.",
   "headers": [
    "Service",
    "Basics"
   ],
   "rows": [
    [
     "Black trash barrel",
     "Weekly; 60 or 90 gallon; 200 lb max"
    ],
    [
     "Blue recycling barrel",
     "Clean, dry, unbagged recyclables"
    ],
    [
     "Set-out",
     "By 6:00 AM on collection day"
    ],
    [
     "Holidays",
     "Barrels are collected on all holidays"
    ]
   ]
  },
  "steps": [
   "Pay any past-due balance on your Mesa utility account.",
   "Book a bulk pickup with the online request form or by calling (480) 644-6789.",
   "Prepare items: bag or box small things, and tie branches, carpet and shelving in bundles no longer than 4 feet and no heavier than 60 pounds.",
   "Mark any items with bed bugs by taping a paper with 'BB' on each one.",
   "Set everything at the end of your driveway after 6:00 PM the night before and by 6:00 AM on your date.",
   "To cancel or move your date, call at least one business day ahead to avoid the $31.00 trip charge."
  ],
  "accepted": [
   "Furniture such as tables, chairs and couches",
   "Mattresses, box springs and bed frames",
   "Barbecue grills with no propane tank",
   "Bicycles and exercise machines",
   "Lawn mowers with no gas",
   "Branches, carpet and shelves bundled in 4-foot lengths",
   "Palm fronds",
   "Cacti in small cardboard boxes",
   "Bagged or boxed small yard debris and household items",
   "Toilets and water softeners",
   "TVs (one large or a few small)",
   "Wheelbarrows"
  ],
  "notAccepted": [
   [
    "Appliances, microwaves and air compressors",
    "Mesa Appliance Recycling Program, (480) 644-6789"
   ],
   [
    "Cabinets, counters, tile, drywall, lumber, doors, tubs and other remodel debris",
    "Private hauler, or call Salt River Landfill or Republic Services Mesa Transfer Station to ask"
   ],
   [
    "Brick, concrete, gravel, rock and dirt",
    "Private hauler, or call Salt River Landfill or Republic Services Mesa Transfer Station to ask"
   ],
   [
    "Oil, paint, batteries, light bulbs and propane tanks",
    "Mesa Household Hazardous Materials Facility, 2412 N. Center St."
   ],
   [
    "Tires",
    "Mesa Household Hazardous Materials Facility (up to 5 per day)"
   ],
   [
    "Liquids",
    "Mesa Household Hazardous Materials Facility if hazardous"
   ],
   [
    "Single items or bundles over 60 lb",
    "Salt River Landfill or a private hauler"
   ]
  ],
  "fees": [
   [
    "Bulk pickup, Mesa trash customer",
    "From $31.00 per load"
   ],
   [
    "Bulk pickup, non-Mesa customer",
    "From $39.59 per load"
   ],
   [
    "Trip charge",
    "$31.00"
   ],
   [
    "Appliance pickup, Mesa customer",
    "$19.00 each, plus $11.00 if it has Freon"
   ],
   [
    "Appliance pickup, non-Mesa customer",
    "$28.42 each, plus $11.00 if it has Freon"
   ],
   [
    "Landfill Use Program (one load a month, up to 2,000 lb)",
    "$15.00 on your utility bill"
   ]
  ],
  "holidays": [
   [
    "All holidays",
    "Regular barrel collection runs as normal"
   ]
  ],
  "dropoff": [
   {
    "name": "Mesa Household Hazardous Materials Facility",
    "address": "2412 N. Center St., Bldg. 2, Mesa, AZ 85201",
    "hours": "Wednesday to Saturday 7:00 AM – 2:00 PM; Sunday to Tuesday Closed",
    "note": "Free for Mesa residents who pay the Green and Clean fee, with proof of residency. Takes appliances (plan on two per day; one city page allows three), electronics, tires (5 per day, no rims) and hazardous products. Phone (480) 644-4463, voicemail only."
   },
   {
    "name": "SRPMIC Salt River Landfill",
    "address": "4660 N. Beeline Highway, Scottsdale, AZ 85256",
    "hours": "Monday to Friday 6:00 AM – 4:00 PM; Saturday 6:00 AM – 3:30 PM",
    "note": "Mesa Landfill Use Program site: one load a month up to 2,000 lb for $15.00 billed to eligible customers. Bring a current Mesa utility bill and photo ID."
   },
   {
    "name": "Republic Services Mesa Transfer Station",
    "address": "6711 S. Mountain Rd., Mesa, AZ 85212",
    "hours": "Monday to Friday 6:00 AM – 3:30 PM; Saturday 6:00 AM – 11:30 AM",
    "note": "Mesa Landfill Use Program site. Hard hat required. Does not take appliances with refrigerant."
   }
  ],
  "missed": "If crews did not collect your bulk items, call (480) 644-6789 during business hours. A $31.00 trip charge may apply if items were not out by 6:00 AM, were not prepared correctly or were mixed with items the city does not take. For a missed trash or recycling barrel, report it on CityLink or call (480) 644-2221.",
  "report": "Report trash and recycling problems through Mesa CityLink at citylink.mesaaz.gov or the Contact Center at (480) 644-2221, Monday to Thursday 7:00 AM to 6:00 PM, or email contactcenter@mesaaz.gov.",
  "extra": [
   [
    "Regular trash pickup basics",
    "Mesa collects the black trash barrel once a week, in 60 or 90 gallon sizes. Set barrels out by 6:00 AM on your collection day, keep the weight under 200 pounds and bag wet garbage. Collection continues on holidays. Find your day with the Explore Mesa address lookup or call (480) 644-2221."
   ],
   [
    "Appliance recycling",
    "Refrigerators, stoves, washers, dryers, water heaters and similar items go through a separate curbside appliance program. Mesa customers pay $19.00 per appliance plus $11.00 for Freon removal. Empty the appliance and remove fridge doors, as state law requires."
   ],
   [
    "Landfill Use Program",
    "Eligible Mesa trash customers can haul one load a month, up to 2,000 pounds, to Salt River Landfill or the Republic Services Mesa Transfer Station for $15.00. The fee is added to your utility bill. Bring a current bill and photo ID."
   ],
   [
    "Which phone number to call",
    "Mesa uses two lines. Call (480) 644-6789 to book or change bulk item and appliance pickups (Monday to Thursday 7:00 AM to 6:00 PM, Friday 7:00 AM to 5:00 PM). Call the city Contact Center at (480) 644-2221 for regular barrel service, missed barrels and the Landfill Use Program."
   ]
  ],
  "faq": [
   [
    "How much does bulk pickup cost in Mesa?",
    "Mesa trash customers pay from $31.00 per load, and others pay from $39.59 per load. One load is about 4 by 8 by 4 feet."
   ],
   [
    "Is bulk pickup free in Mesa?",
    "No. It is a paid, scheduled service. For a free option, Mesa residents can take appliances, tires and electronics to the Household Hazardous Materials Facility."
   ],
   [
    "When should I put my items out?",
    "After 6:00 PM the night before and no later than 6:00 AM on your pickup day, at the end of your driveway."
   ],
   [
    "Will Mesa pick up a refrigerator with bulk trash?",
    "No. Book it through the Appliance Recycling Program. The fee is $19.00 plus $11.00 for Freon removal for Mesa customers."
   ],
   [
    "What happens if I mix in items that are not allowed?",
    "Crews may leave the whole pile and charge a $31.00 trip fee."
   ],
   [
    "How do I cancel a bulk pickup?",
    "Call (480) 644-6789 at least one business day before your date to avoid the trip charge."
   ]
  ],
  "notFound": [
   "How far ahead bulk pickups must be booked",
   "Maximum number of bulk pickups per year",
   "Recycling barrel collection frequency",
   "Black barrel monthly cost",
   "Dedicated illegal dumping reporting method",
   "Single appliance drop-off limit at the HHM Facility (Appliance Recycling page says 2 per day, HHM Facility page says 3 per day)"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Mesa: Bulk Item Pick-up",
    "https://mesaaz.gov/residents/trash-recycling/trash-recycling-for-single-family-homes/bulk-item-collection-program"
   ],
   [
    "City of Mesa: Trash and Recycling",
    "https://www.mesaaz.gov/waste/"
   ],
   [
    "City of Mesa: Black Trash Barrel Program",
    "https://mesaaz.gov/residents/trash-recycling/trash-recycling-for-single-family-homes/black-trash-barrel-program"
   ],
   [
    "City of Mesa: Missed Barrel",
    "https://mesaaz.gov/residents/trash-recycling/missed-barrel"
   ],
   [
    "City of Mesa: Mesa Recycles",
    "https://www.mesaaz.gov/Utilities/Trash-Recycling/Mesa-Recycles"
   ],
   [
    "City of Mesa: Appliance Recycling",
    "https://www.mesaaz.gov/Utilities/Trash-Recycling/Appliance-Recycling"
   ],
   [
    "City of Mesa: Landfill Use Program",
    "https://www.mesaaz.gov/Utilities/Trash-Recycling/Resident-Programs/Landfill-Use-Program"
   ],
   [
    "City of Mesa: Household Hazardous Materials",
    "https://www.mesaaz.gov/Utilities/Trash-Recycling/Resident-Programs/Household-Hazardous-Materials"
   ]
  ]
 },
 {
  "key": "/bulk-trash/peoria-az/",
  "path": "/bulk-trash/peoria-az/",
  "state": "AZ",
  "place": "Peoria",
  "placeFull": "City of Peoria, Arizona",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Peoria Public Works and Utilities, Solid Waste Division",
  "phone": "(623) 773-7431",
  "website": "https://www.peoriaaz.gov/government/departments/public-works-and-utilities/solid-waste/bulk-trash-cleanup-program",
  "title": "Peoria AZ Bulk Trash Pickup: Requests, Limits and Rules",
  "h1": "Peoria, AZ Bulk Trash Pickup",
  "lede": "The City of Peoria, Arizona gives homes on city trash service two bulk trash collections a year. Extra pickups are available as a paid special haul.",
  "shortAnswer": "Peoria, Arizona collects bulk trash twice a year for homes that get city trash and recycling service. The city now collects bulk trash by appointment, so request your pickup before setting anything out; the Solid Waste Division is at (623) 773-7431. Piles should be about 6 feet long, 4 feet wide and 3 feet tall, at the curb in front of your home by 6:00 AM. Need another pickup? A special haul costs $50 per 30 minutes of loading.",
  "keyFacts": [
   [
    "Who qualifies",
    "Homes with City of Peoria residential trash and recycling service"
   ],
   [
    "How often",
    "Two bulk collections per year"
   ],
   [
    "How to get one",
    "By appointment: the city's online Bulk Trash Request Form, or call the Solid Waste Division at (623) 773-7431"
   ],
   [
    "Pile size",
    "About 6 ft long x 4 ft wide x 3 ft tall"
   ],
   [
    "Set-out time",
    "By 6:00 AM, no more than one day early"
   ],
   [
    "Placement",
    "Curb or gutter in front of your home, not on private property"
   ],
   [
    "Extra pickup",
    "Special haul, $50 per 30 minutes of loading"
   ],
   [
    "Late or misplaced piles",
    "Return fee from $50.00"
   ]
  ],
  "steps": [
   "Check that your home has City of Peoria residential trash service.",
   "Request a bulk pickup with the city's online Bulk Trash Request Form or by calling the Solid Waste Division at (623) 773-7431, Monday to Friday 8:00 AM to 5:00 PM, and wait for your pickup date.",
   "Cut limbs to 3 feet, box cacti and bag or box yard waste and small items.",
   "Remove refrigerator and freezer doors, hinges and shelves as state law requires.",
   "Set the pile at the curb in front of your home no more than one day early and by 6:00 AM on your date, clear of sidewalks and mailboxes."
  ],
  "accepted": [
   "Furniture such as sofas, chairs, tables, desks and bookcases",
   "Mattresses",
   "Patio furniture and exercise equipment",
   "Appliances such as stoves, refrigerators, washers, dryers, water heaters and microwaves",
   "Televisions",
   "Tree limbs cut to 3 feet and under 12 inches across",
   "Boxed cacti",
   "Bagged or boxed and tied grass, leaves, weeds and hedge clippings",
   "Wood fencing and panels up to 3 feet square",
   "Bagged Styrofoam packing"
  ],
  "notAccepted": [
   [
    "Oil, paint, thinner, pool chemicals, antifreeze and batteries",
    "City of Peoria Household Hazardous Waste events (city trash customers only)"
   ],
   [
    "Prescription drugs, sharps and medical waste",
    "City HHW program or a pharmacy take-back"
   ],
   [
    "Rock, brick, block, gravel, concrete and dirt",
    "Private hauler, or call a listed landfill to ask if it takes the item"
   ],
   [
    "Shingles, drywall, tile, mortar and sod",
    "Private hauler, or call a listed landfill to ask if it takes the item"
   ],
   [
    "Tires and car parts",
    "Glendale Landfill (fee per tire; call for current rate) or a tire dealer"
   ],
   [
    "Windows, mirrors, glass tabletops and doors",
    "Private hauler, or call a listed landfill to ask if it takes the item"
   ],
   [
    "Fluorescent tubes",
    "City of Peoria Household Hazardous Waste events (city trash customers only)"
   ],
   [
    "Whole trunks and stumps",
    "Private hauler, or call a listed landfill to ask if it takes the item"
   ],
   [
    "Bunny ear and polka dot cactus",
    "Bag and tie it in your regular trash container"
   ]
  ],
  "fees": [
   [
    "Two yearly bulk collections",
    "Included with city trash service"
   ],
   [
    "Special haul pickup",
    "$50 per 30 minutes of loading"
   ],
   [
    "Special haul needing a tractor",
    "Extra $50"
   ],
   [
    "Return trip for late or misplaced piles",
    "From $50.00"
   ]
  ],
  "dropoff": [
   {
    "name": "Deer Valley Transfer Station",
    "address": "2120 W. Adobe Drive, Phoenix, AZ 85027",
    "hours": "Monday to Friday 7:30 AM – 4:00 PM; Saturday 8:00 AM – 1:00 PM; Sunday Closed",
    "note": "Peoria residents pay a reduced rate by weight with a current utility bill. Call (623) 869-6799 for current rates. Closed major holidays."
   },
   {
    "name": "Northwest Regional Landfill",
    "address": "19401 W. Deer Valley Rd., Surprise, AZ 85387",
    "hours": "Monday to Friday 6:00 AM – 4:00 PM; Saturday 6:00 AM – 1:00 PM; Sunday Closed",
    "note": "Peoria residents pay a reduced rate by weight with a current utility bill. Call (623) 584-6065 for current rates. Closed major holidays."
   },
   {
    "name": "Glendale Landfill",
    "address": "11480 W. Glendale Ave., Glendale, AZ 85301",
    "hours": "Monday to Friday 7:30 AM – 4:00 PM; Saturday 7:00 AM – 3:00 PM; Sunday Closed",
    "note": "Charged by weight; Glendale also charges for tires and Freon items. Call (623) 930-4720 for current rates. Closed Sundays and Glendale city holidays."
   }
  ],
  "missed": "If your bulk pile was not picked up on your date, call the Solid Waste Division at (623) 773-7431, Monday to Friday 8:00 AM to 5:00 PM. Piles put out after crews pass, or left on private property, can be charged a return fee starting at $50.00.",
  "report": "Call the Solid Waste Division at (623) 773-7431 or Peoria Customer Service at (623) 773-7160 (Monday to Thursday) to report problems. The city pages we checked do not list a separate illegal dumping line.",
  "extra": [
   [
    "Special haul for extra items",
    "If you cannot wait for your next bulk collection, Peoria offers a special haul for $50 per 30 minutes of loading time, plus $50 more if a tractor is needed. The charge goes on your monthly utility bill. Call (623) 773-7431 for a free quote and have your account number ready."
   ],
   [
    "Refrigerators and appliances",
    "Peoria bulk crews take stoves, refrigerators, washers, dryers, water heaters and microwaves. Arizona law requires you to remove fridge and freezer doors, hinges, latches and glass shelves first."
   ],
   [
    "Yard waste rules",
    "Cut limbs to 3-foot pieces under 12 inches thick and stack them with ends facing the same way. Box cacti in sturdy cardboard. Bag or box loose grass, leaves and clippings and tie them shut."
   ],
   [
    "How bulk service changed",
    "Peoria used to run bulk trash on a zone calendar. Since 2023 the city collects bulk trash by appointment, still twice a year for homes on city trash service. Older city pages may still show the 2020 zone map; use the request form instead."
   ]
  ],
  "faq": [
   [
    "How many bulk pickups do I get in Peoria, AZ?",
    "Two per year if your home has city trash and recycling service. More pickups are available as a paid special haul."
   ],
   [
    "How big can my bulk pile be?",
    "About 6 feet long, 4 feet wide and 3 feet tall. Oversized piles are charged as a special haul at $50 per 30 minutes of loading."
   ],
   [
    "When can I set out bulk trash in Peoria?",
    "No more than one day before your date and no later than 6:00 AM on the day."
   ],
   [
    "Does Peoria take refrigerators in bulk trash?",
    "Yes. Remove doors, hinges, latches and glass shelves first, as state law requires."
   ],
   [
    "Where can I take items myself?",
    "Peoria residents can use Deer Valley Transfer Station, Northwest Regional Landfill or Glendale Landfill and pay by weight. Bring a utility bill as proof of residency, and call ahead for current rates."
   ],
   [
    "Is this the same as Peoria, Illinois?",
    "No. This page covers Peoria, Arizona. Peoria, Illinois has a different weekly bulky waste service run with its hauler."
   ]
  ],
  "notFound": [
   "Holiday changes for bulk trash",
   "Illegal dumping reporting line",
   "HHW drop-off location and schedule",
   "E-waste rules",
   "How far ahead a bulk request must be made and how the date is confirmed (the official request form and 2023 news releases could not be loaded)",
   "Current per-ton resident rates at Deer Valley, Northwest Regional and Glendale (the only city rate list found is from about 2020)"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Peoria AZ: Bulk Trash Cleanup Program",
    "https://www.peoriaaz.gov/government/departments/public-works-and-utilities/solid-waste/bulk-trash-cleanup-program"
   ],
   [
    "City of Peoria AZ: Large Item Pickup/Disposal and Landfills",
    "https://www.peoriaaz.gov/government/departments/public-works-and-utilities/solid-waste/large-item-pickup-and-disposal"
   ],
   [
    "City of Peoria AZ: Solid Waste Division",
    "https://www.peoriaaz.gov/government/departments/public-works-and-utilities/solid-waste"
   ],
   [
    "City of Peoria AZ: Solid Waste FAQ",
    "https://www.peoriaaz.gov/government/departments/public-works-and-utilities/solid-waste/solid-waste-faq"
   ],
   [
    "City of Peoria AZ: Bulk Trash Request Form",
    "https://www.peoriaaz.gov/government/departments/public-works/solid-waste/bulk-trash-cleanup-program/request-form"
   ],
   [
    "City of Peoria AZ news: Bulk Trash is Now Collected By Appointment",
    "https://www.peoriaaz.gov/Home/Components/News/News/4993/439?arch=1&npage=12"
   ]
  ]
 },
 {
  "key": "/bulk-trash/dallas-tx/",
  "path": "/bulk-trash/dallas-tx/",
  "state": "TX",
  "place": "Dallas",
  "placeFull": "City of Dallas",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Dallas Department of Sanitation Services",
  "phone": "311 (or 214-670-3111 from outside Dallas)",
  "website": "https://dallascityhall.com/departments/sanitation/pages/brush_and_bulky.aspx",
  "title": "Bulk Trash Pickup in Dallas: Brush & Bulky Rules, Limits",
  "h1": "Bulk Trash Pickup in Dallas: Brush and Bulky Item Collection",
  "lede": "Dallas Sanitation picks up brush and bulky trash at the curb once a month for homes that pay for city garbage service on their utility bill. Your week is set by the city calendar, the pile is capped at 10 cubic yards, and oversize or banned items can add a $60 charge per 5 cubic yards.",
  "shortAnswer": "Dallas collects brush and bulky trash once a month during your assigned collection week. Put the pile out no earlier than 7:00 a.m. on the Thursday before your week and no later than 7:00 a.m. on Monday of that week, just behind the curb in front of your home. You can set out up to 10 cubic yards; once a year you can request a 20 cubic yard pickup through 311. Anything over the limit, out of cycle or not allowed can be billed at $60 per 5 cubic yards.",
  "keyFacts": [
   [
    "How often",
    "Once a month, during your assigned collection week"
   ],
   [
    "Who qualifies",
    "Homes that pay for city garbage and recycling on their City of Dallas utility bill; not business customers"
   ],
   [
    "Set-out window",
    "From 7:00 a.m. Thursday before your week until 7:00 a.m. Monday of your week"
   ],
   [
    "Monthly limit",
    "10 cubic yards (for example, 9 ft x 6 ft x 5 ft)"
   ],
   [
    "Once-a-year oversize",
    "Up to 20 cubic yards, no more than 10 of it bulky items; request through 311 by Sunday 11:59 p.m. before your week"
   ],
   [
    "Extra charge",
    "$60 per 5 cubic yards for oversize or non-compliant piles, billed to your utility account"
   ],
   [
    "Brush size",
    "Limbs up to 8 in across and 10 ft long; leaves and grass bagged and tied"
   ],
   [
    "Find your week",
    "Address lookup on the Collection Schedules page, the Dallas Sanitation app or the yearly calendar"
   ]
  ],
  "steps": [
   "Look up your brush and bulky week by entering your address on the city's Collection Schedules page, in the Dallas Sanitation app, or on the yearly brush and bulky calendar.",
   "Sort out anything the city will not take, such as tires, electronics, paint, construction debris and fridges or AC units, and plan to take those to a city landfill, transfer station or the household chemical program.",
   "Measure your pile. Length x width x height in feet, divided by 27, gives cubic yards. Keep it at 10 cubic yards or less.",
   "If you need more room once this year, request the 20 cubic yard oversize pickup through the Dallas 311 app, online or by calling 311, no later than Sunday 11:59 p.m. before your collection week. It cannot be cancelled.",
   "Set the pile out no earlier than 7:00 a.m. on the Thursday before your week, just behind the curb in front of your home, not in the street, on the sidewalk or in the alley.",
   "Keep it at least 5 ft from carts, mailboxes, fences, water meters, parked cars, hydrants, poles and signs, and out from under low limbs and power lines.",
   "Make sure everything is out by 7:00 a.m. on Monday of your week. If you get an orange tag, fix the problem it lists before the crew can service your home."
  ],
  "accepted": [
   "Tree limbs and shrub trimmings up to 8 inches across and 10 feet long",
   "Leaves and grass clippings in tied bags",
   "Furniture",
   "Mattresses",
   "Carpet",
   "Toilets",
   "Bicycles and toys",
   "Stoves, washers, dryers and water heaters"
  ],
  "notAccepted": [
   [
    "Household garbage that fits in your cart",
    "Your garbage roll cart; recyclables go loose in the blue cart"
   ],
   [
    "Tires",
    "Dallas landfill or transfer stations, up to 6 tires a year per resident, 25 inches or less"
   ],
   [
    "Car batteries and auto parts",
    "Dallas County household hazardous waste program (batteries); scrap metal at a transfer station"
   ],
   [
    "Computers, TVs, stereos, microwaves",
    "Self-haul to a Dallas transfer station (electronics accepted from residents)"
   ],
   [
    "Refrigerators, freezers, AC units, dehumidifiers, lawnmowers",
    "Self-haul to a city landfill or transfer station"
   ],
   [
    "Paint and chemicals",
    "Dallas County Home Chemical Collection Center"
   ],
   [
    "Bricks, rock, concrete, asphalt, gravel, glass, mirrors, lumber with nails",
    "Your contractor or a private hauler"
   ],
   [
    "Roofing and shingles",
    "Your contractor or a private hauler"
   ],
   [
    "Dirt, soil and sod",
    "A private hauler"
   ],
   [
    "Business or commercial waste",
    "A commercial hauler"
   ]
  ],
  "fees": [
   [
    "Monthly brush and bulky pickup",
    "Included in the monthly residential solid waste fee"
   ],
   [
    "Pile over 10 cubic yards, out of cycle, or with banned items",
    "$60 per 5 cubic yards, billed to your utility account"
   ],
   [
    "Once-a-year 20 cubic yard pickup",
    "No extra charge listed when requested on time"
   ],
   [
    "Self-haul by Dallas residents to landfill or transfer stations",
    "Free with driver's license and proof of Dallas residency"
   ],
   [
    "Out-of-cycle pickup",
    "Cost-Plus Collection service (price not listed on the bulk pages)"
   ]
  ],
  "holidays": [],
  "dropoff": [
   {
    "name": "McCommas Bluff Landfill",
    "address": "5100 Youngblood Road, Dallas, TX",
    "hours": "Monday to Friday 5:00 AM – 8:00 PM; Saturday 6:00 AM – 4:00 PM; Sunday Closed",
    "note": "Phone (214) 670-0977. Takes household waste, brush, furniture, appliances with refrigerant removed, and tires (up to 6 a year from residents, 25 inches or less). Free for Dallas residents hauling their own household waste."
   },
   {
    "name": "Northwest (Bachman) Transfer Station",
    "address": "9500 Harry Hines Boulevard, Dallas, TX",
    "hours": "Monday to Saturday 7:00 AM – 4:30 PM; Sunday Closed",
    "note": "Phone (214) 670-6161. Dallas residents and small commercial customers. Takes brush, furniture, household waste, scrap metal, recyclables, tires and electronics from residents."
   },
   {
    "name": "Northeast (Fair Oaks) Transfer Station",
    "address": "7677 Fair Oaks Avenue, Dallas, TX",
    "hours": "Monday to Friday 7:00 AM – 9:00 AM only; Saturday 7:00 AM – 4:00 PM; Sunday Closed",
    "note": "Phone (214) 670-6126. Dallas residents only. Takes brush, furniture, household waste, scrap metal, recyclables, tires and electronics. On weekdays it is open only two hours in the morning; Saturday is the main drop-off day."
   },
   {
    "name": "Southwest (Westmoreland) Transfer Station",
    "address": "4610 S. Westmoreland Road, Dallas, TX",
    "hours": "Monday to Friday 7:00 AM – 9:00 AM only; Saturday 7:00 AM – 4:00 PM; Sunday Closed",
    "note": "Phone (214) 670-1927. Dallas residents only. Same items as Fair Oaks. On weekdays it is open only two hours in the morning; Saturday is the main drop-off day."
   }
  ],
  "missed": "If your brush or bulky pile was not picked up during your collection week, submit a service request through the Dallas 311 app, online, or by calling 311 (214-670-3111 from outside Dallas). If crews left an orange tag, correct the issue it names first, because the city will not service the location until it is fixed.",
  "report": "Call 911 if you see illegal dumping in progress. Otherwise report it to 311. After you get a 311 service request number, you can follow up with the Code Compliance illegal dumping hotline at 214-671-CODE (Monday to Friday, 8:00 AM – 5:00 PM), and you may stay anonymous.",
  "extra": [
   [
    "How the monthly schedule works",
    "Dallas splits the city into collection weeks that start on a Monday, and each home gets one brush and bulky week per month. The yearly calendar also marks weeks with no collection. Because the window opens on Thursday and closes Monday morning, piles put out earlier than that Thursday count as early set-outs and can be cited."
   ],
   [
    "The 20 cubic yard yearly exception",
    "Once per calendar year you can turn your normal monthly pickup into an oversize pickup of up to 20 cubic yards, with no more than 10 cubic yards of bulky items and the rest brush. Request it through 311 by Sunday 11:59 PM before your collection week. Once submitted it cannot be cancelled, so only use it when you really need the space."
   ],
   [
    "The brush and bulky separation pilot",
    "From October to December 2021 the city tested separate collection in six neighborhoods: brush stayed monthly while bulky items moved to once a quarter in a separate pile, with no plastic bags for yard waste. The pilot has ended and those areas are back on regular combined collection; the city has said it will post results later."
   ],
   [
    "Hauling it yourself",
    "Dallas residents can take brush and bulky items to McCommas Bluff Landfill or the three transfer stations at no charge. Bring a valid driver's license and proof of Dallas residency, such as a Dallas address on the license or a current water bill. Cars, pickups and trailers under 15 feet are allowed."
   ]
  ],
  "faq": [
   [
    "How often is bulk trash picked up in Dallas?",
    "Once a month. Each home has an assigned collection week, which you can find with the address lookup on the city's Collection Schedules page, the Dallas Sanitation app or the yearly calendar."
   ],
   [
    "When can I put bulk trash out in Dallas?",
    "No earlier than 7:00 a.m. on the Thursday before your collection week, and no later than 7:00 a.m. on Monday of that week."
   ],
   [
    "How much bulk trash can I put out?",
    "Up to 10 cubic yards per collection, about a 9 ft x 6 ft x 5 ft pile. Once a year you can request up to 20 cubic yards through 311."
   ],
   [
    "What happens if my pile is too big?",
    "The city generally still collects it but bills your utility account $60 for every 5 cubic yards, and early, oversize or non-compliant piles can also get a citation."
   ],
   [
    "Does Dallas pick up refrigerators, tires or TVs at the curb?",
    "No. Appliances with refrigerant, tires and electronics are not taken in brush and bulky collection. Residents can take them to the city landfill or transfer stations instead, with up to 6 tires a year."
   ],
   [
    "Can I get a bulk pickup outside my scheduled week?",
    "Not through regular collection. The city points residents to its Cost-Plus Collection service for out-of-cycle pickups, or you can haul it to a transfer station yourself for free."
   ],
   [
    "My bulk trash was missed. What do I do?",
    "Submit a service request through the Dallas 311 app, online, or by calling 311."
   ]
  ],
  "notFound": [
   "Holiday changes to brush and bulky collection (the city holiday page table was empty when checked)",
   "The text of the 2026 brush and bulky calendar PDF (week dates and no-collection weeks)",
   "Current amount of the monthly residential solid waste fee (FAQ shows $37.98 but its date is unknown, so it was left out)",
   "Price of the Cost-Plus out-of-cycle collection service",
   "Weekday hours at Fair Oaks and Westmoreland transfer stations look unusual (7–9 AM) and should be confirmed by phone"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Dallas: Brush and Bulky Item Collection",
    "https://dallascityhall.com/departments/sanitation/pages/brush_and_bulky.aspx/VVoRZ"
   ],
   [
    "City of Dallas: Brush & Bulky Trash Collection FAQ",
    "https://dallascityhall.com/departments/sanitation/Pages/Bulk-Brush-FAQ.aspx"
   ],
   [
    "City of Dallas: Brush and Bulky Item Separation Pilot",
    "https://dallascityhall.com/departments/sanitation/brushpilot/Pages/default.aspx"
   ],
   [
    "City of Dallas: Landfill and Transfer Stations",
    "https://dallascityhall.com/departments/sanitation/Pages/Landfill-and-Transfer-Stations.aspx"
   ],
   [
    "City of Dallas: Collection Schedules",
    "https://dallascityhall.com/departments/sanitation/Pages/Schedule.aspx"
   ],
   [
    "City of Dallas: 2025 Brush and Bulky Calendar (PDF)",
    "https://dallascityhall.com/departments/sanitation/DCH%20Documents/pdf/2025%20Brush-Bulky-Calendar.pdf"
   ],
   [
    "City of Dallas: Code Compliance Illegal Dumping",
    "https://dallascityhall.com/departments/codecompliance/Pages/Illegal-Dumping.aspx"
   ]
  ]
 },
 {
  "key": "/bulk-trash/fort-worth-tx/",
  "path": "/bulk-trash/fort-worth-tx/",
  "state": "TX",
  "place": "Fort Worth",
  "placeFull": "City of Fort Worth",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Fort Worth Environmental Services (collection by Waste Management)",
  "phone": "(817) 392-1234",
  "website": "https://www.fortworthtexas.gov/departments/environmental-services/solidwaste/bulk",
  "title": "Bulk Trash Pickup in Fort Worth: Schedule, Limits, Drop-Off",
  "h1": "Bulk Trash Pickup in Fort Worth",
  "lede": "Fort Worth picks up bulk trash at the curb once a month for homes with city garbage service. Each household has an assigned bulk week, one pile of up to 10 cubic yards goes free, and four city drop-off stations take what the curb crews will not.",
  "shortAnswer": "Fort Worth collects bulk trash once a month during your assigned week, shown on the city's 2026 bulk schedule map. Set one pile out between 6 p.m. the Friday before and 7 a.m. Monday of your week; crews finish by 5 p.m. Saturday. Up to 10 cubic yards (about 8 x 6 x 6 ft) is free. Out-of-cycle or rule-breaking piles cost $123.52 for the first 5 cubic yards.",
  "keyFacts": [
   [
    "How often",
    "Once a month, during your assigned bulk week"
   ],
   [
    "Set-out window",
    "From 6:00 p.m. the Friday before until 7:00 a.m. Monday of your week"
   ],
   [
    "Crews finish",
    "By 5:00 p.m. Saturday of your bulk week"
   ],
   [
    "Free limit",
    "One pile per home, up to 10 cubic yards (about 8 ft long, 6 ft wide, 6 ft tall)"
   ],
   [
    "Placement",
    "At least 2 ft from trees, mailboxes, water meters and fences; not under branches"
   ],
   [
    "Out-of-cycle or non-compliant pile",
    "$123.52 per first 5 cubic yards, plus $107.40 per extra 5 cubic yards, up to 30 cubic yards"
   ],
   [
    "Drop-off stations",
    "4 stations, Tuesday to Friday 8 AM – 5 PM and Saturday 8 AM – noon, free for residents"
   ],
   [
    "Help",
    "311 Fort Worth at (817) 392-1234 or the MyFW app"
   ]
  ],
  "steps": [
   "Find your bulk week on the city's 2026 bulk schedule map (PDF) or in the Fort Worth Garbage & Recycling app.",
   "Pull out anything the curb crews will not take, such as tires, electronics, fridges and AC units, shingles or concrete, and plan a trip to a drop-off station.",
   "Put anything that fits in the brown cart into bags and into the cart instead of the bulk pile.",
   "Build one pile no bigger than 10 cubic yards, about 8 ft long, 6 ft wide and 6 ft tall. Do not use plastic bags in the pile.",
   "Set it out no earlier than 6:00 p.m. on the Friday before your week, at least 2 ft from trees, mailboxes, water meters and fences, and not under low branches.",
   "Have it out by 7:00 a.m. Monday. Crews finish by 5:00 p.m. Saturday; after they pass your street, do not add more until next month's bulk week."
  ],
  "accepted": [
   "Furniture and other household items too large for the brown cart",
   "Mattresses and box springs",
   "Large items too heavy for the garbage cart",
   "Tree limbs and brush (not in plastic bags)",
   "Stumps or root balls 18 inches across or smaller"
  ],
  "notAccepted": [
   [
    "Trash or garbage in plastic bags",
    "Your brown garbage cart"
   ],
   [
    "Yard trimmings in plastic bags",
    "Paper yard bags for weekly yard trimmings collection, or a drop-off station"
   ],
   [
    "Tires",
    "Fort Worth drop-off stations, 4 passenger tires per home every 6 months, rims removed"
   ],
   [
    "Car batteries and auto parts",
    "Fort Worth drop-off stations (batteries and non-engine car parts as scrap metal)"
   ],
   [
    "Computers and TVs",
    "Fort Worth drop-off stations, 2 every 6 months"
   ],
   [
    "Refrigerators, AC units, lawnmowers and other items with coolant or fuel",
    "Fort Worth drop-off stations, food removed and equipment drained"
   ],
   [
    "Shingles, wallboard, lumber and other remodeling waste",
    "Fort Worth drop-off stations, one visit a month up to 5 cubic yards (no roofing)"
   ],
   [
    "Dirt, rock, concrete and ceramic tile",
    "A private hauler; not accepted at drop-off stations either"
   ],
   [
    "Stumps or root balls over 18 inches with dirt",
    "A private hauler or tree service"
   ],
   [
    "Liquids, poisons, explosives and glass",
    "Household chemicals at a drop-off station; explosives or ammunition: Fort Worth Police at 817-392-4222"
   ]
  ],
  "fees": [
   [
    "Monthly bulk pickup up to 10 cubic yards",
    "No extra charge"
   ],
   [
    "Out-of-cycle or non-compliant pile, first 5 cubic yards",
    "$123.52 (minimum charge)"
   ],
   [
    "Each additional 5 cubic yards",
    "$107.40, up to 30 cubic yards"
   ],
   [
    "Drop-off stations for residents with a city solid waste account",
    "Free"
   ],
   [
    "Extra garbage pay bags",
    "$15 for a set of 5, plus tax"
   ]
  ],
  "holidays": [
   [
    "New Year's Day (Thu, Jan 1, 2026)",
    "Thursday collection moves to Friday; Friday collection moves to Saturday"
   ],
   [
    "Thanksgiving (Thu, Nov 26, 2026)",
    "Thursday collection moves to Friday; Friday collection moves to Saturday"
   ],
   [
    "Christmas (Fri, Dec 25, 2026)",
    "Friday collection moves to Saturday"
   ],
   [
    "MLK Day, Presidents Day, Memorial Day, Juneteenth, July 4, Labor Day, Veterans Day 2026",
    "No change to collection"
   ],
   [
    "Drop-off stations",
    "Closed on MLK Day, Memorial Day, Juneteenth, Independence Day, Labor Day, Thanksgiving and the day after, Christmas and New Year's Day"
   ]
  ],
  "dropoff": [
   {
    "name": "Brennan Drop-off Station",
    "address": "2400 Brennan Ave., Fort Worth, TX",
    "hours": "Tuesday to Friday 8:00 AM – 5:00 PM; Saturday 8:00 AM – 12:00 PM; Sunday and Monday Closed",
    "note": "Fort Worth residents with an active city solid waste account. Bring a current water bill (within 6 months) showing sanitation charges and a matching driver's license. Single-axle trailers up to 8 x 6 ft, loaded no higher than 3 ft."
   },
   {
    "name": "Southeast Drop-off Station",
    "address": "5150 Martin Luther King Fwy., Fort Worth, TX",
    "hours": "Tuesday to Friday 8:00 AM – 5:00 PM; Saturday 8:00 AM – 12:00 PM; Sunday and Monday Closed",
    "note": "Same resident rules and limits as all city drop-off stations. No contractors, landscapers or non-residents."
   },
   {
    "name": "Old Hemphill Road Drop-off Station",
    "address": "6260 Old Hemphill Rd., Fort Worth, TX",
    "hours": "Tuesday to Friday 8:00 AM – 5:00 PM; Saturday 8:00 AM – 12:00 PM; Sunday and Monday Closed",
    "note": "Same resident rules and limits as all city drop-off stations."
   },
   {
    "name": "Hillshire Drop-off Station (North Service Center)",
    "address": "301 Hillshire Dr., Fort Worth, TX",
    "hours": "Tuesday to Friday 8:00 AM – 5:00 PM; Saturday 8:00 AM – 12:00 PM; Sunday and Monday Closed",
    "note": "Same resident rules and limits as all city drop-off stations."
   }
  ],
  "missed": "Fort Worth asks residents to report missed collections within 24 hours of the scheduled day, after allowing crews until 7:00 PM. For example, a Monday miss must be reported by 6:00 PM Tuesday and a Friday miss by 4:00 PM Saturday. Leave the material at the curb and report it in the MyFW app, by dialing 311 from a cell phone or (817) 392-1234, or by email to 311@fortworthtexas.gov. For bulk, remember crews have until 5:00 PM Saturday of your bulk week.",
  "report": "Report illegal dumping and trash on properties to Fort Worth Code Compliance through the online code reporting form, the MyFW app, or 311 at (817) 392-1234. Owners of properties with piled-up trash and debris can face fines, legal action or cleanup costs.",
  "extra": [
   [
    "How the bulk week works",
    "Every household is assigned one bulk week per month, shown on the city's yearly schedule map. Regular garbage, recycling, yard and bulk collection runs Monday to Friday, with material due out by 7:00 AM. Once the bulk crew has passed your street, anything new you put out waits until next month's week, or it may be treated as out of cycle and billed."
   ],
   [
    "Drop-off station limits",
    "The four drop-off stations are free for residents with a city solid waste account, but each visit has limits: 20 gallons of household chemicals every 3 months, 10 fluorescent tubes every 3 months, 4 tires every 6 months, 2 computers or TVs every 6 months, and one 5 cubic yard load of home remodeling waste a month. Loads over the limits are turned away in full."
   ],
   [
    "What the drop-off stations take",
    "Beyond bulk items, the stations accept bagged garbage, blue-cart recyclables, scrap metal, brush in kraft bags, fridges and AC units, electronics, drained lawn equipment, household chemicals, batteries, bulbs, clean white foam and secure document shredding (up to 3 boxes a visit). They do not take concrete, rock, dirt, tile, roofing, asbestos, gas cylinders or titled vehicles."
   ],
   [
    "Renters and landlords",
    "Apartment residents can use the drop-off stations only for recycling and household chemicals. Landlord waste from rental properties is not accepted at the stations and has to go to the Southeast Landfill at 6288 Salt Road, which charges by the ton."
   ]
  ],
  "faq": [
   [
    "How often is bulk trash picked up in Fort Worth?",
    "Once a month during your assigned bulk week. Check the city's 2026 bulk schedule map or the Garbage & Recycling app to find it."
   ],
   [
    "When can I put bulk trash out in Fort Worth?",
    "As early as 6:00 p.m. on the Friday before your bulk week, and no later than 7:00 a.m. on Monday of that week."
   ],
   [
    "How much bulk trash does Fort Worth take for free?",
    "One pile per home of up to 10 cubic yards, roughly 8 feet long, 6 feet wide and 6 feet tall."
   ],
   [
    "What does an out-of-cycle bulk pile cost?",
    "$123.52 for the first 5 cubic yards and $107.40 for each extra 5 cubic yards, up to 30 cubic yards. The same charge applies to piles that break the rules."
   ],
   [
    "Will Fort Worth pick up a refrigerator or tires at the curb?",
    "No. Appliances with coolant, tires, electronics and auto parts are excluded from curb pickup. Residents can take them to a city drop-off station for free, within the station limits."
   ],
   [
    "Are the Fort Worth drop-off stations open on Monday?",
    "No. All four stations are open Tuesday to Friday 8:00 a.m. to 5:00 p.m. and Saturday 8:00 a.m. to noon, and closed Sunday and Monday."
   ],
   [
    "How do I report a missed bulk pickup?",
    "Report it within 24 hours through the MyFW app, 311 or (817) 392-1234, or 311@fortworthtexas.gov, and leave the pile at the curb."
   ]
  ],
  "notFound": [
   "The exact charge for a pile over 10 cubic yards in your regular week (bulk page links to garbage fees but the amount was not listed)",
   "The text of the 2026 bulk schedule map PDF (week assignments by area)",
   "Whether bulk week dates shift on holidays (the 2026 holiday PDF lists garbage, recycling, yard and bulk together but does not single out bulk)",
   "A missed-pickup rule specific to bulk (the 24-hour rule comes from the general garbage service page)",
   "Southeast Landfill per-ton fees"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Fort Worth: Bulk Waste Collection",
    "https://www.fortworthtexas.gov/departments/environmental-services/solidwaste/bulk"
   ],
   [
    "City of Fort Worth: Drop-Off Stations",
    "https://fortworthtexas.gov/solidwaste/dropoff/"
   ],
   [
    "City of Fort Worth: 2026 Holiday Collection Schedule (PDF)",
    "https://www.fortworthtexas.gov/files/assets/public/v/3/environmental-services/solid-waste/documents/envd-solid-waste-holiday-schedule-2026-ada.pdf"
   ],
   [
    "City of Fort Worth: Garbage Service",
    "https://www.fortworthtexas.gov/departments/environmental-services/solidwaste/garbage"
   ],
   [
    "City of Fort Worth: Code Compliance",
    "https://fortworthtexas.gov/codecompliance/illegaldumping"
   ]
  ]
 },
 {
  "key": "/bulk-trash/houston-tx/",
  "path": "/bulk-trash/houston-tx/",
  "state": "TX",
  "place": "Houston",
  "placeFull": "City of Houston",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "City of Houston Solid Waste Management Department",
  "phone": "311 (713-837-0311 from outside city limits)",
  "website": "https://houstontx.gov/solidwaste/heavytrash.html",
  "title": "Heavy Trash Pickup in Houston: Months, Limits, Drop-Offs",
  "h1": "Heavy Trash Pickup in Houston",
  "lede": "Houston calls bulky curbside pickup heavy trash. The Solid Waste Management Department collects furniture, appliances, junk and tree waste from homes on city service every other month, with no appointment needed, as long as the pile follows the size and placement rules.",
  "shortAnswer": "Houston heavy trash pickup runs every other month, in February, April, June, August, October and December, so up to six pickups a year. Find your collection week with the city service lookup or the HTX Collects app. Set the pile out no earlier than 6:00 PM the Friday before and by 7:00 AM on your collection day, behind the curb, up to 8 cubic yards. Between months, take items to one of six Residential Drop-Off Centers (Tuesday to Saturday, 9 AM – 6 PM). Questions or missed pickups go to 311.",
  "keyFacts": [
   [
    "Collection months",
    "Even months: February, April, June, August, October, December"
   ],
   [
    "How often",
    "Up to 6 curbside pickups per home per year, no appointment"
   ],
   [
    "Find your week",
    "City service lookup or the HTX Collects app"
   ],
   [
    "Set-out window",
    "From 6:00 PM the Friday before until 7:00 AM on collection day"
   ],
   [
    "Pile limit",
    "8 cubic yards per set-out (about the size of a minivan)"
   ],
   [
    "Tree waste size",
    "Limbs up to 8 inches thick and 10 feet long"
   ],
   [
    "Who qualifies",
    "Occupied homes with City of Houston service; complexes over 8 units excluded"
   ],
   [
    "Contact",
    "311, or 713-837-0311 from outside city limits"
   ]
  ],
  "steps": [
   "Look up your heavy trash week with the City of Houston service lookup or the HTX Collects app. Pickups only happen in even-numbered months.",
   "Wait until 6:00 PM on the Friday before your collection day before setting anything out, and have everything out by 7:00 AM on the day.",
   "Place the pile just behind the curb in front of your home, not in the street or on the sidewalk.",
   "Keep it clear of wires, signs, mailboxes, meters, fire hydrants and other utilities, and make sure it does not block cars or people walking.",
   "Keep the pile to 8 cubic yards. Cut tree limbs to 8 inches thick or less and 10 feet long or less, and bundle or secure carpet.",
   "Keep banned items out of the pile. Crews may leave the whole pile if it mixes accepted and banned items.",
   "If you miss the month or have too much, take the extra to a Residential Drop-Off Center with proof of address, or call 311 if a pickup was missed."
  ],
  "accepted": [
   "Furniture such as couches, tables and dressers",
   "Mattresses and box springs",
   "Carpet, secured or bundled",
   "Toilets",
   "Bicycles and toys",
   "Stoves, washers, dryers and water heaters",
   "Refrigerators and freezers with a certified technician's refrigerant-removal tag",
   "Tree limbs, branches and stumps (clean wood)",
   "Up to 4 passenger tires",
   "Up to 4 cubic yards of building material you produced yourself (no shingles, brick, plaster or concrete)"
  ],
  "notAccepted": [
   [
    "Household garbage",
    "Your weekly city garbage cart"
   ],
   [
    "Bagged grass clippings and leaves",
    "Houston yard waste collection, or a Residential Drop-Off Center (leaves in compostable bags)"
   ],
   [
    "Electronics",
    "Environmental Service Center South or North"
   ],
   [
    "Paint, chemicals and household hazardous waste",
    "Environmental Service Center South or North"
   ],
   [
    "Fridges, freezers and AC units without a refrigerant-removal tag",
    "Have a certified technician remove and tag the refrigerant first"
   ],
   [
    "Dirt, sod and soil",
    "A private hauler or landscape supplier"
   ],
   [
    "Roofing materials and shingles",
    "Your roofing contractor or a private hauler"
   ],
   [
    "Construction, demolition, remodeling or tree-removal debris left by a contractor",
    "The contractor must haul it away"
   ],
   [
    "Clean reusable building materials",
    "Houston Reuse Warehouse, 9003 N Main St"
   ]
  ],
  "fees": [
   [
    "Curbside heavy trash pickup",
    "No separate fee listed"
   ],
   [
    "Residential Drop-Off Centers",
    "No fee listed; proof of Houston address required"
   ],
   [
    "Reuse Warehouse materials",
    "Free, first come, first served"
   ]
  ],
  "holidays": [
   [
    "Christmas Day (Fri, Dec 25, 2026)",
    "No garbage, recycling, heavy trash or yard waste collection; Friday heavy trash routes run Saturday, Dec 26"
   ],
   [
    "New Year's Day (Fri, Jan 1, 2027)",
    "No heavy trash collection; Friday heavy trash routes run on the Saturday after"
   ],
   [
    "Christmas Eve (Thu, Dec 24, 2026)",
    "Curbside collection runs as normal, but drop-off and recycling centers are closed"
   ],
   [
    "Christmas Day and New Year's Day",
    "Residential Drop-Off Centers and recycling centers closed"
   ]
  ],
  "dropoff": [
   {
    "name": "North Residential Drop-Off Center",
    "address": "9003 N Main St, Houston, TX 77022",
    "hours": "Tuesday to Saturday 9:00 AM – 6:00 PM; Sunday and Monday Closed (arrive 30 minutes before closing)",
    "note": "Residents only. Bring a current Texas ID, or a current City of Houston utility bill or lease. Up to 4 visits a month, 20 minutes to unload, 2 large furniture items, 5 passenger tires per visit (10 a month), up to 4 cubic yards of contractor-type material. Pickups and small trailers only; no box trucks, U-Hauls or dump trailers."
   },
   {
    "name": "Northwest Residential Drop-Off Center",
    "address": "14400 Sommermeyer St, Houston, TX 77041",
    "hours": "Tuesday to Saturday 9:00 AM – 6:00 PM; Sunday and Monday Closed (arrive 30 minutes before closing)",
    "note": "Residents only. Bring a current Texas ID, or a current City of Houston utility bill or lease. Up to 4 visits a month, 20 minutes to unload, 2 large furniture items, 5 passenger tires per visit (10 a month), up to 4 cubic yards of contractor-type material. Pickups and small trailers only; no box trucks, U-Hauls or dump trailers."
   },
   {
    "name": "Northeast Residential Drop-Off Center",
    "address": "5565 Kirkpatrick Blvd, Houston, TX 77028",
    "hours": "Tuesday to Saturday 9:00 AM – 6:00 PM; Sunday and Monday Closed (arrive 30 minutes before closing)",
    "note": "Residents only. Bring a current Texas ID, or a current City of Houston utility bill or lease. Up to 4 visits a month, 20 minutes to unload, 2 large furniture items, 5 passenger tires per visit (10 a month), up to 4 cubic yards of contractor-type material. Pickups and small trailers only; no box trucks, U-Hauls or dump trailers."
   },
   {
    "name": "Southeast Residential Drop-Off Center",
    "address": "2240 Central St, Houston, TX 77017",
    "hours": "Tuesday to Saturday 9:00 AM – 6:00 PM; Sunday and Monday Closed (arrive 30 minutes before closing)",
    "note": "Residents only. Bring a current Texas ID, or a current City of Houston utility bill or lease. Up to 4 visits a month, 20 minutes to unload, 2 large furniture items, 5 passenger tires per visit (10 a month), up to 4 cubic yards of contractor-type material. Pickups and small trailers only; no box trucks, U-Hauls or dump trailers."
   },
   {
    "name": "South Residential Drop-Off Center",
    "address": "5100 Sunbeam St, Houston, TX 77033",
    "hours": "Tuesday to Saturday 9:00 AM – 6:00 PM; Sunday and Monday Closed (arrive 30 minutes before closing)",
    "note": "Residents only. Bring a current Texas ID, or a current City of Houston utility bill or lease. Up to 4 visits a month, 20 minutes to unload, 2 large furniture items, 5 passenger tires per visit (10 a month), up to 4 cubic yards of contractor-type material. Pickups and small trailers only; no box trucks, U-Hauls or dump trailers."
   },
   {
    "name": "Southwest Residential Drop-Off Center",
    "address": "10785 Southwest Fwy, Houston, TX 77074",
    "hours": "Tuesday to Saturday 9:00 AM – 6:00 PM; Sunday and Monday Closed (arrive 30 minutes before closing)",
    "note": "Residents only. Bring a current Texas ID, or a current City of Houston utility bill or lease. Up to 4 visits a month, 20 minutes to unload, 2 large furniture items, 5 passenger tires per visit (10 a month), up to 4 cubic yards of contractor-type material. Pickups and small trailers only; no box trucks, U-Hauls or dump trailers."
   },
   {
    "name": "Houston Reuse Warehouse",
    "address": "9003 N Main St, Houston, TX 77022",
    "hours": "Tuesday to Saturday 8:00 AM – 5:00 PM; Sunday and Monday Closed",
    "note": "Phone 281-814-3324. Takes clean, reusable building materials such as lumber, cabinets, doors, tile, windows, fixtures, bricks and energy-efficient appliances. Materials are free to take, first come, first served; you load and haul them yourself. Call ahead to check an item."
   },
   {
    "name": "Environmental Service Center South",
    "address": "11500 S Post Oak Rd, Houston, TX 77035",
    "hours": "Tuesday, Wednesday, Friday and Saturday 8:00 AM – 5:00 PM",
    "note": "Household hazardous waste, electronics (up to 5 large items, TVs up to 30 inches) and up to 5 passenger tires per residence. Same proof-of-address rules as the drop-off centers."
   },
   {
    "name": "Environmental Service Center North",
    "address": "5614 Neches St, Houston, TX 77026",
    "hours": "Second Thursday of each month, 9:00 AM – 3:00 PM",
    "note": "Monthly household hazardous waste and electronics day. Same proof-of-address rules."
   }
  ],
  "missed": "The heavy trash page has no separate missed-pickup process. The Solid Waste Management Department sends missed collections to 3-1-1: call 311 (713-837-0311 from outside city limits, open 24 hours) or file a request on the Houston 311 portal or app. To check on a request you already filed, call the department's 311 status line at 832-394-1453, Monday to Friday 7:30 AM – 4:30 PM.",
  "report": "Report illegal dumping to Houston 311 (311 or 713-837-0311). The city also takes tips on the Rat-on-a-Rat line at 713-525-2728, and Harris County runs an Environmental Crime Tipline at 832-927-1567. Crime Stoppers (713-222-TIPS) may pay a reward of up to $5,000. Photos and video help investigators.",
  "extra": [
   [
    "Is it junk month or tree month?",
    "Older Houston flyers split heavy trash into alternating junk waste and tree waste months. The city's current heavy trash page and its November 2026 notice treat both as one heavy trash pickup in even-numbered months, so junk and tree waste can go out in the same month. Check your address in the service lookup before you set out a large pile."
   ],
   [
    "Using the drop-off centers between months",
    "Six Residential Drop-Off Centers take furniture, mattresses, appliances, bagged junk, tree waste, passenger tires, used motor oil and recyclables, Tuesday to Saturday from 9 AM to 6 PM. Bring a current Texas ID or a city utility bill or lease. They do not take garbage, TVs, dirt, brick, concrete, paint, pallets or tree pieces over 9 inches thick."
   ],
   [
    "Reuse before you toss",
    "Leftover lumber, cabinets, doors, tile, fixtures and bricks in good shape can go to the city's Reuse Warehouse on North Main, where residents, nonprofits and community groups take materials for free. Staff inspect donations and may turn some away."
   ]
  ],
  "faq": [
   [
    "When is heavy trash pickup in Houston?",
    "Every other month, in February, April, June, August, October and December. Your exact week depends on your address; check the city service lookup or the HTX Collects app."
   ],
   [
    "When can I put heavy trash out in Houston?",
    "No earlier than 6:00 PM on the Friday before your collection day, and no later than 7:00 AM on the collection day itself."
   ],
   [
    "How much heavy trash can I put out?",
    "Up to 8 cubic yards per set-out, about the size of a minivan. That can include up to 4 cubic yards of building material you made yourself and up to 4 passenger tires."
   ],
   [
    "Does Houston heavy trash take refrigerators?",
    "Only if a certified technician has removed the refrigerant and tagged the unit. Untagged fridges, freezers and other appliances with coolant are left behind."
   ],
   [
    "What does Houston heavy trash not take?",
    "Household garbage, electronics, paint and chemicals, dirt and sod, roofing and shingles, contractor debris, and bagged grass or leaves. Electronics and hazardous waste go to an Environmental Service Center."
   ],
   [
    "Where can I take bulky items between heavy trash months?",
    "To one of six Residential Drop-Off Centers, open Tuesday to Saturday 9 AM – 6 PM, with proof of a Houston address. Each household can visit up to four times a month."
   ],
   [
    "Who do I call about a missed heavy trash pickup?",
    "Call 311, or 713-837-0311 from outside city limits, or file a request online through Houston 311."
   ]
  ],
  "notFound": [
   "A heavy-trash-specific phone number (the department routes calls to 311)",
   "Separate junk waste and tree waste months on current official pages (current pages list one combined heavy trash pickup in even months)",
   "Phone numbers for the individual Residential Drop-Off Centers",
   "Any fee for drop-off center use (none listed)",
   "How heavy trash is shifted for holidays other than Christmas and New Year's Day",
   "Fine amounts for setting out heavy trash early"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Houston: Heavy Trash Collection (Bulk & Tree Waste)",
    "https://houstontx.gov/solidwaste/heavytrash.html"
   ],
   [
    "City of Houston Solid Waste: November 2026 news release",
    "https://houstontx.gov/solidwaste/press-11022026.html"
   ],
   [
    "City of Houston: Residential Drop-Off Centers",
    "https://houstontx.gov/solidwaste/depository.html"
   ],
   [
    "City of Houston: Reuse Warehouse",
    "https://houstontx.gov/solidwaste/reuse.html"
   ],
   [
    "City of Houston: Environmental Service Centers",
    "https://houstontx.gov/solidwaste/esc.html"
   ],
   [
    "City of Houston Solid Waste: Holiday Schedule",
    "https://houstontx.gov/solidwaste/holiday.html"
   ],
   [
    "City of Houston Solid Waste Management home",
    "https://houstontx.gov/solidwaste/"
   ],
   [
    "Houston 311: FAQ",
    "https://houstontx.gov/311/faq.html"
   ],
   [
    "One Clean Houston: Better Enforcement",
    "https://houstontx.gov/onecleanhouston/better-enforcement.html"
   ]
  ]
 },
 {
  "key": "/bulk-trash/austin-tx/",
  "path": "/bulk-trash/austin-tx/",
  "state": "TX",
  "place": "Austin",
  "placeFull": "City of Austin",
  "kind": "bulk-trash",
  "checked": "2026-12-15",
  "provider": "Austin Resource Recovery (City of Austin)",
  "phone": "3-1-1 (512-974-2000)",
  "website": "https://austintexas.gov/bulk",
  "title": "Austin Bulk Pickup: On-Demand Appointments and Rules",
  "h1": "Austin Bulk Pickup",
  "lede": "Austin Resource Recovery picks up bulky items like furniture, appliances and carpet from homes with city trash and recycling service. Since January 2025 the old twice-a-year neighborhood schedule is gone: you book an on-demand bulk appointment instead, up to three a year.",
  "shortAnswer": "Austin bulk pickup is now on demand. Book through the Austin Recycles app, the city's My Schedule page or by calling 3-1-1 (512-974-2000), and select every item you plan to set out. Each home gets up to three bulk collections per calendar year. Put items at the curb by 5:30 AM on your appointment date, sorted into three piles: metal and rigid plastic, non-metal, and passenger car tires. Items set out without an appointment are not picked up.",
  "keyFacts": [
   [
    "How it works",
    "On-demand appointment; the fixed twice-a-year schedule ended in January 2025"
   ],
   [
    "How often",
    "Up to 3 bulk collections per home per calendar year"
   ],
   [
    "How to book",
    "Austin Recycles app, My Schedule online, or 3-1-1 (512-974-2000)"
   ],
   [
    "Set-out time",
    "At the curb by 5:30 AM on your appointment date"
   ],
   [
    "Sorting",
    "Three piles: metal and rigid plastics, non-metal items, passenger car tires"
   ],
   [
    "Clearance",
    "5 feet from carts, mailboxes, fences, meters, hydrants and parked cars"
   ],
   [
    "Cancel",
    "Not allowed after 4 PM on the business day before collection"
   ],
   [
    "Who qualifies",
    "Residential curbside customers in homes up to fourplexes, plus some Limited Districts"
   ]
  ],
  "steps": [
   "Check that your home gets Austin Resource Recovery curbside service (single-family homes up to fourplexes, and some Limited Districts).",
   "Book a bulk appointment in the Austin Recycles app, on the My Schedule page or by calling 3-1-1 (512-974-2000). Select every item you will set out.",
   "Watch for the confirmation email and the reminder email. To change the date, cancel and rebook the same way you booked, before 4 PM on the business day before.",
   "By 5:30 AM on your appointment date, set items at the curb in front of your house in three piles: metal and rigid plastics, non-metal items like carpet and lumber, and passenger car tires.",
   "Keep piles 5 feet from carts, mailboxes, fences, walls, water meters, phone boxes, fire hydrants and parked cars, and out from under low limbs and power lines.",
   "Do not bag or box anything, and do not use alleys, vacant lots or business frontage.",
   "If items are still there at 4 PM, report it to 3-1-1 after 4 PM that day and within 2 business days."
  ],
  "accepted": [
   "Furniture",
   "Appliances with doors removed",
   "Household carpet",
   "Doors",
   "Lawn mowers with gas and oil drained",
   "Nail-free lumber",
   "Pallets",
   "Rolled fencing",
   "Railroad ties cut in half",
   "Passenger car tires with rims removed (up to 8 per household)",
   "Electronics and rigid plastics (in the metal pile)"
  ],
  "notAccepted": [
   [
    "Brush and tree limbs",
    "Book a separate on-demand brush collection, or take it to Austin Water's Hornsby Bend plant (fee)"
   ],
   [
    "Household trash",
    "Your weekly trash cart"
   ],
   [
    "Cardboard boxes",
    "Your blue recycling cart"
   ],
   [
    "Hazardous materials (paint, chemicals, batteries)",
    "On-demand household hazardous waste collection, or the Recycle & Reuse Drop-off Center"
   ],
   [
    "Mirrors, sheet glass and tile",
    "A private hauler or landfill"
   ],
   [
    "Construction or remodeling debris and construction carpet",
    "A private hauler or landfill"
   ],
   [
    "Tires still on rims, truck and tractor tires",
    "A tire dealer or recycler; the Recycle & Reuse Drop-off Center takes tires for $6 each"
   ],
   [
    "Car bodies, motorcycles, trailers and boats",
    "A salvage yard or scrap metal recycler"
   ],
   [
    "Items in bags or boxes",
    "Treated as extra trash and may be charged extra trash fees"
   ]
  ],
  "fees": [
   [
    "On-demand bulk collection (up to 3 per year)",
    "No separate fee listed"
   ],
   [
    "Bags set out with bulk items",
    "May be charged extra trash fees"
   ],
   [
    "Recycle & Reuse Drop-off Center, Austin and Travis County residents",
    "Free"
   ],
   [
    "Tires at the Recycle & Reuse Drop-off Center",
    "$6.00 each"
   ],
   [
    "Drop-off Center, non-residents",
    "Charged under the Austin Resource Recovery fee schedule"
   ]
  ],
  "holidays": [
   [
    "New Year's Day",
    "Curbside collection shifts to the next day for that day and the rest of the week"
   ],
   [
    "Thanksgiving Day",
    "Curbside collection shifts to the next day for that day and the rest of the week"
   ],
   [
    "Christmas Day",
    "Curbside collection shifts to the next day for that day and the rest of the week"
   ]
  ],
  "dropoff": [
   {
    "name": "Recycle & Reuse Drop-off Center",
    "address": "2514 Business Center Dr, Austin, TX 78744",
    "hours": "By appointment only; book in the Austin Recycles app or online. Open days and hours are not listed on the city pages.",
    "note": "Free for Austin and Travis County residents except tires ($6 each). Takes household hazardous waste, electronics, appliances such as stoves, washers, dryers, water heaters and AC units, scrap metal, hard plastics, clean Styrofoam and plastic film. Does not take mattresses, toilets, brush, regular trash or business hazardous waste. A Reuse Store offers usable leftovers free. Questions: 3-1-1 or 512-974-4343."
   }
  ],
  "missed": "If your bulk items are still at the curb at 4 PM on your appointment day, contact Austin 3-1-1 (512-974-2000) or email Austin Resource Recovery after 4 PM that day and within 2 business days. Different trucks may take each pile at different times of day, so wait until 4 PM before reporting.",
  "report": "Report illegal dumping or other service problems to Austin 3-1-1 by phone (3-1-1 or 512-974-2000) or through the Austin 311 app or website.",
  "extra": [
   [
    "What changed in 2025",
    "Austin used to run bulk collection twice a year on a neighborhood schedule. Since January 2025 it is on demand: each home books its own date and can use up to three bulk collections per calendar year, with the count resetting each January. Brush, household hazardous waste and clothing pickups work the same way, each with its own three-per-year allowance."
   ],
   [
    "Three piles, three trucks",
    "Crews sort what they pick up. Metal and rigid plastic, including appliances, goes to recycling; passenger car tires go to a tire recycler; carpet, lumber and other non-metal items go to the landfill. Keeping the piles apart helps every part get picked up."
   ],
   [
    "Furniture reuse",
    "The city says bulk pickup has no reuse or recycling path for furniture today and asks residents to donate or rehome good furniture first. A city reuse warehouse funded by an EPA grant is planned to open in 2026."
   ]
  ],
  "faq": [
   [
    "Does Austin still do bulk pickup twice a year?",
    "No. Since January 2025 Austin bulk pickup is on demand. You book your own appointment and can use up to three bulk collections per calendar year."
   ],
   [
    "How do I schedule Austin bulk pickup?",
    "Use the Austin Recycles app, the My Schedule page on the city website, or call 3-1-1 (512-974-2000). Select every item you plan to set out."
   ],
   [
    "What time do bulk items need to be out in Austin?",
    "At the curb by 5:30 AM on your appointment date."
   ],
   [
    "Can I put bulk items out without an appointment?",
    "No. Items without an appointment are not picked up."
   ],
   [
    "Does Austin bulk pickup take brush or mattresses?",
    "Brush is not taken with bulk; book a separate brush collection. Furniture is accepted; the bulk page does not list mattresses either way, so check the What Do I Do With tool or ask 3-1-1."
   ],
   [
    "What if my bulk pickup was missed?",
    "If items are still out at 4 PM on your date, call 3-1-1 or email Austin Resource Recovery after 4 PM that day and within 2 business days."
   ],
   [
    "Where can I take items myself in Austin?",
    "The Recycle & Reuse Drop-off Center at 2514 Business Center Dr is free for Austin and Travis County residents, except $6 per tire. It is appointment only and does not take mattresses, toilets or brush."
   ]
  ],
  "notFound": [
   "Open days and hours of the Recycle & Reuse Drop-off Center (pages say appointment only)",
   "Proof of residency rules at the Drop-off Center",
   "A size or volume limit for a bulk set-out",
   "Whether mattresses are accepted at curbside bulk",
   "Holiday rules specific to on-demand bulk appointments",
   "A published Austin Resource Recovery email address"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Austin: Bulk Collection",
    "https://austintexas.gov/bulk"
   ],
   [
    "City of Austin: On-Demand Bulk, Brush and Household Hazardous Waste Collection",
    "https://www.austintexas.gov/resource-recovery/programs/demand-bulk-brush-and-household-hazardous-waste-collection"
   ],
   [
    "City of Austin: Residential Bulk Collection (older page)",
    "https://austintexas.gov/department/residential-bulk-collection"
   ],
   [
    "City of Austin: Recycle & Reuse Drop-off Center",
    "https://www.austintexas.gov/resource-recovery/locations/recycle-and-reuse-drop-center"
   ],
   [
    "City of Austin: Drop-off Center fees and appointments",
    "https://www.austintexas.gov/DropOff"
   ],
   [
    "City of Austin: Schedule a drop off at the Recycle and Reuse Drop-off Center",
    "https://www.austintexas.gov/services/schedule-drop-recycle-reuse-drop-center"
   ],
   [
    "Austin Resource Recovery: Residential Services",
    "https://www.austintexas.gov/resource-recovery/programs/residential-services"
   ]
  ]
 },
 {
  "key": "/trash-pickup/arlington-tx/",
  "path": "/trash-pickup/arlington-tx/",
  "state": "TX",
  "place": "Arlington",
  "placeFull": "City of Arlington, Texas",
  "kind": "trash-pickup",
  "checked": "2026-12-15",
  "provider": "City of Arlington Garbage & Recycling, collected under contract by Republic Services",
  "phone": "(817) 317-2000",
  "website": "https://www.arlingtontx.gov/City-Services/Garbage-Recycling",
  "title": "Arlington TX Trash Pickup: Days, Carts and Bulk Rules",
  "h1": "Arlington, TX Trash Pickup",
  "lede": "Arlington homes get trash, recycling, yard waste and bulky items picked up on one day each week by Republic Services, the city's contractor. Trash goes in a city cart, and anything too big for the cart has weekly limits or goes to the Arlington Landfill.",
  "shortAnswer": "In Arlington, TX, everything is collected once a week on the same day: your trash cart, your recycling cart, bundled brush and bagged leaves, and up to 2 cubic yards of bulky items. Put carts out after 7 PM the night before and by 7 AM on pickup day. Look up your day by address on the city's pickup days page, and call Republic Services at (817) 317-2000 for a missed pickup.",
  "keyFacts": [
   [
    "Pickup day",
    "One day a week for trash, recycling, yard waste and bulky items; find yours by address on the city pickup days page"
   ],
   [
    "Set-out time",
    "After 7 PM the night before, and by 7 AM on collection day"
   ],
   [
    "Trash cart",
    "95-gallon cart by default; a 65-gallon cart can be requested for the same bill"
   ],
   [
    "Bulky items",
    "Up to 2 cubic yards a week, about the size of a washer and dryer"
   ],
   [
    "Brush and leaves",
    "Up to 2 cubic yards a week of bundled brush or bagged leaves, about twelve 30-gallon bags"
   ],
   [
    "Monthly residential rate",
    "$20.98 per month, per the city rates page"
   ],
   [
    "Missed pickup",
    "Call Republic Services at (817) 317-2000"
   ],
   [
    "Free landfill visits",
    "3 free drop-offs a year at the Arlington Landfill for eligible homeowners"
   ]
  ],
  "schedule": {
   "intro": "Arlington collects trash, recycling, yard waste and bulky items on the same weekday for each home. When a holiday stops collection, routes slide one day later for the rest of that week, with Friday routes moving to Saturday. These are the 2026 changes the city announced.",
   "headers": [
    "Holiday (2026)",
    "What happens to pickup"
   ],
   "rows": [
    [
     "New Year's Day, Thu Jan 1",
     "No collection. Thursday routes moved to Fri Jan 2, Friday routes to Sat Jan 3"
    ],
    [
     "Memorial Day, Mon May 25",
     "No change, collected as normal"
    ],
    [
     "Independence Day (city offices closed Fri Jul 3)",
     "City said pickups ran as normal; Saturday Jul 4 itself is listed as a no-pickup holiday"
    ],
    [
     "Labor Day, Mon Sep 7",
     "No collection. Every route shifted one day later (Monday to Tuesday through Friday to Saturday)"
    ],
    [
     "Thanksgiving, Thu Nov 26",
     "No collection. Thursday routes moved to Fri Nov 27, Friday routes to Sat Nov 28"
    ]
   ]
  },
  "steps": [
   "Look up your collection day by entering your address on the City of Arlington pickup days page.",
   "Bag household trash and put it inside your city trash cart with the lid fully closed. Bags left beside the cart may not be picked up.",
   "Roll the trash and recycling carts out after 7 PM the night before and by 7 AM on pickup day, wheels against the curb or alley edge.",
   "Leave at least 3 feet between carts and anything else, and keep 15 feet of clear space above them.",
   "Set out bundled brush, bagged leaves and up to 2 cubic yards of bulky items the same morning.",
   "Bring carts back in after pickup and store them out of public view.",
   "If your street was missed, call Republic Services at (817) 317-2000."
  ],
  "accepted": [
   "Bagged household trash, inside the trash cart",
   "Recyclables loose in the recycling cart (rinsed, not bagged)",
   "Furniture, mattresses, recliners and other bulky household items, up to 2 cubic yards a week",
   "Brush cut to 4-foot lengths, bundled, limbs up to 6 inches thick and bundles up to 50 lb",
   "Bagged leaves, within the 2 cubic yard weekly yard waste limit",
   "Fence panels cut in half and bundled to 50 lb or less",
   "Carpet cut to 4-foot lengths, rolled or bundled under 50 lb"
  ],
  "notAccepted": [
   [
    "Paint, motor oil, pesticides and other household chemicals",
    "City of Fort Worth Environmental Collection Center, 6400 Bridge Street (free for Arlington residents)"
   ],
   [
    "Dirt, rock, concrete, bricks and construction debris",
    "Arlington Landfill, 800 Mosier Valley Road"
   ],
   [
    "Tires, boat and car parts",
    "Arlington Landfill (tire fees apply, limit 4 per visit)"
   ],
   [
    "Grass clippings",
    "Arlington Landfill, where grass and leaves can be dropped free if de-bagged on site"
   ],
   [
    "Plastic grocery bags and pizza boxes in recycling",
    "Grocery store bag return for plastic bags; put pizza boxes in trash"
   ],
   [
    "More than 2 cubic yards of bulky items or brush in one week",
    "Republic Services paid pickup at (817) 317-2000, or a landfill trip"
   ],
   [
    "Food, textiles and hazardous items in the recycling cart",
    "Trash cart for food; Environmental Collection Center for hazardous items"
   ]
  ],
  "fees": [
   [
    "Residential garbage service",
    "$20.98 per month"
   ],
   [
    "Extra trash cart",
    "$6.94 per month (up to 2 extra carts)"
   ],
   [
    "Extra recycling cart",
    "$3.32 per month"
   ],
   [
    "Lost or customer-damaged cart",
    "$73.60"
   ],
   [
    "Extra bulky waste or brush pickup under 5 cubic yards",
    "$20.86 per cubic yard (bagged leaves $8.94 per cubic yard)"
   ],
   [
    "Bulky waste, brush or leaves over 5 cubic yards",
    "$178.77 per hour; over 15 cubic yards needs a roll-off container"
   ],
   [
    "Landfill load, car or pickup under 8 ft (residents)",
    "$21.00 per load"
   ],
   [
    "Landfill tires (residents)",
    "$6.00 each without rims, $11.00 with rims, limit 4"
   ]
  ],
  "holidays": [
   [
    "New Year's Day 2026 (Thu Jan 1)",
    "No pickup; Thursday and Friday routes shifted one day"
   ],
   [
    "Memorial Day 2026 (Mon May 25)",
    "Normal pickup"
   ],
   [
    "Labor Day 2026 (Mon Sep 7)",
    "No pickup; all routes shifted one day later that week"
   ],
   [
    "Thanksgiving 2026 (Thu Nov 26)",
    "No pickup; Thursday and Friday routes shifted one day"
   ],
   [
    "General rule",
    "City lists New Year's Day, Fourth of July, Labor Day, Thanksgiving and Christmas as no-pickup days"
   ]
  ],
  "dropoff": [
   {
    "name": "Arlington Landfill",
    "address": "800 Mosier Valley Road, Arlington, TX 76040",
    "hours": "Monday to Saturday 7:00 AM – 4:30 PM (per 2026 city news releases)",
    "note": "Eligible Arlington homeowners on a city water account get 3 free drop-offs a year by showing a Texas driver license or ID that matches the water account. Grass and leaves are free if de-bagged on site. Landfill line: (817) 354-2300."
   },
   {
    "name": "City of Fort Worth Environmental Collection Center",
    "address": "6400 Bridge Street, Fort Worth, TX",
    "hours": "Thursday and Friday 11:00 AM – 7:00 PM; Saturday 9:00 AM – 3:00 PM",
    "note": "Free household hazardous waste drop-off for Arlington residents: paint, motor oil, pesticides and similar items. Arlington's hazardous waste line is (817) 392-1234."
   }
  ],
  "missed": "If your trash or recycling was not picked up, call Republic Services at (817) 317-2000 (Monday to Friday 7:30 AM – 5 PM, Saturday 8 AM – 2 PM). Check first whether a holiday shifted your day. You can also file a request through the Ask Arlington app.",
  "report": "Report littered areas or illegal dumping to the Arlington Action Center at (817) 459-6777, through the Ask Arlington app, or with the Report an Issue form on the city website. Call 911 if dumping is in progress and dangerous.",
  "extra": [
   [
    "How the one-day schedule works",
    "Since the 2024 move to trash carts, Arlington picks up trash, recycling, yard waste and bulky items on a single weekday, the day that used to be your recycling day. Holiday weeks can push it back one day. Carts must be stored out of public view between pickups."
   ],
   [
    "Choosing a cart size",
    "Every home starts with a 95-gallon trash cart, about ten kitchen bags. A smaller 65-gallon cart can be requested through the Ask Arlington app, and the monthly bill is the same for either size. Up to two extra trash carts can be added for a monthly fee."
   ],
   [
    "Free landfill drop-offs",
    "Eligible homeowners get three free landfill visits a year for bulky items such as carpet, appliances, tree limbs, tires and fence panels. No printed coupon is needed; bring a Texas driver license or ID that matches your water account. Landlords, contractors and apartment renters pay regular fees."
   ],
   [
    "Christmas tree recycling",
    "From Dec 26, 2026 to Jan 14, 2027, residents can drop undecorated trees free at the Arlington Landfill or Calloway's Nursery, 4940 S. Cooper St. Trees put at the curb are collected as trash, and trees over 6 feet must be cut in half."
   ]
  ],
  "faq": [
   [
    "What day is trash pickup in Arlington, TX?",
    "It depends on your address. Enter it on the city's pickup days page. Trash, recycling, yard waste and bulky items all go out on the same weekday."
   ],
   [
    "What time should I put my trash cart out in Arlington?",
    "No earlier than 7 PM the night before and no later than 7 AM on pickup day."
   ],
   [
    "How much bulk trash can I put out each week?",
    "Up to 2 cubic yards of bulky items a week, about the size of a washer and dryer, plus up to 2 cubic yards of bundled brush or bagged leaves."
   ],
   [
    "Who do I call for a missed trash pickup in Arlington?",
    "Republic Services, the city's contractor, at (817) 317-2000."
   ],
   [
    "Is Arlington trash pickup delayed on holidays?",
    "On holidays such as New Year's Day, Labor Day and Thanksgiving, routes on and after the holiday shift one day later that week. Memorial Day 2026 had no change."
   ],
   [
    "Can I get a smaller trash cart?",
    "Yes. Request a 65-gallon cart through the Ask Arlington app. The monthly rate is the same for 65 and 95 gallons."
   ],
   [
    "Where can I dump trash for free in Arlington?",
    "Eligible homeowners get three free visits a year to the Arlington Landfill, 800 Mosier Valley Road, by showing an ID that matches their city water account."
   ]
  ],
  "notFound": [
   "A current published route-by-weekday table (the city uses an address lookup instead)",
   "A 2026 Christmas Day collection notice",
   "The current Residential Curbside Collections page text could not be read; cart and limit rules come from the city's 2024 cart rollout guide",
   "Older city curbside page says 1 cubic yard per day and a phone call for large appliances; the 2024 guide says 2 cubic yards per week",
   "Landfill hours differ: city Garbage & Recycling page lists Mon–Fri 8 AM–5 PM, 2026 news releases list Mon–Sat 7 AM–4:30 PM; one release gives (817) 354-2305 instead of (817) 354-2300",
   "Rates page date not shown; the 2024 guide listed an extra cart at $6.89"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Arlington: Garbage & Recycling",
    "https://www.arlingtontx.gov/City-Services/Garbage-Recycling"
   ],
   [
    "City of Arlington: Your Guide to the Trash Cart Rollout",
    "https://www.arlingtontx.gov/News-Articles/2024/January/Your-Guide-to-the-Trash-Cart-Rollout-that-Begins-in-February"
   ],
   [
    "City of Arlington: Curbside Collection",
    "https://arlingtontx.gov/city_hall/departments/garbage_recycling/garbage_disposal/curbside_collection"
   ],
   [
    "City of Arlington: Pickup Days",
    "https://arlingtontx.gov/city_hall/departments/garbage_recycling/garbage_disposal/pickup_days"
   ],
   [
    "City of Arlington: Curbside Recycling Basics",
    "https://arlingtontx.gov/city_hall/departments/garbage_recycling/recycling_information/curbside_recycling/basics"
   ],
   [
    "City of Arlington: Garbage & Recycling Rates & Fees",
    "https://www.arlingtontx.gov/City-Services/Garbage-Recycling/Garbage-Recycling-Info/Garbage-Recycling-Rates-Fees"
   ],
   [
    "City of Arlington: 3 Free Landfill Drop-Offs Per Year",
    "https://www.arlingtontx.gov/News-Articles/2026/June/Arlington-Residents-Get-3-Free-Landfill-Drop-Offs-Per-Year"
   ],
   [
    "City of Arlington: 2026 New Year's Day Service Schedules",
    "https://www.arlingtontx.gov/News-Articles/2025/December/2026-New-Years-Day-Closings-and-Service-Schedules-in-Arlington"
   ],
   [
    "City of Arlington: 2026 Memorial Day Service Schedules",
    "https://www.arlingtontx.gov/News-Articles/2026/May/2026-Memorial-Day-Closings-and-City-Service-Schedules-in-Arlington"
   ],
   [
    "City of Arlington: 2026 Independence Day Service Schedules",
    "https://www.arlingtontx.gov/News-Articles/2026/June/2026-Independence-Day-Closings-and-Service-Schedules-in-Arlington"
   ],
   [
    "City of Arlington: 2026 Labor Day Service Schedules",
    "https://www.arlingtontx.gov/News-Articles/2026/September/2026-Labor-Day-Closings-and-Service-Schedules-in-Arlington"
   ],
   [
    "City of Arlington: 2026 Thanksgiving Service Schedules",
    "https://www.arlingtontx.gov/News-Articles/2026/November/2026-Thanksgiving-Closings-and-Service-Schedules-in-Arlington"
   ],
   [
    "City of Arlington: Christmas Tree Recycling 2026–2027",
    "https://www.arlingtontx.gov/News-Articles/2026/December/Christmas-Tree-Recycling-Available-Dec.-26-2026-to-Jan.-14-2027"
   ]
  ]
 },
 {
  "key": "/trash-pickup/plano-tx/",
  "path": "/trash-pickup/plano-tx/",
  "state": "TX",
  "place": "Plano",
  "placeFull": "City of Plano, Texas",
  "kind": "trash-pickup",
  "checked": "2026-12-15",
  "provider": "City of Plano Environmental Waste Services",
  "phone": "(972) 769-4150",
  "website": "https://www.plano.gov/residential-collection-schedules",
  "title": "Plano Trash Pickup Schedule: Trash, Recycling, Bulk",
  "h1": "Plano Trash Pickup Schedule",
  "lede": "Plano Environmental Waste Services picks up trash and yard trimmings every week, recycling every other week, and bulky waste once a month. Each service has its own day, so the city publishes separate calendars and an address map.",
  "shortAnswer": "Plano trash and yard trimmings are collected weekly on the same day. Recycling runs every other week on an alternating Orange Week or Purple Week calendar, and bulky waste comes once a month on its own scheduled day. Have carts and piles out by 7 AM. Find your days by typing your address into the city's interactive collection map, or call Environmental Waste Services at (972) 769-4150.",
  "keyFacts": [
   [
    "Trash",
    "Weekly, Monday to Thursday routes"
   ],
   [
    "Yard trimmings",
    "Weekly, on the same day as trash"
   ],
   [
    "Recycling",
    "Every other week (Orange Week or Purple Week calendar)"
   ],
   [
    "Bulky waste",
    "Once a month on your scheduled day; pile up to 6 ft x 4 ft x 4 ft"
   ],
   [
    "Set-out time",
    "By 7 AM on collection day; bulky items no more than 5 days early"
   ],
   [
    "Holidays",
    "Pickups on or after a city holiday slide one day later in the same week"
   ],
   [
    "Find your day",
    "Interactive collection map on plano.gov, or (972) 769-4150"
   ],
   [
    "Cart rates",
    "$26.60 a month for the standard 95-gallon cart from Oct 1, 2026"
   ]
  ],
  "schedule": {
   "intro": "Plano runs three separate schedules. Use the city's interactive map or the yearly PDF calendars (2026 and 2027 are posted) to see your exact dates. When a city-observed holiday falls on or before your day, that week's pickups move forward one day.",
   "headers": [
    "Service",
    "How often",
    "Notes"
   ],
   "rows": [
    [
     "Trash (cart)",
     "Weekly",
     "Routes run Monday to Thursday; cart out by 7 AM"
    ],
    [
     "Yard trimmings",
     "Weekly, same day as trash",
     "Paper lawn bags up to 50 lb; brush piles up to 6 x 4 x 4 ft"
    ],
    [
     "Recycling (cart)",
     "Every other week",
     "Orange Week or Purple Week calendar, by address"
    ],
    [
     "Bulky waste",
     "Monthly on a scheduled day",
     "Blue, Gold, Green or Red week by map zone; pile up to 6 x 4 x 4 ft"
    ],
    [
     "Special paid collection",
     "By phone appointment",
     "$10 per cubic yard, $20 minimum; $25 fee for Freon items"
    ]
   ]
  },
  "steps": [
   "Type your address into Plano's interactive collection map to see your trash, recycling and bulky waste dates.",
   "Sign up for collection reminders on the city's Collection Reminder page if you want alerts.",
   "Put your cart at the collection point by 7 AM, wheels toward the garage and lid opening toward the alley or street.",
   "Keep carts at least 2 feet from fences, gas meters, mailboxes, parked cars and yard waste.",
   "Set out yard trimmings by 7 AM on trash day, in paper lawn bags or neat brush piles, 2 feet from carts.",
   "For bulky waste, set items out no earlier than 5 days before and by 7 AM on your bulky day, within 6 feet of the curb or alley.",
   "Call (972) 769-4150 to book a special paid pickup for oversized piles, off-schedule items or anything with Freon."
  ],
  "accepted": [
   "Household trash inside the city cart",
   "Paper, aluminum and steel cans, glass containers and #1, #2 and #5 plastics in the recycling cart",
   "Grass, leaves and plant material in paper lawn bags up to 50 lb",
   "Brush piles up to 6 ft long, 4 ft wide and 4 ft high, plus trunk pieces up to 50 lb each",
   "Furniture, mattresses and box springs, bicycles and toys on bulky day",
   "Stoves, washers, dryers, water heaters and microwaves on bulky day",
   "Carpet in sections up to 50 lb and wood or fence sections up to 6 x 4 ft"
  ],
  "notAccepted": [
   [
    "Refrigerators, freezers and AC units",
    "Special paid collection at (972) 769-4150 ($25 Freon fee)"
   ],
   [
    "Brush or yard trimmings on bulky day",
    "Weekly yard trimmings collection or special paid collection"
   ],
   [
    "Paint, oil, pesticides and solvents",
    "Plano household chemical collection, scheduled at (972) 769-4150"
   ],
   [
    "Bricks, rock, concrete, dirt and sod",
    "Not collected by the city; see NTMWD's acceptable waste drop-off guide"
   ],
   [
    "Roofing, shingles and contractor waste",
    "Contractor or permitted hauler to the 121 Regional Disposal Facility"
   ],
   [
    "Tires and vehicle parts",
    "NTMWD transfer stations accept up to 4 whole passenger tires"
   ],
   [
    "Plastic bags, Styrofoam, batteries and textiles in recycling",
    "Trash cart, or store drop-off and community recycling events"
   ]
  ],
  "fees": [
   [
    "68-gallon trash-only cart",
    "$18.32 a month; $19.04 from Oct 1, 2026"
   ],
   [
    "95-gallon standard trash and recycling service",
    "$25.60 a month; $26.60 from Oct 1, 2026"
   ],
   [
    "Extra 95-gallon trash cart",
    "$21.33 a month; $22.16 from Oct 1, 2026"
   ],
   [
    "Extra cart delivery or cart size change",
    "$15 one-time fee"
   ],
   [
    "Special paid collection",
    "$10 per cubic yard, $20 minimum"
   ],
   [
    "Items containing Freon",
    "$25 environmental fee"
   ],
   [
    "Transfer station drop-off",
    "Free twice per monthly billing cycle for Plano residents; extra loads charged"
   ]
  ],
  "holidays": [
   [
    "Any city-observed holiday",
    "Collections on or after the holiday slide forward one day within the same week"
   ],
   [
    "Dates",
    "Listed on the 2026 and 2027 collection calendars on plano.gov"
   ]
  ],
  "dropoff": [
   {
    "name": "Custer Transfer Station",
    "address": "9901 Custer Road, Plano, TX 75025",
    "hours": "Monday to Saturday 8:00 AM – 4:30 PM",
    "note": "Phone (972) 727-6341. Takes brush and untreated wood; does not take metal appliances. Plano residents get 2 free drop-offs per billing cycle with a utility bill and matching Texas license."
   },
   {
    "name": "Parkway Transfer Station",
    "address": "4030 W. Plano Parkway, Plano, TX 75093",
    "hours": "Monday to Saturday 8:00 AM – 4:30 PM",
    "note": "Phone (972) 596-8709. Behind the animal shelter. Takes metal appliances; no brush."
   },
   {
    "name": "Lookout Transfer Station",
    "address": "1601 E. Lookout Dr., Richardson, TX 75082",
    "hours": "Monday to Saturday 8:00 AM – 4:30 PM",
    "note": "Phone (972) 234-3247. Takes metal appliances; no brush."
   }
  ],
  "missed": "If your cart and your neighbors' carts were all missed, leave yours out because crews are running late. If only yours was missed and there is no tag explaining why, call Environmental Waste Services at (972) 769-4150, email EWS customer service, or submit a concern at plano.gov/fixit.",
  "report": "Report illegal dumping or other trash problems through Plano's Submit a Concern page (plano.gov/fixit) or call the city at (972) 941-7000. Call 911 for dumping in progress that is a danger.",
  "extra": [
   [
    "Bulk and volume trash pickup",
    "Plano's bulky waste crews come once a month on a date set by your map zone. Piles must stay within 6 x 4 x 4 feet, sit within 6 feet of the curb or alley and 2 feet from carts, fences and meters, and stay clear of low wires and branches. Label anything that might not look like trash. Bigger piles, items set out on the wrong day and Freon appliances need a special paid collection."
   ],
   [
    "Yard trimmings every week",
    "Yard waste goes out on trash day. Use paper lawn bags (not taped shut) for grass and leaves, and keep stumps apart from smaller brush. Big loads may take several weeks to clear; a special paid pickup removes everything at once."
   ],
   [
    "Recycling right",
    "Recycling is collected every other week, so check whether you are on the Orange or Purple calendar. Keep plastic bags, Styrofoam, batteries, textiles, wire hangers and aerosol cans out of the cart."
   ]
  ],
  "faq": [
   [
    "What day is trash pickup in Plano?",
    "It depends on your address. Trash routes run Monday to Thursday. Type your address into the city's interactive collection map to see your day."
   ],
   [
    "Is Plano recycling every week?",
    "No. Recycling is every other week, on an Orange Week or Purple Week calendar."
   ],
   [
    "When is bulk trash pickup in Plano?",
    "Once a month on your scheduled bulky waste day. Put items out no more than 5 days early and by 7 AM."
   ],
   [
    "How big can my Plano bulky pile be?",
    "No larger than 6 feet long, 4 feet wide and 4 feet high. Larger piles need a special paid collection."
   ],
   [
    "Does Plano pick up trash on holidays?",
    "Pickups that fall on or after a city-observed holiday slide one day later in the same week."
   ],
   [
    "How do I get rid of a refrigerator in Plano?",
    "Book a special paid collection at (972) 769-4150. There is a $25 Freon fee on top of the $10 per cubic yard rate."
   ],
   [
    "Where can Plano residents dump trash?",
    "At the Custer, Parkway or Lookout transfer stations, free twice per billing cycle with a city utility bill and matching Texas license."
   ]
  ],
  "notFound": [
   "A list of which holidays Plano observes, with 2026–2027 dates (the PDF calendars could not be read in full)",
   "Recycling cart accepted list on the Inside the Cart page could not be read; list taken from the 2027 recycling calendar",
   "Transfer station fees for extra loads",
   "Bulky waste special paid collection page gives no prices; the $10 per cubic yard rate is from the yard trimmings page"
  ],
  "blocking": [],
  "sources": [
   [
    "City of Plano: Residential Collection Schedules",
    "https://www.plano.gov/residential-collection-schedules"
   ],
   [
    "City of Plano: Collection Schedules (calendars)",
    "https://www.plano.gov/630/Collection-Schedules"
   ],
   [
    "City of Plano: Residential Trash",
    "https://www.plano.gov/789/Residential-Trash"
   ],
   [
    "City of Plano: Collection and Cart Information",
    "https://www.plano.gov/878/Collection-Cart-Information"
   ],
   [
    "City of Plano: Bulky Waste Collection",
    "https://www.plano.gov/bulky-waste-collection"
   ],
   [
    "City of Plano: Bulky Waste Accepted Items",
    "https://www.plano.gov/895/Bulky-Waste-Accepted-Items"
   ],
   [
    "City of Plano: Yard Trimmings",
    "https://www.plano.gov/1007/Yard-Trimmings"
   ],
   [
    "City of Plano: Do-It-Yourself Disposal",
    "https://www.plano.gov/879/Do-It-Yourself-Disposal"
   ],
   [
    "City of Plano: 2027 Recycling Collection Calendar (PDF)",
    "https://content.civicplus.com/api/assets/tx-plano/336aaba1-5a1f-4449-a590-24383fd60625?cache=1800"
   ],
   [
    "City of Plano: 2027 Trash & Yard Trimming Calendar (PDF)",
    "https://content.civicplus.com/api/assets/tx-plano/0822a6d9-8bf9-4c2c-b4fa-75ff9d77d7d9?cache=1800"
   ],
   [
    "City of Plano: 2027 Bulky Waste Calendar (PDF)",
    "https://content.civicplus.com/api/assets/tx-plano/7ff7a017-8945-48a5-9ebc-96744093c8e1?cache=1800"
   ]
  ]
 },
 {
  "key": "/trash-pickup/el-paso-tx/",
  "path": "/trash-pickup/el-paso-tx/",
  "state": "TX",
  "place": "El Paso",
  "placeFull": "City of El Paso, Texas",
  "kind": "trash-pickup",
  "checked": "2026-12-15",
  "provider": "City of El Paso Environmental Services Department",
  "phone": "(915) 212-6000",
  "website": "https://www.elpasotexas.gov/environmental-services",
  "title": "El Paso Trash Pickup: Days, Bins, Bulky and Stations",
  "h1": "El Paso Trash Pickup",
  "lede": "El Paso Environmental Services collects household trash in gray bins and recycling in blue bins. Recycling comes every other week on your regular trash day, bulky items are picked up for a fee by appointment, and five Citizen Collection Stations take what does not fit the bins.",
  "shortAnswer": "El Paso trash pickup runs on a set weekday for each address; look yours up with the city's Collection Day tool. Your gray trash bin goes out on that day, and your blue recycling bin goes out every other week on the same day. Bulky items are picked up by appointment for $35 for up to 5 cubic yards. Residents can also drop trash and bulky items at five Citizen Collection Stations, Tuesday to Saturday 8 AM to 4 PM. Report problems to 311.",
  "keyFacts": [
   [
    "Find your day",
    "Collection Day lookup on the city's Environmental Services site"
   ],
   [
    "Trash bin",
    "Gray bin, collected on your regular collection day"
   ],
   [
    "Recycling bin",
    "Blue bin, every other week on your regular collection day"
   ],
   [
    "Bin spacing",
    "5 feet between bins and other objects"
   ],
   [
    "Bulky item pickup",
    "By appointment at (915) 212-6000; $35 up to 5 cubic yards, $7 each extra yard, plus tax"
   ],
   [
    "Citizen Collection Stations",
    "5 sites, Tuesday to Saturday 8 AM – 4 PM, residents only"
   ],
   [
    "Station limits",
    "4 visits a month; single-axle trailers up to 8 ft"
   ],
   [
    "Problems",
    "Call 3-1-1 or report online at elpasotexas.gov/311"
   ]
  ],
  "schedule": {
   "intro": "Each El Paso home has one collection day. The gray trash bin is picked up on that day and the blue recycling bin every other week on the same day. Bulky items are by appointment only. Holiday weeks can cancel pickups and add a Saturday make-up for gray bins only.",
   "headers": [
    "Service",
    "When",
    "Notes"
   ],
   "rows": [
    [
     "Gray bin (trash)",
     "Your regular collection day",
     "Find it with the Collection Day lookup"
    ],
    [
     "Blue bin (recycling)",
     "Every other week, same day as trash",
     "Loose, rinsed recyclables only; call if not picked up by 3 PM"
    ],
    [
     "Bulky items",
     "By appointment, Monday to Friday",
     "Call (915) 212-6000; items at the curb by 6 AM on the scheduled day"
    ],
    [
     "Citizen Collection Stations",
     "Tuesday to Saturday, 8 AM – 4 PM",
     "Trash, recyclables, bulky items and household hazardous waste"
    ],
    [
     "New Year 2026 holiday",
     "No collection Thu Jan 1 or Fri Jan 2",
     "Gray bin make-up Sat Jan 3; blue bins wait for the next recycling day"
    ]
   ]
  },
  "steps": [
   "Look up your collection day with the city's Collection Day tool on the Environmental Services page.",
   "Put the gray trash bin at the curb on your collection day, facing the right way, with the blue bin beside it on recycling weeks.",
   "Leave 5 feet between each bin and mailboxes, cars, walls, meters and other objects.",
   "Keep recyclables loose and rinsed; no bags, glass, food or yard waste in the blue bin.",
   "For furniture, appliances or brush, call (915) 212-6000 to book a bulky pickup and have items at the curb by 6 AM on that day.",
   "Or take the load to a Citizen Collection Station with your water bill and an ID that matches its address.",
   "Report a missed pickup or other problem through 311."
  ],
  "accepted": [
   "Household trash in the gray bin",
   "Paper, cardboard, #1 and #2 plastics and aluminum and tin cans loose in the blue bin",
   "Furniture, mattresses, box springs, carpet, doors, lumber and pallets (bulky pickup)",
   "Empty appliances and barbecues with fuel and charcoal removed (bulky pickup)",
   "Brush, branches and tree trunks (bulky pickup)",
   "Lawnmowers with fuel and oil removed (bulky pickup)"
  ],
  "notAccepted": [
   [
    "Glass, plastic bags, Styrofoam and pizza boxes in the blue bin",
    "Gray trash bin, or a Citizen Collection Station for recyclables"
   ],
   [
    "Electronics and cords",
    "Citizen Collection Station"
   ],
   [
    "Tires and hazardous materials",
    "Citizen Collection Station for household hazardous waste (paint and motor oil up to 5 gallons a month)"
   ],
   [
    "Dirt, rocks and concrete",
    "Greater El Paso Landfill, 2600 Darrington Rd"
   ],
   [
    "Construction and demolition waste",
    "Not taken at stations; use the landfill or a permitted hauler"
   ],
   [
    "Cars, motorcycles, trailers, boats and other titled items",
    "Private salvage or hauler"
   ],
   [
    "Compressed gas or air cylinders",
    "Not collected by the city; ask the supplier"
   ]
  ],
  "fees": [
   [
    "Bulky item pickup, up to 5 cubic yards",
    "$35.00 plus tax"
   ],
   [
    "Each extra cubic yard over 5",
    "$7.00 plus tax"
   ],
   [
    "Dead animal removal (pet)",
    "$40.00 plus tax, added to the water bill"
   ],
   [
    "Citizen Collection Station visit (residents)",
    "No fee listed, 4 visits a month"
   ],
   [
    "Senior or disabled discount",
    "Discount on the monthly solid waste fee for qualifying account holders"
   ]
  ],
  "holidays": [
   [
    "New Year's 2026 (Thu Jan 1 – Fri Jan 2)",
    "No gray or blue bin pickup; gray bin make-up Sat Jan 3"
   ],
   [
    "Citizen Collection Station closures",
    "New Year's Day, July 4th, Thanksgiving Thursday through Sunday, Christmas Day and New Year's Eve"
   ]
  ],
  "dropoff": [
   {
    "name": "Central Citizen Collection Station",
    "address": "2492 Harrison Ave, El Paso, TX 79930",
    "hours": "Tuesday to Saturday 8:00 AM – 4:00 PM",
    "note": "El Paso residents only. Bring a current water bill and an ID with the same address. Up to 4 visits a month."
   },
   {
    "name": "Eastside Citizen Collection Station",
    "address": "3500-3516 Confederate Dr, El Paso, TX 79936",
    "hours": "Tuesday to Saturday 8:00 AM – 4:00 PM",
    "note": "Residents only, water bill and matching ID. No construction debris."
   },
   {
    "name": "Westside Citizen Collection Station",
    "address": "121 Atlantic Rd, El Paso, TX 79922",
    "hours": "Tuesday to Saturday 8:00 AM – 4:00 PM",
    "note": "Residents only, water bill and matching ID. Single-axle trailers up to 8 ft."
   },
   {
    "name": "Mission Valley Citizen Collection Station",
    "address": "1034 Pendale Rd, El Paso, TX 79907",
    "hours": "Tuesday to Saturday 8:00 AM – 4:00 PM",
    "note": "Residents only, water bill and matching ID. Takes household hazardous waste."
   },
   {
    "name": "Northeast Citizen Collection Station",
    "address": "9171 Stahala Dr, El Paso, TX 79924",
    "hours": "Tuesday to Saturday 8:00 AM – 4:00 PM",
    "note": "Address from the city's collection stations page; a December 2025 city release lists 4501 Hondo Pass instead. Call (915) 212-6000 to confirm."
   },
   {
    "name": "Greater El Paso Landfill",
    "address": "2600 Darrington Rd, El Paso, TX",
    "hours": "Monday to Saturday 7:00 AM – 4:00 PM; Sunday closed",
    "note": "Haulers need a city permit. Takes bulky items under landfill rules."
   }
  ],
  "missed": "If your blue recycling bin was not picked up by 3 PM on your collection day, call Environmental Services at (915) 212-6000. For a missed gray bin or other problem, call 3-1-1 or use Report a Problem at elpasotexas.gov/311.",
  "report": "Report illegal dumping and other trash problems to 311 by phone or online at elpasotexas.gov/311. Report crimes in progress to the El Paso Police Department, or 911 in an emergency.",
  "extra": [
   [
    "Citizen Collection Stations",
    "Five city stations take household trash, recyclables, bulky items and household hazardous waste from El Paso residents. Show a current water bill and an ID with the same address. Limits are four visits a month, 5 gallons of paint and motor oil combined each month, and single-axle trailers no longer than 8 feet. Stations may close in high wind, rain or snow, so call ahead in bad weather."
   ],
   [
    "Booking a bulky pickup",
    "Bulky pickup is a paid appointment, booked by phone at (915) 212-6000 between 7 AM and 2 PM on weekdays. Put items in front of your home by 6 AM, off the sidewalk and street, and 5 feet from bins, meters, walls and parked cars."
   ],
   [
    "Sidedoor service and senior discount",
    "Residents who live alone and hold the water account can apply for sidedoor collection. Account holders 65 or older or certified 100 percent disabled can apply for a discount on the monthly solid waste fee. The two programs cannot be combined."
   ],
   [
    "Holiday tree and grease recycling",
    "After Christmas, live trees without decorations and used turkey grease or cooking oil can be dropped free at any Citizen Collection Station, with no water bill needed."
   ]
  ],
  "faq": [
   [
    "What day is trash pickup in El Paso?",
    "It depends on your address. Use the Collection Day lookup on the city's Environmental Services page."
   ],
   [
    "Is El Paso recycling every week?",
    "No. The blue bin is collected every other week, on the same day as your gray trash bin."
   ],
   [
    "How do I schedule bulky trash pickup in El Paso?",
    "Call Environmental Services at (915) 212-6000, weekdays 7 AM to 2 PM. It costs $35 plus tax for up to 5 cubic yards and $7 for each extra yard."
   ],
   [
    "What are the Citizen Collection Station hours?",
    "Tuesday to Saturday, 8 AM to 4 PM. They close on major holidays and may close in bad weather."
   ],
   [
    "What do I need to use a Citizen Collection Station?",
    "A current El Paso water bill and a valid ID with an address that matches the bill. Businesses and contractors cannot use them."
   ],
   [
    "Can glass go in my El Paso blue bin?",
    "No. Glass, plastic bags, Styrofoam, food and yard waste are not accepted in curbside recycling."
   ],
   [
    "How do I report a missed pickup in El Paso?",
    "Call 3-1-1 or report it online. For a missed recycling pickup, call (915) 212-6000 if the blue bin is still out after 3 PM."
   ]
  ],
  "notFound": [
   "Weekly frequency and set-out time for the gray trash bin (not stated on the current pages)",
   "Holiday shifts for 2026 Thanksgiving and Christmas and 2027 (only the 2025–26 winter release was found)",
   "Monthly solid waste fee amount",
   "Northeast station address conflicts: 9171 Stahala Dr (stations page) vs 4501 Hondo Pass (Dec 2025 release)",
   "The city uses gray (trash) and blue (recycling) bins; no brown cart was found"
  ],
  "blocking": [],
  "sources": [
   [
    "City of El Paso: Environmental Services",
    "https://www.elpasotexas.gov/environmental-services"
   ],
   [
    "City of El Paso: Citizen Collection Stations",
    "https://www.elpasotexas.gov/environmental-services/collection-stations"
   ],
   [
    "City of El Paso: Community Services (bulky items)",
    "https://www.elpasotexas.gov/environmental-services/community-services"
   ],
   [
    "City of El Paso: Recycle Right",
    "https://www.elpasotexas.gov/environmental-services/recycle"
   ],
   [
    "City of El Paso: Holiday Schedules for Trash, Recycling and Disposal (Dec 16, 2025)",
    "https://www.elpasotexas.gov/assets/Press-Releases/2025.12.16-NEWS-RELEASE_Holiday-Schedules-Tips-for-Trash-Recycling-Disposal-Services.pdf"
   ]
  ]
 }
];
const EARLIER = [...BASE, ...BULK2, ...BULK3];
export const SERVICES = [...EARLIER, ...trash1((path) => EARLIER.find((x) => x.path === path).dropoff), ...RECYCLING_TX, ...trash2((path) => EARLIER.find((x) => x.path === path).dropoff), ...RECYCLING_TX2];
