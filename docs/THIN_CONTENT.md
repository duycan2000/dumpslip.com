# Thin content: rules and competitor gap log

Rule set by DUY (22/12/2026): when a page is thin, look at what competitor pages for the same query have and what ours is missing, then add new sections. Record each check in this file. Write like a person and follow SEO basics.

## How to check a page

1. **Measure.** Count words in `<main>` (leave out nav, TOC and footer). For data pages, also count the words that are *unique* to the page: sentences that appear on 3 or fewer pages. The crawl script used on 21/12 is described in the log below.
2. **Thin means any of these:**
   - Hub or guide page under about 800 words of main content.
   - Facility or city page where unique words are under about 300, or most of the text is shared template.
   - The page answers less than the top competitor pages for the same query: missing prices, rules, steps or FAQs they have.
3. **Compare with competitors.** Open 2–3 pages that rank for the main keyword (findlandfill.com, junkscout, wastebits locator, recyclingcenters.org, official city or county pages). List their H2/H3 sections and what data each one holds.
4. **Write down the gap** in the log below: what they have, what we have, and what we will add. Only add a section when we can fill it with real data we have checked or can check. Never copy their wording.
5. **Build the section from data first.** Prefer tables and numbers drawn from `curated.js`, `curated_mdaz.js`, `services_data.js`, `statefacts.js` and the D1 facility list over general text. If a fact is not checked, leave it out or say it is not confirmed.

## Writing rules (human writing)

- Plain, direct sentences. Say who runs a site, what it takes, what it costs and what to bring.
- No filler openers ("In today's world…"), no stacked adjectives, no "ultimate guide" phrasing, no repeating the keyword in every line.
- Each section must answer one real question a person has before driving to a dump.
- Give numbers with their source and date. If a rate is an estimate (for example, our own math on a 500 lb load), say so on the page.
- Our own words only. Do not copy sentences from competitors or official pages. Rephrase facts and link the official source.

## SEO rules

- One H1. H2s say what the section answers ("What it costs to dump in Maryland"), not "Overview".
- Every new section gets an `id` so the TOC and anchors work.
- FAQ answers are 1–3 sentences and go into `FAQPage` JSON-LD through `faqHtml` + `faqLd`.
- Link to the next useful page: facility pages, `/dump-prices/`, bulk trash city pages, disposal guides. Use descriptive anchor text.
- Keep 3 licensed images per page (see `QUY_TAC_ANH_SEO.md` in the project files): first image hero, the rest lazy.
- Tables must stack on a 390px screen (`tbl stack` inside `div.scroll`). Check at 390px after each change.
- Bump `RENDER_VERSION` in `src/index.js` after changing anything in `src/render.js`, `src/services.js` or data files.

## Log

### 21/12/2026: hubs and money pages

| Page | Before | Added | After |
|---|---|---|---|
| `/landfills/`, `/transfer-stations/` | 115–137 words: state cards only | Sites by state and type table, landfill vs transfer vs drop-off, checked sites list, "before you haul" steps, FAQ, sources | ~835 words |
| `/bulk-trash/`, `/trash-pickup/` | 180–300 words: list of places | Comparison table from each place's key facts, how it usually works, "what most places refuse" (count of places), FAQ, sources | 900–1,460 words |
| `/recycling-centers/` (+ Maryland) | ~120 words | Same pattern as service hubs | ~450 words |
| `/drop-off/` | 495 words | Table of 50+ checked resident drop-off sites with hours and rules, 2 FAQs | 3,777 words |
| `/junk-removal/` | 562 words | Free drop-off table, per-ton fee range from checked sites, 2 FAQs | 2,323 words |

Not thin enough to need work now: city bulk/trash pages (1,250–2,350 words), guides (2,100–3,300), `/dump-prices/` (2,900+). Facility pages outside the MVP are about 90% template text, but they are noindex; they stop being thin when they are curated (hours, fees, 3 images).

### 22/12/2026: state hubs (`/landfills/maryland/`, `/landfills/arizona/`, `/landfills/texas/`, transfer hubs)

Before: Maryland 654 words, Arizona 718, Texas 2,385 (mostly the county list). Sections: Types of sites, By county, Questions (3), Sources.

Competitors checked:

| Competitor page | Sections they have |
|---|---|
| findlandfill.com/maryland/ | County list with site counts; "How disposal works in Maryland": counties set rules, residents only, free allowances (Baltimore County 10 visits, Howard 2 tons), flat per-vehicle fees by county; junk removal CTA |
| findlandfill.com/arizona/ | ADEQ site counts by type; city list; "How disposal works in Arizona": city-run systems with free allowance or flat small-load price, cards only, uncovered load fees, top counties by site count; cover-your-load block |
| findlandfill.com/guides/cost-to-dump-in-texas/ | Pickup-load cost by city table; cost by city (resident benefit, gate rate, the catch); cheapest and most expensive; resident vs non-resident gap; hidden fees (minimums, untarped loads, C&D, appliances); 9 FAQs |
| junkscout (home/state) | Site counts by state, verified sources and last-checked dates, how it works in 3 steps |

Gap (they have, we did not): how disposal works in the state; checked fees with resident vs non-resident rates; free resident allowances; hidden fees (minimum, uncovered load, mattress, tire); load-cover law; banned items and where they go; counties with the most sites; more FAQs.

Added to every state hub (data from `curated*.js`, `services_data.js`, `statefacts.js`, D1):
- **How dumping works in {state}**: who runs sites, residents-only rules, proof of address, payment.
- **What it costs: checked sites**: table of checked facilities with resident rate, per-ton rate and minimum, plus our labelled estimate for a 500 lb pickup load.
- **Free and resident drop-offs**: allowances from checked city and county pages.
- **Fees that catch people out**: minimum charges, uncovered load fees, mattress and tire fees, counted from checked sites.
- **What you cannot take, and where it goes**: state bans with citations, plus where each item goes.
- **Cover your load**: state law summary and citation.
- **Counties with the most sites**: top counties with counts.
- More FAQs (proof of address, cheapest option, pickup-load cost, cover law).

Notes from building it:
- The 500 lb estimate is shown only when a site charges one general per-ton rate. Sites with a weight tier or a small-load price show "Small-load rate; see site", so we never print a number the site would not charge.
- The pickup-load FAQ appears only when at least 3 checked sites have an estimate.
- Test locally with a synthetic facility list (see `renderHub` in `src/render.js`); check the result at 390px before pushing.

### 23/12/2026: nine new bulk trash city pages

McKinney, Frisco, Richardson, Allen, San Antonio, Corpus Christi, Goodyear, Tempe, Queen Creek (`src/services_bulk2.js`, images in `src/images_bulk2.js`). Picked by bulk trash search volume in the keyword file among Texas, Maryland and Arizona cities without a page. Main text is 1,220–1,380 words on the first seven pages, so no extra sections were needed.

- **Tempe (unblocked 23/12):** all 2027 weeks for Areas A to H copied from the city's 2027 schedule PDF. Update each December.
- **Queen Creek (unblocked 23/12):** accepted and refused lists read on the town page. The $20.00 monthly fee from 27/1/2027 comes from the council approval news. The $102 extra pickup comes from the rate study, so after 27/1/2027 check the rates page and replace the old fees.
- Next candidates: Avondale, Wylie, Flagstaff, La Porte, Little Elm.

### 23/12/2026: eight more bulk trash city pages

Baltimore City, Chandler, Round Rock, Denton, Melissa, Sachse, Wylie, Little Elm (`src/services_bulk3.js`, images in `src/images_bulk3.js`).

- **Dates from the city:** Melissa has every 2027 date. Sachse, Wylie and Little Elm had only 2026 calendars on 23/12. Sachse and Little Elm list early 2027 weeks worked out from the Monday rule, and the page says so. Replace them when Community Waste Disposal posts the 2027 calendars.
- **Skipped:** Avondale (site asks for a human check), La Porte and Flagstaff (site did not load), Gaithersburg (the city page has no scheduling details or limits).

### 24/12/2026: topic cluster links and state bulk trash hubs

- **New hubs:** `/bulk-trash/texas/` (16 cities) and `/bulk-trash/arizona/` (11). Tables come from `services_data.js`; the set-week or booking split and the intro text are in `src/bulk_states.js`. **When you add a Texas or Arizona bulk trash city, add it to `week` or `book` there**, or the render stops with an error that names the city.
- **Links that every page type must keep in its body text:** facility pages to `/junk-removal/` and `/drop-off/`; state hubs to every city page in the state and the main guides; city pages and guides up to their hub; `/disposal/` and `/guides/` to each other.
- Maryland gets a bulk trash hub when it has more than its 4 city pages.

### 25/12/2026: `/dump-prices/` comparison tables

Before: fee lists for 21 sites and no way to compare them. findlandfill.com (checked 22/12) has pickup-load cost by city and the resident vs non-resident gap.

Added: comparison by state, by city or county (500 lb pickup load, residents and everyone else in separate columns) and by site (standard rate per ton, who pays it, minimum, date checked, official link). 17 checked sites joined the fee lists, which now open on tap. New "cite this table" section for reporters.

- Data is in `src/price_table.js`. **When a fee changes in `curated*.js`, change it there too**: `node scripts/build_pages.mjs` stops with an error if an amount no longer matches the checked fees.
- Loads are priced only when the operator posts a minimum or a flat price. Otherwise the table says "Not posted".
- **From January 1, 2027:** Glendale's gate rate is $57.58. Check the new minimum and refrigerant fee, then update `curated_mdaz.js` and the table.

### 27/12/2026: trash pickup and recycling pages on easy keywords (launch batch)

Fourteen trash pickup pages (`src/services_trash1.js`), four Texas recycling center pages with a new `/recycling-centers/texas/` hub (`src/services_recycling_tx.js`), images in `src/images_trash1.js`, and three facilities in `src/curated_b5.js` (Forty West in Hagerstown, Hinton Landfill, Garland Transfer Station). Picked from the keyword file: average difficulty 10 to 20 and at least 700 searches a month for most of them. Pages run 1,190 to 2,190 words including navigation text.

- Every page has something city-specific beyond the template: a neighborhood table (Bowie), alternating weeks (San Angelo), zone days (Surprise), 2027 holiday dates (Houston, Mesquite), current fees (Phoenix, Garland, Hagerstown).
- Gaps are listed on the page under "Not verified yet" and never guessed.
- **Refresh in January 2027:** Baltimore County schedule and holidays (posts January 1), Surprise holiday list, Hagerstown holiday closings.
- **Skipped:** Prince George's County (site refuses access), Grand Prairie (schedule only behind an address search).
- Next candidates: Richardson, Mansfield, Keller, Goodyear, Flower Mound, Carrollton, Tyler, Pearland, Glendale, Gilbert trash pickup.

### 29/12/2026: trash pickup batch 2, Texas recycling batch 2, dumpster rental hub

Thirteen trash pickup pages (`src/services_trash2.js`), five Texas recycling center pages (`src/services_recycling_tx2.js`), images in `src/images_trash2.js`, and seven dumpster rental pages (`scripts/dumpster_pages.mjs`: hub, 10, 15, 20, 30 and 40 yard, concrete).

- **Dumpster pages:** rental company pages sell one size. Ours show the weight side: what the load weighs, where the weight limit bites before the box is full, and what the same load costs at a public dump using the fees we checked. Size and weight figures are ranges with a source; the pages say when a number is an estimate.
- **Concrete:** the EPA 860 lb per cubic yard figure is for loose broken concrete. Solid concrete is about 4,050 lb per cubic yard. Do not mix them.
- **Skipped (site refused access on 29/12):** Avondale, Peoria, Tucson, Glendale, Mesa, San Antonio, Goodyear, Waco, Tyler, Denton, Keller, Lubbock, Richardson, Flower Mound. Try again from a normal browser.
- **Refresh in January 2027:** Midland cart fee, Grapevine and Mansfield 2027 holiday schedules, Pearland recycling closures.

### 30/12/2026: whole-site SEO and GEO pass

Crawled all 869 pages. Indexed pages had no broken links or duplicate titles, but several were short or had few links in.

- **Longer pages:** the 15, 20, 30 and 40 yard dumpster pages, `/guides/`, `/about/` and `/recycling-centers/maryland/` (county recycling rates for 2024 from the state's 2025 report). Refresh the Maryland rates each spring when the new report comes out.
- **New hubs:** `/trash-pickup/texas/` and `/trash-pickup/maryland/`. A new trash pickup page in those states needs an entry in `src/trash_states.js`; the render stops without it.
- **Facility pages:** a table comparing the site with the nearest five checked sites, opening hours and fees as structured data, more links to hubs and guides.
- **Fee tables on the state hubs** now use the hand-checked rates in `src/price_table.js`. Before that, seven sites showed a wrong rate or minimum there.
- **Batch 6** (`src/curated_b6.js`): Creedmoor (Texas Disposal Systems), Georgetown, Brownwood, Worcester, St. Mary's, Garrett, Cerbat, Mohave Valley, Russell Gulch, Huachuca City; Buckhead Mesa unblocked in `curated.js`.
- **Bad coordinates:** ten Texas sites have a position in the wrong part of the state on the TCEQ list. They are in `BAD_COORDS` in `src/index.js`; check new sites against their county.
- **Refresh:** Mohave County 2026 rates can come off both pages after January 1, 2027. Texas Disposal Systems revises its sheet about once a year in June.
- **Skipped:** Grand Prairie (site refuses access), Laredo, El Paso and Stephenville (no current fee page found), Lake Havasu City (hours only, no rates).

About 695 facility pages still say "call before you go" and stay `noindex, follow`. They open for indexing only when hours, fees and photos have been checked.
