# Launch runbook

Every page already carries its final robots meta: `index` when it passes the gate (hours, fees, 3 licensed photos), `noindex, follow` when it does not. Until launch, three switches keep the whole site out of search:

| Switch | Before launch | At launch |
| --- | --- | --- |
| `src/launch.js` | `LAUNCHED = false` | `LAUNCHED = true` (data pages stop sending `X-Robots-Tag: noindex` on dumpslip.com) |
| `public/_headers` | `X-Robots-Tag: noindex, nofollow` under `/*` | delete that line; keep the workers.dev block |
| `public/robots.txt` | `Disallow: /` | `Allow: /` |

`wrangler.jsonc` also gets `"routes": [{ "pattern": "dumpslip.com", "custom_domain": true }]`. The deploy fails if the domain is not an active zone in the same Cloudflare account, so check that first.

The workers.dev address keeps working and always sends `noindex`; canonicals point to dumpslip.com. No re-render is needed at launch.

## In the Cloudflare dashboard (zone dumpslip.com)

1. Zone status is Active.
2. DNS: `A`, name `www`, `192.0.2.0`, Proxied. Do not add a record for the root: the custom domain creates it.
3. Rules, Redirect Rules, template "Redirect from WWW to root", 301, keep the query string.
4. SSL/TLS, Edge Certificates: turn on Always Use HTTPS.
5. Email, Email Routing: `contact@dumpslip.com` to the owner's inbox. Send a test message.
6. AI crawlers: in AI Crawl Control and Security settings, leave Search, Agent and Training on Allow, and keep Cloudflare's managed robots.txt off. Blocking Training can also stop Googlebot and Bingbot.

## After the deploy

- `https://dumpslip.com/` and a checked facility page: 200, no `X-Robots-Tag`, robots meta `index`.
- An unchecked facility page: robots meta `noindex, follow`, and not in the sitemap.
- `https://www.dumpslip.com/x` and `http://dumpslip.com/x` go to `https://dumpslip.com/x`.
- `/robots.txt` allows crawling; `/sitemap.xml` returns the list.
- `/llms.txt` and `/llms-full.txt` return text with dumpslip.com links.
- IndexNow: the first cron run after launch sends changed URLs to Bing and other engines (meta key `indexnow:at`). The key file is in `public/`.
- workers.dev still sends `X-Robots-Tag: noindex`.
- Google Search Console: add a Domain property (DNS record), submit `/sitemap.xml`. Then Bing Webmaster Tools, import from Search Console.

To take the site back out of search, revert the launch commit.
