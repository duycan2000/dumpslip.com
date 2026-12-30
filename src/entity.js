// Who is behind DumpSlip: the Organization and Person records used in bylines and JSON-LD on every static page.
// Only facts DUY confirmed (27/12/2026). Add a profile to `sameAs` only when it is live and really ours.
const ORIGIN = 'https://dumpslip.com';
export const POLICY_PATH = '/editorial-policy/';
export const FOUNDER = {
  name: 'Duy Phung', role: 'Founder & Editor', path: '/authors/duy-phung/',
  linkedin: 'https://www.linkedin.com/in/duy-digital/',
  photo: '/img/team/duy-phung.webp', square: '/img/team/duy-phung-square.jpg', avatar: '/img/team/duy-phung-avatar.webp', og: '/img/team/duy-phung-og.jpg',
  short: 'Duy has spent more than 10 years building websites and online stores and running small businesses in Da Nang, Vietnam. As founder and editor of DumpSlip, Duy is responsible for what it publishes.',
};
const PERSON_ID = ORIGIN + FOUNDER.path + '#person';

export const ORG = {
  '@type': 'Organization', '@id': ORIGIN + '/#org', name: 'DumpSlip', url: ORIGIN + '/',
  description: 'An independent guide to landfills, transfer stations, drop-off sites and bulk trash pickup in the US.',
  logo: { '@type': 'ImageObject', url: ORIGIN + '/logo/dumpslip-logo-600.png', width: 600, height: 229 },
  email: 'contact@dumpslip.com', areaServed: ['Texas', 'Maryland', 'Arizona'].map((name) => ({ '@type': 'State', name })),
  knowsAbout: ['Landfills', 'Transfer stations', 'Landfill tipping fees', 'Bulk trash pickup', 'Residential trash pickup schedules', 'Household hazardous waste drop-off', 'Dumpster rental sizes'], publishingPrinciples: ORIGIN + POLICY_PATH,
  founder: { '@type': 'Person', '@id': PERSON_ID, name: FOUNDER.name, url: ORIGIN + FOUNDER.path },
};
// The site itself, by reference: the home page carries the full WebSite record under the same @id.
export const SITE_LD = { '@type': 'WebSite', '@id': ORIGIN + '/#website', name: 'DumpSlip', url: ORIGIN + '/' };
// Short form for `author` on articles and pages; the full record is on the author page under the same @id.
export const AUTHOR = { '@type': 'Person', '@id': PERSON_ID, name: FOUNDER.name, url: ORIGIN + FOUNDER.path, jobTitle: FOUNDER.role, sameAs: [FOUNDER.linkedin] };
export const PERSON = {
  ...AUTHOR, image: { '@type': 'ImageObject', url: ORIGIN + FOUNDER.square, width: 640, height: 640 }, description: FOUNDER.short,
  homeLocation: { '@type': 'Place', name: 'Da Nang, Vietnam' },
  knowsAbout: ['Web design', 'Web development', 'User experience design', 'E-commerce websites', 'WordPress'],
  worksFor: { '@id': ORIGIN + '/#org' },
};

export const avatar = `<img class="ava" style="flex:none" src="${FOUNDER.avatar}" width="72" height="72" alt="">`;
export const byline = (rest) => `<div class="bylin" style="flex-wrap:nowrap">${avatar}<span>By <a href="${FOUNDER.path}">${FOUNDER.name}</a>, ${FOUNDER.role.replace('&', '&amp;')} · ${rest}</span></div>`;
