// Case study page. Plain JavaScript, no libraries: every chart is drawn from data/summary.js.
const GITHUB_USER = "krishu1234512345-alt";
const $ = (id) => document.getElementById(id);
const num = (n) => Math.round(n).toLocaleString("en-IN");
const inr = (n) => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} lakh` : `₹${num(n)}`;
const day = (iso) => new Date(iso + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" });

const PROJECTS = [
  ["amazon-india-sales-sql", "SQL analytics", "Star schema and 22 business questions answered in SQL"],
  ["amazon-india-sales-data-analysis", "Python data analysis", "Cleaning, charts and hypothesis tests"],
  ["amazon-india-sales-data-science", "Data science", "Leakage audit, demand forecast, customer segments, restock plan"],
  ["amazon-india-sales-excel-dashboard", "Excel dashboard", "Live-formula workbook with filters, lookup and what-if sheet"],
  ["amazon-india-sales-bi-dashboard", "BI dashboard", "Interactive Streamlit dashboard and a Power BI guide"],
  ["amazon-india-sales-website", "Web development", "This page: HTML, CSS and JavaScript without libraries"],
  ["amazon-india-sales-android-app", "Android app", "Offline Kotlin and Jetpack Compose app for the same numbers"],
];

// Line chart with an optional shaded range. rows: [{label, value, low, high, tip}]
function lineChart(el, rows, { average = false, unit = (v) => v, label }) {
  const W = el.clientWidth, H = W < 520 ? 230 : 320, L = 52, R = 8, T = 12, B = 28;
  const top = Math.max(...rows.map((r) => r.high ?? r.value)) * 1.08;
  const x = (i) => L + (i * (W - L - R)) / (rows.length - 1), y = (v) => T + (1 - v / top) * (H - T - B);
  const path = (vals) => vals.map((v, i) => v == null ? "" : `${i && vals[i - 1] != null ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const avg = rows.map((_, i) => i < 6 ? null : rows.slice(i - 6, i + 1).reduce((s, r) => s + r.value, 0) / 7);
  const step = 10 ** Math.floor(Math.log10(top / 2)) * (top / 10 ** Math.floor(Math.log10(top / 2)) > 5 ? 2 : 1);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">`;
  for (let v = 0; v <= top; v += step) s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e8eaf0"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${unit(v)}</text>`;
  const every = Math.ceil(rows.length / (W < 520 ? 4 : 7));
  rows.forEach((r, i) => { if (i % every === 0) s += `<text x="${x(i)}" y="${H - 6}" text-anchor="${i ? "middle" : "start"}">${r.label}</text>`; });
  if (rows[0].low != null) s += `<path d="${path(rows.map((r) => r.high))}${[...rows.keys()].reverse().map((i) => `L${x(i)},${y(rows[i].low)}`).join("")}Z" fill="#257de0" opacity=".14"/>`;
  s += `<path d="${path(rows.map((r) => r.value))}" fill="none" stroke="${average ? "#b9becb" : "#257de0"}" stroke-width="${average ? 1.5 : 2.5}"/>`;
  if (average) s += `<path d="${path(avg)}" fill="none" stroke="#257de0" stroke-width="2.5"/>`;
  s += `<line class="cross" y1="${T}" y2="${H - B}" stroke="#191b2a" stroke-dasharray="3 3" visibility="hidden"/></svg>`;
  el.innerHTML = s;
  const cross = el.querySelector(".cross");
  el.onpointermove = (e) => {
    const box = el.getBoundingClientRect();
    const i = Math.max(0, Math.min(rows.length - 1, Math.round(((e.clientX - box.left - L) / (W - L - R)) * (rows.length - 1))));
    cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.setAttribute("visibility", "visible");
    $("tip").textContent = rows[i].tip + (average && avg[i] ? `, 7-day average ${inr(avg[i])}` : ""); $("tip").hidden = false;
    $("tip").style.left = Math.max(8, Math.min(innerWidth - $("tip").offsetWidth - 8, e.clientX + 14)) + "px"; $("tip").style.top = e.clientY - 44 + "px";
  };
  el.onpointerleave = () => { cross.setAttribute("visibility", "hidden"); $("tip").hidden = true; };
}

const table = (heads, rows) => `<table><thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${typeof c === "string" && i === 1 && !c.startsWith("₹") ? " class=\"l\"" : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

function rank(d, view) {
  const v = {
    categories: ["Sets and kurtas make 77% of net sales", d.categories.slice(0, 6).map((c) => [c.name, c.net, inr(c.net)])],
    states: ["Three states bring in 40% of net sales", d.states.slice(0, 10).map((c) => [c.name, c.net, inr(c.net)])],
    sizes: ["M, L and XL are half of all units", d.sizes.map((c) => [c.name, c.pct, c.pct + "%"])],
  }[view];
  $("rank-title").textContent = v[0];
  const max = Math.max(...v[1].map((r) => r[1]));
  $("rank").innerHTML = v[1].map(([n, x, t]) => `<div class="bar"><span>${n}</span><span class="track"><i style="width:${(x / max) * 58}%"></i><b>${t}</b></span></div>`).join("");
  document.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === view));
}

// Same assumptions as the What_If sheet in the Excel project.
const SCENARIO = { sellerLines: 39277, seller: 6861 / 39277, amazon: 11471 / 89698, valuePerKeptLine: 649.77, laterReturned: 0.0683 };
function scenario() {
  const share = $("gap").value / 100, lines = SCENARIO.sellerLines * (SCENARIO.seller - SCENARIO.amazon) * share;
  $("gap-out").textContent = Math.round(share * 100) + "%";
  $("r-lines").textContent = num(lines); $("r-inr").textContent = inr(lines * (1 - SCENARIO.laterReturned) * SCENARIO.valuePerKeptLine);
}

function start() {
  const d = window.SALES, k = d.kpis, f = d.forecast.All;
  $("k-net").textContent = inr(k.netInr);
  $("kpis").innerHTML = [["Orders", num(k.orders)], ["Net sales", inr(k.netInr)], ["Average order", "₹" + num(k.avgOrderInr)], ["Lines cancelled", k.cancelPct + "%"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  $("s-rate").textContent = k.sellerCancelPct + "%"; $("a-rate").textContent = k.amazonCancelPct + "%";
  $("f-total").textContent = num(f.days.reduce((s, r) => s + r.units, 0)); $("f-err").textContent = f.errorPct + "%";
  $("m-leak").textContent = d.model.leakyAuc; $("m-true").textContent = d.model.honestAuc;
  $("trend-table").innerHTML = table(["Date", "Net sales"], d.daily.map((r) => [day(r.date), "₹" + num(r.net)]));
  $("restock").innerHTML = table(["SKU", "Category", "In stock", "Sold per day", "Days left", "Reorder"], d.restock.slice(0, 8).map((r) => [r.sku, r.category, r.stock, r.units_per_day, r.days_of_cover, r.reorder_units]));
  $("plist").innerHTML = PROJECTS.map(([repo, n, t]) => `<li><a href="https://github.com/${GITHUB_USER}/${repo}"><b>${n}</b><span>${t}</span></a></li>`).join("");
  const draw = () => {
    lineChart($("trend"), d.daily.map((r) => ({ label: day(r.date), value: r.net, tip: `${day(r.date)}: ${inr(r.net)}` })), { average: true, unit: (v) => v ? `₹${v / 1e5}L` : "0", label: "Daily net sales, April to June 2022" });
    lineChart($("forecast"), f.days.map((r) => ({ label: day(r.date), value: r.units, low: r.low, high: r.high, tip: `${day(r.date)}: ${num(r.units)} units (range ${num(r.low)} to ${num(r.high)})` })), { unit: num, label: "14 day unit forecast with 80% range" });
  };
  draw(); let last = innerWidth; addEventListener("resize", () => { if (innerWidth !== last) { last = innerWidth; draw(); } });
  rank(d, "categories"); document.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => rank(d, b.dataset.v)));
  $("gap").addEventListener("input", scenario); scenario();
}
start();
