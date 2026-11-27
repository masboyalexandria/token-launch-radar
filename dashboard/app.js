// Token Launch Radar — dashboard app (static, offline; data from data.js).
(function () {
  "use strict";
  var rows = window.RADAR_ROWS || [];
  var meta = window.RADAR_META || {};
  var $ = function (id) { return document.getElementById(id); };

  var state = { q: "", cat: "", sort: "radarScore", minTvl: 100000000, top100: false, sel: null };

  function fmtUsd(v) {
    if (v == null || isNaN(v)) return "—";
    if (v >= 1e9) return "$" + (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return "$" + (v / 1e6).toFixed(1) + "M";
    if (v >= 1e3) return "$" + (v / 1e3).toFixed(0) + "K";
    return "$" + v.toFixed(0);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function likeClass(v) { return v >= 75 ? "hi" : v >= 55 ? "mid" : "lo"; }

  // Header stats.
  function renderStats() {
    var total = meta.totals || {};
    var top = rows[0];
    $("stats").innerHTML =
      stat(fmtUsd(total.totalImpliedFdvUsd), "Total implied FDV") +
      stat(String(total.boardRows || rows.length), "Pre-token protocols") +
      stat(top ? esc(top.name) : "—", "#1 by radar score") +
      stat(top ? fmtUsd(top.impliedFdvUsd) : "—", "#1 implied FDV");
    var snap = (meta.snapshot && meta.snapshot.fetchedAt) || "";
    if (snap) $("snapDate").textContent = String(snap).slice(0, 10);
  }
  function stat(v, label) {
    return '<div class="stat"><b>' + v + "</b><span>" + label + "</span></div>";
  }

  // Category chips.
  var cats = [];
  (function () {
    var seen = {};
    rows.forEach(function (r) { if (!seen[r.category]) { seen[r.category] = 1; cats.push(r.category); } });
    cats.sort();
    var html = '<button class="chip on" data-cat="">All categories</button>';
    cats.forEach(function (c) {
      html += '<button class="chip" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    });
    $("cats").innerHTML = html;
    $("cats").addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      state.cat = b.getAttribute("data-cat");
      Array.prototype.forEach.call($("cats").children, function (el) {
        el.classList.toggle("on", el.getAttribute("data-cat") === state.cat);
      });
      render();
    });
  })();

  function filtered() {
    var q = state.q.trim().toLowerCase();
    var out = rows.filter(function (r) {
      if (state.cat && r.category !== state.cat) return false;
      if (r.tvlUsd < state.minTvl) return false;
      if (q) {
        var hay = (r.name + " " + r.category + " " + (r.chains || []).join(" ")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    out.sort(function (a, b) { return b[state.sort] - a[state.sort]; });
    if (state.top100) out = out.slice(0, 100);
    return out;
  }

  function render() {
    var list = filtered();
    $("count").textContent =
      list.length + " protocol" + (list.length === 1 ? "" : "s") +
      (state.cat ? " in " + state.cat : "") + " · ranked by " + state.sort.replace(/([A-Z])/g, " $1").toLowerCase();
    var html = "";
    list.forEach(function (r) {
      html += '<tr data-slug="' + esc(r.slug) + '"' + (state.sel === r.slug ? ' class="sel"' : "") + ">" +
        "<td>" + r.rank + "</td>" +
        '<td class="name"><b>' + esc(r.name) + "</b><small>" +
          (r.relatedEntries && r.relatedEntries.length ? "+" + r.relatedEntries.length + " related: " + esc(r.relatedEntries.slice(0, 2).join(", ")) : "") +
          "</small></td>" +
        '<td><span class="tag">' + esc(r.category) + "</span></td>" +
        '<td class="hide-m">' + esc((r.topChains || []).join(", ")) + "</td>" +
        '<td class="num">' + fmtUsd(r.tvlUsd) + "</td>" +
        '<td class="num">' + fmtUsd(r.impliedFdvUsd) + "</td>" +
        '<td class="num"><span class="like ' + likeClass(r.launchLikelihood) + '">' + r.launchLikelihood + "</span>" +
        ' <span class="bar"><i style="width:' + r.launchLikelihood + '%"></i></span></td>' +
        '<td class="num"><b>' + fmtUsd(r.radarScore) + "</b></td>" +
        "</tr>";
    });
    $("rows").innerHTML = html;
    $("empty").hidden = list.length > 0;
  }

  function showDetail(slug) {
    var r = null;
    for (var i = 0; i < rows.length; i++) if (rows[i].slug === slug) { r = rows[i]; break; }
    var box = $("detail");
    if (!r) { box.className = ""; box.innerHTML = ""; state.sel = null; render(); return; }
    state.sel = slug;
    var steps = r.farmPlan.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    var links = "";
    if (r.url) links += '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">Official site ↗</a>';
    links += '<a href="' + esc(r.defillamaUrl) + '" target="_blank" rel="noopener">DefiLlama ↗</a>';
    if (r.twitter) links += '<a href="https://x.com/' + esc(r.twitter) + '" target="_blank" rel="noopener">X @' + esc(r.twitter) + " ↗</a>";
    box.className = "open";
    box.innerHTML =
      "<h2>#" + r.rank + " · " + esc(r.name) + "</h2>" +
      '<p class="meta">' + esc(r.category) + " · " + esc((r.chains || []).join(", ")) +
      (r.relatedEntries && r.relatedEntries.length ? " · also tracked as: " + esc(r.relatedEntries.join(", ")) : "") + "</p>" +
      '<div class="dgrid">' +
      dstat(fmtUsd(r.tvlUsd), "TVL") +
      dstat(fmtUsd(r.impliedFdvUsd), "Implied FDV (est.)") +
      dstat("×" + r.categoryMultiple, "Category multiple") +
      dstat(String(r.launchLikelihood) + " / 100", "Launch likelihood") +
      dstat(fmtUsd(r.radarScore), "Radar score") +
      dstat(r.tvlChange7dPct == null ? "—" : (r.tvlChange7dPct >= 0 ? "+" : "") + r.tvlChange7dPct.toFixed(1) + "%", "TVL change (7d)") +
      dstat(String(r.audits), "Audits") +
      dstat(r.ageDays == null ? "—" : r.ageDays + " days", "Tracked since") +
      "</div>" +
      "<h3>Why it ranks here</h3>" +
      "<p>Implied FDV = TVL (" + fmtUsd(r.tvlUsd) + ") × the " + esc(r.category) +
      " category multiple (×" + r.categoryMultiple +
      ", the median mcap/TVL of tokenized protocols in this category). Launch likelihood " +
      r.launchLikelihood + "/100 comes from audits, age, multi-chain reach, 7-day TVL momentum and " +
      "category. Radar score = implied FDV × likelihood. All figures are estimates from the DefiLlama snapshot.</p>" +
      "<h3>Farm plan — " + esc(r.farmPlan.focus) + "</h3>" +
      "<ol>" + steps + "</ol>" +
      '<div class="note">No points program is claimed for this protocol unless verified — ' +
      "confirm any campaign on its official channels. " + esc(r.farmPlan.costNote) + "</div>" +
      '<div class="links">' + links + "</div>";
    render();
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function dstat(v, label) {
    return '<div class="dstat"><b>' + v + "</b><span>" + label + "</span></div>";
  }

  // Events.
  $("q").addEventListener("input", function (e) { state.q = e.target.value; render(); });
  $("sort").addEventListener("change", function (e) { state.sort = e.target.value; render(); });
  $("minTvl").addEventListener("change", function (e) { state.minTvl = Number(e.target.value); render(); });
  $("top100").addEventListener("change", function (e) { state.top100 = e.target.checked; render(); });
  $("rows").addEventListener("click", function (e) {
    var tr = e.target.closest("tr[data-slug]");
    if (tr) showDetail(tr.getAttribute("data-slug"));
  });
  document.querySelectorAll("thead th[data-k]").forEach(function (th) {
    th.addEventListener("click", function () {
      var k = th.getAttribute("data-k");
      if (k === "rank") { state.sort = "radarScore"; }
      else if (k === "name" || k === "category" || k === "chains") return;
      else state.sort = k;
      $("sort").value = state.sort;
      render();
    });
  });
  // Deep-link: ?protocol=<slug> opens the detail view (used for screenshots).
  var m = /[?&]protocol=([^&]+)/.exec(location.search);
  var m2 = /[?&]filter=([^&]+)/.exec(location.search);
  if (m2) {
    try {
      var f = JSON.parse(decodeURIComponent(m2[1]));
      if (f.q != null) { state.q = f.q; $("q").value = f.q; }
      if (f.cat != null) { state.cat = f.cat; }
      if (f.minTvl != null) { state.minTvl = f.minTvl; $("minTvl").value = String(f.minTvl); }
      if (f.top100 != null) { state.top100 = !!f.top100; $("top100").checked = state.top100; }
      if (f.sort != null) { state.sort = f.sort; $("sort").value = f.sort; }
    } catch (e) { /* ignore bad filter param */ }
  }

  renderStats();
  render();
  if (m) showDetail(decodeURIComponent(m[1]));
})();
