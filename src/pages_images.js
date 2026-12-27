// Licensed Wikimedia Commons images for the static site pages built by scripts/build_pages.mjs
// (DUY's rule: at least 3 per page, Rank Math-style file names, alt text and captions).
// Row: [slug, commons file, source width, license, credit, alt, caption], read by imgFrom() in src/curated.js.
// Licenses and authors checked on Commons 2026-12-15.
export const PAGE_IMAGES = {
  about: [
    ['shady-grove-transfer-station-maryland', 'Shady Grove Transfer Station 01.jpg', 3036, 'CC BY-SA 4.0', 'Bohemian Baltimore',
      'Entrance to the Shady Grove Transfer Station in Montgomery County, Maryland', 'The Shady Grove Transfer Station in Montgomery County, Maryland, one of the kinds of sites DumpSlip lists.'],
    ['regional-transfer-station-building', 'Yarmouth-Barnstable Regional Transfer Station building.JPG', 5184, 'CC BY-SA 4.0', 'Ktr101',
      'Regional transfer station building where trash is unloaded before it goes to a landfill', 'A regional transfer station in Massachusetts. Trash is unloaded here and trucked on to a landfill.'],
    ['city-transfer-station-entrance', 'North Transfer Station - N 34th Street entrance (2017).jpg', 4752, 'CC BY-SA 4.0', 'SounderBruce',
      'Entrance and sign of a city transfer station open to self-haul customers', 'A city transfer station entrance in Seattle. Hours, fees and rules are posted at the gate.'],
  ],
  contact: [
    ['recycling-center-staff-at-work', 'Recycling center operations 110804-F-VJ113-084.jpg', 4256, 'Public domain', 'Airman 1st Class Hayden Hyatt, U.S. Air Force',
      'Workers sorting materials at a recycling center', 'Staff at a recycling center. Site staff and our readers are the best source of changes we should know about.'],
    ['county-recycling-center-drop-off', 'Kent County recycling center.jpg', 3264, 'CC BY-SA 4.0', 'Discountfrozenpizza',
      'Drop-off containers at a county recycling center', 'A county recycling center. If a site near you has new hours or fees, tell us and we will check them.'],
    ['book-recycling-shed-at-transfer-station', 'Summit NJ book recycling center at transfer station.JPG', 733, 'CC0', 'Tomwsulcer',
      'Book recycling shed at a town transfer station', 'A book recycling shed at a New Jersey transfer station. Small details like this change often.'],
  ],
  privacy: [
    ['shredded-paper-close-up', 'Shredded Paper (49818912403).jpg', 5184, 'CC BY 2.0', 'Ajay Suresh',
      'Close-up of shredded paper strips', 'Shredded paper. DumpSlip does not collect personal data it would ever need to shred.'],
    ['paper-shredding-truck', 'Paper shredding lorry.jpg', 2816, 'Public domain', 'Edward',
      'Mobile paper shredding truck parked on a street', 'A mobile shredding truck. We keep no files on our visitors.'],
    ['web-hosting-data-center', 'BalticServers data center.jpg', 2048, 'CC BY-SA 3.0', 'BalticServers.com',
      'Rows of servers in a data center', 'A data center. DumpSlip pages are served by Cloudflare’s network.'],
  ],
  'our-data': [
    ['epa-office-building', 'Environmental Protection Agency Building (2085768836).jpg', 1704, 'CC BY-SA 2.0', 'dave_7',
      'Environmental Protection Agency office building', 'An EPA office building. The EPA’s Landfill Methane Outreach Program data is one of our sources.'],
    ['trash-cans-and-bags-at-curb', 'Library of Environmental Images, Office of Research and Development (ORD), September 1996 - Municipal Solid Waste - Trash cans and garbage bags at curb - DPLA - 59370a6e03362aa3684f8ff4a9a5d67a.JPG', 2230, 'Public domain', 'U.S. Environmental Protection Agency',
      'Trash cans and garbage bags set out at the curb for collection', 'Household trash at the curb, from the EPA’s image library. City pickup rules come from city and county pages.'],
    ['transfer-station-tipping-floor', 'Shady Grove Transfer Station 09.jpg', 4048, 'CC BY-SA 4.0', 'Bohemian Baltimore',
      'Inside a transfer station where residents unload trash and recycling', 'Inside the Shady Grove Transfer Station in Maryland. Site types come from the state permit lists.'],
  ],
  'dump-prices': [
    ['truck-scale-at-recycling-plant', '2009-07-05 Truck scale at Strategic Materials.jpg', 3888, 'CC BY-SA 4.0', 'Ildar Sagdejev',
      'Truck scale at a recycling plant entrance; dump prices are often set by weight', 'A truck scale. Most landfills weigh you in and out and charge by the ton.'],
    ['old-truck-scale-house', 'Old Truck Scale In Prineville, Oregon - USA.jpg', 2250, 'CC BY-SA 4.0', 'Tequask',
      'Old truck scale and scale house beside a road', 'An old scale house in Oregon. The scale house is where you pay at a dump.'],
    ['truck-on-weigh-scale', 'TruckWeighScale.jpg', 1715, 'CC BY-SA 3.0', 'SriMesh',
      'Loaded truck stopped on a weigh scale', 'A loaded truck on a scale. Your fee is the loaded weight minus the empty weight, times the rate.'],
  ],
  'drop-off': [
    ['household-hazardous-waste-drop-off', 'North Seattle Household Hazardous Waste Collection Facility 01.jpg', 4288, 'CC BY-SA 3.0', 'Joe Mabel',
      'Covered household hazardous waste collection facility at a transfer station', 'A household hazardous waste drop-off in Seattle. Paint, chemicals and batteries go here, not in the trash.'],
    ['sorted-household-hazardous-waste', 'December 3, 2012 – Household Hazardous Waste separated for proper disposal (8268772840).jpg', 5184, 'Public domain', 'U.S. Environmental Protection Agency',
      'Household hazardous waste sorted into containers for disposal', 'Household hazardous waste sorted for disposal by the EPA after a storm.'],
    ['city-recycling-drop-off-center', 'The City of Glendale Recycling Center.JPG', 5712, 'CC0', 'Alexis Doine',
      'City recycling drop-off center with bins for residents', 'A city recycling drop-off center. Many take recycling free and charge for trash.'],
  ],
  'junk-removal': [
    ['dumpster-filled-with-construction-waste', 'Skip (dumpster) filled with construction wastes.jpg', 2448, 'CC BY-SA 4.0', 'Breath2021',
      'Roll-off dumpster filled with construction and household junk', 'A dumpster full of junk. A rented container suits a cleanout you do yourself over a few days.'],
    ['dumpster-parked-in-residential-area', 'Skip (dumpster) parking in residential area.jpg', 3264, 'CC BY-SA 4.0', 'Breath2021',
      'Dumpster parked on a residential street', 'A dumpster on a home street. Many cities need a permit to put one on the street.'],
    ['junk-metal-on-flatbed-truck', 'Junk Metal Waste on Flatbed Truck.jpg', 1024, 'CC BY 4.0', 'Tim Sheerman-Chase',
      'Flatbed truck loaded with scrap metal junk', 'Scrap metal loaded for hauling. Metal often goes to a scrap yard instead of a landfill.'],
  ],
  disposal: [
    ['household-hazardous-waste-batteries', 'Library of Environmental Images, Office of Research and Development (ORD), September 1996 - Municipal Solid Waste - Batteries representing typical household hazardous waste - DPLA - aa8cbde7c252fcd532e8c343bd02210b.JPG', 2239, 'Public domain', 'U.S. Environmental Protection Agency',
      'Assorted used batteries, a typical household hazardous waste', 'Used batteries from the EPA’s image library. Some items need their own drop-off.'],
    ['maryland-recycling-center', 'Montgomery Recycling Center (30102509777).jpg', 2048, 'CC BY 2.0', 'Maryland GovPics',
      'Inside the Montgomery County recycling center in Maryland', 'The Montgomery County recycling center in Maryland. Example photo, not an endorsement.'],
    ['yard-waste-into-dumpster', 'BLM Staff dumps overgrowth into dumpster (53215769841).jpg', 2048, 'Public domain', 'Bureau of Land Management Utah',
      'Worker tipping cut brush and overgrowth into a dumpster', 'Brush going into a dumpster. Yard waste often has its own pickup day or drop-off.'],
  ],
};

// Photos already downloaded for the pages above, shown again with their own captions on the author and editorial policy
// pages. Kept out of PAGE_IMAGES so the build does not download them twice.
const again = (slug, caption) => { const r = Object.values(PAGE_IMAGES).flat().find((x) => x[0] === slug); return [...r.slice(0, 6), caption]; };
export const REUSED_IMAGES = {
  author: [
    again('truck-scale-at-recycling-plant', 'A truck scale. What you pay often comes down to the weight shown here and the operator’s fee schedule.'),
    again('city-recycling-drop-off-center', 'A city recycling drop-off center. Hours and rules at sites like this change, and reports from visitors help.'),
  ],
  terms: [
    again('truck-scale-at-recycling-plant', 'A truck scale at a recycling plant. The operator’s scale and fee schedule decide what you pay, not our estimate.'),
    again('county-recycling-center-drop-off', 'A county recycling center. The rules posted at the site come before anything written here.'),
    again('epa-office-building', 'An EPA office building. We link to government pages, but no agency runs or endorses DumpSlip.'),
  ],
  policy: [
    again('epa-office-building', 'An EPA office building. Federal, state and local agency pages are the sources behind our guides.'),
    again('truck-on-weigh-scale', 'A loaded truck on a scale. We take fees from the operator’s own schedule.'),
    again('county-recycling-center-drop-off', 'A county recycling center. If posted hours differ from ours, send us a photo of the sign.'),
  ],
};
