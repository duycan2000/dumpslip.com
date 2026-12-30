// Internal links between facility pages, city service pages and guides.
// Everything is worked out from the facility rows the cron has already read, so it costs no extra D1 reads.
import { SERVICES } from './services_data.js';

// Rough center of each place that has a service page. Only used to sort by distance, never shown.
const CENTER = {
  '/trash-pickup/anne-arundel-county-md/': [39.0, -76.57],
  '/trash-pickup/howard-county-md/': [39.25, -76.93],
  '/trash-pickup/rockville-md/': [39.084, -77.153],
  '/recycling-centers/maryland/frederick-county/': [39.414, -77.411],
  '/bulk-trash/montgomery-county-md/': [39.14, -77.2],
  '/bulk-trash/prince-georges-county-md/': [38.83, -76.85],
  '/bulk-trash/baltimore-county-md/': [39.44, -76.62],
  '/landfills/maryland/baltimore-county-drop-off-centers/': [39.44, -76.62],
  '/bulk-trash/phoenix-az/': [33.448, -112.074],
  '/bulk-trash/gilbert-az/': [33.353, -111.789],
  '/bulk-trash/glendale-az/': [33.539, -112.186],
  '/bulk-trash/scottsdale-az/': [33.494, -111.926],
  '/bulk-trash/buckeye-az/': [33.37, -112.584],
  '/bulk-trash/surprise-az/': [33.629, -112.368],
  '/bulk-trash/mesa-az/': [33.415, -111.831],
  '/bulk-trash/peoria-az/': [33.581, -112.237],
  '/bulk-trash/dallas-tx/': [32.777, -96.797],
  '/bulk-trash/fort-worth-tx/': [32.755, -97.331],
  '/bulk-trash/houston-tx/': [29.76, -95.37],
  '/bulk-trash/austin-tx/': [30.267, -97.743],
  '/bulk-trash/mckinney-tx/': [33.198, -96.615],
  '/bulk-trash/frisco-tx/': [33.151, -96.824],
  '/bulk-trash/richardson-tx/': [32.948, -96.73],
  '/bulk-trash/allen-tx/': [33.103, -96.671],
  '/bulk-trash/san-antonio-tx/': [29.425, -98.494],
  '/bulk-trash/corpus-christi-tx/': [27.801, -97.396],
  '/bulk-trash/goodyear-az/': [33.435, -112.358],
  '/bulk-trash/tempe-az/': [33.425, -111.94],
  '/bulk-trash/queen-creek-az/': [33.249, -111.634],
  '/bulk-trash/baltimore-md/': [39.29, -76.612],
  '/bulk-trash/chandler-az/': [33.306, -111.841],
  '/bulk-trash/round-rock-tx/': [30.508, -97.679],
  '/bulk-trash/denton-tx/': [33.215, -97.133],
  '/bulk-trash/melissa-tx/': [33.286, -96.573],
  '/bulk-trash/sachse-tx/': [32.976, -96.595],
  '/bulk-trash/wylie-tx/': [33.015, -96.539],
  '/bulk-trash/little-elm-tx/': [33.163, -96.938],
  '/trash-pickup/arlington-tx/': [32.736, -97.108],
  '/trash-pickup/plano-tx/': [33.02, -96.699],
  '/trash-pickup/el-paso-tx/': [31.762, -106.485],
  '/trash-pickup/montgomery-county-md/': [39.14, -77.2],
  '/trash-pickup/baltimore-md/': [39.29, -76.612],
  '/trash-pickup/baltimore-county-md/': [39.44, -76.62],
  '/trash-pickup/bowie-md/': [38.94, -76.73],
  '/trash-pickup/houston-tx/': [29.76, -95.37],
  '/trash-pickup/dallas-tx/': [32.777, -96.797],
  '/trash-pickup/fort-worth-tx/': [32.755, -97.331],
  '/trash-pickup/irving-tx/': [32.814, -96.949],
  '/trash-pickup/frisco-tx/': [33.151, -96.824],
  '/trash-pickup/mesquite-tx/': [32.767, -96.599],
  '/trash-pickup/san-angelo-tx/': [31.464, -100.437],
  '/trash-pickup/victoria-tx/': [28.805, -97.004],
  '/trash-pickup/phoenix-az/': [33.448, -112.074],
  '/trash-pickup/surprise-az/': [33.629, -112.368],
  '/recycling-centers/texas/garland/': [32.913, -96.639],
  '/recycling-centers/texas/killeen/': [31.117, -97.728],
  '/recycling-centers/texas/mcallen/': [26.203, -98.23],
  '/recycling-centers/texas/abilene/': [32.449, -99.733],
  '/trash-pickup/killeen-tx/': [31.117, -97.728],
  '/trash-pickup/midland-tx/': [31.997, -102.078],
  '/trash-pickup/league-city-tx/': [29.507, -95.095],
  '/trash-pickup/pasadena-tx/': [29.691, -95.209],
  '/trash-pickup/pearland-tx/': [29.564, -95.286],
  '/trash-pickup/new-braunfels-tx/': [29.703, -98.124],
  '/trash-pickup/round-rock-tx/': [30.508, -97.679],
  '/trash-pickup/grapevine-tx/': [32.934, -97.078],
  '/trash-pickup/mansfield-tx/': [32.563, -97.142],
  '/trash-pickup/corpus-christi-tx/': [27.801, -97.396],
  '/trash-pickup/edinburg-tx/': [26.302, -98.163],
  '/trash-pickup/scottsdale-az/': [33.494, -111.926],
  '/trash-pickup/harford-county-md/': [39.536, -76.348],
  '/recycling-centers/texas/round-rock/': [30.508, -97.679],
  '/recycling-centers/texas/pearland/': [29.564, -95.286],
  '/recycling-centers/texas/new-braunfels/': [29.703, -98.124],
  '/recycling-centers/texas/edinburg/': [26.302, -98.163],
  '/recycling-centers/texas/conroe/': [30.312, -95.456],
};

export function dist(a, b) {
  if (!a.lat || !b.lat) return Infinity;
  const R = 3958.8, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// The closest `n` items of `list` within `max` miles of `from`, as [item, miles].
export const closest = (from, list, max, n) => list.map((x) => [x, dist(from, x)]).filter(([, d]) => d <= max).sort((p, q) => p[1] - q[1]).slice(0, n);

export const placeOf = (x) => { const c = CENTER[x.path]; return c ? { lat: c[0], lon: c[1] } : {}; };

// Service pages near a point in the same state. Pages that still have a blocking gap are left out.
export function servicesNear(from, state, max, n, skipPath) {
  const list = SERVICES.filter((x) => x.state === state && x.path !== skipPath && !(x.blocking || []).length);
  return closest(from, list.map((x) => ({ x, ...placeOf(x) })), max, n).map(([p]) => p.x);
}

// Every page that is live for a state: city pickup pages, recycling pages and drop-off pages.
export const servicesIn = (state) => SERVICES.filter((x) => x.state === state && !(x.blocking || []).length).sort((a, b) => a.place.localeCompare(b.place));

const G = {
  mattress: ['/guides/how-to-dispose-of-a-mattress/', 'How to dispose of a mattress'],
  couch: ['/guides/how-to-get-rid-of-a-couch/', 'How to get rid of a couch'],
  fridge: ['/guides/how-to-dispose-of-a-refrigerator/', 'How to dispose of a refrigerator'],
  tires: ['/guides/how-to-dispose-of-tires/', 'How to dispose of tires'],
  paint: ['/guides/how-to-dispose-of-paint/', 'How to dispose of paint'],
  carBattery: ['/guides/where-to-dispose-of-a-car-battery/', 'Where to dispose of a car battery'],
  batteries: ['/guides/where-to-recycle-batteries/', 'Where to recycle batteries'],
  yard: ['/guides/how-to-dispose-of-yard-waste/', 'How to dispose of yard waste'],
  concrete: ['/guides/how-to-dispose-of-concrete/', 'How to dispose of concrete'],
  oil: ['/guides/how-to-get-rid-of-cooking-oil/', 'How to get rid of cooking oil'],
  lithium: ['/guides/how-to-dispose-of-lithium-batteries/', 'How to dispose of lithium batteries'],
  propane: ['/guides/how-to-dispose-of-propane-tanks/', 'How to dispose of propane tanks'],
  gasoline: ['/guides/how-to-dispose-of-old-gasoline/', 'How to dispose of old gasoline'],
  antifreeze: ['/guides/how-to-dispose-of-antifreeze/', 'How to dispose of antifreeze'],
  microwave: ['/guides/how-to-dispose-of-a-microwave/', 'How to dispose of a microwave'],
};
// Each kind of page links the guides for items that page type turns away, so every guide gets links from its own topic.
const PICK = {
  facility: ['mattress', 'tires', 'paint', 'carBattery', 'propane', 'gasoline'],
  debris: ['concrete', 'yard', 'tires', 'paint'],
  'bulk-trash': ['couch', 'mattress', 'fridge', 'microwave', 'yard', 'propane'],
  'trash-pickup': ['yard', 'batteries', 'lithium', 'paint', 'oil', 'microwave'],
  recycling: ['batteries', 'lithium', 'paint', 'oil', 'antifreeze', 'yard'],
  'drop-off': ['mattress', 'fridge', 'paint', 'tires', 'antifreeze', 'gasoline'],
  hub: ['mattress', 'couch', 'fridge', 'tires', 'paint', 'concrete', 'gasoline', 'propane', 'antifreeze'],
};
export const guidesFor = (kind) => PICK[kind].map((k) => G[k]);

// The recycling page for a state: its own hub where there is one, otherwise the national one.
export const recyclingHub = (state) => ({ TX: ['/recycling-centers/texas/', 'Texas recycling centers'], MD: ['/recycling-centers/maryland/', 'Maryland recycling centers'] }[state] || ['/recycling-centers/', 'Recycling centers by state']);
