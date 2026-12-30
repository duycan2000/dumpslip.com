// State trash pickup hubs: /trash-pickup/texas/ and /trash-pickup/maryland/.
// Only facts that cannot be read cleanly from services_data.js live here; everything else on the page comes from each
// place's checked facts. A state gets a hub at 5 or more place pages (Arizona has 3, so it stays on /trash-pickup/).
// Each entry: [pickups a week (2, 1 or 0 = the hauler decides), which days, recycling]. Copied from that place's page:
// when a schedule changes there, change it here too. A new place page needs an entry or the render stops with an error.
export const TRASH_STATES = {
  TX: {
    title: 'Texas Trash Pickup: Days, Recycling and Rates by City',
    desc: 'Texas trash pickup by city: who comes once or twice a week, set-out times, recycling weeks, monthly rates and how to look up your own day.',
    lede: 'Some Texas cities collect trash twice a week and others once. Find yours, then check the set-out time, the recycling week and what holidays change.',
    images: ['/trash-pickup/houston-tx/#0', '/trash-pickup/frisco-tx/#1', '/trash-pickup/new-braunfels-tx/#2'],
    short: (n, two, one) => `Trash pickup in Texas is run city by city, and there is no state schedule. Of the ${n} cities we have checked, ${two} collect trash twice a week for all or part of the city and ${one} collect once a week. Most want carts or bags out by 7 AM. Your exact day depends on your address, so use the lookup on your city’s page.`,
    places: {
      '/trash-pickup/arlington-tx/': [1, 'One day a week, by address', 'Weekly, same day'],
      '/trash-pickup/corpus-christi-tx/': [1, 'One day a week, by zone', 'Every other week'],
      '/trash-pickup/dallas-tx/': [1, 'One day a week, by address', 'Weekly'],
      '/trash-pickup/edinburg-tx/': [1, 'One day, Monday to Friday, by address', 'Every other Wednesday, if you sign up'],
      '/trash-pickup/el-paso-tx/': [1, 'One set day, by address', 'Every other week'],
      '/trash-pickup/fort-worth-tx/': [1, 'One day a week, by address', 'Weekly, same day'],
      '/trash-pickup/frisco-tx/': [1, 'One day a week, by address', 'Weekly, same day'],
      '/trash-pickup/grapevine-tx/': [2, 'Two days a week, by route', 'See the city page'],
      '/trash-pickup/houston-tx/': [1, 'One day a week, by address', 'Look up your week in the city app'],
      '/trash-pickup/irving-tx/': [2, 'Two days a week, by address', 'Weekly, in blue bags'],
      '/trash-pickup/killeen-tx/': [1, 'Monday, Tuesday, Thursday or Friday, by area', 'Drop-off only'],
      '/trash-pickup/league-city-tx/': [2, 'Two days a week, by color zone', 'Look up your day on the city map'],
      '/trash-pickup/mansfield-tx/': [2, 'Two days a week, by zone', 'Weekly'],
      '/trash-pickup/mesquite-tx/': [2, 'Twice a week in Dallas County, once in Kaufman County', 'Weekly'],
      '/trash-pickup/midland-tx/': [2, 'Monday and Thursday, or Tuesday and Friday', 'Drop-off only'],
      '/trash-pickup/new-braunfels-tx/': [1, 'One day a week, by address', 'Every other week'],
      '/trash-pickup/pasadena-tx/': [2, 'Two days a week, with city or Frontier crews', 'Weekly on Frontier routes'],
      '/trash-pickup/pearland-tx/': [2, 'Two days a week, by address', 'Weekly'],
      '/trash-pickup/plano-tx/': [1, 'One day, Monday to Thursday, by route', 'Every other week'],
      '/trash-pickup/round-rock-tx/': [1, 'One day a week, by address', 'Every other week'],
      '/trash-pickup/san-angelo-tx/': [1, 'One day a week, by address', 'Every other week'],
      '/trash-pickup/victoria-tx/': [1, 'One day a week, by address', 'Every other week'],
    },
    note: 'Twice a week sounds better, but check the limits that come with it. Irving allows 8 bags on each trash day, while Mesquite wants every bag inside a lidded container. A once-a-week city may take side bags or bulky items on the same trip.',
    outside: 'If you live outside city limits, the city truck does not come to you. You usually hire a private hauler, or take trash to a county collection station. Texas permits these as citizens’ collection stations, and they are listed by county on our <a href="/transfer-stations/texas/">Texas transfer stations</a> page.',
    qa: [
      ['What day is trash pickup in Texas?', 'It depends on your address. Each city splits its streets into routes, so two homes a mile apart can have different days. Open your city’s page above for its lookup tool or map.'],
      ['Which Texas cities pick up trash twice a week?', null],
      ['What time should trash be out in Texas?', 'By 7 AM in most cities we have checked. New Braunfels and Houston start at 6 AM, and Corpus Christi and Mesquite ask for 7:30 AM.'],
      ['Is trash picked up on New Year’s Day 2027?', 'Not in Houston, Frisco, San Angelo, Victoria or Round Rock, where Friday routes move to Saturday, January 2. New Braunfels and Edinburg homes keep their normal day. In League City and Pearland, the missed Friday is picked up on Tuesday, January 5.'],
    ],
  },
  MD: {
    title: 'Maryland Trash Pickup: Days and Rules by County',
    desc: 'Maryland trash pickup by county and city: how often trucks come, set-out times, container limits, holiday changes and where to drop off extra trash.',
    lede: 'In Maryland the county usually runs trash pickup, but not always. Some cities have their own crews, and in Harford County you hire a private hauler.',
    images: ['/trash-pickup/montgomery-county-md/#0', '/trash-pickup/baltimore-md/#0', '/trash-pickup/montgomery-county-md/#2'],
    short: (n) => `Trash pickup in Maryland is run by your county or city, and there is no state schedule. In most of the ${n} places we have checked, trash is collected once a week and recycling once a week. Bowie collects trash twice a week, some Baltimore County routes do too, and Harford County leaves pickup to private haulers.`,
    places: {
      '/trash-pickup/anne-arundel-county-md/': [1, 'One day a week, by address', 'Weekly'],
      '/trash-pickup/baltimore-county-md/': [1, 'Weekly for most homes, twice a week for some', 'See your schedule'],
      '/trash-pickup/baltimore-md/': [1, 'One day a week, by address', 'Weekly'],
      '/trash-pickup/bowie-md/': [2, 'Two days a week, by neighborhood', 'Weekly'],
      '/trash-pickup/harford-county-md/': [0, 'Set by the private hauler you hire', 'Same hauler'],
      '/trash-pickup/howard-county-md/': [1, 'One day a week, by address', 'Weekly'],
      '/trash-pickup/montgomery-county-md/': [1, 'One day a week, by address', 'Weekly'],
      '/trash-pickup/rockville-md/': [1, 'One day, Monday to Thursday, by address', 'Weekly'],
    },
    note: 'City limits matter here. Rockville sits inside Montgomery County and Bowie inside Prince George’s County, yet both run their own pickup with different days and rules. If your tax bill shows a city, check the city page first.',
    outside: 'Even inside a county that offers pickup, some homes are left out. In Montgomery County many homes use a private company instead of county crews, and in Howard County service goes to homes that pay the trash and recycling fee on their property tax bill. If you are not covered, ask your homeowners association who the hauler is, or use a county drop-off site.',
    qa: [
      ['Does the county or the city pick up trash in Maryland?', 'It depends on where you live. Counties serve most suburban homes. Baltimore, Bowie and Rockville run their own service, and Harford County homes hire a licensed private hauler.'],
      ['Which Maryland places pick up trash twice a week?', 'Bowie does for all homes on city service. Baltimore County does on some routes. The other places we have checked collect once a week.'],
      ['How is trash pickup paid for in Maryland?', 'Often through the property tax bill. Montgomery County, Howard County and Rockville charge it there. Harford County homes pay their hauler directly.'],
      ['Is trash picked up on New Year’s Day 2027?', 'Not in Montgomery County or Baltimore County, where Friday pickup moves to Saturday, January 2. Bowie skips a holiday with no make-up day.'],
    ],
  },
};
export const trashHubPath = (S, st) => (TRASH_STATES[st] ? `/trash-pickup/${S.slug}/` : null);
