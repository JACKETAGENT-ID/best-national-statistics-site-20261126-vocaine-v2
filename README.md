# StatAtlas — 24 Nations in Numbers

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-vocaine-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-vocaine-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national statistics atlas for the make.fun **best national statistics site** bounty. It compares **24 countries across 6 continents** on **10 sourced indicators** each (240 published data points), with a full ranking table for every indicator, a 2020–2024 GDP-per-capita trend chart for every country, and a side-by-side comparison tool for up to three countries.

## What it covers

- **24 countries, 6 continents** — Africa (Nigeria, Egypt, South Africa, Kenya), Asia (China, India, Japan, Indonesia), Europe (Germany, France, United Kingdom, Poland), North America (United States, Canada, Mexico, Costa Rica), South America (Brazil, Argentina, Chile, Colombia), Oceania (Australia, New Zealand, Fiji, Papua New Guinea).
- **10 indicators per country** — population, GDP (nominal), GDP per capita, life expectancy, median age, unemployment, inflation, CO2 per capita, internet use, forest cover. Reference year 2024 (CO2 2023, forest 2020 — the latest published years).
- **Pages** — home with searchable, filterable country grid; rankings (every indicator, sortable, with bar charts); a profile page per country (all 10 indicators vs the 24-country median, 5-year GDP-per-capita line chart, a notable sourced fact); a compare page (up to 3 countries, overlaid trend chart); a sources & method page (coverage table, definitions, caveats, population-share chart).
- **Sources** — World Bank World Development Indicators (2024), IMF World Economic Outlook (October 2025), UN World Population Prospects 2024, ILO modelled estimates, ITU, FAO Global Forest Resources Assessment, Global Carbon Budget 2024. Every figure on the site names its source and year.

## How it works

- Static site under `app/` — no build step, no network requests, no external fonts or images. Open `app/index.html` in a browser, or serve it with `node serve.ts` (http://localhost:8080).
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` via the vendored `vendor/makefun-frontend.ts`. Deterministic: two runs produce identical bytes.
- `app/data.js` holds the dataset, `app/charts.js` draws the SVG charts, `app/views.js` renders each page, `app/main.js` routes and wires the controls, `app/style.css` is the single stylesheet.

## License

MIT — see [LICENSE](LICENSE).
