// charts.js — small SVG chart builders. No library: every chart is drawn
// from the data in data.js as inline SVG, so the site needs no network.
import { formatValue } from "./data.js";

const YEARS = [2020, 2021, 2022, 2023, 2024];

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Line chart of GDP per capita 2020-2024 for one country, or several
// countries overlaid (compare page). Returns an SVG string.
export function gdpLineChart(seriesList, opts = {}) {
  const W = opts.width || 760;
  const H = opts.height || 300;
  const padL = 74, padR = 16, padT = 18, padB = 34;
  const all = seriesList.flatMap((s) => s.values);
  let max = Math.max(...all);
  let min = Math.min(...all);
  max = max * 1.08;
  min = Math.max(0, min * 0.85);
  const x = (i) => padL + (i * (W - padL - padR)) / (YEARS.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (H - padT - padB);
  const colors = ["#0e6b62", "#e8a317", "#b3382e", "#33544f"];
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="GDP per capita 2020 to 2024 line chart">`;
  // gridlines + y labels
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    out += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#e6e2d2" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="12" fill="#33544f">$${Math.round(v).toLocaleString("en-US")}</text>`;
  }
  YEARS.forEach((yr, i) => {
    out += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#33544f">${yr}</text>`;
  });
  seriesList.forEach((s, si) => {
    const color = colors[si % colors.length];
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    out += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    s.values.forEach((v, i) => {
      out += `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${color}"><title>${esc(s.name)} ${YEARS[i]}: $${v.toLocaleString("en-US")}</title></circle>`;
      out += `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="11" fill="#0f2e2b">$${Math.round(v / 1000)}k</text>`;
    });
  });
  out += "</svg>";
  return out;
}

// Horizontal bar chart: top N countries for one indicator. Returns SVG.
export function topBarChart(rows, indicatorKey, topN) {
  const top = rows.slice(0, topN);
  const max = Math.max(...top.map((r) => r.value));
  const W = 760;
  const rowH = 34;
  const H = top.length * rowH + 14;
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Top ${topN} by ${indicatorKey}">`;
  top.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(4, ((r.value / max) * 470));
    const label = r.country.name.length > 14 ? r.country.name.slice(0, 14) : r.country.name;
    out += `<text x="0" y="${y + 15}" font-size="13" fill="#0f2e2b">${esc(label)}</text>`;
    out += `<rect x="150" y="${y}" width="${w.toFixed(1)}" height="20" rx="4" fill="${i === 0 ? "#e8a317" : "#0e6b62"}"/>`;
    out += `<text x="${156 + w}" y="${y + 15}" font-size="13" font-weight="700" fill="#0f2e2b">${esc(formatValue(indicatorKey, r.value))}</text>`;
  });
  out += "</svg>";
  return out;
}

// Population share bar: each country's share of the 24-country total.
export function shareBar(countries) {
  const total = countries.reduce((s, c) => s + c.pop, 0);
  const sorted = [...countries].sort((a, b) => b.pop - a.pop);
  const W = 760;
  const rowH = 30;
  const H = sorted.length * rowH + 14;
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Population share of the 24 countries">`;
  sorted.forEach((c, i) => {
    const y = 8 + i * rowH;
    const share = (c.pop / total) * 100;
    const w = Math.max(2, share * 5.2);
    out += `<text x="0" y="${y + 14}" font-size="12" fill="#0f2e2b">${esc(c.name)}</text>`;
    out += `<rect x="150" y="${y}" width="${w.toFixed(1)}" height="18" rx="4" fill="#0e6b62"/>`;
    out += `<text x="${156 + w}" y="${y + 14}" font-size="12" fill="#33544f">${share.toFixed(1)}% · ${c.pop.toLocaleString("en-US")} m</text>`;
  });
  out += "</svg>";
  return out;
}
