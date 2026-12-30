// IndexNow: tells Bing, and the search engines that share its feed, which pages changed. Runs from the cron, only after launch.
// The key is public by design: https://dumpslip.com/84b0a011205ff54ebe7e812fc8e8ffc9.txt proves the sender controls the site.
import { LAUNCHED, SITE_HOST } from './launch.js';
const KEY = '84b0a011205ff54ebe7e812fc8e8ffc9';
export async function indexNow(paths) {
  if (!LAUNCHED || !paths.length) return { changed: 0, note: 'nothing to send' };
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, signal: AbortSignal.timeout(20000),
    body: JSON.stringify({ host: SITE_HOST, key: KEY, keyLocation: `https://${SITE_HOST}/${KEY}.txt`, urlList: paths.map((p) => `https://${SITE_HOST}${p}`) }),
  });
  if (!r.ok) throw new Error('IndexNow HTTP ' + r.status);
  return { changed: paths.length, note: `sent ${paths.length} URLs, HTTP ${r.status}` };
}
