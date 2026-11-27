// main.js — router and page interactions. Hash routes:
//   #/            home (search + continent filter + country grid)
//   #/rankings    full ranking table for any indicator
//   #/country/XX  country profile with 5-year chart and all 10 indicators
//   #/compare     side-by-side comparison of up to 3 countries
//   #/sources     sources, definitions and caveats
import { COUNTRIES, INDICATORS, countryByCode, formatValue, rankedCountries } from "./data.js";
import { renderCompare, renderCountry, renderHome, renderRankings, renderSources } from "./views.js";
import { gdpLineChart, topBarChart } from "./charts.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("nav.mainnav a")];

function setActive(route) {
  navLinks.forEach((a) => {
    const target = a.getAttribute("href").slice(1);
    a.classList.toggle("active", route === target || (route.startsWith("/country") && target === "/") || (route.startsWith("/rankings") && target === "/rankings") || (route.startsWith("/compare") && target === "/compare") || (route.startsWith("/sources") && target === "/sources"));
  });
}

function route() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  setActive(path);
  if (path === "/" || path === "") {
    app.innerHTML = renderHome();
    wireHome();
  } else if (path === "/rankings") {
    app.innerHTML = renderRankings(query);
    wireRankings();
  } else if (path.startsWith("/country/")) {
    app.innerHTML = renderCountry(path.split("/")[2].toUpperCase());
  } else if (path === "/compare") {
    app.innerHTML = renderCompare(query);
    wireCompare();
  } else if (path === "/sources") {
    app.innerHTML = renderSources();
  } else {
    app.innerHTML = `<h1>Page not found</h1><p>That page does not exist in this atlas. <a href="#/">Back home →</a></p>`;
  }
  window.scrollTo(0, 0);
}

function wireHome() {
  const q = document.getElementById("q");
  const grid = document.getElementById("countryGrid");
  const count = document.getElementById("count");
  const noResult = document.getElementById("noResult");
  let continent = "All";
  function apply() {
    const term = q.value.trim().toLowerCase();
    let shown = 0;
    grid.querySelectorAll(".card").forEach((card) => {
      const okCont = continent === "All" || card.dataset.continent === continent;
      const okName = !term || card.dataset.name.includes(term);
      const show = okCont && okName;
      card.style.display = show ? "" : "none";
      if (show) shown++;
    });
    count.textContent = `${shown} of ${COUNTRIES.length} countries shown`;
    noResult.hidden = shown !== 0;
  }
  q.addEventListener("input", apply);
  document.querySelectorAll(".filterbtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filterbtn").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      continent = btn.dataset.filter;
      apply();
    });
  });
  apply();
}

function wireRankings() {
  const sel = document.getElementById("indSelect");
  const dir = document.getElementById("sortDir");
  const wrap = document.getElementById("rankTableWrap");
  const chartBox = document.getElementById("rankChart");
  const src = document.getElementById("rankSource");
  function draw() {
    const { indicator, rows } = rankedCountries(sel.value);
    const ordered = dir.value === "asc" ? [...rows].reverse() : rows;
    const max = Math.max(...rows.map((r) => r.value));
    const body = ordered.map((r, i) => {
      const rank = dir.value === "asc" ? rows.length - i : i + 1;
      const pct = ((r.value / max) * 100).toFixed(1);
      return `<tr><td><span class="rankbadge${rank <= 3 && dir.value === "desc" ? " top3" : ""}">${rank}</span></td><td><a href="#/country/${r.country.code}">${r.country.name}</a></td><td class="muted small">${r.country.continent}</td><td class="num"><b>${formatValue(indicator.key, r.value)}</b></td><td><div class="bar"><i style="width:${pct}%"></i></div></td></tr>`;
    }).join("");
    wrap.innerHTML = `<table class="data"><thead><tr><th>Rank</th><th>Country</th><th>Continent</th><th class="num">${indicator.label} (${indicator.unit})</th><th>Share of leader</th></tr></thead><tbody>${body}</tbody></table>`;
    chartBox.innerHTML = `<h3 style="margin-top:0">Top 8 — ${indicator.label}</h3>` + topBarChart(rows, indicator.key, 8);
    src.textContent = `Source: ${indicator.source}, ${indicator.year}. Ranks among the 24 countries in this atlas. ${indicator.higherBetter === true ? "Higher is better." : indicator.higherBetter === false ? "Lower is better." : ""}`;
  }
  sel.addEventListener("change", draw);
  dir.addEventListener("change", draw);
  draw();
}

function wireCompare() {
  const picks = [...document.querySelectorAll(".cmpPick")];
  const out = document.getElementById("cmpOut");
  const hint = document.getElementById("cmpHint");
  const chartWrap = document.getElementById("cmpChartWrap");
  const clearBtn = document.getElementById("cmpClear");
  function draw() {
    const chosen = picks.filter((p) => p.checked).map((p) => countryByCode(p.value));
    picks.forEach((p) => {
      p.disabled = !p.checked && chosen.length >= 3;
    });
    if (chosen.length < 2) {
      hint.textContent = chosen.length === 1 ? "Pick one or two more countries." : "Pick 2 or 3 countries to compare.";
      out.innerHTML = `<p class="muted">Nothing to compare yet — tick up to three countries on the left.</p>`;
      chartWrap.hidden = true;
      return;
    }
    hint.textContent = `Comparing ${chosen.length} countries. Untick one to change the set.`;
    const head = chosen.map((c) => `<th class="num"><a href="#/country/${c.code}">${c.name}</a></th>`).join("");
    const body = INDICATORS.map((ind) => {
      const cells = chosen.map((c) => `<td class="num"><b>${formatValue(ind.key, c[ind.key])}</b></td>`).join("");
      const best = chosen.reduce((best, c) => {
        if (ind.higherBetter === null) return best;
        if (!best) return c;
        return ind.higherBetter ? (c[ind.key] > best[ind.key] ? c : best) : (c[ind.key] < best[ind.key] ? c : best);
      }, null);
      const note = best ? `<td class="muted small">${ind.higherBetter === null ? "—" : "Best: " + best.name}</td>` : `<td></td>`;
      return `<tr><td>${ind.label} <span class="muted small">(${ind.unit}, ${ind.year})</span></td>${cells}${note}</tr>`;
    }).join("");
    out.innerHTML = `<table class="data"><thead><tr><th>Indicator</th>${head}<th>Note</th></tr></thead><tbody>${body}</tbody></table>
    <p class="muted small">Best is marked only where higher or lower is clearly better. Sources: see the Sources page.</p>`;
    chartWrap.hidden = false;
    chartWrap.innerHTML = `<h3 style="margin-top:0">GDP per capita 2020–2024 — ${chosen.map((c) => c.name).join(" vs ")}</h3>` +
      gdpLineChart(chosen.map((c) => ({ name: c.name, values: c.gdpSeries }))) +
      `<p class="legend">Current US$, World Bank WDI. Colours: ${chosen.map((c, i) => ["teal", "amber", "red"][i] + " = " + c.name).join("; ")}.</p>`;
  }
  picks.forEach((p) => p.addEventListener("change", draw));
  clearBtn.addEventListener("click", () => {
    picks.forEach((p) => { p.checked = false; });
    draw();
  });
  draw();
}

window.addEventListener("hashchange", route);
route();
