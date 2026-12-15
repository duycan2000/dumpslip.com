// Licensed Wikimedia Commons images for the guides (DUY's rule: at least 3 per post, Rank Math-style
// file names, alt text and captions). Row: [slug, commons file, source width, license, credit, alt, caption],
// read by imgFrom() in src/curated.js. imgAfter: section ids that the 2nd and 3rd image follow
// (the 1st sits under the short answer). Licenses and authors checked on Commons 2026-12-15.
export const GUIDE_IMAGES = {
  'where-to-recycle-batteries': {
    imgAfter: ['alkaline', 'lead-acid'],
    images: [
      ['battery-recycling-collection-bin', 'Batteriholk.jpg', 4352, 'CC BY-SA 4.0', 'Autom',
        'Battery recycling collection bin full of used household batteries', 'A drop-off bin for used household batteries. Example photo, not a DumpSlip-listed site.'],
      ['used-household-batteries-to-recycle', 'Old battery1.jpg', 2745, 'CC BY-SA 4.0', 'Eliran t',
        'Pile of used AA and AAA batteries ready to recycle', 'Used single-use batteries. Tape the ends of lithium and button cells before you drop them off.'],
      ['lead-acid-batteries-at-recycling-station', 'Motorcycle batteries at a recycling station in Tuntorp, Brastad 2.jpg', 5472, 'CC BY 4.0', 'W.carter',
        'Lead-acid vehicle batteries lined up at a recycling station', 'Lead-acid batteries waiting at a recycling station. Example photo from Sweden.'],
    ],
  },
  'how-to-dispose-of-old-gasoline': {
    imgAfter: ['containers-transport', 'what-not-to-do'],
    images: [
      ['old-gasoline-in-red-gas-can', 'Old gas can.jpg', 3888, 'CC BY 2.0', 'John Trainor',
        'Old red gas can holding stale gasoline for safe disposal', 'An old gas can. Take stale gasoline to a household hazardous waste drop-off in an approved container.'],
      ['filling-approved-plastic-gas-can', '2020-04-11 19 09 16 Gasoline being poured into a plastic gas can at the Sunoco within the Franklin Farm Village Shopping Center in the Franklin Farm section of Oak Hill, Fairfax County, Virginia.jpg', 4032, 'CC BY-SA 4.0', 'Famartin',
        'Gasoline being poured into an approved plastic gas can at a gas station', 'An approved plastic gas can being filled. Use the same kind of container to carry old gas to a drop-off.'],
      ['rusty-gas-can-do-not-dump', 'Rusty Gas Can.jpg', 3872, 'CC BY-SA 2.0', 'Shawn Nystrand',
        'Rusty metal gas can that should not be left to leak or dumped', 'A rusty gas can. Never pour old gasoline on the ground or into a drain.'],
    ],
  },
  'how-to-dispose-of-lithium-batteries': {
    imgAfter: ['which-batteries', 'damaged'],
    images: [
      ['lithium-ion-batteries-to-recycle', 'Lithium-ion batteries (32206461334).jpg', 3300, 'CC BY 2.0', 'Oak Ridge National Laboratory',
        'Lithium-ion battery cells that should be recycled, not thrown in the trash', 'Lithium-ion cells. These belong at a battery drop-off, never in the trash or recycling cart.'],
      ['18650-and-21700-lithium-ion-cells', '18650 and 21700 lithium ion battery cell.jpg', 2048, 'CC0', 'Sevenethics',
        '18650 and 21700 lithium-ion battery cells side by side', 'Common 18650 and 21700 lithium-ion cells, used in flashlights, vapes and tool packs.'],
      ['laptop-lithium-ion-battery-pack', 'Fujitsu Siemens Computers Amilo L7300 - Lithium ion battery-0150.jpg', 5841, 'CC BY-SA 4.0', 'Raimond Spekking',
        'Laptop lithium-ion battery pack removed for recycling', 'A laptop battery pack. Tape the contacts and bag it before drop-off.'],
    ],
  },
  'how-to-dispose-of-a-microwave': {
    imgAfter: ['compare-options', 'safety'],
    images: [
      ['old-microwave-oven-to-dispose', 'Kenmore Model 69122 Microwave.jpg', 4032, 'CC BY-SA 4.0', 'TaurusEmerald',
        'Old countertop microwave oven ready for disposal or recycling', 'A countertop microwave. Many cities take it as e-waste or scrap metal.'],
      ['e-waste-collection-microwave-recycling', 'E-waste collection.jpg', 1967, 'CC BY-SA 4.0', 'Essam hashem- spearink',
        'Electronic waste collected for recycling, including small appliances', 'Electronics collected for recycling. Example photo, not a DumpSlip-listed site.'],
      ['inside-microwave-oven-control-panel', 'Control panel on an open microwave oven (125wiki).jpg', 6473, 'CC BY-SA 4.0', 'Easysayg',
        'Inside of an opened microwave oven showing the control panel and parts', 'The inside of a microwave. Do not open one yourself: the capacitor can hold a dangerous charge.'],
    ],
  },
  'how-to-dispose-of-a-refrigerator': {
    imgAfter: ['options', 'what-not-to-do'],
    images: [
      ['old-refrigerators-and-freezers-for-disposal', 'Old fridges and freezers, High Street, Arlingham - geograph.org.uk - 7004501.jpg', 1024, 'CC BY-SA 2.0', 'Jaggery',
        'Old refrigerators and freezers waiting for collection and disposal', 'Old fridges and freezers waiting for collection. Example photo from England.'],
      ['defunct-refrigerators-for-recycling', 'Two defunct Coca Cola fridges in Brastad.jpg', 3330, 'CC BY-SA 4.0', 'W.carter',
        'Two broken refrigerators set aside for appliance recycling', 'Broken fridges. The refrigerant must be removed by a certified technician before scrapping.'],
      ['illegally-dumped-refrigerators', '3 fridges flytipped on a byway at Birdsgreen - geograph.org.uk - 7835561.jpg', 1600, 'CC BY-SA 2.0', 'Mat Fascione',
        'Three refrigerators illegally dumped on a country road', 'Dumped fridges. Illegal dumping can bring fines, and leaking refrigerant harms the air.'],
    ],
  },
  'how-to-get-rid-of-a-couch': {
    imgAfter: ['curbside-rules', 'donate'],
    images: [
      ['old-couch-left-on-curb-for-bulk-pickup', 'Couch left on a curb.jpg', 4032, 'CC0', 'Bluestspruce',
        'Old couch left on the curb for bulk trash pickup', 'A couch at the curb. Check your city’s bulk trash day before you put one out.'],
      ['sofa-waiting-for-bulky-waste-collection', 'Sofa awaiting uplift, Smithfield Street - geograph.org.uk - 7652209.jpg', 4864, 'CC BY-SA 2.0', 'Richard Webb',
        'Sofa set out on the sidewalk waiting for bulky waste collection', 'A sofa waiting for a bulky item collection. Example photo from Scotland.'],
      ['used-love-seat-free-for-reuse', 'One-way to the love seat - Flickr - michale.jpg', 1000, 'CC BY 2.0', 'Michael McCauslin',
        'Used love seat left out on a city street for someone to reuse', 'A used love seat on a San Francisco street. A couch in good shape can often be donated instead.'],
    ],
  },
  'how-to-dispose-of-propane-tanks': {
    imgAfter: ['20-lb', 'empty'],
    images: [
      ['20-lb-propane-tanks-exchange', 'Propane Tanks (2932667126).jpg', 2977, 'CC BY 2.0', 'Rennett Stowe',
        'Row of 20-lb propane tanks like those used for grills and tank exchange', '20-lb grill tanks like these can often go back through a tank exchange or refill.'],
      ['propane-cylinders-stored-upright', 'Propane tanks.jpg', 3992, 'CC BY-SA 4.0', 'Tomascastelazo',
        'Propane cylinders stored upright outdoors', 'Propane cylinders stored upright outdoors, away from heat. Example photo.'],
      ['pile-of-discarded-propane-tanks', 'Pile of propane tanks (53800830376).jpg', 1982, 'CC BY 2.0', 'Oregon Department of Transportation',
        'Pile of discarded propane tanks collected from roadsides', 'Propane tanks collected by a road crew in Oregon. Never put a tank in the trash or recycling cart.'],
    ],
  },
  'how-to-dispose-of-antifreeze': {
    imgAfter: ['steps', 'pets-kids'],
    images: [
      ['antifreeze-coolant-in-car-radiator', 'Antifreeze in the radiator.jpg', 1024, 'CC BY 2.0', 'EvelynGiggles',
        'Green antifreeze coolant in a car radiator', 'Antifreeze in a radiator. Drain used coolant into a sealed container, not onto the ground.'],
      ['draining-used-antifreeze-into-container', 'Down goes antifreeze 150505-A-KX461-008.jpg', 3000, 'Public domain', 'Spc. Rochelle Prince-Krueger, U.S. Army',
        'Mechanic draining used antifreeze from a vehicle into a container', 'Draining used antifreeze into a container for recycling. U.S. Army photo.'],
      ['pouring-antifreeze-keep-away-from-pets', 'Man pouring antifreeze.jpg', 1024, 'CC BY-SA 2.0', 'bandita',
        'Man pouring antifreeze into a car engine', 'Antifreeze tastes sweet to pets and children. Wipe up spills and keep jugs capped.'],
    ],
  },
  'how-to-get-rid-of-cooking-oil': {
    imgAfter: ['small-amounts', 'recycle'],
    images: [
      ['used-cooking-oil-recycling-drop-off', 'Cooking oil recycling (54221883355).jpg', 2573, 'CC BY-SA 2.0', 'Lars Plougmann',
        'Used cooking oil recycling drop-off container', 'A used cooking oil drop-off. Check whether your city or a local drop-off site takes it.'],
      ['cooking-oil-recycling-container', 'Cooking Oil Recycling Container.jpg', 4000, 'CC BY-SA 4.0', 'Daniel Capilla',
        'Street container for recycling used cooking oil', 'A cooking oil recycling container. Example photo from Spain.'],
      ['restaurant-waste-cooking-oil-collection', 'Waste Restaurant Cooking Oil Hookup in Hempsted New York.jpg', 4032, 'CC0', 'Bonnachoven',
        'Restaurant waste cooking oil collection hookup in New York', 'A restaurant grease collection hookup in New York. Large amounts go to a grease recycler.'],
    ],
  },
  'where-to-dispose-of-a-car-battery': {
    imgAfter: ['store-return', 'safety'],
    images: [
      ['mechanic-checking-old-car-battery', 'Auto mechanic checking old car battery voltage.jpg', 5033, 'CC BY 2.0', 'Shixart1985',
        'Auto mechanic checking an old car battery before replacement', 'Checking an old car battery. Call the store or drop-off site first to confirm it takes old batteries.'],
      ['used-car-batteries-at-recycling-station', 'Motorcycle batteries at a recycling station in Tuntorp, Brastad 2.jpg', 5472, 'CC BY 4.0', 'W.carter',
        'Used lead-acid batteries stacked at a recycling station', 'Lead-acid batteries at a recycling station. Example photo from Sweden.'],
      ['corroded-car-battery-terminals', 'Close-up of the cables connected to an old and dirty car battery.jpg', 6016, 'CC BY 2.0', 'Shixart1985',
        'Corroded cables on an old, dirty car battery', 'Corrosion on an old battery. Wear gloves and keep it upright so acid does not leak.'],
    ],
  },
  'how-to-dispose-of-tires': {
    imgAfter: ['tire-shop', 'maryland'],
    images: [
      ['discarded-tires-pile-for-recycling', 'THE GREENING OF A JUNK PILE. THESE DISCARDED TIRES MIGHT HAVE ENDED UP LITTERING A FIELD OR POLLUTING A RIVER.... - NARA - 552074.jpg', 3000, 'Public domain', 'Kenneth Paik, U.S. EPA (National Archives)',
        'Large pile of discarded car tires collected for recycling', 'A pile of scrap tires, photographed for the U.S. EPA. Loose tires dumped outdoors hold rainwater and breed mosquitoes.'],
      ['old-tires-stacked-by-fence', 'Old tires stacked near a fence with grass growing on top.jpg', 6016, 'CC BY 2.0', 'Shixart1985',
        'Old car tires stacked by a fence with grass growing on them', 'Old tires left stacked outside. A tire shop or a county tire drop-off can take them instead.'],
      ['old-tires-in-truck-bed', 'Old tires and car parts sit in the back of a truck at a junkyard.jpg', 6016, 'CC BY 2.0', 'Shixart1985',
        'Used tires and car parts loaded in the back of a pickup truck', 'Tires loaded for a trip to the dump. Many landfills charge per tire, and more for truck tires or tires on rims.'],
    ],
  },
  'how-to-dispose-of-a-mattress': {
    imgAfter: ['wrap-bed-bugs', 'recycling'],
    images: [
      ['discarded-mattress-by-trash-bin', 'Discarded mattress by trash bin (18822330575).jpg', 2592, 'CC BY 2.0', 'Eric Fischer',
        'Old mattress leaning against a trash bin for pickup', 'A mattress set out by the trash. Most cities pick these up only on a bulk trash day or by appointment.'],
      ['discarded-mattresses-pile', 'Discarded mattresses - geograph.org.uk - 6981901.jpg', 2048, 'CC BY-SA 2.0', 'Alan Hughes',
        'Several discarded mattresses piled together outdoors', 'Discarded mattresses. Wrap one in plastic first if it may have bed bugs. Example photo from the UK.'],
      ['mattress-dumped-near-river', 'Mattress near the Skykomish.jpg', 2048, 'CC BY 4.0', 'PinchyCC',
        'Mattress illegally dumped in the woods near a river', 'A mattress dumped near a river in Washington State. Illegal dumping can bring a fine; use a drop-off instead.'],
    ],
  },
  'how-to-dispose-of-paint': {
    imgAfter: ['dry-latex', 'paintcare'],
    images: [
      ['used-paint-cans-after-renovation', 'Used paint cans after renovation of a small company building in Shibuya-ku.jpg', 3072, 'CC0', 'Syced',
        'Used paint cans left over after a renovation job', 'Leftover cans after a paint job. Check the label first: latex and oil-based paint go to different places.'],
      ['old-paint-cans-on-shelf', 'Paint cans three. (49212361717).jpg', 3880, 'CC0', 'Bernard Spragg. NZ',
        'Three old, rusty paint cans with dried paint on the lids', 'Old paint cans. Dried-out latex paint can usually go in the trash with the lid off.'],
      ['buckets-and-cans-of-paint', 'Buckets and cans of paint and lacquer in carpentry shop.jpg', 6016, 'CC BY 2.0', 'Shixart1985',
        'Buckets and cans of paint and lacquer stored in a workshop', 'Paint and lacquer cans in a workshop. Oil-based paint and lacquer go to a household hazardous waste drop-off.'],
    ],
  },
  'how-to-dispose-of-concrete': {
    imgAfter: ['landfills', 'weight-dumpsters'],
    images: [
      ['pile-of-broken-concrete-rubble', 'Pile of Broken Concrete Block Rubble.jpg', 3072, 'CC0', 'Paul The Writer',
        'Pile of broken concrete blocks and rubble from a demolition', 'Broken concrete block. Clean concrete with no trash mixed in is the cheapest load to get rid of.'],
      ['concrete-crusher-at-recycling-yard', 'The McCloskey J45 - concrete crusher - geograph.org.uk - 6814930.jpg', 1024, 'CC BY-SA 2.0', 'Mr Ignavy',
        'Mobile crusher turning broken concrete into recycled aggregate', 'A crusher at a recycling yard turns old concrete into gravel. Example photo from the UK.'],
      ['concrete-demolition-debris', 'Alaskan Way Viaduct Demolition near Madison and Alaskan Way, April 2019 - 02.jpg', 2000, 'CC BY-SA 4.0', 'Kevin Ehlers',
        'Concrete demolition debris being broken up by heavy equipment', 'Concrete demolition in Seattle. Large jobs go to a recycling yard or a landfill that takes construction debris.'],
    ],
  },
  'how-to-dispose-of-yard-waste': {
    imgAfter: ['composting', 'drop-off'],
    images: [
      ['yard-waste-leaves-in-paper-bags', 'Leaves in bags - Arlington, MA - 20201127 101933.jpg', 3951, 'CC0', 'Daderot',
        'Fall leaves packed in paper yard waste bags at the curb', 'Leaves in paper yard waste bags at the curb. Many cities pick these up on a set yard waste day.'],
      ['backyard-compost-pile', 'Compost pile.JPG', 3264, 'CC0', 'Ksd5',
        'Backyard compost pile of grass clippings and leaves', 'A backyard compost pile. Grass, leaves and small trimmings break down into free soil.'],
      ['mulch-piles-at-green-waste-site', 'Mulch piles - geograph.org.uk - 2872997.jpg', 1024, 'CC BY-SA 2.0', 'Stephen Craven',
        'Piles of mulch made from ground-up yard waste at a green waste site', 'Mulch piles at a green waste site. Many drop-offs grind brush into mulch that residents can take home.'],
    ],
  },
};
