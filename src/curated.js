// Hand-checked content per facility, keyed by facility id ('tx-<TCEQ id>').
// Only pages with hours, fees and 3 licensed images become indexable at launch.
// Fields: checked (ISO date), lede, about, public, phone, hours [[day, hours]], fees [[item, fee]],
// accepts [...], faq [[q, a]], sources [[name, url]],
// images [{src, alt, caption, credit, license, licenseUrl, w, h}] (licensed only; see QUY_TAC_ANH_SEO.md).
export const CURATED = {};
// Fixed URL slugs for MVP pages, keyed by facility id.
export const SLUGS = {
  'tx-2294': 'ntmwd-121-regional-disposal-facility', // 121 Regional Disposal Landfill, Melissa
  'tx-956c': 'city-of-edinburg-landfill',
  'tx-1405b': 'hutto-landfill', // Williamson County Recycling and Disposal Facility, Hutto
};
