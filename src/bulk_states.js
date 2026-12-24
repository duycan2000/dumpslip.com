// State bulk trash hubs: /bulk-trash/texas/ and /bulk-trash/arizona/.
// Only the text that cannot be read from services_data.js lives here. A state gets a hub once it has
// enough city pages to compare (Maryland has 4, so it stays on /bulk-trash/).
// `week` = the city comes on a set week or day; `book` = the resident must request a pickup first.
// Each value is the short "how often" shown on the page, taken from that city's checked facts.
export const BULK_STATES = {
  TX: {
    title: 'Texas Bulk Trash Pickup: Schedules and Limits by City',
    desc: 'Texas bulk trash pickup by city: which cities come on a set week, which need a booking, pile limits, extra fees and free drop-off sites.',
    lede: 'Some Texas cities send a truck every month without a call. Others will not stop unless you book. Find your city, then check the limit before you drag anything to the curb.',
    images: ['/bulk-trash/corpus-christi-tx/#0', '/bulk-trash/melissa-tx/#1', '/bulk-trash/san-antonio-tx/#2'],
    week: {
      '/bulk-trash/dallas-tx/': 'Once a month, in your assigned week',
      '/bulk-trash/fort-worth-tx/': 'Once a month, in your assigned week',
      '/bulk-trash/houston-tx/': 'Every other month, in the even months',
      '/bulk-trash/san-antonio-tx/': 'Twice a year for bulky items, twice a year for brush',
      '/bulk-trash/corpus-christi-tx/': 'About every seven months, by section',
      '/bulk-trash/allen-tx/': 'One Saturday a month',
      '/bulk-trash/wylie-tx/': 'One Saturday a month',
      '/bulk-trash/melissa-tx/': 'Once a month',
      '/bulk-trash/sachse-tx/': 'Once a month, by zone',
      '/bulk-trash/little-elm-tx/': 'Twice a month, by zone',
    },
    book: {
      '/bulk-trash/austin-tx/': 'Up to 3 a year',
      '/bulk-trash/mckinney-tx/': 'Up to 12 a year',
      '/bulk-trash/round-rock-tx/': 'One free pickup a year',
      '/bulk-trash/frisco-tx/': 'Once a month, in your assigned week',
      '/bulk-trash/richardson-tx/': 'On request, no more than 8 a year',
      '/bulk-trash/denton-tx/': 'Weekly, 2 items included',
    },
    note: 'The gap between cities is wide. Little Elm comes twice a month with no booking, while Round Rock gives each home one free load a year. Living next door to a city with monthly pickup does not help, because each program is for that city’s own homes.',
    qa: [
      ['Is there a statewide bulk trash schedule in Texas?', 'No. Each city, or the hauler it hires, sets its own weeks, limits and fees. Homes outside city limits usually depend on a private hauler or a county collection site.'],
      ['Which Texas cities pick up bulk trash without a booking?', null],
      ['Can I put out bulk trash early?', 'Only inside your city’s set-out window. Dallas opens it on the Thursday before your week and Fort Worth and Houston on the Friday evening before. A pile put out outside the window can be billed or left behind.'],
    ],
  },
  AZ: {
    title: 'Arizona Bulk Trash Pickup: Schedules and Limits by City',
    desc: 'Arizona bulk trash pickup by city: which Phoenix-area cities need an appointment, which come on a set week, pile limits, fees and drop-offs.',
    lede: 'Most Phoenix-area cities we have checked now want an appointment before they collect a pile. A few still come on a set week. Here is how each one works.',
    images: ['/bulk-trash/phoenix-az/#0', '/bulk-trash/chandler-az/#1', '/bulk-trash/tempe-az/#2'],
    week: {
      '/bulk-trash/gilbert-az/': 'Every five weeks, by zone',
      '/bulk-trash/scottsdale-az/': 'Once a month, by area',
      '/bulk-trash/goodyear-az/': 'Once a month, on a set weekday',
      '/bulk-trash/tempe-az/': 'About every other month, by area',
    },
    book: {
      '/bulk-trash/phoenix-az/': '4 a year',
      '/bulk-trash/buckeye-az/': 'Up to 4 a year',
      '/bulk-trash/chandler-az/': '4 free a year, then $43 each',
      '/bulk-trash/peoria-az/': '2 a year',
      '/bulk-trash/queen-creek-az/': 'Once a month',
      '/bulk-trash/surprise-az/': 'Up to 20 cubic yards a year',
      '/bulk-trash/mesa-az/': 'Paid, from $31.00 a load',
    },
    note: 'Cost is the main difference. Mesa charges for every load, Chandler gives four free loads a year, and Surprise counts cubic yards instead of visits. If you moved here from another Valley city, do not assume the old rules still apply.',
    qa: [
      ['Is there a statewide bulk trash schedule in Arizona?', 'No. Each city or town sets its own weeks, limits and fees. Homes outside city limits usually depend on a private hauler, a transfer station or a landfill.'],
      ['Which Arizona cities pick up bulk trash without a booking?', null],
      ['Does Phoenix still have a bulk trash schedule by neighborhood?', 'No. Phoenix now collects bulk trash by appointment, up to four times a year for each home. See <a href="/bulk-trash/phoenix-az/">Phoenix bulk trash pickup</a> for how to book.'],
    ],
  },
};
export const bulkHubPath = (S, st) => (BULK_STATES[st] ? `/bulk-trash/${S.slug}/` : null);
