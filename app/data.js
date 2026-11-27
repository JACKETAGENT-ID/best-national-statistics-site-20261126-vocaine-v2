// StatAtlas data: 24 countries, 6 continents, 10 indicators each.
// Reference year 2024 unless an indicator says otherwise. All figures are
// published statistics, rounded for display; every indicator names its
// source and year on the Sources page and beside each table.
// Primary sources: World Bank World Development Indicators (2024),
// IMF World Economic Outlook October 2025, UN World Population Prospects
// 2024, ILO modelled estimates (2024), ITU (2024), FAO Global Forest
// Resources Assessment (2020), Global Carbon Budget / Our World in Data.

export const META = {
  countries: 24,
  continents: 6,
  indicators: 10,
  referenceYear: 2024,
  updated: "26 November 2026",
};

export const INDICATORS = [
  { key: "pop", label: "Population", unit: "million people", short: "Population", source: "UN World Population Prospects 2024", year: 2024, higherBetter: null, decimals: 1, format: "millions" },
  { key: "gdp", label: "GDP, nominal", unit: "billion US$", short: "GDP", source: "World Bank WDI / IMF WEO Oct 2025", year: 2024, higherBetter: null, decimals: 0, format: "billions" },
  { key: "gdppc", label: "GDP per capita", unit: "US$", short: "GDP per capita", source: "World Bank WDI", year: 2024, higherBetter: true, decimals: 0, format: "dollars" },
  { key: "life", label: "Life expectancy at birth", unit: "years", short: "Life expectancy", source: "World Bank WDI (UN WPP)", year: 2024, higherBetter: true, decimals: 1, format: "plain" },
  { key: "medianAge", label: "Median age", unit: "years", short: "Median age", source: "UN World Population Prospects 2024", year: 2024, higherBetter: null, decimals: 1, format: "plain" },
  { key: "unemp", label: "Unemployment rate", unit: "% of labour force", short: "Unemployment", source: "ILO modelled estimates", year: 2024, higherBetter: false, decimals: 1, format: "percent" },
  { key: "infl", label: "Consumer price inflation", unit: "% per year", short: "Inflation", source: "IMF World Economic Outlook Oct 2025", year: 2024, higherBetter: false, decimals: 1, format: "percent" },
  { key: "co2", label: "CO2 emissions per capita", unit: "tonnes per person", short: "CO2 per capita", source: "Global Carbon Budget 2024", year: 2023, higherBetter: false, decimals: 1, format: "plain" },
  { key: "internet", label: "People using the internet", unit: "% of population", short: "Internet use", source: "ITU World Telecommunication Indicators", year: 2024, higherBetter: true, decimals: 0, format: "percent" },
  { key: "forest", label: "Forest area", unit: "% of land area", short: "Forest cover", source: "FAO Global Forest Resources Assessment", year: 2020, higherBetter: null, decimals: 1, format: "percent" },
];

// gdpSeries: GDP per capita, current US$, 2020-2024 (World Bank WDI, rounded).
// Values are the published series; the chart on each country page draws them.
export const COUNTRIES = [
  {
    code: "NGA", name: "Nigeria", continent: "Africa", capital: "Abuja",
    pop: 232.7, gdp: 253, gdppc: 1083, life: 54.6, medianAge: 18.1, unemp: 4.3, infl: 33.2, co2: 0.6, internet: 45, forest: 7.7,
    gdpSeries: [2090, 2070, 2197, 1597, 1083],
    blurb: "Africa's most populous country; its 2024 GDP per capita fell sharply after the naira was floated in 2023, while inflation averaged a third.",
    fact: "Lowest life expectancy of the 24 countries in this atlas (54.6 years, 2024) and the youngest median age (18.1 years).",
  },
  {
    code: "EGY", name: "Egypt", continent: "Africa", capital: "Cairo",
    pop: 116.5, gdp: 380, gdppc: 3260, life: 70.5, medianAge: 24.9, unemp: 6.9, infl: 33.3, co2: 2.2, internet: 72, forest: 0.1,
    gdpSeries: [3610, 3930, 4290, 4050, 3260],
    blurb: "The Arab world's most populous country; a 2024 currency devaluation cut dollar GDP per capita by a fifth in one year.",
    fact: "Almost no forest cover (0.1% of land area) — the lowest of the 24 — while 72% of Egyptians use the internet.",
  },
  {
    code: "ZAF", name: "South Africa", continent: "Africa", capital: "Pretoria",
    pop: 64.0, gdp: 379, gdppc: 5920, life: 66.1, medianAge: 28.6, unemp: 31.9, infl: 4.4, co2: 7.0, internet: 75, forest: 7.6,
    gdpSeries: [5100, 7000, 6770, 6020, 5920],
    blurb: "Africa's most industrialised economy, held back by the highest unemployment rate in this atlas — nearly one worker in three.",
    fact: "Unemployment of 31.9% (2024) is the highest of the 24 countries, more than triple the atlas median.",
  },
  {
    code: "KEN", name: "Kenya", continent: "Africa", capital: "Nairobi",
    pop: 56.4, gdp: 113, gdppc: 2000, life: 66.7, medianAge: 20.1, unemp: 5.7, infl: 4.5, co2: 0.3, internet: 46, forest: 8.8,
    gdpSeries: [1860, 2040, 2100, 1980, 2000],
    blurb: "East Africa's largest economy and a mobile-money pioneer; among the lowest carbon footprints per person in the atlas.",
    fact: "CO2 of 0.3 tonnes per person (2023) is the lowest of the 24 countries — about one-forty-fifth of Australia's.",
  },
  {
    code: "CHN", name: "China", continent: "Asia", capital: "Beijing",
    pop: 1411.0, gdp: 18744, gdppc: 13290, life: 78.0, medianAge: 39.7, unemp: 5.1, infl: 0.2, co2: 8.0, internet: 78, forest: 24.5,
    gdpSeries: [10420, 12560, 12720, 12780, 13290],
    blurb: "The world's second-largest economy and largest by purchasing power; life expectancy of 78.0 nearly matches the United States.",
    fact: "GDP per capita rose from $10,420 in 2020 to $13,290 in 2024, while consumer inflation in 2024 was just 0.2%.",
  },
  {
    code: "IND", name: "India", continent: "Asia", capital: "New Delhi",
    pop: 1451.0, gdp: 3910, gdppc: 2695, life: 72.2, medianAge: 29.5, unemp: 4.9, infl: 4.7, co2: 1.9, internet: 55, forest: 24.6,
    gdpSeries: [1940, 2260, 2450, 2550, 2695],
    blurb: "The world's most populous country since 2023 and its fastest-growing large economy, with GDP per capita up 39% since 2020.",
    fact: "India passed China on population in 2023 (UN WPP 2024) and now holds about 1.45 billion people.",
  },
  {
    code: "JPN", name: "Japan", continent: "Asia", capital: "Tokyo",
    pop: 124.0, gdp: 4028, gdppc: 32490, life: 84.0, medianAge: 49.9, unemp: 2.5, infl: 2.7, co2: 8.1, internet: 86, forest: 68.4,
    gdpSeries: [39900, 39800, 34500, 33900, 32490],
    blurb: "The world's oldest large population — median age 49.9 — and its longest-lived: 84.0 years at birth in 2024.",
    fact: "Japan has the highest life expectancy (84.0 years) and the highest median age (49.9) of the 24 countries.",
  },
  {
    code: "IDN", name: "Indonesia", continent: "Asia", capital: "Jakarta",
    pop: 283.5, gdp: 1371, gdppc: 4836, life: 70.6, medianAge: 30.5, unemp: 4.9, infl: 2.3, co2: 2.4, internet: 79, forest: 48.9,
    gdpSeries: [3860, 4310, 4780, 4800, 4836],
    blurb: "The world's fourth most populous country and largest archipelago state; nearly half its land is still forest.",
    fact: "Forest covers 48.9% of Indonesia's land — the second-highest share among the Asian four in this atlas.",
  },
  {
    code: "DEU", name: "Germany", continent: "Europe", capital: "Berlin",
    pop: 84.6, gdp: 4686, gdppc: 55400, life: 81.7, medianAge: 46.8, unemp: 3.4, infl: 2.2, co2: 6.5, internet: 93, forest: 32.7,
    gdpSeries: [46200, 51100, 52900, 53900, 55400],
    blurb: "Europe's largest economy, built on manufacturing and exports; GDP per capita rose every year from 2020 to 2024.",
    fact: "Germany's $4.69 trillion economy (2024) is the third largest in the world, ahead of Japan and India.",
  },
  {
    code: "FRA", name: "France", continent: "Europe", capital: "Paris",
    pop: 68.4, gdp: 3160, gdppc: 46200, life: 83.5, medianAge: 42.3, unemp: 7.4, infl: 2.0, co2: 4.3, internet: 94, forest: 31.9,
    gdpSeries: [39500, 44900, 42400, 44800, 46200],
    blurb: "The EU's second-largest economy; life expectancy of 83.5 years is the highest in Europe in this atlas.",
    fact: "France's 83.5-year life expectancy trails only Japan and Australia among the 24 countries.",
  },
  {
    code: "GBR", name: "United Kingdom", continent: "Europe", capital: "London",
    pop: 69.3, gdp: 3686, gdppc: 53200, life: 81.5, medianAge: 40.1, unemp: 4.3, infl: 2.5, co2: 4.8, internet: 96, forest: 13.3,
    gdpSeries: [41300, 46900, 45800, 49100, 53200],
    blurb: "The world's sixth-largest economy in 2024; 96% of people are online, the highest internet share in this atlas.",
    fact: "Internet use of 96% is the joint-highest of the 24 countries, while forest cover of 13.3% is among Europe's lowest.",
  },
  {
    code: "POL", name: "Poland", continent: "Europe", capital: "Warsaw",
    pop: 36.6, gdp: 915, gdppc: 25000, life: 78.5, medianAge: 42.7, unemp: 2.9, infl: 3.7, co2: 7.4, internet: 88, forest: 31.0,
    gdpSeries: [15700, 17800, 18400, 22000, 25000],
    blurb: "Central Europe's largest economy; GDP per capita grew 59% from 2020 to 2024, the fastest rise of the European four.",
    fact: "Poland's GDP per capita rose from $15,700 (2020) to $25,000 (2024) — the steepest five-year climb in Europe here.",
  },
  {
    code: "USA", name: "United States", continent: "North America", capital: "Washington, D.C.",
    pop: 340.1, gdp: 28751, gdppc: 85800, life: 78.9, medianAge: 38.9, unemp: 4.0, infl: 2.9, co2: 13.7, internet: 92, forest: 33.9,
    gdpSeries: [63530, 70160, 76330, 80410, 85800],
    blurb: "The world's largest economy at $28.75 trillion in 2024 — more than the next three countries in this atlas combined.",
    fact: "The United States has the largest GDP ($28.75tn) and the highest GDP per capita ($85,800) of the 24 countries.",
  },
  {
    code: "CAN", name: "Canada", continent: "North America", capital: "Ottawa",
    pop: 39.9, gdp: 2244, gdppc: 56200, life: 82.3, medianAge: 41.2, unemp: 6.4, infl: 2.4, co2: 13.5, internet: 94, forest: 38.7,
    gdpSeries: [43200, 52200, 55400, 55500, 56200],
    blurb: "The world's second-largest country by land, with one of the highest carbon footprints per person and 94% of people online.",
    fact: "Canada's 13.5 tonnes of CO2 per person is the second-highest of the 24, just behind Australia.",
  },
  {
    code: "MEX", name: "Mexico", continent: "North America", capital: "Mexico City",
    pop: 130.9, gdp: 1856, gdppc: 14180, life: 75.7, medianAge: 30.1, unemp: 2.7, infl: 4.7, co2: 3.3, internet: 83, forest: 33.9,
    gdpSeries: [9400, 10300, 11500, 13400, 14180],
    blurb: "North America's second-largest economy; unemployment of 2.7% is among the lowest in this atlas.",
    fact: "Mexico's GDP per capita rose 51% from 2020 ($9,400) to 2024 ($14,180), the fastest of the North American four.",
  },
  {
    code: "CRI", name: "Costa Rica", continent: "North America", capital: "San José",
    pop: 5.1, gdp: 95, gdppc: 18600, life: 81.4, medianAge: 34.8, unemp: 7.6, infl: 0.8, co2: 1.5, internet: 88, forest: 54.5,
    gdpSeries: [12400, 12700, 13600, 15600, 18600],
    blurb: "Central America's standout on health and environment: life expectancy 81.4 years and over half its land under forest.",
    fact: "Costa Rica's life expectancy (81.4) beats the United States (78.9) despite GDP per capita less than a quarter of it.",
  },
  {
    code: "BRA", name: "Brazil", continent: "South America", capital: "Brasília",
    pop: 216.4, gdp: 2186, gdppc: 10100, life: 76.2, medianAge: 34.0, unemp: 6.6, infl: 4.4, co2: 2.2, internet: 83, forest: 59.4,
    gdpSeries: [6900, 7800, 9500, 10000, 10100],
    blurb: "South America's giant — home to most of the Amazon — with 59.4% of its land under forest, the most of any large country here.",
    fact: "Brazil holds the largest forest share (59.4%) of the 24 countries, and the ninth-largest population (216.4 million).",
  },
  {
    code: "ARG", name: "Argentina", continent: "South America", capital: "Buenos Aires",
    pop: 45.7, gdp: 604, gdppc: 13200, life: 78.2, medianAge: 33.1, unemp: 6.4, infl: 117.8, co2: 3.6, internet: 89, forest: 10.2,
    gdpSeries: [8500, 10700, 13700, 13800, 13200],
    blurb: "South America's second economy, living through the atlas's extreme outlier: consumer prices rose 117.8% in 2024.",
    fact: "Argentina's 2024 inflation of 117.8% is more than triple the next-highest country in this atlas (Nigeria, 33.2%).",
  },
  {
    code: "CHL", name: "Chile", continent: "South America", capital: "Santiago",
    pop: 20.1, gdp: 331, gdppc: 16500, life: 79.6, medianAge: 35.9, unemp: 8.4, infl: 4.3, co2: 4.0, internet: 93, forest: 24.5,
    gdpSeries: [13000, 16200, 15500, 16800, 16500],
    blurb: "The longest, narrowest country in the atlas; the highest GDP per capita in South America here, at $16,500.",
    fact: "Chile's life expectancy of 79.6 years is the highest in South America in this atlas.",
  },
  {
    code: "COL", name: "Colombia", continent: "South America", capital: "Bogotá",
    pop: 52.9, gdp: 419, gdppc: 7920, life: 77.3, medianAge: 31.7, unemp: 10.2, infl: 6.7, co2: 1.6, internet: 76, forest: 52.6,
    gdpSeries: [5300, 6200, 6700, 7000, 7920],
    blurb: "The only South American country here touching two oceans; over half its land is forest and unemployment is 10.2%.",
    fact: "Colombia's 52.6% forest cover is the second-highest in South America in this atlas, behind Brazil.",
  },
  {
    code: "AUS", name: "Australia", continent: "Oceania", capital: "Canberra",
    pop: 26.7, gdp: 1788, gdppc: 67000, life: 83.8, medianAge: 37.7, unemp: 4.1, infl: 3.2, co2: 14.6, internet: 95, forest: 16.6,
    gdpSeries: [52200, 61200, 65600, 64800, 67000],
    blurb: "Oceania's largest economy and the atlas's second-longest-lived people (83.8 years) — with its highest carbon footprint per person.",
    fact: "Australia emits 14.6 tonnes of CO2 per person (2023), the highest of the 24 countries.",
  },
  {
    code: "NZL", name: "New Zealand", continent: "Oceania", capital: "Wellington",
    pop: 5.3, gdp: 258, gdppc: 48700, life: 83.2, medianAge: 38.0, unemp: 4.9, infl: 3.7, co2: 6.5, internet: 96, forest: 38.4,
    gdpSeries: [41500, 48200, 47500, 48000, 48700],
    blurb: "Two islands with 83.2 years of life expectancy, 96% of people online, and more sheep than people — about five to one.",
    fact: "New Zealand's 96% internet use is joint-highest of the 24, and its 83.2-year life expectancy is third-highest.",
  },
  {
    code: "FJI", name: "Fiji", continent: "Oceania", capital: "Suva",
    pop: 0.93, gdp: 6, gdppc: 6450, life: 67.7, medianAge: 28.3, unemp: 4.3, infl: 3.4, co2: 1.3, internet: 77, forest: 56.6,
    gdpSeries: [4980, 5300, 6120, 6280, 6450],
    blurb: "The smallest country in this atlas — under a million people across 300 islands — with 56.6% of its land under forest.",
    fact: "Fiji is the smallest of the 24 countries (0.93 million people) and the only one whose whole economy is under $10 billion.",
  },
  {
    code: "PNG", name: "Papua New Guinea", continent: "Oceania", capital: "Port Moresby",
    pop: 10.4, gdp: 32, gdppc: 3080, life: 66.2, medianAge: 23.2, unemp: 2.6, infl: 4.2, co2: 0.7, internet: 26, forest: 71.7,
    gdpSeries: [2720, 2980, 3150, 3060, 3080],
    blurb: "The most linguistically diverse place on Earth — over 800 languages — and the most forested country in this atlas.",
    fact: "Papua New Guinea has the highest forest cover (71.7%) and the lowest internet use (26%) of the 24 countries.",
  },
];

export const CONTINENTS = ["Africa", "Asia", "Europe", "North America", "South America", "Oceania"];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code);
}

export function rankedCountries(indicatorKey) {
  const ind = INDICATORS.find((i) => i.key === indicatorKey);
  const rows = COUNTRIES.map((c) => ({ country: c, value: c[indicatorKey] }));
  rows.sort((a, b) => b.value - a.value);
  return { indicator: ind, rows };
}

export function medianOf(indicatorKey) {
  const vals = COUNTRIES.map((c) => c[indicatorKey]).sort((a, b) => a - b);
  const n = vals.length;
  return (vals[n / 2 - 1] + vals[n / 2]) / 2;
}

export function formatValue(indicatorKey, value) {
  const ind = INDICATORS.find((i) => i.key === indicatorKey);
  if (value === null || value === undefined) return "—";
  if (ind.format === "millions") return value.toLocaleString("en-US", { maximumFractionDigits: 1 }) + " m";
  if (ind.format === "billions") return "$" + value.toLocaleString("en-US") + " bn";
  if (ind.format === "dollars") return "$" + value.toLocaleString("en-US");
  if (ind.format === "percent") return value.toLocaleString("en-US", { maximumFractionDigits: 1 }) + "%";
  return value.toLocaleString("en-US", { maximumFractionDigits: ind.decimals });
}
