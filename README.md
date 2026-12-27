# dumpslip.com

US landfill, transfer station and bulk trash directory.

- Hosting: Cloudflare Worker `dumpslip`, deployed by Workers Builds on push to `main` (`npx wrangler deploy`). No GitHub Actions: this repo only holds code.
- `public/` is served as static assets (no Worker script runs for these pages).
- `public/templates/` holds the approved page templates (preview only).
- Until launch: `robots.txt` disallows all and `_headers` plus the Worker send `X-Robots-Tag: noindex`. Each page's robots meta is already final. Steps: `docs/LAUNCH.md`.
- Resource rules: shared $5 Workers Paid plan. Keep CPU, requests, cron, D1 and KV use small; no extra paid services without asking.

## Data pages (Texas)

- `src/sources.js` reads the TCEQ municipal solid waste facility list (weekly, conditional GET) and the EPA LMOP landfill file (monthly) into D1 `dumpslip`. Only changed rows are written.
- `src/render.js` pre-renders `/landfills/texas/…` and `/transfer-stations/texas/…` into the `pages` table, only when data or `RENDER_VERSION` change.
- `src/index.js` serves those pages with one D1 read and a 30-minute cache. Everything else is static.
- `src/curated.js` holds hand-checked hours, fees, licensed images and fixed slugs. A page counts as ready to index only with hours, fees, 3 licensed images and nothing listed under `blocking`.
- `scripts/fetch_images.mjs` runs as the wrangler build step on Workers Builds: it downloads the Commons images named in `curated.js` and writes WebP files to `public/img/f/` (not committed). Failures are listed in `/img/f/_status.json` and never stop a deploy.
- `schema.sql` is the D1 schema. `scripts/make_shell.py` regenerates `src/shell.js` from the approved template.
- No GitHub Actions: Cloudflare Workers Builds deploys on push to `main`.
