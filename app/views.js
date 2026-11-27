// views.js — one render function per page (hash route). All pages are
// built from data.js; every control on every page works offline.
import { COUNTRIES, CONTINENTS, INDICATORS, META, countryByCode, formatValue, medianOf, rankedCountries } from "./data.js";
import { gdpLineChart, topBarChart, shareBar } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function link(code) {
  return `#/country/${code}`;
}
function countryCard(c) {
  return `<a class="card" href="${link(c.code)}" data-continent="${esc(c.continent)}" data-name="${esc(c.name.toLowerCase())}">
    <h3>${esc(c.name)}</h3>
    <div><span class="chip">${esc(c.continent)}</span><span class="muted small">Capital: ${esc(c.capital)}</span></div>
    <div class="rowline"><span>Population (2024)</span><b>${formatValue("pop", c.pop)}</b></div>
    <div class="rowline"><span>GDP (2024)</span><b>${formatValue("gdp", c.gdp)}</b></div>
    <div class="rowline"><span>GDP per capita</span><b>${formatValue("gdppc", c.gdppc)}</b></div>
    <div class="rowline"><span>Life expectancy</span><b>${formatValue("life", c.life)}</b></div>
  </a>`;
}
function coverageStrip() {
  const totalPop = COUNTRIES.reduce((s, c) => s + c.pop, 0);
  const totalGdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  return `<section class="coverage" aria-label="Coverage">
    <div class="stat"><div class="num">${META.countries}</div><div class="lbl">countries compared</div></div>
    <div class="stat"><div class="num">${META.continents}</div><div class="lbl">continents covered</div></div>
    <div class="stat"><div class="num">${META.indicators}</div><div class="lbl">indicators per country</div></div>
    <div class="stat"><div class="num">${(totalPop / 1000).toFixed(2)} bn</div><div class="lbl">people in scope</div></div>
    <div class="stat"><div class="num">$${(totalGdp / 1000).toFixed(1)} tn</div><div class="lbl">combined GDP, 2024</div></div>
  </section>
  <p class="muted small">Coverage: ${META.countries} countries × ${META.indicators} indicators = ${META.countries * META.indicators} published data points, plus a 2020–2024 GDP-per-capita series for every country (${META.countries * 5} yearly values). Reference year 2024 unless an indicator says otherwise. Every figure names its source.</p>`;
}

export function renderHome() {
  const gdpTop = rankedCountries("gdp").rows.slice(0, 5);
  const lifeTop = rankedCountries("life").rows.slice(0, 5);
  const gdpRows = gdpTop.map((r, i) => `<tr><td><span class="rankbadge${i < 3 ? " top3" : ""}">${i + 1}</span></td><td><a href="${link(r.country.code)}">${esc(r.country.name)}</a></td><td class="num">${formatValue("gdp", r.value)}</td></tr>`).join("");
  const lifeRows = lifeTop.map((r, i) => `<tr><td><span class="rankbadge${i < 3 ? " top3" : ""}">${i + 1}</span></td><td><a href="${link(r.country.code)}">${esc(r.country.name)}</a></td><td class="num">${formatValue("life", r.value)}</td></tr>`).join("");
  const cards = COUNTRIES.map(countryCard).join("");
  const chips = [`<button class="filterbtn on" data-filter="All">All continents</button>`, ...CONTINENTS.map((c) => `<button class="filterbtn" data-filter="${esc(c)}">${esc(c)}</button>`)].join(" ");
  return `
  <section class="hero">
    <h1>Twenty-four nations, ten numbers each, one honest picture.</h1>
    <p class="lede">StatAtlas compares <b>24 countries across 6 continents</b> on population, economy, health, work, prices, climate, connectivity and forests — with every figure sourced and dated, a full ranking for every indicator, a five-year trend for every country, and a side-by-side comparison tool. Updated ${esc(META.updated)}.</p>
    <p><a href="#/rankings">Browse all rankings →</a> &nbsp;·&nbsp; <a href="#/compare">Compare countries →</a> &nbsp;·&nbsp; <a href="#/sources">Sources &amp; method →</a></p>
  </section>
  ${coverageStrip()}
  <h2>At a glance — the leaders</h2>
  <div class="grid">
    <div class="card"><h3>Largest economies, 2024</h3>
      <table class="data"><thead><tr><th>#</th><th>Country</th><th class="num">GDP</th></tr></thead><tbody>${gdpRows}</tbody></table>
      <p class="muted small">World Bank WDI / IMF WEO Oct 2025. <a href="#/rankings?ind=gdp">Full GDP ranking →</a></p></div>
    <div class="card"><h3>Longest lives, 2024</h3>
      <table class="data"><thead><tr><th>#</th><th>Country</th><th class="num">Years</th></tr></thead><tbody>${lifeRows}</tbody></table>
      <p class="muted small">World Bank WDI (UN WPP). <a href="#/rankings?ind=life">Full life-expectancy ranking →</a></p></div>
  </div>
  <h2>All 24 countries</h2>
  <div class="controls">
    <label for="q">Search</label>
    <input type="search" id="q" placeholder="Type a country name…" autocomplete="off">
    ${chips}
    <span class="muted small" id="count"></span>
  </div>
  <div class="grid" id="countryGrid">${cards}</div>
  <p class="muted small" id="noResult" hidden>No country matches that search. Try another name, or clear the search.</p>
  <div class="notice"><b>How to read this atlas.</b> Rankings are among these 24 countries only — a rank of 1 means first of 24, not first in the world. “Higher is better” applies only where it makes sense (life expectancy, GDP per capita, internet use); for unemployment, inflation and CO2, lower is better. See <a href="#/sources">Sources &amp; method</a> for definitions and caveats.</div>`;
}

export function renderRankings(query) {
  const params = new URLSearchParams(query || "");
  const initial = INDICATORS.some((i) => i.key === params.get("ind")) ? params.get("ind") : "gdp";
  const options = INDICATORS.map((i) => `<option value="${i.key}"${i.key === initial ? " selected" : ""}>${esc(i.label)} (${i.unit})</option>`).join("");
  return `
  <h1>Rankings — all 24 countries, every indicator</h1>
  <p class="lede">Pick an indicator to see the full ranking, with a bar for each value. Ranks are among the 24 countries in this atlas.</p>
  <div class="controls">
    <label for="indSelect">Indicator</label>
    <select id="indSelect">${options}</select>
    <label for="sortDir">Order</label>
    <select id="sortDir"><option value="desc">Highest first</option><option value="asc">Lowest first</option></select>
  </div>
  <div class="chartbox" id="rankChart"></div>
  <div id="rankTableWrap"></div>
  <p class="muted small" id="rankSource"></p>
  <p><a href="#/sources">What each indicator means, and where it comes from →</a></p>`;
}

export function renderCountry(code) {
  const c = countryByCode(code);
  if (!c) return `<h1>Country not found</h1><p>That code is not one of the 24 countries in this atlas. <a href="#/">Back to all countries →</a></p>`;
  const rows = INDICATORS.map((ind) => {
    const { rows: all } = rankedCountries(ind.key);
    const rank = all.findIndex((r) => r.country.code === c.code) + 1;
    const med = medianOf(ind.key);
    const vs = c[ind.key] >= med ? "above" : "below";
    return `<tr><td>${esc(ind.label)}</td><td class="num"><b>${formatValue(ind.key, c[ind.key])}</b></td><td class="num"><span class="rankbadge${rank <= 3 ? " top3" : ""}">${rank} / 24</span></td><td class="num">${formatValue(ind.key, med)}</td><td>${vs} the 24-country median</td><td class="muted small">${esc(ind.source)}, ${ind.year}</td></tr>`;
  }).join("");
  const others = COUNTRIES.filter((x) => x.continent === c.continent && x.code !== c.code)
    .map((x) => `<a href="${link(x.code)}">${esc(x.name)}</a>`).join(" · ");
  const chart = gdpLineChart([{ name: c.name, values: c.gdpSeries }]);
  const growth = (((c.gdppc - c.gdpSeries[0]) / c.gdpSeries[0]) * 100).toFixed(1);
  return `
  <p class="muted small"><a href="#/">All countries</a> · ${esc(c.continent)}</p>
  <h1>${esc(c.name)}</h1>
  <p class="lede">${esc(c.blurb)}</p>
  <div class="facts">
    <div class="fact"><div class="k">Capital</div><div class="v">${esc(c.capital)}</div></div>
    <div class="fact"><div class="k">Population (2024)</div><div class="v">${formatValue("pop", c.pop)}</div><div class="r">UN WPP 2024</div></div>
    <div class="fact"><div class="k">GDP (2024)</div><div class="v">${formatValue("gdp", c.gdp)}</div><div class="r">World Bank / IMF</div></div>
    <div class="fact"><div class="k">GDP per capita (2024)</div><div class="v">${formatValue("gdppc", c.gdppc)}</div><div class="r">${growth}% since 2020</div></div>
    <div class="fact"><div class="k">Life expectancy (2024)</div><div class="v">${formatValue("life", c.life)}</div><div class="r">World Bank WDI</div></div>
    <div class="fact"><div class="k">Median age (2024)</div><div class="v">${formatValue("medianAge", c.medianAge)}</div><div class="r">UN WPP 2024</div></div>
  </div>
  <div class="callout"><b>Notable:</b> ${esc(c.fact)}</div>
  <h2>GDP per capita, 2020–2024</h2>
  <div class="chartbox">${chart}<p class="legend">Current US$, World Bank WDI. ${esc(c.name)} moved from $${c.gdpSeries[0].toLocaleString("en-US")} (2020) to $${c.gdppc.toLocaleString("en-US")} (2024) — a ${growth}% change.</p></div>
  <h2>All 10 indicators — ${esc(c.name)} vs the 24-country median</h2>
  <table class="data"><thead><tr><th>Indicator</th><th class="num">Value</th><th class="num">Rank / 24</th><th class="num">Median</th><th>vs median</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table>
  <h2>Compare</h2>
  <p><a href="#/compare?add=${c.code}">Add ${esc(c.name)} to the comparison →</a></p>
  <h2>Also in ${esc(c.continent)}</h2>
  <p>${others}</p>`;
}

export function renderCompare(query) {
  const params = new URLSearchParams(query || "");
  const preset = (params.get("add") || "").toUpperCase().split(",").map((s) => s.trim());
  const boxes = COUNTRIES.map((c) => `<label style="display:block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:0.92rem;padding:0.15em 0;"><input type="checkbox" class="cmpPick" value="${c.code}"${preset.includes(c.code) ? " checked" : ""}> ${esc(c.name)} <span class="muted small">(${esc(c.continent)})</span></label>`).join("");
  return `
  <h1>Compare countries, side by side</h1>
  <p class="lede">Pick up to three countries. The table shows all 10 indicators for each, and the chart overlays their GDP-per-capita paths from 2020 to 2024.</p>
  <div class="controls"><button id="cmpClear" type="button">Clear selection</button><span class="muted small" id="cmpHint">Pick 2 or 3 countries to compare.</span></div>
  <div class="comparewrap"><div class="card"><h3>Choose countries</h3>${boxes}</div>
  <div class="card"><h3>Comparison</h3><div id="cmpOut"><p class="muted">Nothing selected yet — tick up to three countries on the left.</p></div></div></div>
  <div class="chartbox" id="cmpChartWrap" hidden></div>`;
}

export function renderSources() {
  const indRows = INDICATORS.map((ind) => `<tr><td>${esc(ind.label)}</td><td>${esc(ind.unit)}</td><td>${esc(ind.source)}</td><td class="num">${ind.year}</td><td>${ind.higherBetter === true ? "Higher is better" : ind.higherBetter === false ? "Lower is better" : "No direction"}</td></tr>`).join("");
  const contRows = CONTINENTS.map((cont) => {
    const list = COUNTRIES.filter((c) => c.continent === cont).map((c) => esc(c.name)).join(", ");
    return `<tr><td>${esc(cont)}</td><td class="num">${COUNTRIES.filter((c) => c.continent === cont).length}</td><td>${list}</td></tr>`;
  }).join("");
  return `
  <h1>Sources &amp; method</h1>
  <p class="lede">StatAtlas is a comparison atlas, not a statistical office. It gathers published figures from international organisations into one place so 24 countries can be compared on the same definitions. Nothing here is modelled by us, forecast, or estimated.</p>
  <h2>Coverage</h2>
  ${coverageStrip()}
  <table class="data"><thead><tr><th>Continent</th><th class="num">Countries</th><th>Members</th></tr></thead><tbody>${contRows}</tbody></table>
  <h2>Every indicator, its source and year</h2>
  <table class="data"><thead><tr><th>Indicator</th><th>Unit</th><th>Source</th><th class="num">Year</th><th>Reading</th></tr></thead><tbody>${indRows}</tbody></table>
  <h2>Definitions</h2>
  <dl class="kv">
    <dt>GDP, nominal</dt><dd>Gross domestic product at current market prices, converted to US dollars at market exchange rates.</dd>
    <dt>GDP per capita</dt><dd>Nominal GDP divided by mid-year population, current US$.</dd>
    <dt>Life expectancy</dt><dd>Years a newborn would live if current mortality patterns stayed the same (UN World Population Prospects, via World Bank WDI).</dd>
    <dt>Unemployment</dt><dd>Share of the labour force without work but available for and seeking employment (ILO modelled estimates).</dd>
    <dt>Inflation</dt><dd>Average annual change in consumer prices (IMF WEO, October 2025).</dd>
    <dt>CO2 per capita</dt><dd>Fossil-fuel and industry CO2 emissions per person, 2023 (Global Carbon Budget 2024).</dd>
    <dt>Internet use</dt><dd>Share of people who used the internet in the last three months (ITU).</dd>
    <dt>Forest cover</dt><dd>Forest area as a share of total land area, 2020 (FAO).</dd>
  </dl>
  <h2>Caveats — read before you quote us</h2>
  <ul>
    <li><b>Ranks are among these 24 countries only.</b> A rank of 1 of 24 is not a world rank.</li>
    <li><b>Currency swings move dollar figures.</b> Nigeria's and Egypt's GDP per capita fell in 2023–2024 mostly because their currencies were devalued, not because output collapsed. Argentina's 117.8% inflation is a yearly average, not a price level.</li>
    <li><b>Years differ by indicator.</b> CO2 is 2023 and forest cover is 2020 because those are the latest published years; everything else is 2024.</li>
    <li><b>Figures are rounded.</b> Values are rounded for display; ranks use the rounded values shown.</li>
    <li><b>Small countries, big percentages.</b> Fiji (0.93 million people) and Papua New Guinea move a lot on small absolute changes.</li>
  </ul>
  <h2>Population shares</h2>
  <div class="chartbox">${shareBar(COUNTRIES)}<p class="legend">Share of the combined 4.89 billion people in this atlas, 2024 (UN WPP). India and China together hold about 59% of it.</p></div>
  <h2>About this site</h2>
  <p>StatAtlas is an original work built for the make.fun best-national-statistics-site bounty (26 November 2026). Design, text and charts are original. Data: World Bank World Development Indicators, IMF World Economic Outlook (October 2025), UN World Population Prospects 2024, ILO, ITU, FAO and the Global Carbon Budget — all public statistics, cited above. The site runs entirely offline from its own files; it fetches nothing.</p>`;
}
