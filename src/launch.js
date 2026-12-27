// The launch switch. See docs/LAUNCH.md.
// Each page's own robots meta already says whether it is good enough to index (hours, fees, 3 licensed photos).
// Until LAUNCHED is true, the X-Robots-Tag header (here and in public/_headers) and robots.txt keep every page out of search.
export const LAUNCHED = false;
export const SITE_HOST = 'dumpslip.com';

export const robotsFor = (indexable) => (indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow');
// Any other host (workers.dev) serves the same pages, so it stays out of search after launch too.
export const hostBlocked = (hostname) => !LAUNCHED || hostname !== SITE_HOST;
