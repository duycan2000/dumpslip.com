# dumpslip.com

US landfill, transfer station and bulk trash directory.

- Hosting: Cloudflare Worker `dumpslip`, deployed by Workers Builds on push to `main` (`npx wrangler deploy`). No GitHub Actions: this repo only holds code.
- `public/` is served as static assets (no Worker script runs for these pages).
- `public/templates/` holds the approved page templates (preview only).
- Until launch: `robots.txt` disallows all and `_headers` sends `X-Robots-Tag: noindex`.
- Resource rules: shared $5 Workers Paid plan. Keep CPU, requests, cron, D1 and KV use small; no extra paid services without asking.
