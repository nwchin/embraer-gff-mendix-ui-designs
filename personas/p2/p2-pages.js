/* ============================================================================
   P2 · page renderers. <main id="gff-page" data-p2="dashboard|stock|tool|map|entry|locations|labels">
   Scripts are loaded at the END of <body> so prototype-bar controls can be added before the shell builds.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, SH = window.GFF_SHELL;
  var $ = U.$, $$ = U.$$, esc = U.esc, ic = U.ic, N = U.n;
  var pages = {};
  var qs = new URLSearchParams(location.search);
  if (document.body.dataset.p2 === "requests" && qs.get("tab") === "sharp") document.body.dataset.nav = "nav.resharpening";
  var persona = window.GFF_PERSONA("p2");

  U.protoReset();

  /* ------------------------------------------------------------------ Dashboard */
  pages.dashboard = function (page) {
    var tent = U.tent(), items = P2.items(tent), tools = items;
    var low = items.filter(function (i) { return i.flag === "low"; }), over = items.filter(function (i) { return i.flag === "over"; });
    var shop = items.reduce(function (s, i) { return s + i.loaned; }, 0), maint = items.reduce(function (s, i) { return s + i.maint; }, 0);
    var month = P2.daily.reduce(function (s, x) { return s + x; }, 0);
    var peak = Math.max.apply(null, P2.daily);
    var mach = U.tentInfo(tent).type === "machining";   // CDU-D17: priority order for machining tents
    var alerts = low.slice().sort(function (a, b) { return a.rank - b.rank; }).concat(over).slice(0, 7);
    var first = persona.user.name.split(" ")[0];
    var hour = P2.today.getHours();

    var cabRows = P2.cabinets(tent).map(function (c) {
      var shelves = P2.shelvesOf(c), units = 0, used = 0, alertN = 0;
      shelves.forEach(function (s) {
        var pl = P2.placementsAt(tent, c.id + "-" + s);
        used += pl.length; pl.forEach(function (p) { units += p.qty; if (p.item.flag !== "ok") alertN++; });
      });
      var cap = shelves.length * P2.SLOTS, pct = Math.round(used / cap * 100);
      return '<a class="p2-occ" href="map.html?cab=' + c.id + '"><div class="p2-occ-top"><span><b class="gff-code">' + c.id + "</b> " + esc(U.lang(c)) + "</span><span class=\"text-muted\">" + N(units) + " " + t("p2.units") + "</span></div>" +
        '<div class="p2-occ-bar"><span style="width:' + pct + '%"></span></div><div class="p2-occ-sub"><span>' + t("p2.occupancy", { pct: pct }) + "</span>" +
        (alertN ? '<span class="p2-dot-alert">' + ic("alert-triangle", true) + alertN + "</span>" : "") + "</div></a>";
    }).join("");

    var spark = P2.daily.map(function (v) { return '<i style="height:' + Math.max(8, v / peak * 100) + '%"></i>'; }).join("");
    var bars = P2.daily.map(function (v, i) {
      return '<div class="p2-bar-col"><span class="p2-bar-val">' + N(v) + '</span><div class="p2-bar" style="height:' + Math.max(4, v / peak * 100) + '%"></div><span class="p2-bar-lbl">' + (i + 1) + " " + (I.lang === "en" ? "Dec" : "dez") + "</span></div>";
    }).join("");

    var mv = P2.movements().slice(0, 7).map(function (m) {
      var it = P2.item(m.cemb, tent) || P2.item(m.cemb);
      var icn = { loan: "upload-bottom", return: "download-bottom", entry: "add-circle", issue: "arrow-narrow-right", transfer: "arrows-retweet", move: "swap" }[m.type] || "swap";
      return '<li><span class="p2-mv-ic p2-mv-' + m.type + '">' + ic(icn) + '</span><div class="p2-mv-main"><b>' + t("p2.mv." + m.type) + "</b> · <span class=\"gff-code\">" + m.cemb + "</span> " + esc(it ? it.desc : "") +
        '<div class="p2-sub">×' + m.qty + " · " + (m.loc === P2.NO_LOC ? t("p2.noLoc") : m.loc) + " · " + m.user + '</div></div><time class="p2-sub">' + U.d(m.at, true).replace(/^\d\d\/\d\d\/\d{4},? /, "") + "</time></li>";
    }).join("");

    page.innerHTML =
      U.header("P2 · " + t("persona.p2.name"), t(hour < 12 ? "p2.greet.morning" : "p2.greet.afternoon", { name: first }),
        U.btn(t("p2.act.entry"), "btn-primary", "add-circle", 'data-go="stock-entry.html"') + U.btn(t("nav.labels"), "btn-default", "print", 'data-go="labels.html"'),
        t("p2.tent") + ' <b class="gff-code">' + tent + "</b> · " + t("p2.asOf", { d: U.d(P2.today, true) })) +
      '<section class="p2-kpis" aria-label="KPI">' +
        '<a class="p2-stat p2-stat-primary" href="movements.html"><div class="p2-stat-head"><span>' + t("p2.kpi.month") + "</span>" + ic("analytics-bars") + '</div><div class="p2-stat-value">' + N(month) +
        '</div><div class="p2-stat-sub"><span class="p2-trend-up">▲ 12%</span> ' + t("p2.kpi.vsLast") + '</div><div class="p2-spark" aria-hidden="true">' + spark + "</div></a>" +
        '<div class="p2-stat"><div class="p2-stat-head"><span>' + t("p2.kpi.floor") + "</span>" + ic("user-neutral-sync") + '</div><div class="p2-stat-split">' +
        '<div><div class="p2-stat-value">' + shop + '</div><div class="p2-stat-sub"><span class="p2-trend-up">▲ 8</span> ' + t("p2.kpi.shopfloor") + '</div></div>' +
        '<div><div class="p2-stat-value">' + maint + '</div><div class="p2-stat-sub"><span class="p2-trend-down">▼ 2</span> ' + t("p2.kpi.maint") + "</div></div></div></div>" +
        '<a class="p2-stat p2-stat-alert" href="stock.html?flag=alert"><div class="p2-stat-head"><span>' + t("p2.kpi.alerts") + "</span>" + ic("alert-triangle") + '</div><div class="p2-stat-value">' + (low.length + over.length) +
        '</div><div class="p2-stat-sub"><span class="p2-chip-low">' + low.length + "</span> " + t("p2.kpi.low") + ' &nbsp; <span class="p2-chip-over">' + over.length + "</span> " + t("p2.kpi.over") + "</div></a>" +
        '<a class="p2-stat" href="#" data-nb><div class="p2-stat-head"><span>FOE</span>' + ic("alarm-bell") + '</div><div class="p2-stat-value">2</div><div class="p2-stat-sub">' + t("p2.kpi.foe") + "</div></a>" +
      "</section>" +
      '<section class="p2-cols p2-cols-2-1">' +
        '<div class="gff-card p2-card"><div class="p2-card-head"><h2 class="p2-h2">' + t("p2.alerts.title") + '</h2><a class="p2-link" href="stock.html?flag=alert">' + t("p2.seeAll") + " " + ic("arrow-narrow-right") + "</a></div>" +
          '<div id="dg-alerts"></div></div>' +
        '<div class="gff-card p2-card"><div class="p2-card-head"><h2 class="p2-h2">' + t("p2.occ.title") + '</h2><a class="p2-link" href="map.html">' + t("p2.openMap") + " " + ic("arrow-narrow-right") + '</a></div><div class="p2-occ-list">' + cabRows + "</div></div>" +
      "</section>" +
      '<section class="p2-cols p2-cols-1-1">' +
        '<div class="gff-card p2-card"><div class="p2-card-head"><h2 class="p2-h2">' + t("p2.daily.title") + '</h2><span class="p2-sub">' + t("p2.daily.sub") + '</span></div><div class="p2-bars" role="img" aria-label="' + t("p2.daily.title") + '">' + bars + "</div></div>" +
        '<div class="gff-card p2-card"><div class="p2-card-head"><h2 class="p2-h2">' + t("p2.recent.title") + '</h2><a class="p2-link" href="movements.html">' + t("p2.smv.seeAll") + '</a></div><ul class="p2-mv">' + mv + "</ul></div>" +
      "</section>";

    var rebindAlerts = function (root) {
      $$("[data-act]", root).forEach(function (b) {
        b.addEventListener("click", function (e) {
          e.stopPropagation();
          var it = P2.item(b.dataset.k, tent), again = function () { pages.dashboard(page); I.apply(page); };
          U.requestModal(it, again);
        });
      });
    };
    GFF_GRID.mount($("#dg-alerts", page), { id: "alerts", rows: alerts, rowKey: function (it) { return it.cemb; }, onRender: rebindAlerts,
      columns: [
        { id: "cemb", title: t("p2.col.cemb"), width: "minmax(150px, .9fr)", custom: true, sort: function (it) { return it.cemb; },
          cell: function (it) { return '<a class="p2-link" href="tool.html?cemb=' + it.cemb + '"><b class="gff-code">' + it.cemb + '</b></a><div class="p2-sub gff-code">' + esc(it.pn) + "</div>"; } },
        { id: "desc", title: t("p2.col.desc"), width: "minmax(110px, 1.6fr)", wrap: true, sort: function (it) { return it.desc; }, cell: function (it) { return esc(it.desc); } },
        { id: "bal", title: t("p2.col.balance"), align: "right", width: "minmax(100px, .8fr)", custom: true, sort: function (it) { return it.ok; },
          cell: function (it) { return '<span class="p2-nowrap"><b>' + it.ok + '</b> <span class="text-muted">/ ' + it.min + "–" + it.max + "</span></span>"; } },
        { id: "pr", title: t("p2.col.prio"), width: "minmax(130px, .7fr)", custom: true, hidden: !mach, sort: function (it) { return it.rank || 9999; }, cell: function (it) { return U.prio(it); } },
        { id: "st", title: t("p2.col.status"), width: "minmax(150px, .8fr)", custom: true, cell: function (it) { return U.flag(it.flag); } },
        { id: "act", title: "", width: "minmax(120px, .9fr)", custom: true, resizable: false, cell: function (it) {
          return it.flag === "low"
            ? (it.requested ? '<span class="gff-status gff-status-info">' + t("p2.requested") + "</span>" : U.btn(t("p2.act.request"), "btn-default p2-sm", "shipment-box", 'data-act="req" data-k="' + it.cemb + '"'))
            : ""; } }
      ] });
    $$("[data-go]", page).forEach(function (b) { b.addEventListener("click", function () { location.href = b.dataset.go; }); });
    $$("[data-nb]", page).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); SH.toast("home.placeholder.title"); }); });
  };

  /* ------------------------------------------------------------------ Stock (D15 / D16) */
  var qeOn = false;
  /* Set min/max for one tool (call to action on Stock balance rows and on the tool page) */
  function minmaxModal(it, done) {
    U.modal({ icon: "edit", title: t("p2.qe.setTitle") + " · " + it.cemb,
      body: '<p class="p2-modal-lead">' + esc(it.desc) + '<br><span class="text-muted">' + t("p2.qe.now", { ok: it.ok }) + '</span></p><div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="mm-min">' + t("p2.col.min") + ' <span class="p2-req">*</span></label><input class="form-control" id="mm-min" type="number" min="0" value="' + (it.min == null ? "" : it.min) + '"></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="mm-max">' + t("p2.col.max") + ' <span class="p2-req">*</span></label><input class="form-control" id="mm-max" type="number" min="0" value="' + (it.max == null ? "" : it.max) + '"></div></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function (d) {
        var mn = Math.max(0, parseInt($("#mm-min", d).value, 10) || 0), mx = Math.max(0, parseInt($("#mm-max", d).value, 10) || 0); if (mn > mx) mx = mn;
        P2.setMinMax(it, mn, mx); SH.toast("p2.toast.saved", null, "success"); done();
      } }] });
  }
  pages.stock = function (page) {
    var filter = qs.get("flag") || "all", q = "", kind = "all", quick = qeOn;
    var tent = U.tent();
    page.innerHTML = U.header(t("nav.stock") + " · CDU-D15 / D16", t("nav.stockBalance"),
        U.btn(t("action.export"), "btn-default", "download-bottom", 'id="st-exp"') + U.btn(t("p2.act.print"), "btn-default", "print", 'id="st-print"') + U.btn(t("p2.act.entry"), "btn-primary", "add-circle", 'data-go="stock-entry.html"'),
        t("p2.stock.sub")) +
      '<div class="gff-card p2-card p2-card-flush"><div id="dg-stock"></div></div>';

    var all = P2.items(tent), grid, mach = U.tentInfo(tent).type === "machining";
    // CDU-D17: with "Below minimum" on, rows come in replenishment priority order (machining tents)
    var rowsNow = function () { var r = all.filter(byChip); return filter === "low" && mach ? r.sort(function (a, b) { return a.rank - b.rank; }) : r; };
    var noLoc = function (i) { return i.places.some(function (p) { return p.loc === P2.NO_LOC; }) || !i.places.length; };
    function byChip(it) {
      if (filter === "all") return true;
      if (filter === "alert") return it.flag !== "ok";
      if (filter === "none") return noLoc(it);
      return it.flag === filter;
    }
    function chips() {
      var cnt = { all: all.length, low: 0, over: 0, ok: 0, unset: 0, none: 0 };
      all.forEach(function (i) { cnt[i.flag]++; if (noLoc(i)) cnt.none++; });
      cnt.alert = cnt.low + cnt.over;
      return '<div class="p2-chips" role="group">' + [["all", "p2.f.all"], ["alert", "p2.f.alert"], ["low", "p2.flag.low"], ["over", "p2.flag.over"], ["ok", "p2.flag.ok"], ["unset", "p2.flag.unset"], ["none", "p2.f.none"]].map(function (c) {
        return '<button type="button" class="p2-chip p2-chip-' + c[0] + (filter === c[0] ? " is-on" : "") + '" data-f="' + c[0] + '" aria-pressed="' + (filter === c[0]) + '">' + t(c[1]) + " <b>" + cnt[c[0]] + "</b></button>";
      }).join("") + "</div>";
    }
    var zero = function (n) { return n || '<span class="text-muted">0</span>'; };
    // Min/max cell: inline number input in quick-edit mode, a "Definir" call to action when empty, plain number otherwise
    var mmCell = function (it, which) {
      var v = it[which];
      if (qeOn) return '<input class="form-control p2-qe-in" type="number" min="0" data-qe="' + which + '" data-k="' + esc(it.cemb) + '" value="' + (v == null ? "" : v) + '" aria-label="' + t("p2.col." + which) + '">';
      if (v != null) return v;
      return which === "min" ? U.btn(t("p2.qe.set"), "btn-default p2-sm p2-cta", "alert-circle", 'data-setmm="' + esc(it.cemb) + '"') : '<span class="text-muted">—</span>';
    };
    grid = GFF_GRID.mount($("#dg-stock", page), { id: "stock", clickable: true, rowClass: function (it) { return it.unset ? "is-unset" : ""; }, rows: rowsNow(), rowKey: function (it) { return it.cemb; },
      onRowClick: function (it) { location.href = "tool.html?cemb=" + it.cemb + "&tent=" + tent; },
      topStart: chips, topEnd: function () { return '<label class="p2-qe mx-switch"><input type="checkbox" id="st-qe"' + (qeOn ? " checked" : "") + '><span class="p2-qe-track"></span> ' + t("p2.qe.toggle") + "</label>" + U.legend(); },
      onRender: function (root) {
        $$(".p2-chip", root).forEach(function (b) { b.addEventListener("click", function () { filter = b.dataset.f; grid.setRows(rowsNow()); }); });
        var qe = $("#st-qe", root); if (qe) qe.addEventListener("change", function () { qeOn = qe.checked; pages.stock(page); I.apply(page); });
        $$("[data-setmm]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); var it = P2.item(b.dataset.setmm, tent); minmaxModal(it, function () { pages.stock(page); I.apply(page); }); }); });
        $$("input[data-qe]", root).forEach(function (inp) {
          inp.addEventListener("click", function (e) { e.stopPropagation(); });
          inp.addEventListener("change", function () {
            var it = P2.item(inp.dataset.k, tent), v = inp.value === "" ? null : Math.max(0, parseInt(inp.value, 10) || 0), mn = it.min, mx = it.max;
            if (inp.dataset.qe === "min") mn = v; else mx = v;
            if (mn != null && mx != null && mn > mx) { if (inp.dataset.qe === "min") mx = mn; else mn = mx; }
            P2.setMinMax(it, mn, mx); SH.toast("p2.toast.saved", null, "success"); pages.stock(page); I.apply(page);
          });
        });
      },
      filters: [
        { type: "text", placeholder: t("p2.stock.search"), text: function (it) { return it.cemb + " " + it.pn + " " + it.desc + " " + it.sap; } },
        { type: "dropdown", label: t("p2.kind.all"), options: [{ value: "tool", label: t("p2.kind.tool") }, { value: "kit", label: t("p2.kind.kit") }], match: function (it, v) { return it.kind === v; } }
      ],
      columns: [
        { id: "cemb", title: t("p2.col.cembPn"), width: "120px", custom: true, sort: function (it) { return it.cemb; },
          cell: function (it) { return '<span class="p2-cemb gff-code">' + esc(it.cemb) + '</span><span class="p2-sub gff-code">' + esc(it.pn || "") + (it.under ? " · " + esc(it.under) : "") + "</span>"; } },
        { id: "desc", title: t("p2.col.desc"), width: "minmax(140px, 1fr)", sort: function (it) { return it.desc; },
          cell: function (it) { return (it.kind === "kit" ? '<span class="p2-tag">' + t("p2.kind.kitTag") + "</span> " : "") + esc(it.desc); } },
        { id: "locs", title: t("p2.col.locs"), width: "96px", custom: true, cell: function (it) { return '<span class="p2-addrs">' + U.locs(it, 2) + "</span>"; } },
        { id: "bal", title: t("p2.col.balance"), width: "130px", custom: true, sort: function (it) { return it.ok; },
          cell: function (it) { return '<span class="p2-bal"><b class="p2-bal-n">' + it.ok + "</b>" + U.meter(it) + "</span>"; } },
        { id: "min", title: t("p2.col.min"), align: "right", width: "96px", custom: true, sort: function (it) { return it.min == null ? -1 : it.min; }, cell: function (it) { return mmCell(it, "min"); } },
        { id: "max", title: t("p2.col.max"), align: "right", width: "96px", custom: true, sort: function (it) { return it.max == null ? -1 : it.max; }, cell: function (it) { return mmCell(it, "max"); } },
        { id: "loan", title: t("p2.col.loaned"), align: "right", width: "92px", sort: function (it) { return it.loaned; }, cell: function (it) { return zero(it.loaned); } },
        { id: "maint", title: t("p2.col.maint"), align: "right", width: "88px", sort: function (it) { return it.maint; }, cell: function (it) { return zero(it.maint); } },
        { id: "last", title: t("p2.col.lastLoan"), width: "132px", sort: function (it) { return it.last || ""; }, cell: function (it) { return U.d(it.last); } },
        { id: "st", title: t("p2.col.status"), width: "150px", custom: true, sort: function (it) { return it.flag; }, cell: function (it) { return U.flag(it.flag); } },
        { id: "pr", title: t("p2.col.prio"), width: "150px", custom: true, hidden: !mach, sort: function (it) { return it.rank || 9999; }, cell: function (it) { return U.prio(it); } }
      ] });
    $("#st-exp", page).addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); });
    $("#st-print", page).addEventListener("click", function () { SH.toast("p2.toast.printed", { n: 1 }, "success"); });
    $$("[data-go]", page).forEach(function (b) { b.addEventListener("click", function () { location.href = b.dataset.go; }); });
  };

  /* ------------------------------------------------------------------ Tool detail (whiteboard "ferramenta") */
  var toolFilter = "all", toolTab = "assets", toolCemb = null;
  pages.tool = function (page) {
    var tent = qs.get("tent") || U.tent();
    var it = P2.item(qs.get("cemb") || "", tent) || P2.items(tent)[0];
    if (!it) { page.innerHTML = '<div class="p2-empty">' + t("app.empty") + "</div>"; return; }
    var again = function () { pages.tool(page); I.apply(page); };
    if (toolCemb !== it.cemb) { toolCemb = it.cemb; toolTab = qs.get("tab") === "history" ? "history" : "assets"; }
    var assets = P2.assets(it);
    var shown = assets.filter(function (a) { return toolFilter === "all" || a.status === toolFilter; });
    var cnt = { avail: 0, loan: 0, maint: 0, deact: 0 };
    assets.forEach(function (a) { cnt[a.status] += a.qty; });
    var shortage = it.flag === "low";
    var canLoan = it.kind !== "kit"; /* CDU-L21: P1 and P2 (P1 acts as P2); P3 has no tool page yet */
    var loanLim = P2.getLoanLimit(it);
    var loanPane = function () {
      return '<div class="p2-pad p2-loan"><h2 class="p2-h2">' + t("p2.loan.title") + '</h2><p class="p2-sub">' + t("p2.loan.sub") + "</p>" +
        '<div class="p2-loan-form">' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="ln-tent">' + t("p2.loan.tent") + '</label><input id="ln-tent" class="form-control" type="text" value="' + esc(it.tent) + '" readonly></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="ln-tool">' + t("p2.loan.tool") + '</label><input id="ln-tool" class="form-control gff-code" type="text" value="' + esc(it.cemb) + '" readonly><span class="p2-hint">PN ' + esc(it.pn) + "</span></div>" +
        '<div class="mx-textbox form-group no-columns p2-loan-wide"><label class="control-label" for="ln-desc">' + t("p2.loan.desc") + '</label><input id="ln-desc" class="form-control" type="text" value="' + esc(it.desc) + '" readonly></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="ln-qty">' + t("p2.loan.qty") + ' <span class="p2-req">*</span></label><input id="ln-qty" class="form-control" type="number" min="0" value="' + (loanLim == null ? "" : loanLim) + '"><span class="p2-hint">' + t("p2.loan.hint") + "</span></div>" +
        "</div>" +
        '<div id="ln-warn" class="p2-banner p2-banner-low" hidden>' + ic("alert-triangle", true) + "<span></span></div>" +
        '<div class="p2-loan-foot"><span class="p2-sub">' + t("p2.loan.onLoan") + ": <b>" + it.loaned + "</b> · " + t("p2.loan.cur") + ": <b>" + (loanLim == null ? "—" : loanLim) + "</b></span>" +
        U.btn(t("p2.loan.save"), "btn-primary", "check", 'id="ln-save" disabled') + "</div></div>";
    };

    page.innerHTML =
      '<nav class="p2-crumbs" aria-label="breadcrumb"><a href="stock.html">' + t("nav.stockBalance") + "</a>" + ic("chevron-right") + '<span class="gff-code">' + it.cemb + "</span></nav>" +
      '<div class="gff-page-header"><div><span class="text-eyebrow">' + (it.kind === "kit" ? t("p2.kind.kitTag") : t("p2.tool")) + " · " + it.tent + '</span><h1 class="mx-title"><span class="gff-code">' + esc(it.cemb) + "</span> · " + esc(it.desc) + "</h1>" +
        '<div class="gff-page-header-context">PN <span class="gff-code">' + esc(it.pn) + "</span>" + (it.under ? " · UnderSize <b>" + esc(it.under) + "</b>" : "") + (it.sap ? " · SAP <span class=\"gff-code\">" + it.sap + "</span>" : "") + " &nbsp;" + U.flag(it.flag) + "</div></div>" +
        '<div class="gff-page-header-actions">' + U.btn(t("p2.act.printLabel"), "btn-default", "print", 'id="tl-label"') +
        U.btn(t("p2.act.transfer"), "btn-default", "arrows-retweet", 'id="tl-tr"') + U.btn(t("p2.smv.toolLink"), "btn-default", "analytics-bars", 'data-go="movements.html?cemb=' + encodeURIComponent(it.cemb) + '"') +
        (it.kind === "tool" && U.tentInfo(it.tent).type === "machining" ? U.btn(t("p2.tpn.toolLink"), "btn-default", "search", 'data-go="tools-by-pn.html?tool=' + encodeURIComponent(it.cemb) + '"') : "") +
        (shortage ? (it.requested ? '<span class="gff-status gff-status-info">' + t("p2.requested") + "</span>" : U.btn(t("p2.act.request"), "btn-primary", "shipment-box", 'id="tl-rq"')) : "") + "</div></div>" +
      (shortage ? '<div class="p2-banner p2-banner-low">' + ic("alert-triangle", true) + "<span>" + t("p2.banner.low", { ok: it.ok, min: it.min }) + "</span></div>" : "") +
      '<section class="p2-sumstrip">' +
        [["avail", it.ok, "p2.st.avail", "p2-sum-ok"], ["loan", it.loaned, "p2.st.loan", ""], ["maint", it.maint, "p2.st.maint", ""], ["deact", it.deact, "p2.st.deact", ""], ["tot", it.total, "p2.total", "p2-sum-total"]].map(function (x) {
          return '<div class="p2-sum ' + x[3] + '"><span class="p2-sum-n">' + x[1] + "</span><span>" + t(x[2]) + "</span></div>";
        }).join("") + "</section>" +
      '<section class="p2-cols p2-tool-layout">' +
        '<div class="gff-card p2-card p2-card-flush"><div class="mx-tabcontainer p2-tabs"><ul class="mx-tabcontainer-tabs nav nav-tabs" role="tablist">' +
          [["assets", "p2.assets.title"], ["history", "p2.hist.tab"]].concat(canLoan ? [["loan", "p2.loan.tab"]] : []).map(function (x) {
            return '<li role="presentation" class="' + (toolTab === x[0] ? "active" : "") + '"><a href="#" role="tab" aria-selected="' + (toolTab === x[0]) + '" data-tab="' + x[0] + '">' + t(x[1]) + "</a></li>";
          }).join("") + '</ul><div class="mx-tabcontainer-content tab-content">' +
          '<div class="tab-pane mx-tabcontainer-pane' + (toolTab === "assets" ? " active" : "") + '" role="tabpanel" data-pane="assets"><div id="dg-assets"></div></div>' +
          '<div class="tab-pane mx-tabcontainer-pane' + (toolTab === "history" ? " active" : "") + '" role="tabpanel" data-pane="history"><p class="p2-sub p2-pad p2-hist-note">' + t(it.kind === "kit" ? "p2.hist.noteKit" : it.numbered ? "p2.hist.noteAsset" : "p2.hist.noteQty") + '</p><div id="dg-history"></div></div>' +
        (canLoan ? '<div class="tab-pane mx-tabcontainer-pane' + (toolTab === "loan" ? " active" : "") + '" role="tabpanel" data-pane="loan">' + loanPane() + "</div>" : "") +
        "</div></div></div>" +
        '<div class="p2-stack">' +
          '<div class="gff-card p2-card"><h2 class="p2-h2">' + t("p2.minmax.title") + '</h2><p class="p2-sub">' + t("p2.minmax.sub") + "</p>" +
            (it.unset ? '<div class="p2-banner p2-banner-low">' + ic("alert-circle", true) + "<span>" + t("p2.qe.unsetBanner") + "</span></div>" + U.btn(t("p2.qe.set"), "btn-primary", "edit", 'id="tl-setmm"') : "") +
            (it.unset ? [] : [["min", it.min, "p2.col.min"], ["max", it.max, "p2.col.max"]]).map(function (x) {
              return '<div class="p2-stepper"><span class="p2-stepper-lbl">' + t(x[2]) + '</span><button type="button" class="btn mx-button btn-default" data-st="' + x[0] + '" data-d="-1" aria-label="−">' + ic("substract") + '</button><output class="p2-stepper-n">' + x[1] +
                '</output><button type="button" class="btn mx-button btn-default" data-st="' + x[0] + '" data-d="1" aria-label="+">' + ic("add") + "</button></div>";
            }).join("") + '<div class="p2-minmax-meter">' + U.meter(it) + '<span class="p2-sub">' + t("p2.minmax.now", { ok: it.ok }) + "</span></div></div>" +
          "</div></section>";

    $("#tl-label", page).addEventListener("click", function () { U.printModal(U.toolLabel(it, null, null) + (it.places[0] ? U.locLabel(it.tent, it.places[0].loc) : ""), it.numbered ? 1 : Math.max(1, it.ok)); });
    $$("[data-go]", page).forEach(function (b) { b.addEventListener("click", function () { location.href = b.dataset.go; }); });
    $("#tl-tr", page).addEventListener("click", function () { location.href = "transfers.html?cemb=" + encodeURIComponent(it.cemb) + "&tent=" + encodeURIComponent(it.tent); });
    if ($("#tl-rq", page)) $("#tl-rq", page).addEventListener("click", function () { U.requestModal(it, again); });
    if ($("#tl-setmm", page)) $("#tl-setmm", page).addEventListener("click", function () { minmaxModal(it, again); });
    $$("[data-st]", page).forEach(function (b) {
      b.addEventListener("click", function () {
        var mn = it.min, mx = it.max, d = parseInt(b.dataset.d, 10);
        if (b.dataset.st === "min") mn = Math.max(0, mn + d); else mx = Math.max(0, mx + d);
        if (mn > mx) { if (b.dataset.st === "min") mx = mn; else mn = mx; }
        P2.setMinMax(it, mn, mx); again();
      });
    });
    var bindAssetBtns = function (root) {
    $$("[data-de]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var a = shown[parseInt(b.dataset.de, 10)];
        U.modal({ danger: true, icon: "alert-triangle", title: t("p2.deact.title"),
          body: "<p>" + t("p2.deact.body", { cemb: it.cemb }) + "</p>" +
            '<div class="mx-textbox form-group no-columns p2-narrow"><label class="control-label" for="de-q">' + t("p2.qty") + ' <span class="p2-req">*</span></label><input id="de-q" class="form-control" type="number" min="1" max="' + a.qty + '" value="' + a.qty + '"></div>' +
            '<div class="mx-textbox form-group no-columns"><label class="control-label" for="de-fo">' + t("p2.deact.fo") + ' <span class="p2-req">*</span></label><input id="de-fo" class="form-control gff-code" type="text" placeholder="FO-000000"><span class="p2-hint">' + t("p2.deact.foHint") + "</span></div>" +
            '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="de-why">' + t("p2.deact.reason") + ' <span class="p2-req">*</span></label><select id="de-why" class="form-control"><option value="">' + t("p2.pick") + "</option>" +
              ["DS01", "DS02", "DS03", "DS04", "DS05"].map(function (c) { return '<option value="' + c + '">' + c + " · " + t("p2.deact.r." + c) + "</option>"; }).join("") + "</select><span class=\"p2-hint\">" + t("p2.inferred") + " · " + t("p2.deact.mock") + "</span></div>",
          buttons: [{ label: t("action.cancel") }, { label: t("p2.act.deactivate"), cls: "btn-danger", id: "de-ok", onClick: function (d) {
            var q = Math.min(a.qty, Math.max(1, parseInt($("#de-q", d).value, 10) || 1));
            P2.takeFrom(it, a.loc, q); P2.adjustDeact(it, q); P2.log("issue", it.cemb, q, a.loc);
            SH.toast("p2.toast.deactivated", { n: q }, "success"); again();
          } }],
          onOpen: function (d) {
            var ok = d.querySelector(".modal-footer .btn-danger"), chk = function () { ok.disabled = !(parseInt($("#de-q", d).value, 10) >= 1 && $("#de-fo", d).value.trim() && $("#de-why", d).value); };
            ["#de-q", "#de-fo", "#de-why"].forEach(function (x) { $(x, d).addEventListener("input", chk); $(x, d).addEventListener("change", chk); }); chk();
          } });
      });
    });
    $$("[data-re]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        P2.adjustDeact(it, -1); P2.putAt(P2.item(it.cemb, it.tent), P2.NO_LOC, 1); P2.log("entry", it.cemb, 1, P2.NO_LOC);
        SH.toast("p2.toast.reactivated", null, "success"); again();
      });
    });
    $$("[data-mv]", root).forEach(function (b) { b.addEventListener("click", function () { U.moveModal(it, shown[parseInt(b.dataset.mv, 10)].loc, again); }); });
    $$("#dg-assets [data-req]", root).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); showTab("history"); hgrid.setText(0, a.dataset.req); }); });
    };
    var chipsHtml = function () {
      return '<div class="p2-chips" id="tl-chips">' + [["all", "p2.f.all"], ["avail", "p2.st.avail"], ["loan", "p2.st.loan"], ["maint", "p2.st.maint"], ["deact", "p2.st.deact"]].map(function (c) {
        return '<button type="button" class="p2-chip' + (toolFilter === c[0] ? " is-on" : "") + '" data-f="' + c[0] + '">' + t(c[1]) + "</button>";
      }).join("") + "</div>";
    };
    var agrid = GFF_GRID.mount($("#dg-assets", page), { id: "assets", rows: shown.map(function (a, i) { a._i = i; return a; }), rowKey: function (a) { return a._i; }, topStart: chipsHtml,
      onRender: function (root) {
        bindAssetBtns(root);
        $$("#tl-chips .p2-chip", root).forEach(function (b) { b.addEventListener("click", function () { toolFilter = b.dataset.f; again(); }); });
      },
      columns: [
        { id: "cemb", title: t("p2.col.cemb"), width: "minmax(150px, .9fr)", sort: function (a) { return it.cemb; }, cell: function () { return '<span class="gff-code">' + it.cemb + "</span>"; } },
        { id: "asset", title: t("p2.asset"), width: "minmax(110px, .9fr)", sort: function (a) { return a.asset; }, cell: function (a) { return '<span class="gff-code">' + a.asset + "</span>"; } },
        { id: "qty", title: t("p2.col.qty"), align: "right", width: "minmax(80px, .4fr)", sort: function (a) { return a.qty; }, cell: function (a) { return a.qty; } },
        { id: "status", title: t("p2.col.status"), width: "minmax(130px, .9fr)", custom: true, sort: function (a) { return a.status; }, cell: function (a) { return U.assetStatus(a.status); } },
        { id: "req", title: t("p2.col.request"), width: "minmax(110px, .8fr)", custom: true, cell: function (a) { return a.req ? '<a class="p2-link gff-code" href="#" data-req="' + a.req + '" title="' + t("p2.hist.openReq") + '">' + a.req + "</a>" : "—"; } },
        { id: "last", title: t("p2.col.lastMove"), width: "minmax(120px, .8fr)", sort: function (a) { return a.date || ""; }, cell: function (a) { return U.d(a.date); } },
        { id: "loc", title: t("p2.col.loc"), width: "minmax(110px, .9fr)", custom: true, cell: function (a) { return a.loc ? '<span class="p2-addr' + (a.loc === P2.NO_LOC ? " is-none" : "") + '">' + (a.loc === P2.NO_LOC ? t("p2.noLoc") : a.loc) + "</span>" : "—"; } },
        { id: "act", title: "", width: "minmax(220px, 1.4fr)", custom: true, resizable: false, cell: function (a) {
          return a.status === "deact" ? U.btn(t("p2.act.reactivate"), "btn-default p2-sm", "refresh", 'data-re="1"')
            : a.status === "avail" ? U.btn(t("p2.act.deactivate"), "btn-default p2-sm", "alarm-bell-off", 'data-de="' + a._i + '"') + U.btn(t("p2.act.move"), "btn-default p2-sm", "swap", 'data-mv="' + a._i + '"') : ""; } }
      ] });
    /* Request history (D12 Rastrear Ferramentas Utilizadas + L08 Consultar Empréstimo, prefiltered to this CEMB / kit) */
    var hist = P2.history(it);
    var since = new Date(P2.today.getTime() - 90 * 86400000);
    var z = function (n) { return (n < 10 ? "0" : "") + n; };
    var hgrid = GFF_GRID.mount($("#dg-history", page), { id: "history", rows: hist, rowKey: function (r) { return r.req; }, emptyKey: "p2.hist.empty",
      filters: [
        { type: "text", placeholder: t("p2.hist.search"), text: function (r) { return [r.req, r.docNo, r.op[0], r.op[1], r.asset].join(" "); } },
        { type: "dropdown", label: t("p2.col.status"), options: [{ value: "E", label: t("p2.hist.st.E") }, { value: "D", label: t("p2.hist.st.D") }, { value: "late", label: t("p2.hist.late") }],
          match: function (r, v) { return v === "late" ? r.late > 0 : r.status === v; } },
        { type: "dropdown", label: t("p2.hist.kind"), options: ["common", "kit", "internal", "external", "maint"].map(function (k) { return { value: k, label: t("p2.loan." + k) }; }), match: function (r, v) { return r.kind === v; } },
        { type: "date", label: t("p2.hist.period"), from: since.getFullYear() + "-" + z(since.getMonth() + 1) + "-" + z(since.getDate()), date: function (r) { return r.out; } }
      ],
      topEnd: function () { return U.btn(t("action.export"), "btn-default", "download-bottom", 'id="hist-exp"'); },
      onRender: function (root) { var b = $("#hist-exp", root); if (b) b.addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); }); },
      columns: [
        { id: "req", title: t("p2.col.request"), width: "minmax(104px, .6fr)", sort: function (r) { return r.req; }, cell: function (r) { return '<span class="gff-code">' + r.req + "</span>"; } },
        { id: "kind", title: t("p2.hist.kindShort"), width: "minmax(96px, .6fr)", sort: function (r) { return r.kind; }, cell: function (r) { return t("p2.loan." + r.kind); } },
        { id: "doc", title: "OP/OM", width: "minmax(116px, .7fr)", sort: function (r) { return r.docNo; }, cell: function (r) { return '<span class="gff-code">' + r.docNo + "</span>"; } },
        { id: "op", title: t("p2.hist.user"), width: "minmax(150px, 1.1fr)", wrap: true, sort: function (r) { return r.op[1]; }, cell: function (r) { return '<span class="gff-code">' + r.op[0] + "</span> · " + esc(r.op[1]) + '<br><span class="p2-sub">' + esc(r.op[2]) + "</span>"; } },
        it.numbered && { id: "asset", title: t("p2.asset"), width: "minmax(96px, .6fr)", sort: function (r) { return r.asset; }, cell: function (r) { return '<span class="gff-code">' + r.asset + "</span>"; } },
        it.kind !== "kit" && !it.numbered && { id: "qty", title: t("p2.col.qty"), align: "right", width: "minmax(64px, .3fr)", sort: function (r) { return r.qty; }, cell: function (r) { return r.qty; } },
        { id: "out", title: t("p2.hist.out"), width: "minmax(96px, .6fr)", sort: function (r) { return r.out; }, cell: function (r) { return U.d(r.out); } },
        { id: "back", title: t("p2.hist.back"), width: "minmax(96px, .6fr)", sort: function (r) { return r.back || "9"; }, cell: function (r) { return r.back ? U.d(r.back) : "—"; } },
        { id: "st", title: t("p2.col.status"), width: "minmax(120px, .7fr)", custom: true, sort: function (r) { return r.status; }, cell: function (r) {
          return '<span class="gff-status gff-status-' + (r.status === "E" ? "info" : "neutral") + '">' + t("p2.hist.st." + r.status) + "</span>"; } },
        { id: "late", title: t("p2.hist.lateCol"), align: "right", width: "minmax(84px, .4fr)", custom: true, sort: function (r) { return r.late; }, cell: function (r) {
          return r.late ? '<span class="gff-status gff-status-' + (r.status === "E" ? "danger" : "warning") + '">' + r.late + " d</span>" : "—"; } },
        { id: "cond", title: t("p2.hist.condShort"), width: "minmax(92px, .6fr)", custom: true, sort: function (r) { return r.cond; }, cell: function (r) {
          return r.cond === "damaged" ? '<span class="gff-status gff-status-danger">' + t("p2.hist.damaged") + "</span>" : r.cond === "ok" ? t("p2.hist.ok") : "—"; } }
      ].filter(Boolean) });
    if ($("#ln-qty", page)) {
      var lq = $("#ln-qty", page), lw = $("#ln-warn", page), ls = $("#ln-save", page);
      var lchk = function () {
        var n = parseInt(lq.value, 10), ok = n >= 0;
        ls.disabled = !ok;
        lw.hidden = !(ok && n < it.loaned);
        if (!lw.hidden) lw.querySelector("span").textContent = t("p2.loan.warn", { n: it.loaned });
      };
      lq.addEventListener("input", lchk); lchk();
      ls.addEventListener("click", function () { P2.setLoanLimit(it, parseInt(lq.value, 10)); SH.toast("p2.toast.saved", null, "success"); toolTab = "loan"; again(); });
    }
    var showTab = function (k) {
      toolTab = k;
      $$("[data-tab]", page).forEach(function (a) { var on = a.dataset.tab === k; a.parentNode.classList.toggle("active", on); a.setAttribute("aria-selected", on); });
      $$("[data-pane]", page).forEach(function (p) { p.classList.toggle("active", p.dataset.pane === k); });
    };
    $$("[data-tab]", page).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); showTab(a.dataset.tab); }); });
    if (qs.get("req") && toolTab === "history") hgrid.setText(0, qs.get("req"));
    $$("[data-mvloc]", page).forEach(function (b) { b.addEventListener("click", function () { U.moveModal(it, b.dataset.mvloc, again); }); });
    $$("[data-nb]:not(#dg-assets *)", page).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); SH.toast("home.placeholder.title"); }); });
  };

  /* ------------------------------------------------------------------ Stock movements (CDU-D18 / L09): one Data Grid 2 page */
  pages.movements = function (page) {
    var tent = U.tent(), z = function (n) { return (n < 10 ? "0" : "") + n; };
    var since = new Date(P2.today.getTime() - 30 * 86400000);
    page.innerHTML = U.header(t("nav.stock") + " · CDU-D18 / L09", t("nav.movements"),
        U.btn(t("action.export"), "btn-default", "download-bottom", 'id="mv-exp"') + U.btn(t("p2.act.print"), "btn-default", "print", 'id="mv-print"'), t("p2.smv.sub")) +
      '<div class="gff-card p2-card p2-card-flush"><div id="dg-movements"></div></div>';
    var locCell = function (l) {
      if (!l) return "—";
      if (l === P2.NO_LOC) return '<span class="p2-addr is-none">' + t("p2.noLoc") + "</span>";
      if (/^[A-Z]\d+-P\d+$/.test(l)) { var c = P2.cabinet(l.split("-")[0], tent); return '<span class="p2-addr">' + l + "</span>" + (c ? '<span class="p2-sub">' + P2.locTypes[c.type] + "</span>" : ""); }
      return '<span class="gff-code">' + esc(l) + "</span>";
    };
    var dirPill = function (d) { return '<span class="gff-status gff-status-' + { in: "success", out: "info", move: "neutral" }[d] + '">' + t("p2.smv." + d) + "</span>"; };
    GFF_GRID.mount($("#dg-movements", page), { id: "movements", rows: P2.stockMovements(tent).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; }), rowKey: function (r, i) { return r.at + r.cemb + r.type + r.loc; }, emptyKey: "p2.smv.empty",
      filters: [
        { type: "text", placeholder: t("p2.smv.search"), value: qs.get("cemb") || "", text: function (r) { return [r.cemb, r.item.pn, r.item.desc].join(" "); } },
        { type: "dropdown", label: t("p2.smv.trans"), options: ["in", "out", "move"].map(function (k) { return { value: k, label: t("p2.smv." + k) }; }), match: function (r, v) { return P2.MV_DIR[r.type] === v; } },
        { type: "dropdown", label: t("p2.smv.origin"), options: ["entry", "issue", "loan", "return", "transfer", "move"].map(function (k) { return { value: k, label: t("p2.mv." + k) }; }), match: function (r, v) { return r.type === v; } },
        { type: "date", label: t("p2.smv.period"), from: since.getFullYear() + "-" + z(since.getMonth() + 1) + "-" + z(since.getDate()), date: function (r) { return r.at; } }
      ],
      columns: [
        { id: "at", title: t("p2.smv.at"), width: "minmax(116px, .7fr)", sort: function (r) { return r.at; }, cell: function (r) { return U.d(r.at) + '<span class="p2-sub">' + r.at.slice(11, 16) + "</span>"; } },
        { id: "dir", title: t("p2.smv.trans"), width: "minmax(112px, .6fr)", custom: true, sort: function (r) { return P2.MV_DIR[r.type]; }, cell: function (r) { return dirPill(P2.MV_DIR[r.type]); } },
        { id: "type", title: t("p2.smv.origin"), width: "minmax(118px, .6fr)", sort: function (r) { return r.type; }, cell: function (r) { return t("p2.mv." + r.type); } },
        { id: "cemb", title: t("p2.col.cemb"), width: "minmax(160px, 1.6fr)", sort: function (r) { return r.cemb; },
          cell: function (r) { return '<a class="p2-cemb gff-code p2-link" href="tool.html?cemb=' + encodeURIComponent(r.cemb) + '">' + r.cemb + '</a><span class="p2-sub">' + esc(r.item.desc) + "</span>"; } },
        { id: "pn", title: "PN", width: "minmax(136px, .8fr)", sort: function (r) { return r.item.pn; }, cell: function (r) { return '<span class="gff-code">' + esc(r.item.pn) + "</span>"; } },
        { id: "under", title: t("p2.col.under"), width: "minmax(96px, .4fr)", hidden: true, sort: function (r) { return r.item.under; }, cell: function (r) { return esc(r.item.under || "—"); } },
        { id: "loc", title: t("p2.smv.loc"), width: "minmax(100px, .6fr)", custom: true, sort: function (r) { return r.loc; }, cell: function (r) { return locCell(r.loc); } },
        { id: "dest", title: t("p2.smv.dest"), width: "minmax(104px, .6fr)", custom: true, sort: function (r) { return r.dest; }, cell: function (r) { return locCell(r.dest); } },
        { id: "qty", title: t("p2.col.qty"), align: "right", width: "minmax(62px, .3fr)", sort: function (r) { return r.qty; }, cell: function (r) { return r.qty; } },
        { id: "user", title: t("p2.smv.user"), width: "minmax(134px, .9fr)", sort: function (r) { return r.user; }, cell: function (r) { return '<span class="gff-code">' + r.user + "</span> · " + esc(P2.userName(r.user)); } }
      ] });
    $("#mv-exp", page).addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); });
    $("#mv-print", page).addEventListener("click", function () { SH.toast("p2.toast.printed", { n: 1 }, "success"); });
  };

  /* ------------------------------------------------------------------ Tools x manufactured PN (CDU-D14): search form + Data Grid 2 results (machining tents only) */
  pages.toolsByPn = function (page) {
    var tent = U.tent(), usage = P2.toolUsage(tent), initial = qs.get("tool") || "";
    var uniq = function (f) { var o = {}; usage.forEach(function (r) { o[r[f]] = 1; }); return Object.keys(o).sort(); };
    var opts = function (f) { return '<option value="">' + t("p2.tpn.all") + "</option>" + uniq(f).map(function (v) { return "<option>" + v + "</option>"; }).join(""); };
    page.innerHTML = U.header(t("nav.stock") + " · CDU-D14", t("nav.toolsByPn"),
        U.btn(t("action.export"), "btn-default", "download-bottom", 'id="tp-exp"') + U.btn(t("p2.act.print"), "btn-default", "print", 'id="tp-print"'), t("p2.tpn.sub")) +
      '<div class="gff-card p2-card"><form id="tp-form" class="p2-tpn-form" autocomplete="off">' +
        '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="tp-type">' + t("p2.tpn.type") + '</label><select id="tp-type" class="form-control"><option value="tool">' + t("p2.tpn.byTool") + '</option><option value="part">' + t("p2.tpn.byPart") + "</option></select></div>" +
        '<div class="mx-textbox form-group no-columns p2-tpn-main" data-mode="tool"><label class="control-label" for="tp-tool">' + t("p2.tpn.toolIn") + '</label><input id="tp-tool" class="form-control" type="text" value="' + esc(initial) + '"></div>' +
        '<div class="mx-textbox form-group no-columns p2-tpn-main" data-mode="part" hidden><label class="control-label" for="tp-part">' + t("p2.tpn.partIn") + '</label><input id="tp-part" class="form-control" type="text" list="tp-parts"><datalist id="tp-parts">' + uniq("part").map(function (v) { return '<option value="' + v + '">'; }).join("") + "</datalist></div>" +
        '<div class="mx-dropdown form-group no-columns" data-mode="part" hidden><label class="control-label" for="tp-op">' + t("p2.tpn.op") + '</label><select id="tp-op" class="form-control">' + opts("op") + "</select></div>" +
        '<div class="mx-dropdown form-group no-columns" data-mode="part" hidden><label class="control-label" for="tp-rev">' + t("p2.tpn.rev") + '</label><select id="tp-rev" class="form-control">' + opts("rev") + "</select></div>" +
        '<div class="p2-tpn-go">' + U.btn(t("p2.tpn.search"), "btn-primary", "search", 'id="tp-go"') + "</div></form></div>" +
      '<div class="gff-card p2-card p2-card-flush"><div id="dg-tpn"></div></div>';
    var cell = function (f) { return function (r) { return esc(r[f] || "—"); }; };
    var code = function (f) { return function (r) { return '<span class="gff-code">' + esc(r[f] || "—") + "</span>"; }; };
    var grid = GFF_GRID.mount($("#dg-tpn", page), { id: "toolsbypn", rows: [], rowKey: function (r) { return r.part + r.op + r.cemb; }, emptyKey: "p2.tpn.empty",
      columns: [
        { id: "part", title: t("p2.tpn.part"), width: "minmax(120px, .8fr)", custom: true, sort: function (r) { return r.part; }, cell: code("part") },
        { id: "op", title: t("p2.tpn.op"), width: "minmax(84px, .5fr)", sort: function (r) { return r.op; }, cell: cell("op") },
        { id: "rev", title: t("p2.tpn.rev"), width: "minmax(90px, .4fr)", sort: function (r) { return r.rev; }, cell: cell("rev") },
        { id: "wc", title: t("p2.tpn.wc"), width: "minmax(84px, .5fr)", sort: function (r) { return r.wc; }, cell: cell("wc") },
        { id: "cr", title: t("p2.tpn.cr"), width: "minmax(84px, .5fr)", hidden: true, sort: function (r) { return r.cr; }, cell: cell("cr") },
        { id: "cemb", title: t("p2.col.cemb"), width: "minmax(150px, 1.2fr)", sort: function (r) { return r.cemb; },
          cell: function (r) { return '<a class="p2-cemb gff-code p2-link" href="tool.html?cemb=' + encodeURIComponent(r.cemb) + '">' + r.cemb + '</a><span class="p2-sub">' + esc(r.item.desc) + "</span>"; } },
        { id: "pn", title: "PN", width: "minmax(150px, 1fr)", custom: true, sort: function (r) { return r.pn; }, cell: code("pn") },
        { id: "under", title: t("p2.col.under"), width: "minmax(110px, .4fr)", sort: function (r) { return r.under; }, cell: cell("under") },
        { id: "tcode", title: t("p2.tpn.tcode"), width: "minmax(84px, .4fr)", hidden: true, sort: function (r) { return r.tcode; }, cell: cell("tcode") },
        { id: "fcn", title: "FCN", width: "minmax(100px, .6fr)", hidden: true, sort: function (r) { return r.fcn; }, cell: cell("fcn") },
        { id: "len", title: t("p2.tpn.len"), align: "right", width: "minmax(140px, .6fr)", sort: function (r) { return parseFloat(r.len); }, cell: cell("len") },
        { id: "dia", title: t("p2.tpn.dia"), align: "right", width: "minmax(140px, .6fr)", sort: function (r) { return parseFloat(r.dia); }, cell: cell("dia") },
        { id: "user", title: t("p2.smv.user"), width: "minmax(134px, .8fr)", hidden: true, sort: function (r) { return r.user; }, cell: function (r) { return '<span class="gff-code">' + r.user + "</span> · " + esc(P2.userName(r.user)); } },
        { id: "at", title: t("p2.tpn.upd"), width: "minmax(112px, .6fr)", sort: function (r) { return r.at; }, cell: function (r) { return U.d(r.at); } }
      ] });
    var type = $("#tp-type", page), norm = function (v) { return (v || "").trim().toLowerCase(); };
    var mode = function () {
      $$("[data-mode]", page).forEach(function (el) { el.hidden = el.dataset.mode !== type.value; });
    };
    var run = function () {
      var rows;
      if (type.value === "tool") { var q = norm($("#tp-tool", page).value); rows = q ? usage.filter(function (r) { return norm(r.cemb).indexOf(q) >= 0 || norm(r.pn).indexOf(q) >= 0; }) : [];
      } else {
        var pq = norm($("#tp-part", page).value), op = $("#tp-op", page).value, rv = $("#tp-rev", page).value;
        rows = pq ? usage.filter(function (r) { return norm(r.part).indexOf(pq) >= 0 && (!op || r.op === op) && (!rv || r.rev === rv); }) : [];
      }
      grid.setRows(rows);
    };
    type.addEventListener("change", function () { mode(); grid.setRows([]); });
    $("#tp-go", page).addEventListener("click", run);
    $("#tp-form", page).addEventListener("submit", function (e) { e.preventDefault(); run(); });   // Enter in a text box
    $("#tp-exp", page).addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); });
    $("#tp-print", page).addEventListener("click", function () { SH.toast("p2.toast.printed", { n: 1 }, "success"); });
    mode(); if (initial) run();
  };

  /* ------------------------------------------------------------------ Location map: Tent → Cabinet → Shelf */
  var mapSel = { cab: qs.get("cab"), shelf: qs.get("shelf"), slot: null };
  pages.map = function (page) {
    var tent = U.tent();
    var cabs = P2.cabinets(tent).map(function (c) { return { id: c.id, name: U.lang(c), type: c.type, shelves: P2.shelvesOf(c) }; });
    cabs.push({ id: P2.NO_LOC, name: t("p2.noLoc"), type: "B", shelves: [P2.NO_LOC], none: true });
    var cab = cabs.filter(function (c) { return c.id === mapSel.cab; })[0] || cabs[0];
    mapSel.cab = cab.id;
    if (!mapSel.shelf || cab.shelves.indexOf(mapSel.shelf) < 0) {
      mapSel.shelf = cab.shelves.filter(function (s) { return P2.placementsAt(tent, cab.none ? P2.NO_LOC : cab.id + "-" + s).length; })[0] || cab.shelves[0];
    }
    var addrOf = function (c, s) { return c.none ? P2.NO_LOC : c.id + "-" + s; };
    function cabStats(c) {
      // Badges count distinct Embraer codes stored in this cabinet whose tent balance (D16) is below min / above max
      var units = 0, used = 0, low = {}, over = {};
      c.shelves.forEach(function (s) { P2.placementsAt(tent, addrOf(c, s)).forEach(function (p) {
        used++; units += p.qty;
        if (p.item.flag === "low") low[p.item.cemb] = 1; else if (p.item.flag === "over") over[p.item.cemb] = 1;
      }); });
      return { units: units, used: used, cap: c.shelves.length * P2.SLOTS, low: Object.keys(low).length, over: Object.keys(over).length };
    }
    var left = cabs.map(function (c) {
      var s = cabStats(c), pct = Math.round(s.used / s.cap * 100);
      return '<button type="button" class="p2-cabcard' + (c.id === cab.id ? " is-on" : "") + (c.none ? " is-none" : "") + '" data-cab="' + c.id + '"><div class="p2-cabcard-top"><b class="gff-code">' + (c.none ? "—" : c.id) + "</b><span>" + esc(c.name) + "</span>" +
        (s.low ? '<span class="p2-cnt p2-cnt-low" title="' + t("p2.map.lowN", { n: s.low }) + '">▼ ' + s.low + "</span>" : "") +
        (s.over ? '<span class="p2-cnt p2-cnt-over" title="' + t("p2.map.overN", { n: s.over }) + '">▲ ' + s.over + "</span>" : "") + '</div><div class="p2-occ-bar"><span style="width:' + pct + '%"></span></div><div class="p2-occ-sub"><span>' + N(s.units) + " " + t("p2.units") + "</span><span>" + pct + "%</span></div></button>";
    }).join("");

    var cabStat = cabStats(cab);
    var shelves = cab.shelves.slice().reverse().map(function (s) {
      var addr = addrOf(cab, s), pl = P2.placementsAt(tent, addr), li = P2.locInfo(tent, addr), units = pl.reduce(function (a, p) { return a + p.qty; }, 0);
      var bySlot = {}; pl.forEach(function (p) { bySlot[p.slot] = p; });
      var slots = "";
      for (var i = 1; i <= P2.SLOTS; i++) {
        var p = bySlot[i];
        slots += p ? '<button type="button" class="p2-slot p2-slot-' + p.item.flag + (mapSel.shelf === s && mapSel.slot === i ? " is-sel" : "") + '" data-shelf="' + s + '" data-slot="' + i + '" title="' + esc(p.item.cemb + " · " + p.item.desc) + '">' +
          '<span class="p2-slot-code gff-code">' + esc(p.item.cemb) + '</span><span class="p2-slot-name">' + esc(p.item.pn || p.item.desc) + '</span><span class="p2-slot-qty">' + p.qty + "</span></button>"
          : '<button type="button" class="p2-slot p2-slot-empty" data-shelf="' + s + '" data-slot="' + i + '" aria-label="' + t("p2.slot.empty") + '"><span>' + ic("add") + "</span></button>";
      }
      return '<div class="p2-shelf' + (mapSel.shelf === s ? " is-on" : "") + '"><button type="button" class="p2-shelf-head" data-shelf="' + s + '"><b class="gff-code">' + (cab.none ? t("p2.noLoc") : s) + '</b><span class="p2-sub">' + esc(li.desc) + "</span><span class=\"p2-shelf-occ\">" + pl.length + "/" + P2.SLOTS + " · " + units + " " + t("p2.units") + "</span></button><div class=\"p2-slots\">" + slots + "</div></div>";
    }).join("");

    var selAddr = addrOf(cab, mapSel.shelf), li = P2.locInfo(tent, selAddr), pls = P2.placementsAt(tent, selAddr);
    var insp = '<div class="p2-insp-head"><span class="text-eyebrow">' + t("p2.insp.shelf") + '</span><h2 class="p2-h2"><span class="gff-code">' + (selAddr === P2.NO_LOC ? t("p2.noLoc") : selAddr) + "</span></h2><div class=\"p2-sub\">" + esc(li.desc) + " · " + t("p2.locCode") + ' <span class="gff-code">' + li.code + "</span> · " + t("p2.locType") + " " + li.type + " (" + P2.locTypes[li.type] + ")</div></div>" +
      '<div class="p2-insp-actions">' + U.btn(t("p2.act.printLoc"), "btn-default p2-sm", "print", 'id="mp-lbl"') + U.btn(t("p2.act.entryHere"), "btn-default p2-sm", "add-circle", 'id="mp-in"') + U.btn(t("p2.act.reorg"), "btn-default p2-sm", "cog", 'id="mp-re"') + "</div>" +
      (pls.length ? '<ul class="p2-insp-list">' + pls.map(function (p) {
        return '<li class="' + (mapSel.slot === p.slot ? "is-sel" : "") + '"><div class="p2-insp-main"><a class="p2-link" href="tool.html?cemb=' + p.item.cemb + '&tent=' + tent + '"><b class="gff-code">' + p.item.cemb + "</b></a> " + U.flag(p.item.flag) +
          '<div>' + esc(p.item.desc) + '</div><div class="p2-sub">' + t("p2.slot.n", { n: p.slot }) + " · " + t("p2.insp.bal", { ok: p.item.ok, min: p.item.min, max: p.item.max }) + "</div></div><div class=\"p2-insp-qty\"><b>" + p.qty + "</b><span>" + t("p2.units") + "</span>" + U.btn(t("p2.act.move"), "btn-default p2-sm", "swap", 'data-mv="' + p.item.cemb + '"') + "</div></li>";
      }).join("") + "</ul>" : '<div class="p2-empty p2-empty-sm">' + t("p2.insp.empty") + "</div>");

    page.innerHTML = U.header(t("nav.stock") + " · " + t("p2.inferred"), t("nav.locationMap"),
        U.btn(t("p2.act.entry"), "btn-primary", "add-circle", 'data-go="stock-entry.html"') + U.btn(t("nav.locations"), "btn-default", "cog", 'data-go="locations.html"'),
        t("p2.map.sub")) +
      '<div class="p2-toolbar-top p2-toolbar-split">' + U.legend() + '<span class="p2-lg-empty p2-legend-i"><i></i>' + t("p2.slot.empty") + "</span></div>" +
      '<div class="p2-map"><aside class="gff-card p2-card p2-map-left"><h2 class="p2-h2">' + t("p2.cabinets") + '</h2><div class="p2-cablist">' + left + "</div>" +
        '<dl class="p2-maplegend"><dt><span class="p2-cnt p2-cnt-low">▼ 2</span></dt><dd>' + t("p2.map.lg.low") + "</dd>" +
        '<dt><span class="p2-cnt p2-cnt-over">▲ 1</span></dt><dd>' + t("p2.map.lg.over") + "</dd>" +
        '<dt><span class="p2-occ-bar p2-occ-bar-lg"><span style="width:60%"></span></span></dt><dd>' + t("p2.map.lg.occ") + "</dd></dl></aside>" +
      '<section class="gff-card p2-card p2-map-center" aria-label="' + t("p2.cabinet") + '"><div class="p2-card-head"><h2 class="p2-h2">' + (cab.none ? t("p2.noLoc") : cab.id + " · " + esc(cab.name)) + '</h2><span class="p2-sub">' + t("p2.map.stats", { used: cabStat.used, cap: cabStat.cap, units: N(cabStat.units) }) + '</span></div><div class="p2-cabinet">' + shelves + "</div></section>" +
      '<aside class="gff-card p2-card p2-map-right">' + insp + "</aside></div>";
    var again = function () { pages.map(page); I.apply(page); };
    $$("[data-cab]", page).forEach(function (b) { b.addEventListener("click", function () { mapSel = { cab: b.dataset.cab, shelf: null, slot: null }; again(); }); });
    $$("[data-shelf]", page).forEach(function (b) { b.addEventListener("click", function () { mapSel.shelf = b.dataset.shelf; mapSel.slot = b.dataset.slot ? parseInt(b.dataset.slot, 10) : null; again(); }); });
    $$("[data-go]", page).forEach(function (b) { b.addEventListener("click", function () { location.href = b.dataset.go; }); });
    $("#mp-lbl", page).addEventListener("click", function () { U.printModal(U.locLabel(tent, selAddr), 1); });
    $("#mp-in", page).addEventListener("click", function () { location.href = "stock-entry.html?loc=" + selAddr; });
    $("#mp-re", page).addEventListener("click", function () { location.href = "locations.html?sel=" + selAddr; });
    $$("[data-mv]", page).forEach(function (b) { b.addEventListener("click", function () { U.moveModal(P2.item(b.dataset.mv, tent), selAddr, again); }); });
  };

  /* ------------------------------------------------------------------ Stock entry + label (D06 / L06a / D02 / L04 / L14 / L18) */
  var sapMode = "found";
  pages.entry = function (page) {
    var tent = U.tent(), type = "tool", found = null, saved = null;
    var pre = qs.get("loc") || "";
    page.innerHTML = U.header("CDU-D06 / L06a · D02", t("nav.toolRegistration"), "", t("p2.entry.sub")) +
      '<div id="en-done"></div>' +
      '<div class="p2-entry"><form class="gff-card p2-card form-vertical" id="en-form" autocomplete="off" onsubmit="return false">' +
        '<fieldset class="p2-fs"><legend>' + t("p2.entry.s1") + '</legend><div id="en-id"></div></fieldset>' +
        '<fieldset class="p2-fs"><legend>' + t("p2.entry.s2") + "</legend>" + U.locPicker(tent, "en", pre || (P2.cabinets(tent)[0].id + "-P01")) +
          '<div class="p2-locinfo" id="en-locinfo"></div>' +
          '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="en-qty">' + t("p2.qty") + ' <span class="p2-req">*</span></label><input class="form-control" id="en-qty" type="number" min="1" value="1"><span class="p2-hint" id="en-qtyhint">' + t("p2.entry.qtyHint") + "</span></div>" +
          '<div class="mx-textbox form-group no-columns" id="en-assetbox"><label class="control-label" for="en-assets">' + t("p2.entry.assets") + '</label><input class="form-control gff-code" id="en-assets" type="text" placeholder="AT-0001, AT-0002"><span class="p2-hint">' + t("p2.entry.assetsHint") + "</span></div></div></fieldset>" +
        '<div class="p2-form-actions">' + U.btn(t("action.cancel"), "btn-default", "", 'id="en-cancel"') + U.btn(t("p2.entry.saveOnly"), "btn-default", "", 'id="en-save"') + U.btn(t("p2.entry.savePrint"), "btn-primary", "print", 'id="en-saveprint"') + "</div></form>" +
      '<aside class="p2-entry-side"><div class="gff-card p2-card"><div class="p2-card-head"><h2 class="p2-h2">' + t("p2.entry.preview") + '</h2><span class="p2-sub gff-code">L14 · L18</span></div><div class="p2-label-pair" id="en-labels"></div></div></aside></div>';

    function idFields() {
      return '<p class="p2-hint p2-idhint">' + t("p2.entry.either") + "</p>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="en-code">' + t("p2.entry.cembOnly") + '</label>' +
          '<div class="p2-input-btn"><input class="form-control gff-code" id="en-code" type="text" inputmode="numeric" maxlength="12" placeholder="9100412" value="' + esc(found ? found.cemb : "") + '">' + U.btn(t("action.search"), "btn-default", "browser-search", 'id="en-look"') + '</div><span class="p2-hint">' + t("p2.entry.cembHint") + "</span></div>" +
        '<div class="p2-or" role="separator"><span>' + t("p2.entry.or") + "</span></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="en-sap">' + t("p2.entry.sap") + '</label>' +
          '<div class="p2-input-btn"><input class="form-control gff-code" id="en-sap" type="text" inputmode="numeric" maxlength="10" placeholder="1000456123" value="' + esc(found ? found.sap : "") + '">' + U.btn(t("p2.entry.sapLook"), "btn-default", "browser-search", 'id="en-looksap"') + '</div><span class="p2-hint">' + t("p2.entry.sapQtyHint") + "</span></div>" +
        '<div id="en-warn"></div>' +
        '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="en-pn">PN</label><input class="form-control gff-code" id="en-pn" type="text" value="' + esc(found ? found.pn : "") + '"></div>' +
        '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="en-und">UnderSize</label><select class="form-control" id="en-und"><option value="">—</option>' + ["A", "B", "C", "D", "F"].map(function (u) { return '<option' + (found && found.under.indexOf(u) >= 0 ? " selected" : "") + ">" + u + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="en-desc">' + t("p2.col.desc") + '</label><input class="form-control" id="en-desc" type="text" value="' + esc(found ? found.desc : "") + '"></div>';
    }
    function lookup(src) {
      var v = ($("#en-code", page).value || "").trim(), sapv = ($("#en-sap", page) ? $("#en-sap", page).value : "").trim();
      if (src === "sap") v = ""; else if (src === "code") sapv = "";
      if (!v && !sapv) return;
      var hit = P2.items().filter(function (i) { return i.kind === "tool" && ((v && (i.cemb === v || i.pn.toLowerCase() === v.toLowerCase())) || (sapv && i.sap === sapv)); })[0];
      var warn = $("#en-warn", page);
      if (sapMode === "notfound" && !hit) {
        warn.innerHTML = '<div class="p2-banner p2-banner-low">' + ic("alert-triangle", true) + "<span>" + t("p2.entry.sapMiss") + "</span></div>"; found = null; return;
      }
      if (!hit) hit = { cemb: v || "—", pn: "F" + (v || "0000").slice(-4) + "-001", desc: t("p2.entry.sapDesc"), under: "", sap: sapv || "10" + String(v).padStart(8, "0").slice(-8), min: 2, max: 8, places: [], kind: "tool" };
      found = hit; var keepCode = v;
      $("#en-sap", page).value = hit.sap; $("#en-pn", page).value = hit.pn; $("#en-desc", page).value = hit.desc;
      if (hit.under) $("#en-und", page).value = hit.under.split(" ")[0];
      $("#en-code", page).value = keepCode && /^\d+$/.test(keepCode) ? keepCode : hit.cemb;
      if (src === "sap") { $("#en-qty", page).value = Math.max(1, (hit.max || 6) - (hit.ok || 0)); $("#en-qty", page).classList.add("is-autofill"); $("#en-qtyhint", page).textContent = t("p2.entry.qtySap"); }
      else { $("#en-qty", page).classList.remove("is-autofill"); $("#en-qtyhint", page).textContent = t("p2.entry.qtyHint"); }
      warn.innerHTML = '<div class="p2-banner p2-banner-ok">' + ic("checkmark-circle", true) + "<span>" + t("p2.entry.sapOk") + "</span></div>";
      paint();
    }
    function cur() {
      var g = function (id) { var e = $(id, page); return e ? e.value.trim() : ""; };
      var loc = U.locValue(page, "en") || P2.NO_LOC;
      return { loc: loc, qty: Math.max(1, parseInt(g("#en-qty"), 10) || 1), cemb: g("#en-code") || (type === "kit" ? "KT0250" : "9100412"), sap: g("#en-sap"), pn: g("#en-pn") || "—", desc: g("#en-desc") || (type === "kit" ? t("p2.entry.kitDescPh") : "—"),
        under: g("#en-und") };
    }
    function paint() {
      var c = cur();
      var fake = { kind: type, tent: tent, cemb: c.cemb, pn: c.pn, desc: c.desc, sap: c.sap, places: [{ loc: c.loc, qty: c.qty }] };
      $("#en-labels", page).innerHTML = U.toolLabel(fake, c.loc, null) + U.locLabel(tent, c.loc);
      var li = P2.locInfo(tent, c.loc), at = P2.placementsAt(tent, c.loc), here = found && P2.item(found.cemb, tent);
      var bal = here ? here.places.filter(function (p) { return p.loc === c.loc; }).reduce(function (s, p) { return s + p.qty; }, 0) : 0;
      $("#en-locinfo", page).innerHTML = '<div class="p2-locinfo-i"><span>' + t("p2.locCode") + '</span><b class="gff-code">' + li.code + "</b></div>" +
        '<div class="p2-locinfo-i"><span>' + t("p2.locType") + "</span><b>" + li.type + " · " + P2.locTypes[li.type] + "</b></div>" +
        '<div class="p2-locinfo-i"><span>' + t("p2.entry.balNow") + "</span><b>" + bal + "</b></div>" +
        '<div class="p2-locinfo-i"><span>' + t("p2.entry.slotsUsed") + "</span><b>" + at.length + "/" + P2.SLOTS + "</b></div>";
      $("#en-assetbox", page).style.display = type === "tool" ? "" : "none";
    }
    function bindId() {
      $("#en-id", page).innerHTML = idFields();
      I.apply($("#en-id", page));
      var lk = $("#en-look", page); if (lk) lk.addEventListener("click", function () { lookup("code"); });
      var ls = $("#en-looksap", page); if (ls) ls.addEventListener("click", function () { lookup("sap"); });
      var sp = $("#en-sap", page); if (sp) sp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); lookup("sap"); } });
      var cd = $("#en-code", page); if (cd) { cd.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); lookup("code"); } }); cd.addEventListener("blur", function () { if (!found && cd.value) lookup("code"); }); }
      $$("#en-id input, #en-id select", page).forEach(function (x) { x.addEventListener("input", paint); });
      $$("[data-kt]", page).forEach(function (b) { b.addEventListener("click", function () { b.classList.toggle("is-on"); }); });
    }
    function done(c, print) {
      var qty = c.qty, it;
      it = P2.item(c.cemb, tent);
      if (!it) {
        // min/max: no inputs here; they start empty and are set in stock management (Stock balance)
        P2.addItem({ kind: "tool", tent: tent, cemb: c.cemb, pn: c.pn, desc: c.desc, under: c.under, sap: c.sap, min: null, max: null, loaned: 0, maint: 0, deact: 0, last: P2.today.toISOString().slice(0, 10), places: [], numbered: !!$("#en-assets", page).value });
        it = P2.item(c.cemb, tent);
      }
      P2.putAt(it, c.loc, qty);
      P2.log("entry", c.cemb, qty, c.loc);
      saved = { c: c, it: it };
      var addr = c.loc === P2.NO_LOC ? t("p2.noLoc") : c.loc;
      $("#en-done", page).innerHTML = '<div class="p2-banner p2-banner-ok p2-banner-lg">' + ic("checkmark-circle", true) + "<div><b>" + t("p2.entry.saved", { n: qty, cemb: c.cemb, loc: addr }) + "</b><div>" + t("p2.entry.savedSub") + '</div></div><div class="p2-banner-actions">' +
        U.btn(t("p2.entry.reprint"), "btn-default", "print", 'id="en-rp"') + '<a class="btn mx-button btn-default" href="tool.html?cemb=' + c.cemb + '&tent=' + tent + '"><span>' + t("p2.entry.viewTool") + "</span></a>" +
        '<a class="btn mx-button btn-default" href="map.html?cab=' + (c.loc === P2.NO_LOC ? P2.NO_LOC : c.loc.split("-")[0]) + (c.loc === P2.NO_LOC ? "" : "&shelf=" + c.loc.split("-")[1]) + '"><span>' + t("p2.entry.viewMap") + "</span></a></div></div>";
      I.apply($("#en-done", page));
      $("#en-rp", page).addEventListener("click", reprint);
      if (print) reprint();
      SH.toast("p2.toast.saved", null, "success");
      // RFP A01: clear the fields and put the cursor back on Código Embraer
      found = null; bindId(); $("#en-qty", page).value = 1; $("#en-assets", page).value = ""; paint();
      var cd = $("#en-code", page); if (cd) cd.focus();
      window.scrollTo(0, 0);
    }
    function reprint() {
      if (!saved) return;
      var c = saved.c, n = $("#en-assets", page).value ? 1 : (saved.it.numbered ? 1 : c.qty);
      U.printModal(U.toolLabel(saved.it, c.loc, null) + U.locLabel(tent, c.loc), n + 1);
    }
    $("#en-save", page).addEventListener("click", function () { done(cur(), false); });
    $("#en-saveprint", page).addEventListener("click", function () { done(cur(), true); });
    $("#en-cancel", page).addEventListener("click", function () { location.href = "stock.html"; });
    bindId();
    U.bindLocPicker(page, tent, "en", pre || (P2.cabinets(tent)[0].id + "-P01"), paint);
    paint();
  };
  // prototype control: SAP lookup response (failure state lives behind the bar, not in the flow)
  if (document.body.dataset.p2 === "requests") {
    var loanLab = document.createElement("label"); loanLab.className = "gff-proto-check";
    loanLab.innerHTML = '<span data-i18n="proto.p2.loanCheck"></span><select class="gff-proto-select" id="gff-proto-loan">' + ["ok", "e01", "e03", "e04", "e05"].map(function (k) { return '<option value="' + k + '" data-i18n="proto.p2.loan.' + k + '"></option>'; }).join("") + "</select>";
    loanLab.querySelector("select").addEventListener("change", function (e) { loanCheck = e.target.value; });
    SH.addProtoControl(loanLab);
  }

  if (document.body.dataset.p2 === "entry") {
    var lab = document.createElement("label"); lab.className = "gff-proto-check";
    lab.innerHTML = '<span data-i18n="proto.p2.sap"></span><select class="gff-proto-select" id="gff-proto-sap"><option value="found" data-i18n="proto.p2.sapFound"></option><option value="notfound" data-i18n="proto.p2.sapMiss"></option></select>';
    lab.querySelector("select").addEventListener("change", function (e) { sapMode = e.target.value; });
    SH.addProtoControl(lab);
  }

  /* ------------------------------------------------------------------ Locations (D01 / L03 / D02) */
  var locSel = qs.get("sel") || null, openCabs = {}, divOpen = {};
  pages.locations = function (page) {
    var tent = U.tent();
    var cabs = P2.cabinets(tent);
    if (!locSel) locSel = "cab:" + cabs[0].id;
    var isCab = locSel.indexOf("cab:") === 0;
    if (!isCab && locSel.indexOf("-") > 0) openCabs[locSel.split("-")[0]] = true;
    if (isCab) openCabs[locSel.slice(4)] = true;
    var tree = cabs.map(function (c) {
      var open = !!openCabs[c.id], sh = P2.shelvesOf(c);
      var units = sh.reduce(function (s, x) { return s + P2.placementsAt(tent, c.id + "-" + x).reduce(function (a, p) { return a + p.qty; }, 0); }, 0);
      return '<li class="p2-tree-cab"><div class="p2-tree-row' + (locSel === "cab:" + c.id ? " is-on" : "") + '"><button type="button" class="p2-tree-tg" data-tg="' + c.id + '" aria-expanded="' + open + '" aria-label="toggle">' + ic(open ? "chevron-down" : "chevron-right") + '</button><button type="button" class="p2-tree-lbl" data-sel="cab:' + c.id + '"><b class="gff-code">' + c.id + "</b> " + esc(U.lang(c)) + '<span class="p2-sub">' + sh.length + " · " + units + "</span></button></div>" +
        (open ? '<ul class="p2-tree-shelves">' + sh.map(function (s) {
          var a = c.id + "-" + s, n = P2.placementsAt(tent, a).reduce(function (x, p) { return x + p.qty; }, 0);
          return '<li><button type="button" class="p2-tree-lbl p2-tree-shelf' + (locSel === a ? " is-on" : "") + '" data-sel="' + a + '"><b class="gff-code">' + s + "</b>" + '<span class="p2-sub">' + (n ? n + " " + t("p2.units") : t("p2.slot.empty")) + "</span></button></li>";
        }).join("") + "</ul>" : "") + "</li>";
    }).join("") + '<li class="p2-tree-cab"><div class="p2-tree-row' + (locSel === P2.NO_LOC ? " is-on" : "") + '"><span class="p2-tree-tg"></span><button type="button" class="p2-tree-lbl" data-sel="' + P2.NO_LOC + '"><b>' + t("p2.noLoc") + '</b><span class="p2-sub">' + P2.placementsAt(tent, P2.NO_LOC).reduce(function (a, p) { return a + p.qty; }, 0) + " " + t("p2.units") + "</span></button></div></li>";

    var detail = "";
    if (isCab) {
      var c = P2.cabinet(locSel.slice(4), tent);
      detail = '<div class="p2-card-head"><div><span class="text-eyebrow">' + t("p2.cabinet") + '</span><h2 class="p2-h2"><span class="gff-code">' + c.id + "</span> · " + esc(U.lang(c)) + '</h2></div><div class="gff-page-header-actions">' + U.btn(t("p2.cab.edit"), "btn-default p2-sm", "pencil", 'id="lc-editcab"') + U.btn(t("action.delete"), "btn-default p2-sm", "trash-can", 'id="lc-delcab"') + U.btn(t("p2.loc.addShelf"), "btn-primary p2-sm", "add", 'id="lc-addshelf"') + "</div></div>" +
        '<div id="dg-shelves"></div>';
    } else {
      var addr = locSel, li = P2.locInfo(tent, addr), pl = P2.placementsAt(tent, addr), isNone = addr === P2.NO_LOC;
      detail = '<div class="p2-card-head"><div><span class="text-eyebrow">' + t("p2.shelf") + " · CDU-D01 / L03</span><h2 class=\"p2-h2\"><span class=\"gff-code\">" + (isNone ? t("p2.noLoc") : addr) + "</span></h2></div>" +
        '<div class="gff-page-header-actions">' + U.btn(t("p2.act.printLoc"), "btn-default p2-sm", "print", 'id="lc-print"') + (isNone ? "" : U.btn(t("action.delete"), "btn-default p2-sm", "trash-can", 'id="lc-del"')) + "</div></div>" +
        '<form class="form-vertical p2-locform" onsubmit="return false"><div class="mx-textbox form-group no-columns"><label class="control-label">' + t("p2.locCode") + '</label><input class="form-control gff-code" value="' + li.code + '" disabled></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="lc-desc">' + t("p2.col.desc") + ' <span class="p2-req">*</span></label><input class="form-control" id="lc-desc" maxlength="50" value="' + esc(li.desc) + '"></div>' +
        '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="lc-type">' + t("p2.locType") + ' <span class="p2-req">*</span></label><select class="form-control" id="lc-type">' + Object.keys(P2.locTypes).map(function (k) { return '<option value="' + k + '"' + (k === li.type ? " selected" : "") + ">" + k + " · " + P2.locTypes[k] + "</option>"; }).join("") + "</select></div>" +
        '<div class="p2-locform-act">' + U.btn(t("action.save"), "btn-primary", "", 'id="lc-save"') + "</div></form>" +
        '<p class="p2-hint p2-hint-row">' + t("p2.loc.codeHint") + "</p>" +
        '<div class="p2-card-head p2-card-head-sub"><h3 class="p2-h3">' + t("p2.loc.contents") + "</h3><div class=\"gff-page-header-actions\">" +
          (isNone ? "" : U.btn(t("p2.div.add"), "btn-default p2-sm", "add", 'id="lc-adddiv"') + (P2.divisions(tent, addr).length ? U.btn(t("p2.div.moveSel"), "btn-default p2-sm", "swap", 'id="lc-movediv"') : "")) + U.btn(t("p2.loc.moveSel"), "btn-default p2-sm", "swap", 'id="lc-move"') + "</div></div>" +
        '<div id="lc-divs" class="p2-divs"></div>' +
        '<p class="p2-sub p2-meta">' + t("p2.loc.audit", { u: "152877", c: U.d("2026-06-02"), m: U.d("2026-12-08") }) + "</p>";
    }

    page.innerHTML = U.header(t("nav.identification") + " · CDU-D01 / L03 · D02 · L18", t("nav.locations"),
        U.btn(t("nav.locationMap"), "btn-default", "location-pin", 'data-go="map.html"'), t("p2.loc.sub")) +
      '<div class="p2-loc p2-loc-compact"><aside class="gff-card p2-card p2-tree-card"><div class="p2-card-head"><h2 class="p2-h2">' + ic("camping-tent") + " " + tent + "</h2>" + U.btn(t("p2.loc.addCab"), "btn-default p2-sm", "add", 'id="lc-addcab"') + '</div><ul class="p2-tree">' + tree + '</ul></aside><section class="gff-card p2-card">' + detail + "</section></div>";

    var again = function () { pages.locations(page); I.apply(page); };
    $$("[data-sel]", page).forEach(function (b) { b.addEventListener("click", function () { locSel = b.dataset.sel; again(); }); });
    if (isCab && $("#dg-shelves", page)) {
      var cab = P2.cabinet(locSel.slice(4), tent);
      GFF_GRID.mount($("#dg-shelves", page), { id: "shelves", clickable: true, rowKey: function (r) { return r.a; },
        rows: P2.shelvesOf(cab).map(function (sh) {
          var a = cab.id + "-" + sh, li = P2.locInfo(tent, a);
          return { a: a, s: sh, li: li, n: P2.placementsAt(tent, a).reduce(function (x, p) { return x + p.qty; }, 0) };
        }),
        onRowClick: function (r) { locSel = r.a; again(); },
        columns: [
          { id: "shelf", title: t("p2.shelf"), width: "minmax(80px, .6fr)", sort: function (r) { return r.s; }, cell: function (r) { return '<b class="gff-code">' + r.s + "</b>"; } },
          { id: "code", title: t("p2.locCode"), width: "minmax(100px, .8fr)", sort: function (r) { return r.li.code; }, cell: function (r) { return '<span class="gff-code">' + r.li.code + "</span>"; } },
          { id: "desc", title: t("p2.col.desc"), width: "minmax(160px, 1.6fr)", sort: function (r) { return r.li.desc; }, cell: function (r) { return esc(r.li.desc); } },
          { id: "type", title: t("p2.locType"), width: "minmax(130px, 1fr)", sort: function (r) { return r.li.type; }, cell: function (r) { return r.li.type + " · " + P2.locTypes[r.li.type]; } },
          { id: "units", title: t("p2.units"), align: "right", width: "minmax(70px, .5fr)", sort: function (r) { return r.n; }, cell: function (r) { return r.n; } },
          { id: "go", title: "", width: "48px", custom: true, resizable: false, cell: function () { return ic("chevron-right"); } }
        ] });
    }
    var grids = [];
    if (!isCab && $("#lc-divs", page)) {
      var addrD = locSel, divs = P2.divisions(tent, addrD), allPl = P2.placementsAt(tent, addrD);
      var groups = [{ code: "", d: null }].concat(divs.map(function (d) { return { code: d.code, d: d }; }));
      var cols = function () { return [
        { id: "cemb", title: t("p2.col.cemb"), width: "minmax(140px, .8fr)", custom: true, sort: function (p) { return p.item.cemb; },
          cell: function (p) { return '<a class="p2-link gff-code" href="tool.html?cemb=' + p.item.cemb + "&tent=" + tent + '">' + p.item.cemb + "</a>"; } },
        { id: "desc", title: t("p2.col.desc"), width: "minmax(160px, 1.6fr)", sort: function (p) { return p.item.desc; }, cell: function (p) { return esc(p.item.desc); } },
        { id: "slot", title: t("p2.slot"), width: "minmax(90px, .5fr)", sort: function (p) { return p.slot; }, cell: function (p) { return p.slot; } },
        { id: "qty", title: t("p2.qty"), align: "right", width: "minmax(100px, .5fr)", sort: function (p) { return p.qty; }, cell: function (p) { return "<b>" + p.qty + "</b>"; } },
        { id: "st", title: t("p2.col.status"), width: "minmax(150px, .8fr)", custom: true, cell: function (p) { return U.flag(p.item.flag); } }
      ]; };
      var mountG = function (host, g, rows) {
        grids.push(GFF_GRID.mount(host, { id: "contents-" + (g.code || "none"), selectable: "multi", rowKey: function (p) { return p.item.cemb + "|" + p.slot; }, rows: rows, columns: cols(), emptyKey: "p2.insp.empty" }));
      };
      if (!divs.length) {
        if (allPl.length) mountG($("#lc-divs", page), groups[0], allPl); else $("#lc-divs", page).innerHTML = '<div class="p2-empty p2-empty-sm">' + t("p2.insp.empty") + "</div>";
      } else {
        $("#lc-divs", page).innerHTML = groups.map(function (g) {
          var rows = allPl.filter(function (p) { return P2.divOf(tent, addrD, p) === g.code; }), k = tent + "|" + addrD + "|" + g.code, open = divOpen[k] !== false;
          var units = rows.reduce(function (n, p) { return n + p.qty; }, 0);
          return '<div class="mx-groupbox collapsible p2-div' + (open ? "" : " is-closed") + '" data-dv="' + g.code + '">' +
            '<div class="mx-groupbox-header p2-div-head"><button type="button" class="p2-div-tg" data-dvtg="' + g.code + '" aria-expanded="' + open + '">' + ic(open ? "chevron-down" : "chevron-right") +
              (g.d ? '<b class="gff-code">' + g.code + "</b><span>" + esc(g.d.desc) + '</span><span class="p2-sub">' + g.d.type + " · " + P2.locTypes[g.d.type] + "</span>" : "<b>" + t("p2.div.none") + "</b>") +
              '<span class="p2-sub p2-div-n">' + units + " " + t("p2.units") + "</span></button>" +
              (g.d ? '<span class="p2-div-act">' + U.btn("", "btn-default p2-sm", "print", 'data-dvlbl="' + g.code + '" title="' + t("p2.act.printLoc") + '"') + U.btn("", "btn-default p2-sm", "pencil", 'data-dvedit="' + g.code + '" title="' + t("action.edit") + '"') + U.btn("", "btn-default p2-sm", "trash-can", 'data-dvdel="' + g.code + '" title="' + t("action.delete") + '"') + "</span>" : "") + "</div>" +
            '<div class="mx-groupbox-content p2-div-body"' + (open ? "" : " hidden") + ">" + (rows.length ? '<div data-dvgrid="' + g.code + '"></div>' : '<div class="p2-empty p2-empty-sm">' + t("p2.div.empty") + "</div>") + "</div></div>";
        }).join("");
        groups.forEach(function (g) {
          var h = $('[data-dvgrid="' + g.code + '"]', page); if (!h) return;
          mountG(h, g, allPl.filter(function (p) { return P2.divOf(tent, addrD, p) === g.code; }));
        });
        $$("[data-dvtg]", page).forEach(function (b) { b.addEventListener("click", function () { var k = tent + "|" + addrD + "|" + b.dataset.dvtg; divOpen[k] = divOpen[k] === false; again(); }); });
        $$("[data-dvlbl]", page).forEach(function (b) { b.addEventListener("click", function () { var d = divs.filter(function (x) { return x.code === b.dataset.dvlbl; })[0]; U.printModal(U.divLabel(tent, addrD, d), 1); }); });
        $$("[data-dvedit]", page).forEach(function (b) { b.addEventListener("click", function () { divModal(tent, addrD, again, divs.filter(function (x) { return x.code === b.dataset.dvedit; })[0]); }); });
        $$("[data-dvdel]", page).forEach(function (b) { b.addEventListener("click", function () {
          U.modal({ danger: true, icon: "alert-triangle", title: t("p2.div.delT"), body: "<p>" + t("p2.div.del") + "</p>", buttons: [{ label: t("action.cancel") }, { label: t("action.delete"), cls: "btn-danger", onClick: function () { P2.delDivision(tent, addrD, b.dataset.dvdel); SH.toast("p2.toast.deleted", null, "success"); again(); } }] });
        }); });
      }
    }
    var contentsGrid = { selected: function () { return grids.reduce(function (a, g) { return a.concat(g.selected()); }, []); } };
    $$("[data-tg]", page).forEach(function (b) { b.addEventListener("click", function () { openCabs[b.dataset.tg] = !openCabs[b.dataset.tg]; again(); }); });
    $$("[data-go]", page).forEach(function (b) { b.addEventListener("click", function () { location.href = b.dataset.go; }); });
    $("#lc-addcab", page).addEventListener("click", function () { addModal(tent, "", again, "cab"); });
    if ($("#lc-editcab", page)) {
      var cid = locSel.slice(4);
      $("#lc-editcab", page).addEventListener("click", function () {
        var c0 = P2.cabinet(cid, tent);
        U.modal({ icon: "pencil", title: t("p2.cab.edit") + " · " + cid,
          body: '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label">' + t("p2.loc.id") + '</label><input class="form-control gff-code" value="' + esc(cid) + '" disabled></div>' +
            '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="ce-type">' + t("p2.locType") + '</label><select class="form-control" id="ce-type">' + Object.keys(P2.locTypes).map(function (k) { return '<option value="' + k + '"' + (k === c0.type ? " selected" : "") + ">" + k + " · " + P2.locTypes[k] + "</option>"; }).join("") + "</select></div></div>" +
            '<div class="mx-textbox form-group no-columns"><label class="control-label" for="ce-desc">' + t("p2.col.desc") + '</label><input class="form-control" id="ce-desc" maxlength="50" value="' + esc(U.lang(c0)) + '"></div>',
          buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) { P2.editCabinet(tent, cid, $("#ce-desc", dlg).value.trim() || cid, $("#ce-type", dlg).value); SH.toast("p2.toast.saved", null, "success"); again(); } }] });
      });
      $("#lc-delcab", page).addEventListener("click", function () {
        var n = P2.shelvesOf(P2.cabinet(cid, tent)).reduce(function (a, sh) { return a + P2.placementsAt(tent, cid + "-" + sh).reduce(function (x, p) { return x + p.qty; }, 0); }, 0);
        if (n > 0) U.modal({ danger: true, icon: "alert-triangle", title: t("p2.loc.delBlockedT"), body: "<p>" + t("p2.cab.delBlocked", { n: n }) + "</p>", buttons: [{ label: t("action.cancel") }] });
        else U.modal({ danger: true, icon: "alert-triangle", title: t("p2.cab.delT"), body: "<p>" + t("p2.cab.del") + "</p>", buttons: [{ label: t("action.cancel") }, { label: t("action.delete"), cls: "btn-danger", onClick: function () { P2.delCabinet(tent, cid); locSel = null; SH.toast("p2.toast.deleted", null, "success"); again(); } }] });
      });
    }
    if ($("#lc-addshelf", page)) $("#lc-addshelf", page).addEventListener("click", function () { addModal(tent, locSel.slice(4), again, "shelf"); });
    if (!isCab) {
      var addr = locSel;
      if ($("#lc-adddiv", page)) $("#lc-adddiv", page).addEventListener("click", function () { divModal(tent, addr, again); });
      $("#lc-save", page).addEventListener("click", function () { P2.editLoc(tent, addr, $("#lc-desc", page).value, $("#lc-type", page).value); SH.toast("p2.toast.saved", null, "success"); again(); });
      $("#lc-print", page).addEventListener("click", function () { U.printModal(U.locLabel(tent, addr), 1); });
      if ($("#lc-del", page)) $("#lc-del", page).addEventListener("click", function () {
        var n = P2.placementsAt(tent, addr).reduce(function (a, p) { return a + p.qty; }, 0);
        if (n > 0) U.modal({ danger: true, icon: "alert-triangle", title: t("p2.loc.delBlockedT"), body: "<p>" + t("p2.loc.delBlocked", { n: n }) + "</p>", buttons: [{ label: t("action.cancel") }] });
        else U.modal({ danger: true, icon: "alert-triangle", title: t("p2.loc.delT"), body: "<p>" + t("p2.loc.del") + "</p>", buttons: [{ label: t("action.cancel") }, { label: t("action.delete"), cls: "btn-danger", onClick: function () { P2.delLoc(tent, addr); locSel = "cab:" + addr.split("-")[0]; SH.toast("p2.toast.deleted", null, "success"); again(); } }] });
      });
      if ($("#lc-movediv", page)) $("#lc-movediv", page).addEventListener("click", function () {
        var sel = contentsGrid.selected(); if (!sel.length) { SH.toast("p2.div.pickRows"); return; }
        U.modal({ icon: "swap", title: t("p2.div.moveSel"), body: '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="dv-to">' + t("p2.div.title") + '</label><select class="form-control" id="dv-to"><option value="">' + t("p2.div.none") + "</option>" +
          P2.divisions(tent, addr).map(function (d) { return '<option value="' + d.code + '">' + d.code + " · " + esc(d.desc) + "</option>"; }).join("") + "</select></div>",
          buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) { P2.setDiv(tent, addr, sel, $("#dv-to", dlg).value); SH.toast("p2.toast.moved", { n: sel.length, loc: $("#dv-to", dlg).value || t("p2.div.none") }, "success"); again(); } }] });
      });
      $("#lc-move", page).addEventListener("click", function () {
        var sel = (contentsGrid ? contentsGrid.selected() : []).map(function (p) { return p.item.cemb; });
        if (!sel.length) sel = P2.placementsAt(tent, addr).map(function (p) { return p.item.cemb; });
        if (!sel.length) { SH.toast("p2.insp.empty"); return; }
        U.modal({ icon: "swap", title: t("p2.move.title"), body: '<p class="p2-modal-lead">' + t("p2.loc.moveN", { n: sel.length, from: addr === P2.NO_LOC ? t("p2.noLoc") : addr }) + "</p>" + U.locPicker(tent, "bm", ""),
          buttons: [{ label: t("action.cancel") }, { label: t("p2.move.confirm"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
            var to = U.locValue(dlg, "bm") || P2.NO_LOC;
            sel.forEach(function (cm) { var it = P2.item(cm, tent), q = P2.placementsAt(tent, addr).filter(function (p) { return p.item.cemb === cm; }).reduce(function (a, p) { return a + p.qty; }, 0); var slot = P2.freeSlot(tent, to); P2.takeFrom(it, addr, q); P2.putAt(P2.item(cm, tent), to, q, slot); P2.log("move", cm, q, to); });
            SH.toast("p2.toast.moved", { n: sel.length, loc: to === P2.NO_LOC ? t("p2.noLoc") : to }, "success"); again();
          } }], onOpen: function (dlg) { U.bindLocPicker(dlg, tent, "bm", ""); } });
      });
    }
  };
  function addModal(tent, defCab, done, mode) {
    var cabs = P2.cabinets(tent), isCab = mode === "cab";
    var nextId = function () { var c = P2.cabinet($("#ad-cab") ? $("#ad-cab").value : defCab, tent); return isCab ? "A" + String(cabs.length + 1).padStart(2, "0") : "P" + String((c ? P2.shelvesOf(c).length : 0) + 1).padStart(2, "0"); };
    U.modal({ icon: "add-circle", title: t(isCab ? "p2.loc.addCabT" : "p2.loc.addShelfT"),
      body: (isCab ? "" : '<div class="mx-dropdown form-group no-columns" id="ad-cabbox"><label class="control-label" for="ad-cab">' + t("p2.cabinet") + '</label><select class="form-control" id="ad-cab">' + cabs.map(function (c) { return '<option value="' + c.id + '"' + (c.id === defCab ? " selected" : "") + ">" + c.id + " · " + esc(U.lang(c)) + "</option>"; }).join("") + "</select></div>") +
        '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="ad-id">' + t("p2.loc.id") + '</label><input class="form-control gff-code" id="ad-id" maxlength="6"><span class="p2-hint" id="ad-code"></span></div>' +
        '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="ad-type">' + t("p2.locType") + '</label><select class="form-control" id="ad-type">' + Object.keys(P2.locTypes).map(function (k) { return '<option value="' + k + '">' + k + " · " + P2.locTypes[k] + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="ad-desc">' + t("p2.col.desc") + '</label><input class="form-control" id="ad-desc" maxlength="50" placeholder="' + t("p2.loc.descPh") + '"></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", onClick: function (d) {
        var id = $("#ad-id", d).value.toUpperCase() || nextId(), desc = $("#ad-desc", d).value, ty = $("#ad-type", d).value;
        if (isCab) { P2.addCabinet({ id: id, tent: tent, pt: desc || id, en: desc || id, shelves: 3, type: ty }); locSel = "cab:" + id; }
        else { var cb = $("#ad-cab", d).value; P2.addShelf(tent, cb, id, desc, ty); locSel = cb + "-" + id; }
        SH.toast("p2.toast.saved", null, "success"); done();
      } }],
      onOpen: function (d) { var sync = function () { $("#ad-id", d).placeholder = nextId(); }; if ($("#ad-cab", d)) $("#ad-cab", d).addEventListener("change", sync); sync(); } });
  }
  /* Division: third level inside a shelf (code, description, type). No page of its own: shown as an accordion group on the shelf view. */
  function divModal(tent, addr, done, d) {
    var li = P2.locInfo(tent, addr), next = String((P2.divisions(tent, addr).length || 0) + 1).padStart(3, "0");
    U.modal({ icon: "add-circle", title: t(d ? "p2.div.editT" : "p2.div.addT") + " · " + addr,
      body: '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="dv-code">' + t("p2.locCode") + ' <span class="p2-req">*</span></label><input class="form-control gff-code" id="dv-code" maxlength="3" value="' + (d ? d.code : next) + '"' + (d ? " disabled" : "") + "></div>" +
        '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="dv-type">' + t("p2.locType") + ' <span class="p2-req">*</span></label><select class="form-control" id="dv-type">' + Object.keys(P2.locTypes).map(function (k) { return '<option value="' + k + '"' + (k === (d ? d.type : li.type) ? " selected" : "") + ">" + k + " · " + P2.locTypes[k] + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="dv-desc">' + t("p2.col.desc") + ' <span class="p2-req">*</span></label><input class="form-control" id="dv-desc" maxlength="50" value="' + esc(d ? d.desc : "") + '" placeholder="' + t("p2.loc.descPh") + '"></div>' +
        '<p class="p2-hint">' + t("p2.div.codeHint", { c: P2.code(addr) }) + "</p>",
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        var code = String($("#dv-code", dlg).value || next).padStart(3, "0"), desc = $("#dv-desc", dlg).value.trim() || code, ty = $("#dv-type", dlg).value;
        if (d) P2.editDivision(tent, addr, d.code, desc, ty);
        else { if (P2.divisions(tent, addr).some(function (x) { return x.code === code; })) code = next; P2.addDivision({ tent: tent, addr: addr, code: code, desc: desc, type: ty }); divOpen[tent + "|" + addr + "|" + code] = true; }
        SH.toast("p2.toast.saved", null, "success"); done();
      } }] });
  }

  /* ------------------------------------------------------------------ Labels (L14–L18) */
  var lbl = { type: "tool", sel: null, copies: 1 };
  pages.labels = function (page) {
    var tent = U.tent(), items = P2.items(tent);
    var list, prev = "", count = 1;
    if (lbl.type === "loc") {
      var addrs = [];
      P2.cabinets(tent).forEach(function (c) { P2.shelvesOf(c).forEach(function (s) { addrs.push(c.id + "-" + s); }); });
      list = addrs.map(function (a) { var li = P2.locInfo(tent, a); return { k: a, a: '<b class="gff-code">' + a + "</b>", b: esc(li.desc) }; });
      lbl.sel = lbl.sel && addrs.indexOf(lbl.sel) >= 0 ? lbl.sel : addrs[0];
      prev = U.locLabel(tent, lbl.sel); count = lbl.copies;
    } else {
      var src = items.filter(function (i) { return lbl.type === "kit" ? i.kind === "kit" : i.kind === "tool"; });
      list = src.map(function (i) { return { k: i.cemb, a: '<b class="gff-code">' + i.cemb + "</b>", b: esc(i.desc) }; });
      if (!lbl.sel || !src.some(function (i) { return i.cemb === lbl.sel; })) lbl.sel = src[0].cemb;
      var it = src.filter(function (i) { return i.cemb === lbl.sel; })[0];
      prev = U.toolLabel(it, null, null);
      count = it.numbered ? 1 : (lbl.type === "kit" ? 1 : Math.max(1, it.ok));  // L14: with Ativo print once, without Ativo print one per unit
      if (lbl.copies > 1) count = lbl.copies;
    }
    page.innerHTML = U.header("CDU-L14 · L15 · L16 · L17 · L18 · D03", t("nav.labels"), "", t("p2.labels.sub")) +
      '<div class="p2-toolbar-top">' + '<div class="p2-seg" id="lb-seg" role="radiogroup">' + [["tool", "p2.label.tool", "wrench"], ["kit", "p2.label.kit", "blocks"], ["loc", "p2.label.loc", "location-pin"]].map(function (x) {
        return '<button type="button" data-t="' + x[0] + '" class="' + (lbl.type === x[0] ? "is-on" : "") + '">' + ic(x[2]) + " " + t(x[1]) + "</button>";
      }).join("") + "</div></div>" +
      '<div class="p2-labels"><section class="gff-card p2-card p2-card-flush"><div class="p2-card-head p2-pad"><h2 class="p2-h2">' + t("p2.labels.pick") + '</h2></div><ul class="p2-picklist">' +
      list.map(function (r) { return '<li><button type="button" class="p2-pick' + (r.k === lbl.sel ? " is-on" : "") + '" data-k="' + r.k + '">' + r.a + "<span>" + r.b + "</span></button></li>"; }).join("") + "</ul></section>" +
      '<section class="gff-card p2-card p2-prev"><div class="p2-card-head"><h2 class="p2-h2">' + t("p2.entry.preview") + '</h2></div><div class="p2-prev-stage">' + prev + '</div>' +
      '<div class="p2-prev-opts"><div class="mx-textbox form-group no-columns p2-narrow"><label class="control-label" for="lb-n">' + t("p2.labels.copies") + '</label><input class="form-control" id="lb-n" type="number" min="1" value="' + count + '"></div>' +
      '<p class="p2-hint">' + (lbl.type === "loc" ? t("p2.labels.ruleLoc") : t("p2.labels.ruleTool")) + "</p>" +
      U.btn(t("p2.print.send"), "btn-primary", "print", 'id="lb-print"') + "</div></section></div>";
    $$("#lb-seg button", page).forEach(function (b) { b.addEventListener("click", function () { lbl = { type: b.dataset.t, sel: null, copies: 1 }; pages.labels(page); I.apply(page); }); });
    $$(".p2-pick", page).forEach(function (b) { b.addEventListener("click", function () { lbl.sel = b.dataset.k; lbl.copies = 1; pages.labels(page); I.apply(page); }); });
    $("#lb-n", page).addEventListener("change", function (e) { lbl.copies = Math.max(1, parseInt(e.target.value, 10) || 1); });
    $("#lb-print", page).addEventListener("click", function () { SH.toast("p2.toast.printed", { n: Math.max(1, parseInt($("#lb-n", page).value, 10) || 1) }, "success"); });
  };

  /* ------------------------------------------------------------------ Transfers (CDU-L13) */
  var trf = { type: null, pre: null };
  pages.transfers = function (page) {
    var again = function () { pages.transfers(page); I.apply(page); };
    if (trf.pre === null) {                          // shortcut from the tool page: ?cemb=&tent=
      trf.pre = qs.get("cemb") || "";
      if (qs.get("tent")) U.setTent(qs.get("tent"));
      var preIt = trf.pre ? P2.item(trf.pre, U.tent()) : null;
      trf.type = preIt ? preIt.kind : "tool";
    }
    var tent = U.tent();
    var dests = P2.catalog.filter(function (x) { return x.code !== tent; });
    // L13 P03: list of tools (Ativo) or kits available in the origin tent, one row per asset or per location
    var rows = [];
    P2.items(tent).filter(function (it) { return it.kind === trf.type; }).forEach(function (it) {
      P2.assets(it).filter(function (a) { return a.status === "avail"; }).forEach(function (a, i) {
        rows.push({ k: it.cemb + "|" + (a.asset !== "—" ? a.asset : a.loc) + "|" + i, it: it, asset: a.asset, loc: a.loc, qty: a.qty });
      });
    });
    var preKeys = rows.filter(function (r) { return r.it.cemb === trf.pre; }).map(function (r) { return r.k; });
    var hist = P2.transfers();

    page.innerHTML = U.header("CDU-L13", t("nav.transfers"), "", t("p2.tr.sub")) +
      '<section class="gff-card p2-card p2-tr-form">' +
        '<h2 class="p2-h2">' + t("p2.tr.new") + "</h2>" +
        '<div class="p2-tr-row">' +
          '<div class="mx-dropdown form-group no-columns"><label class="control-label">' + t("p2.tr.from") + ' <span class="p2-req">*</span></label>' + U.tentReadonly() + "</div>" +
          '<div class="form-group no-columns"><label class="control-label">' + t("p2.tr.type") + ' <span class="p2-req">*</span></label><div class="p2-seg" id="tr-type" role="radiogroup">' +
            [["tool", "p2.tr.typeTool", "wrench"], ["kit", "p2.tr.typeKit", "blocks"]].map(function (x) {
              return '<button type="button" role="radio" aria-checked="' + (trf.type === x[0]) + '" data-t="' + x[0] + '" class="' + (trf.type === x[0] ? "is-on" : "") + '">' + ic(x[2]) + " " + t(x[1]) + "</button>";
            }).join("") + "</div></div>" +
        "</div>" +
        '<h3 class="p2-h3 p2-pad-t">' + t("p2.tr.pick") + "</h3>" +
        '<div id="dg-tr-items"></div>' +
        '<div class="p2-tr-row p2-pad-t">' +
          '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="tr-dest">' + t("p2.transfer.dest") + ' <span class="p2-req">*</span></label><select class="form-control" id="tr-dest">' +
            dests.map(function (x) { return '<option value="' + x.code + '">' + x.code + " · " + esc(x.name) + "</option>"; }).join("") + "</select></div>" +
          '<div class="mx-textarea form-group no-columns p2-grow"><label class="control-label" for="tr-note">' + t("p2.transfer.note") + ' <span class="p2-req">*</span></label><textarea class="form-control" id="tr-note" rows="2" maxlength="250" placeholder="' + t("p2.tr.notePh") + '"></textarea></div>' +
        "</div>" +
        '<div class="p2-tr-foot"><span class="p2-sub" id="tr-count"></span>' + U.btn(t("p2.transfer.confirm"), "btn-primary", "arrows-retweet", 'id="tr-go"') + "</div>" +
      "</section>" +
      '<section class="gff-card p2-card"><div class="p2-card-head"><h2 class="p2-h2">' + t("p2.tr.history") + '</h2><span class="p2-sub">' + t("p2.tr.historySub") + '</span></div><div id="dg-tr-hist"></div></section>';

    var count = function (sel) {
      var n = sel.reduce(function (s, r) { return s + r.qty; }, 0);
      $("#tr-count", page).textContent = sel.length ? t("p2.tr.selected", { n: sel.length, u: n }) : t("p2.tr.none");
    };
    var grid = GFF_GRID.mount($("#dg-tr-items", page), { id: "tr-items", selectable: "multi", rows: rows, rowKey: function (r) { return r.k; }, selectedKeys: preKeys,
      onSelect: count, emptyKey: "p2.tr.empty",
      filters: [{ type: "text", placeholder: t("p2.stock.search"), value: trf.pre, text: function (r) { return r.it.cemb + " " + r.it.pn + " " + r.it.desc + " " + r.asset; } }],
      columns: [
        { id: "cemb", title: t("p2.col.cemb"), width: "minmax(120px, .8fr)", sort: function (r) { return r.it.cemb; }, cell: function (r) { return '<span class="gff-code">' + r.it.cemb + "</span>"; } },
        { id: "pn", title: "PN", width: "minmax(130px, .9fr)", sort: function (r) { return r.it.pn; }, cell: function (r) { return '<span class="gff-code">' + esc(r.it.pn) + "</span>"; } },
        { id: "desc", title: t("p2.col.desc"), width: "minmax(180px, 1.6fr)", sort: function (r) { return r.it.desc; }, cell: function (r) { return esc(r.it.desc); } },
        { id: "asset", title: t("p2.asset"), width: "minmax(110px, .7fr)", sort: function (r) { return r.asset; }, cell: function (r) { return '<span class="gff-code">' + r.asset + "</span>"; } },
        { id: "loc", title: t("p2.col.loc"), width: "minmax(110px, .7fr)", custom: true, sort: function (r) { return r.loc; },
          cell: function (r) { return '<span class="p2-addr' + (r.loc === P2.NO_LOC ? " is-none" : "") + '">' + (r.loc === P2.NO_LOC ? t("p2.noLoc") : r.loc) + "</span>"; } },
        { id: "qty", title: t("p2.qty"), align: "right", width: "minmax(116px, .5fr)", sort: function (r) { return r.qty; }, cell: function (r) { return r.qty; } }
      ] });
    count(grid.selected());

    GFF_GRID.mount($("#dg-tr-hist", page), { id: "tr-hist", rows: hist, rowKey: function (h) { return h.id; }, emptyKey: "p2.tr.histEmpty",
      columns: [
        { id: "id", title: t("p2.tr.no"), width: "minmax(100px, .6fr)", sort: function (h) { return h.id; }, cell: function (h) { return '<span class="gff-code">' + h.id + "</span>"; } },
        { id: "at", title: t("p2.tr.date"), width: "minmax(140px, .8fr)", sort: function (h) { return h.at; }, cell: function (h) { return U.d(h.at, true); } },
        { id: "route", title: t("p2.tr.route"), width: "minmax(150px, .9fr)", cell: function (h) { return '<span class="gff-code">' + h.from + "</span> → <span class=\"gff-code\">" + h.to + "</span>"; } },
        { id: "items", title: t("p2.tr.items"), width: "minmax(200px, 1.6fr)", cell: function (h) { return h.lines.map(function (l) { return l.cemb + (l.asset !== "—" ? " " + l.asset : "") + " ×" + l.qty; }).join(", "); } },
        { id: "dloc", title: t("p2.tr.destLoc"), width: "minmax(130px, .7fr)", custom: true, cell: function () { return '<span class="p2-addr is-none">' + t("p2.tr.semEstoque") + "</span>"; } },
        { id: "note", title: t("p2.transfer.note"), width: "minmax(160px, 1.2fr)", cell: function (h) { return esc(h.note); } },
        { id: "user", title: t("p2.tr.user"), width: "minmax(90px, .5fr)", cell: function (h) { return h.user; } }
      ] });
    $$("#tr-type button", page).forEach(function (b) { b.addEventListener("click", function () { trf.type = b.dataset.t; trf.pre = ""; again(); }); });
    $("#tr-go", page).addEventListener("click", function () {
      var sel = grid.selected();
      if (!sel.length) { SH.toast("p2.tr.none"); return; }      // prototype: no hard validation, just a nudge
      var dest = $("#tr-dest", page).value, note = $("#tr-note", page).value.trim() || "—";
      var id = P2.transfer(tent, dest, trf.type, sel.map(function (r) { return { cemb: r.it.cemb, asset: r.asset, loc: r.loc, qty: r.qty }; }), note);
      SH.toast("p2.tr.done", { id: id, n: sel.length, tent: dest }, "success");
      trf.pre = ""; again();
    });
  };


  /* ------------------------------------------------------------------ Requests (L07 · L08 · D08–D11 · D19/D20) */
  var rq = { tab: qs.get("tab") === "sharp" ? "sharp" : "requests" };
  pages.requests = function (page) {
    var tent = U.tent(), info = U.tentInfo(tent), mach = info.type === "machining", again = function () { pages.requests(page); I.apply(page); };
    if (rq.tab === "sharp" && !mach) rq.tab = "requests";
    var reqs = P2.requests(tent), sharp = mach ? P2.sharpening(tent) : [];
    var cnt = { L: reqs.filter(function (r) { return r.status === "L"; }).length, E: reqs.filter(function (r) { return r.status === "E"; }).length, late: reqs.filter(function (r) { return r.late > 0; }).length };
    var tabs = [["requests", "p2.rq.tab.requests"]].concat(mach ? [["sharp", "p2.rq.tab.sharp"]] : []);
    page.innerHTML = U.header("CDU-L07 · L08 · " + (mach ? "D08–D11 · D19 · D20" : ""), t("nav.requestMgmt"),
        U.btn(t("p2.rq.new"), "btn-primary", "add-circle", 'id="rq-new"'), t("p2.rq.sub")) +
      '<section class="p2-kpis p2-kpis-3">' + [["L", "p2.rq.st.L", "info"], ["E", "p2.rq.st.E", "info"], ["late", "p2.rq.lateN", "danger"]].map(function (x) {
        return '<div class="p2-stat"><div class="p2-stat-head"><span>' + t(x[1]) + '</span></div><div class="p2-stat-value p2-stat-n">' + cnt[x[0]] + "</div></div>"; }).join("") + "</section>" +
      '<div class="gff-card p2-card p2-card-flush"><div class="mx-tabcontainer p2-tabs"><ul class="mx-tabcontainer-tabs nav nav-tabs" role="tablist">' +
        tabs.map(function (x) { return '<li role="presentation" class="' + (rq.tab === x[0] ? "active" : "") + '"><a href="#" role="tab" aria-selected="' + (rq.tab === x[0]) + '" data-tab="' + x[0] + '">' + t(x[1]) + "</a></li>"; }).join("") +
        '</ul><div class="mx-tabcontainer-content tab-content"><div class="tab-pane mx-tabcontainer-pane active" role="tabpanel"><div id="dg-rq"></div></div></div></div></div>';

    var act = function (r) {
      if (r.status === "L" || (r.status === "S" && r.part)) return U.btn(t(mach && r.assembled ? "p2.rq.checkoutAsm" : "p2.rq.checkout"), "btn-primary p2-sm", "arrow-right", 'data-rq="' + r.id + '" data-do="out"');
      if (r.status === "E") return U.btn(t("p2.rq.return"), "btn-default p2-sm", "undo", 'data-rq="' + r.id + '" data-do="back"');
      return "";
    };
    var bind = function (root) {
      $$("[data-rq]", root).forEach(function (b) { b.addEventListener("click", function () { requestFlow(P2.requests(tent).filter(function (r) { return r.id === b.dataset.rq; })[0], b.dataset.do, again, mach); }); });
    };
    if (rq.tab === "requests") {
      GFF_GRID.mount($("#dg-rq", page), { id: "requests", rows: reqs, rowKey: function (r) { return r.id; }, emptyKey: "p2.rq.empty", onRender: bind,
        filters: [
          { type: "text", placeholder: t("p2.hist.search"), text: function (r) { return [r.id, r.docNo, r.op[0], r.op[1]].concat(r.lines.map(function (l) { return l.cemb + " " + l.desc; })).join(" "); } },
          { type: "dropdown", label: t("p2.col.status"), options: ["S", "L", "E", "D"].map(function (k) { return { value: k, label: t("p2.rq.st." + k) }; }).concat([{ value: "late", label: t("p2.hist.late") }]),
            match: function (r, v) { return v === "late" ? r.late > 0 : r.status === v; } }
        ],
        columns: [
          { id: "id", title: t("p2.col.request"), width: "minmax(104px, .6fr)", sort: function (r) { return r.id; }, cell: function (r) { return '<span class="gff-code">' + r.id + "</span>"; } },
          { id: "kind", title: t("p2.hist.kindShort"), width: "minmax(96px, .6fr)", sort: function (r) { return r.kind; }, cell: function (r) { return t("p2.loan." + r.kind); } },
          { id: "op", title: t("p2.hist.user"), width: "minmax(150px, 1.1fr)", wrap: true, sort: function (r) { return r.op[1]; }, cell: function (r) { return '<span class="gff-code">' + r.op[0] + "</span> · " + esc(r.op[1]); } },
          { id: "doc", title: "OP/OM", width: "minmax(116px, .7fr)", sort: function (r) { return r.docNo; }, cell: function (r) { return '<span class="gff-code">' + r.docNo + "</span>"; } },
          { id: "items", title: t("p2.rq.items"), width: "minmax(220px, 1.6fr)", wrap: true, cell: function (r) { return r.lines.map(function (l) { return '<span class="gff-code">' + l.cemb + "</span> " + esc(l.desc) + " ×" + l.qty; }).join("<br>"); } },
          { id: "at", title: t("p2.rq.date"), width: "minmax(96px, .6fr)", sort: function (r) { return r.at; }, cell: function (r) { return U.d(r.at); } },
          { id: "st", title: t("p2.col.status"), width: "minmax(150px, .8fr)", custom: true, sort: function (r) { return r.status; }, cell: function (r) {
            return '<span class="gff-status gff-status-' + ({ S: "neutral", L: "warning", E: "info", D: "success" }[r.status]) + '">' + t("p2.rq.st." + r.status) + "</span>" + (r.late ? ' <span class="gff-status gff-status-danger">' + r.late + " d</span>" : ""); } },
          { id: "act", title: "", width: "minmax(150px, .8fr)", custom: true, cell: act }
        ] });
    } else {
      GFF_GRID.mount($("#dg-rq", page), { id: "sharp", rows: sharp, rowKey: function (r) { return r.id; }, emptyKey: "p2.rq.empty",
        topEnd: function () { return U.btn(t("p2.rq.sharpNew"), "btn-primary", "add-circle", 'id="rq-sharp"'); },
        onRender: function (root) { var b = $("#rq-sharp", root); if (b) b.addEventListener("click", function () { sharpModal(tent, again); }); },
        columns: [
          { id: "id", title: t("p2.col.request"), width: "minmax(90px, .5fr)", sort: function (r) { return r.id; }, cell: function (r) { return '<span class="gff-code">' + r.id + "</span>"; } },
          { id: "cemb", title: t("p2.tool"), width: "minmax(240px, 1.6fr)", wrap: true, sort: function (r) { return r.cemb; }, cell: function (r) { return '<span class="gff-code">' + r.cemb + "</span> " + esc(r.desc); } },
          { id: "what", title: t("p2.rq.sharpItem"), width: "minmax(160px, 1fr)", sort: function (r) { return r.what; }, cell: function (r) { return esc(r.what); } },
          { id: "qty", title: t("p2.col.qty"), align: "right", width: "minmax(64px, .3fr)", sort: function (r) { return r.qty; }, cell: function (r) { return r.qty; } },
          { id: "at", title: t("p2.rq.date"), width: "minmax(96px, .6fr)", sort: function (r) { return r.at; }, cell: function (r) { return U.d(r.at); } },
          { id: "st", title: t("p2.col.status"), width: "minmax(130px, .7fr)", custom: true, cell: function (r) { return '<span class="gff-status gff-status-' + (r.status === "D" ? "success" : "info") + '">' + t("p2.rq.sharp." + r.status) + "</span>"; } }
        ] });
    }
    $$("[data-tab]", page).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); rq.tab = a.dataset.tab; again(); }); });
    $("#rq-new", page).addEventListener("click", function () { newRequestModal(tent, again); });
  };

  /* D08/D10 retirar · D09/D11 devolver: pick the request's tools, optional note, save */
  function requestFlow(r, what, done, mach) {
    if (!r) return;
    var out = what === "out";
    U.modal({
      icon: out ? "arrow-right" : "undo", title: t(out ? "p2.rq.checkoutTitle" : "p2.rq.returnTitle") + " · " + r.id,
      body: '<p class="p2-modal-lead"><span class="gff-code">' + r.op[0] + "</span> · " + esc(r.op[1]) + " · OP/OM <span class=\"gff-code\">" + r.docNo + "</span>" +
        (mach ? '<br><span class="text-muted">' + t(r.assembled ? "p2.rq.assembled" : "p2.rq.loose") + "</span>" : "") + "</p>" +
        '<ul class="p2-rq-lines">' + r.lines.map(function (l, i) {
          return '<li><label class="mx-checkbox"><input type="checkbox" checked data-ln="' + i + '"> <span class="gff-code">' + l.cemb + "</span> " + esc(l.desc) + " ×" + l.qty + "</label></li>"; }).join("") + "</ul>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="rq-obs">' + t("p2.transfer.note") + '</label><input class="form-control" id="rq-obs" type="text" placeholder="' + t("p2.optional") + '"></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function () {
        if (out && r.part) r.lines.forEach(function (l) { P2.addUsage({ tent: r.tent, cemb: l.cemb, part: r.part.pn, op: r.part.op, rev: r.part.rev, wc: r.part.wc, cr: r.part.cr, user: "152877", at: P2.today.toISOString().slice(0, 10), request: r.id }); });   // D14 history record
        P2.setRequestStatus(r.id, out ? "E" : "D"); SH.toast(out ? "p2.rq.doneOut" : "p2.rq.doneBack", { id: r.id }, "success"); done();
      } }]
    });
  }
  /* L07a Solicitar Empréstimo (tent pre-filled from the scope; one tool line, prototype keeps it simple).
     Employee lookup shows name + cost center (P05). The loan check (E01, E03, E04, E05) is mocked: prototype-bar "Verificação do empréstimo" picks the answer. */
  var loanCheck = "ok";
  function newRequestModal(tent, done) {
    var items = P2.items(tent).filter(function (i) { return i.kind === "tool"; }), mach = U.tentInfo(tent).type === "machining", partDoc = null;
    var req = ' <span class="p2-req">*</span>';
    var field = function (id, label, input, required) { return '<div class="form-group no-columns' + (required ? " required" : "") + '" id="' + id + '-g"><label class="control-label" for="' + id + '">' + label + "</label>" + input + '<div class="has-error-text text-danger" id="' + id + '-e" hidden></div></div>'; };
    U.modal({
      icon: "add-circle", wide: true, title: t("p2.rq.new"),
      body: '<div id="nr-banner"></div>' +
        '<div class="p2-tr-row"><div class="form-group no-columns"><label class="control-label">' + t("p2.tent") + "</label>" + U.tentReadonly() + "</div>" +
        field("nr-kind", t("p2.rq.type"), '<select class="form-control" id="nr-kind">' + ["kit", "maint", "internal", "external"].map(function (k) { return '<option value="' + k + '">' + t("p2.loan." + k) + "</option>"; }).join("") + "</select>", true) + "</div>" +
        '<div class="p2-tr-row p2-nr-emp">' + field("nr-op", t("p2.rq.badge"), '<input class="form-control gff-code" id="nr-op" inputmode="numeric" placeholder="267623">', true) +
        '<div class="form-group no-columns p2-grow"><label class="control-label">' + t("p2.rq.employee") + '</label><div class="form-control-static" id="nr-name">—</div></div>' +
        '<div class="form-group no-columns"><label class="control-label">' + t("p2.rq.cr") + '</label><div class="form-control-static gff-code" id="nr-cr">—</div></div></div>' +
        '<div class="p2-tr-row">' + field("nr-dt", t("p2.rq.docType"), '<select class="form-control" id="nr-dt"><option>OP</option><option>OM</option></select>', true) +
        field("nr-doc", t("p2.rq.docNo"), '<input class="form-control gff-code" id="nr-doc" placeholder="10XXXXXXXX">', true) +
        field("nr-act", t("p2.rq.activity"), '<input class="form-control" id="nr-act">', false) + "</div>" +
        (mach ? '<div class="p2-tr-row p2-nr-part">' + '<div class="form-group no-columns"><label class="control-label">' + t("p2.tpn.part") + '</label><div class="form-control-static gff-code" id="nr-part">—</div></div>' +
          field("nr-pop", t("p2.tpn.op"), '<select class="form-control" id="nr-pop" disabled></select>', false) +
          '<div class="form-group no-columns"><label class="control-label">' + t("p2.tpn.rev") + '</label><div class="form-control-static gff-code" id="nr-prev">—</div></div>' +
          '<div class="form-group no-columns"><label class="control-label">' + t("p2.tpn.wc") + '</label><div class="form-control-static gff-code" id="nr-pwc">—</div></div></div>' : "") +
        '<div class="p2-tr-row">' + field("nr-tool", t("p2.tool"), '<select class="form-control" id="nr-tool">' + items.map(function (i) { return '<option value="' + i.cemb + '">' + i.cemb + " · " + esc(i.desc) + "</option>"; }).join("") + "</select>", true).replace('class="form-group no-columns required"', 'class="form-group no-columns required p2-grow"') +
        field("nr-qty", t("p2.qty"), '<input class="form-control" id="nr-qty" type="number" min="1" value="1">', true) + "</div>",
      onOpen: function (dlg) {
        var chapa = $("#nr-op", dlg), kind = $("#nr-kind", dlg);
        var look = function () { var c = chapa.value.trim(), emp = P2.employee(c); $("#nr-name", dlg).textContent = emp ? emp.name : "—"; $("#nr-cr", dlg).textContent = emp ? emp.cr : "—"; };
        var actReq = function () { $("#nr-act-g", dlg).classList.toggle("required", kind.value === "external"); };
        chapa.addEventListener("input", look); kind.addEventListener("change", actReq); actReq();
        if (mach) {   // OP/OM lookup (mock SAP routing): part PN, operation list, revision and work center follow the chosen operation
          var sel = $("#nr-pop", dlg), showOp = function () { var o = partDoc && partDoc.ops[sel.selectedIndex]; $("#nr-prev", dlg).textContent = o ? o[1] : "—"; $("#nr-pwc", dlg).textContent = o ? o[2] : "—"; };
          var lookDoc = function () {
            partDoc = P2.partFromDoc($("#nr-doc", dlg).value); $("#nr-part", dlg).textContent = partDoc ? partDoc.pn : "—";
            sel.innerHTML = partDoc ? partDoc.ops.map(function (o) { return "<option>" + o[0] + "</option>"; }).join("") : ""; sel.disabled = !partDoc; showOp();
          };
          $("#nr-doc", dlg).addEventListener("input", lookDoc); sel.addEventListener("change", showOp);
        }
      },
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        var bad = false;
        var err = function (id, key) { var e = $("#" + id + "-e", dlg); e.hidden = !key; e.textContent = key ? t(key) : ""; $("#" + id + "-g", dlg).classList.toggle("has-error", !!key); if (key) bad = true; };
        var chapa = $("#nr-op", dlg).value.trim(), docNo = $("#nr-doc", dlg).value.trim(), ext = $("#nr-kind", dlg).value === "external";
        err("nr-op", chapa ? "" : "p2.rq.err.required"); err("nr-doc", docNo ? "" : "p2.rq.err.required"); err("nr-act", ext && !$("#nr-act", dlg).value.trim() ? "p2.rq.err.activity" : "");
        if (bad) return false;
        var it = items.filter(function (i) { return i.cemb === $("#nr-tool", dlg).value; })[0]; if (!it) return false;
        var bn = $("#nr-banner", dlg);
        if (loanCheck !== "ok") { bn.innerHTML = '<div class="p2-banner p2-banner-low">' + ic("alert-triangle", true) + "<span>" + t("p2.rq.chk." + loanCheck, { tool: it.cemb }) + "</span></div>"; return false; }
        bn.innerHTML = "";
        var emp = P2.employee(chapa), op = [chapa, emp ? emp.name : "—", emp ? emp.area : ""];
        var id = P2.addRequest({ kind: $("#nr-kind", dlg).value, tent: tent, op: op, cr: emp ? emp.cr : "", doc: $("#nr-dt", dlg).value, docNo: docNo, activity: $("#nr-act", dlg).value.trim(), lines: [{ cemb: it.cemb, desc: it.desc, qty: parseInt($("#nr-qty", dlg).value, 10) || 1, asset: "—" }], assembled: false,
          part: mach && partDoc ? (function () { var o = partDoc.ops[$("#nr-pop", dlg).selectedIndex]; return { pn: partDoc.pn, op: o[0], rev: o[1], wc: o[2], cr: o[3] }; })() : null });
        SH.toast("p2.rq.created", { id: id }, "success"); done();
      } }]
    });
  }
  /* D19 Solicitar Reafiação · D20 itens de reafiação (machining tents) */
  function sharpModal(tent, done) {
    var items = P2.items(tent).filter(function (i) { return i.kind === "tool"; });
    U.modal({
      icon: "add-circle", title: t("p2.rq.sharpNew"),
      body: '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="sh-tool">' + t("p2.tool") + '</label><select class="form-control" id="sh-tool">' + items.map(function (i) { return '<option value="' + i.cemb + '">' + i.cemb + " · " + esc(i.desc) + "</option>"; }).join("") + "</select></div>" +
        '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="sh-what">' + t("p2.rq.sharpItem") + '</label><select class="form-control" id="sh-what">' + P2.sharpItems.map(function (x) { return "<option>" + x + "</option>"; }).join("") + "</select></div>" +
        '<div class="mx-textbox form-group no-columns p2-narrow"><label class="control-label" for="sh-qty">' + t("p2.qty") + '</label><input class="form-control" id="sh-qty" type="number" min="1" value="1"></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        var it = items.filter(function (i) { return i.cemb === $("#sh-tool", dlg).value; })[0]; if (!it) return;
        var id = P2.addSharpening({ tent: tent, cemb: it.cemb, desc: it.desc, qty: parseInt($("#sh-qty", dlg).value, 10) || 1, what: $("#sh-what", dlg).value });
        SH.toast("p2.rq.created", { id: id }, "success"); done();
      } }]
    });
  }


  /* ------------------------------------------------------------------ Kits (CDU-L04 register · L10 search)
     One menu item (Nick, 21 Dec 2026): kits.html = accordion list of kits (L10), kit-new.html = register (L04), kit.html = open / edit a kit. */
  var kitOpen = {}, kitFilt = { q: "" };
  var kitLocText = function (it) { return it.places.length ? U.locs(it, 1) : '<span class="text-muted">—</span>'; };
  var kitStatus = function (it) { return '<span class="gff-status gff-status-' + (it.inactive ? "neutral" : "success") + '">' + t(it.inactive ? "p2.kitreg.inactive" : "p2.kitreg.active") + "</span>"; };
  var kitOwner = function (k) { return k.owner ? (k.ownerName ? esc(k.ownerName) + " (" + esc(k.owner) + ")" : esc(k.owner)) : "—"; };
  var kitUnits = function (kit) { return kit.tools.reduce(function (n, x) { return n + x.qty; }, 0); };

  /* Tools of a kit as a Data Grid 2 (read-only) */
  function kitToolsGrid(host, kit, tent, id) {
    var rows = kit.tools.map(function (x) { var it = P2.item(x.cemb, tent); return it && { it: it, qty: x.qty }; }).filter(Boolean);
    GFF_GRID.mount(host, { id: id, rows: rows, rowKey: function (r) { return r.it.cemb; }, emptyKey: "p2.kits.noTools",
      columns: [
        { id: "cemb", title: t("p2.col.cembPn"), width: "150px", custom: true, sort: function (r) { return r.it.cemb; }, cell: function (r) { return '<span class="p2-cemb gff-code">' + esc(r.it.cemb) + '</span><span class="p2-sub gff-code">' + esc(r.it.pn) + "</span>"; } },
        { id: "desc", title: t("p2.col.desc"), width: "minmax(180px, 1fr)", sort: function (r) { return r.it.desc; }, cell: function (r) { return esc(r.it.desc); } },
        { id: "sap", title: t("p2.kitf.sap"), width: "130px", cell: function (r) { return '<span class="gff-code">' + esc(r.it.sap || "—") + "</span>"; } },
        { id: "qty", title: t("p2.kitf.inKit"), align: "right", width: "110px", sort: function (r) { return r.qty; }, cell: function (r) { return r.qty; } },
        { id: "loan", title: t("p2.col.loaned"), align: "right", width: "110px", cell: function (r) { return r.it.loaned || '<span class="text-muted">0</span>'; } }
      ] });
  }

  pages.kits = function (page) {
    var tent = U.tent(), all = P2.items(tent).filter(function (i) { return i.kind === "kit"; });
    var shown = function () {
      var q = kitFilt.q.toLowerCase();
      return all.filter(function (k) {
        if (!q) return true;
        var txt = [k.cemb, k.desc, k.pn, k.owner || "", k.ownerName || ""].concat(k.tools.map(function (x) { var it = P2.item(x.cemb, tent); return it ? x.cemb + " " + it.pn + " " + it.desc : x.cemb; })).join(" ").toLowerCase();
        return txt.indexOf(q) >= 0;
      });
    };
    page.innerHTML = U.header("CDU-L04 / L10", t("nav.kits"), U.btn(t("p2.kits.new"), "btn-primary", "add", 'id="kl-new"'), t("p2.kits.sub")) +
      '<section class="gff-card p2-card p2-kits">' +
        '<div class="p2-kitbar">' +
          '<div class="mx-textbox form-group no-columns p2-kitbar-q"><input class="form-control" id="kl-q" type="search" placeholder="' + t("p2.kits.search") + '" value="' + esc(kitFilt.q) + '" aria-label="' + t("p2.kits.search") + '"></div>' +
        "</div>" +
        '<div class="p2-sub p2-kits-count" id="kl-count"></div><div class="p2-kitlist" id="kl-list"></div></section>';
    var list = $("#kl-list", page);
    var draw = function () {
      var rows = shown();
      $("#kl-count", page).textContent = t("p2.kits.count", { n: rows.length, total: all.length });
      list.innerHTML = rows.length ? rows.map(function (k) {
        var open = !!kitOpen[k.cemb], u = kitUnits(k);
        return '<div class="mx-groupbox collapsible p2-div p2-kit' + (open ? "" : " is-closed") + '" data-kit="' + esc(k.cemb) + '">' +
          '<div class="mx-groupbox-header p2-div-head"><button type="button" class="p2-div-tg p2-kit-tg" data-kt="' + esc(k.cemb) + '" aria-expanded="' + open + '">' + ic(open ? "chevron-down" : "chevron-right") +
            '<span class="p2-kit-id"><b class="gff-code">' + esc(k.cemb) + '</b><span>' + esc(k.desc) + "</span></span>" +
            '<span class="p2-kit-meta"><span class="gff-status gff-status-info">' + t(k.kitType === "storage" ? "p2.kitreg.storage" : "p2.kitreg.work") + "</span>" + kitStatus(k) +
            '<span class="p2-sub">' + t("p2.kits.nTools", { n: k.tools.length }) + "</span></span></button>" +
            '<span class="p2-div-act">' + U.btn(t("p2.kits.open"), "btn-default p2-sm", "pencil", 'data-kopen="' + esc(k.cemb) + '"') + "</span></div>" +
          '<div class="mx-groupbox-content p2-div-body"' + (open ? "" : " hidden") + ">" +
            '<dl class="p2-kit-facts">' +
              "<div><dt>" + t("p2.kitreg.pn") + '</dt><dd class="gff-code">' + esc(k.pn || "—") + "</dd></div>" +
              "<div><dt>" + t("p2.kitf.owner") + "</dt><dd>" + kitOwner(k) + "</dd></div>" +
              "<div><dt>" + t("p2.kitf.ct") + '</dt><dd class="gff-code">' + esc(k.ctResp || "—") + "</dd></div>" +
              "<div><dt>" + t("p2.kitf.cr") + '</dt><dd class="gff-code">' + esc(k.crResp || "—") + "</dd></div>" +
              "<div><dt>" + t("p2.kitreg.storageLoc") + '</dt><dd class="p2-addrs">' + kitLocText(k) + "</dd></div>" +
              "<div><dt>" + t("p2.col.lastLoan") + "</dt><dd>" + U.d(k.last) + "</dd></div>" +
              "<div><dt>" + t("p2.kits.units") + "</dt><dd>" + u + "</dd></div></dl>" +
            '<div data-kgrid="' + esc(k.cemb) + '"></div></div></div>';
      }).join("") : '<div class="p2-empty">' + t("app.empty") + "</div>";
      $$("[data-kt]", list).forEach(function (b) { b.addEventListener("click", function () { kitOpen[b.dataset.kt] = !kitOpen[b.dataset.kt]; draw(); I.apply(page); }); });
      $$("[data-kopen]", list).forEach(function (b) { b.addEventListener("click", function () { location.href = "kit.html?code=" + encodeURIComponent(b.dataset.kopen); }); });
      $$("[data-kgrid]", list).forEach(function (h) {
        if (!kitOpen[h.dataset.kgrid]) return;
        kitToolsGrid(h, all.filter(function (k) { return k.cemb === h.dataset.kgrid; })[0], tent, "kit-" + h.dataset.kgrid);
      });
    };
    $("#kl-new", page).addEventListener("click", function () { location.href = "kit-new.html"; });
    $("#kl-q", page).addEventListener("input", function (e) { kitFilt.q = e.target.value; draw(); I.apply(list); });
    draw();
  };

  /* Register (kit = null) or open / edit a kit. Tools come from a Data Grid 2 with tool attributes, not just codes. */
  function kitForm(page, kit) {
    var tent = U.tent(), editing = !!kit, sel = {};
    var pre = editing && kit.places.length && kit.places[0].loc !== P2.NO_LOC ? kit.places[0].loc : P2.cabinets(tent)[0].id + "-P01";
    if (editing) kit.tools.forEach(function (x) { sel[x.cemb] = x.qty; });
    var banner = qs.get("new") ? t("p2.kitreg.saved", { code: kit ? kit.cemb : "" }) : "";
    var tools = P2.items(tent).filter(function (i) { return i.kind === "tool" && !P2.kitOf(i.cemb, tent, kit && kit.cemb); });
    var ccOpts = function (list, cur) { return '<option value="">' + t("p2.pick") + "</option>" + list.map(function (c) { return '<option value="' + c + '"' + (c === cur ? " selected" : "") + ">" + c + "</option>"; }).join(""); };
    var v = function (f, d) { return editing ? esc(kit[f] == null ? d || "" : kit[f]) : ""; };
    page.innerHTML = '<a class="btn mx-button btn-link p2-back" href="kits.html">' + ic("arrow-left") + "<span>" + t("p2.kits.backList") + "</span></a>" +
      U.header("CDU-L04" + (editing ? " / L10" : ""), editing ? '<span class="gff-code">' + esc(kit.cemb) + "</span> · " + esc(kit.desc) : t("p2.kits.new"),
        "", t(editing ? "p2.kitf.subEdit" : "p2.kitreg.sub")) +
      '<div id="kr-done">' + (banner ? '<div class="p2-banner p2-banner-ok p2-banner-lg">' + ic("checkmark-circle", true) + "<div><b>" + banner + "</b></div></div>" : "") + "</div>" +
      '<form class="form-vertical p2-kitform" id="kr-form" autocomplete="off" onsubmit="return false">' +
        '<section class="gff-card p2-card"><h2 class="p2-h2">' + t("p2.kitf.data") + '</h2><div class="p2-grid3">' +
          '<div class="mx-textbox form-group no-columns"><label class="control-label" for="kr-code">' + t("p2.entry.kitCode") + ' <span class="p2-req">*</span></label><input class="form-control gff-code" id="kr-code" type="text" placeholder="KT0250" value="' + v("cemb") + '"' + (editing ? " readonly" : "") + "></div>" +
          '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="kr-type">' + t("p2.kitreg.type") + ' <span class="p2-req">*</span></label><select class="form-control" id="kr-type"><option value="work">' + t("p2.kitreg.work") + '</option><option value="storage"' + (editing && kit.kitType === "storage" ? " selected" : "") + ">" + t("p2.kitreg.storage") + "</option></select></div>" +
          '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="kr-st">' + t("p2.col.status") + '</label><select class="form-control" id="kr-st"><option value="A">' + t("p2.kitreg.active") + '</option><option value="I"' + (editing && kit.inactive ? " selected" : "") + ">" + t("p2.kitreg.inactive") + "</option></select></div>" +
          '<div class="mx-textbox form-group no-columns p2-span2"><label class="control-label" for="kr-desc">' + t("p2.col.desc") + ' <span class="p2-req">*</span></label><input class="form-control" id="kr-desc" type="text" maxlength="50" placeholder="' + t("p2.entry.kitDescPh") + '" value="' + v("desc") + '"></div>' +
          '<div class="form-group no-columns"><label class="control-label">' + t("p2.tent") + "</label>" + U.tentReadonly() + "</div>" +
          '<div class="mx-textbox form-group no-columns"><label class="control-label" for="kr-own">' + t("p2.kitf.owner") + ' <span class="p2-req">*</span></label><input class="form-control" id="kr-own" type="text" placeholder="148203" value="' + v("owner") + '">' + (editing && kit.ownerName ? '<span class="p2-hint">' + esc(kit.ownerName) + "</span>" : "") + "</div>" +
          '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="kr-ct">' + t("p2.kitf.ct") + ' <span class="p2-req">*</span></label><select class="form-control" id="kr-ct">' + ccOpts(P2.workCenters, editing && kit.ctResp) + "</select></div>" +
          '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="kr-cr">' + t("p2.kitf.cr") + ' <span class="p2-req">*</span></label><select class="form-control" id="kr-cr">' + ccOpts(P2.costCenters, editing && kit.crResp) + "</select></div>" +
          '<div class="mx-textbox form-group no-columns p2-span2"><label class="control-label" for="kr-pn">' + t("p2.kitreg.pn") + '</label><input class="form-control" id="kr-pn" type="text" placeholder="SG170-67451" value="' + v("pn") + '"></div>' +
        "</div>" +
        '<fieldset class="p2-fs" id="kr-loc"><legend>' + t("p2.kitreg.storageLoc") + "</legend>" + U.locPicker(tent, "kr", pre) + "</fieldset></section>" +
        '<section class="gff-card p2-card p2-card-flush p2-kittools"><div class="p2-card-head p2-pad"><div><h2 class="p2-h2">' + t("p2.entry.kitTools") + '</h2><p class="p2-hint">' + t("p2.kitf.pickHint") + '</p></div><span class="p2-kit-sum" id="kr-sum"></span></div>' +
          '<div class="mx-tabcontainer p2-tabs"><ul class="mx-tabcontainer-tabs nav nav-tabs" role="tablist">' +
            '<li role="presentation" class="active"><a href="#" role="tab" aria-selected="true" data-ktab="in" id="kr-tab-in"></a></li><li role="presentation"><a href="#" role="tab" aria-selected="false" data-ktab="av" id="kr-tab-av"></a></li>' +
          '</ul><div class="mx-tabcontainer-content tab-content"><div class="tab-pane mx-tabcontainer-pane active" role="tabpanel" data-kpane="in"><div id="kr-grid-in"></div></div>' +
          '<div class="tab-pane mx-tabcontainer-pane" role="tabpanel" data-kpane="av"><div id="kr-grid-av"></div></div></div></div></section>' +
        '<div class="p2-form-actions">' + U.btn(t("action.cancel"), "btn-default", "", 'id="kr-cancel"') + U.btn(t("action.save"), "btn-primary", "", 'id="kr-save"') + "</div></form>";
    U.bindLocPicker(page, tent, "kr", pre, function () {});
    var sync = function () { $("#kr-loc", page).style.display = $("#kr-type", page).value === "storage" ? "" : "none"; };
    $("#kr-type", page).addEventListener("change", sync); sync();

    /* Two lists on tabs (Nick, 21 Dec): "In this kit" and "Available to add". Row ticks raise a bulk bar above the grid (Delete / Add to kit).
       Mendix: Tab container with two Data Grid 2 over KitTool / available Tool; bulk buttons act on the grid's selected list. */
    var picked = { in: {}, av: {} }, gIn, gAv;
    var inRows = function () { return tools.filter(function (it) { return sel[it.cemb]; }); };
    var avRows = function () { return tools.filter(function (it) { return !sel[it.cemb]; }); };
    var summary = function () {
      var n = Object.keys(sel).length, u = Object.keys(sel).reduce(function (a, k) { return a + sel[k]; }, 0);
      $("#kr-sum", page).innerHTML = "<b>" + t("p2.kits.nTools", { n: n }) + "</b> · " + u + " " + t("p2.units");
      $("#kr-tab-in", page).textContent = t("p2.kitf.tabIn", { n: n }); $("#kr-tab-av", page).textContent = t("p2.kitf.tabAv", { n: tools.length - n });
    };
    var refreshAll = function () { picked = { in: {}, av: {} }; gIn.setRows(inRows()); gAv.setRows(avRows()); summary(); I.apply(page); };
    var bulkBar = function (which) {
      var n = Object.keys(picked[which]).length;
      if (!n) return "";
      return '<div class="p2-bulk" role="toolbar"><span class="p2-bulk-n">' + t("p2.kitf.nSel", { n: n }) + "</span>" +
        (which === "in" ? U.btn(t("p2.kitf.remove"), "btn-default p2-sm", "trash-can", 'data-bulk="remove"') : U.btn(t("p2.kitf.addToKit"), "btn-primary p2-sm", "add", 'data-bulk="add"')) + "</div>";
    };
    var qtyModal = function (it) {
      U.modal({ icon: "pencil", title: t("p2.kitf.editQty") + " · " + it.cemb,
        body: '<p class="p2-sub">' + esc(it.desc) + '</p><div class="mx-textbox form-group no-columns"><label class="control-label" for="kq-n">' + t("p2.kitf.inKit") + '</label><input class="form-control" id="kq-n" type="number" min="1" value="' + sel[it.cemb] + '"><span class="p2-hint">' + t("p2.kitf.availN", { n: it.ok }) + "</span></div>",
        buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", icon: "checkmark", onClick: function (d) { sel[it.cemb] = Math.max(1, parseInt($("#kq-n", d).value, 10) || 1); refreshAll(); } }] });
    };
    var common = function (which) {
      var rows = which === "in" ? inRows : avRows;
      return {
        rowKey: function (it) { return it.cemb; }, selectable: false, rows: rows(),
        rowClass: function (it) { return picked[which][it.cemb] ? "is-picked" : ""; },
        topEnd: function () { return bulkBar(which); },
        filters: [
          { type: "text", placeholder: t("p2.stock.search"), text: function (it) { return it.cemb + " " + it.pn + " " + it.desc + " " + it.sap; } }
        ],
        onRender: function (root) {
          $$("[data-pick]", root).forEach(function (c) { c.addEventListener("change", function () {
            if (c.checked) picked[which][c.dataset.pick] = 1; else delete picked[which][c.dataset.pick];
            (which === "in" ? gIn : gAv).refresh(); I.apply(root);
          }); });
          $$("[data-bulk]", root).forEach(function (b) { b.addEventListener("click", function () {
            Object.keys(picked[which]).forEach(function (c) { if (b.dataset.bulk === "add") sel[c] = 1; else delete sel[c]; });
            SH.toast("p2.toast.saved", null, "success"); refreshAll();
          }); });
          $$("[data-eq]", root).forEach(function (b) { b.addEventListener("click", function () { qtyModal(P2.item(b.dataset.eq, tent)); }); });
        }
      };
    };
    var colPick = function (which) { return { id: "pick", title: "", width: "48px", custom: true, cell: function (it) { return '<label class="mx-checkbox p2-pick"><input type="checkbox" data-pick="' + esc(it.cemb) + '"' + (picked[which][it.cemb] ? " checked" : "") + ' aria-label="' + esc(it.cemb) + '"></label>'; } }; };
    var colsBase = [
      { id: "cemb", title: t("p2.col.cembPn"), width: "150px", custom: true, sort: function (it) { return it.cemb; }, cell: function (it) { return '<span class="p2-cemb gff-code">' + esc(it.cemb) + '</span><span class="p2-sub gff-code">' + esc(it.pn) + "</span>"; } },
      { id: "desc", title: t("p2.col.desc"), width: "minmax(180px, 1fr)", sort: function (it) { return it.desc; }, cell: function (it) { return esc(it.desc); } },
      { id: "sap", title: t("p2.kitf.sap"), width: "130px", cell: function (it) { return '<span class="gff-code">' + esc(it.sap || "—") + "</span>"; } },
      { id: "avail", title: t("p2.kitf.avail"), align: "right", width: "110px", sort: function (it) { return it.ok; }, cell: function (it) { return it.ok || '<span class="text-muted">0</span>'; } },
      { id: "locs", title: t("p2.col.locs"), width: "110px", custom: true, cell: function (it) { return '<span class="p2-addrs">' + U.locs(it, 1) + "</span>"; } }
    ];
    var cfgIn = common("in"); cfgIn.id = "kitin"; cfgIn.emptyKey = "p2.kits.noTools";
    cfgIn.columns = [colPick("in")].concat(colsBase, [{ id: "qty", title: t("p2.kitf.inKit"), align: "right", width: "130px", custom: true, cell: function (it) {
      return '<span class="p2-qty-static">' + sel[it.cemb] + "</span>" + (it.numbered ? "" : U.btn("", "btn-default p2-sm p2-qty-edit", "pencil", 'data-eq="' + esc(it.cemb) + '" title="' + t("p2.kitf.editQty") + '" aria-label="' + t("p2.kitf.editQty") + '"')); } }]);
    var cfgAv = common("av"); cfgAv.id = "kitav"; cfgAv.emptyKey = "app.empty"; cfgAv.columns = [colPick("av")].concat(colsBase);
    gIn = GFF_GRID.mount($("#kr-grid-in", page), cfgIn); gAv = GFF_GRID.mount($("#kr-grid-av", page), cfgAv);
    $$("[data-ktab]", page).forEach(function (a) { a.addEventListener("click", function (e) {
      e.preventDefault();
      $$("[data-ktab]", page).forEach(function (x) { var on = x === a; x.parentNode.classList.toggle("active", on); x.setAttribute("aria-selected", on); });
      $$("[data-kpane]", page).forEach(function (pn) { pn.classList.toggle("active", pn.dataset.kpane === a.dataset.ktab); });
    }); });
    summary();
    $("#kr-cancel", page).addEventListener("click", function () { location.href = "kits.html"; });
    $("#kr-save", page).addEventListener("click", function () {
      var code = editing ? kit.cemb : ($("#kr-code", page).value.trim().toUpperCase() || "KT0250"), storage = $("#kr-type", page).value === "storage";
      var loc = storage ? (U.locValue(page, "kr") || P2.NO_LOC) : null;
      var fields = { pn: $("#kr-pn", page).value.trim(), desc: $("#kr-desc", page).value.trim() || t("p2.entry.kitDescPh"), owner: $("#kr-own", page).value.trim(), ownerName: editing && kit.owner === $("#kr-own", page).value.trim() ? kit.ownerName : "", ctResp: $("#kr-ct", page).value, crResp: $("#kr-cr", page).value, kitType: storage ? "storage" : "work", inactive: $("#kr-st", page).value === "I" };
      var contents = Object.keys(sel).map(function (c) { return { cemb: c, qty: sel[c] }; });
      if (editing) {
        P2.setKit(kit, fields); P2.setKitTools(kit, contents);
        P2.setPlaces(kit, loc ? [{ loc: loc, slot: (kit.places[0] && kit.places[0].loc === loc) ? kit.places[0].slot : P2.freeSlot(tent, loc), qty: 1 }] : []);
        $("#kr-done", page).innerHTML = '<div class="p2-banner p2-banner-ok p2-banner-lg">' + ic("checkmark-circle", true) + "<div><b>" + t("p2.kitf.updated", { code: code }) + "</b></div></div>";
        I.apply($("#kr-done", page)); SH.toast("p2.toast.saved", null, "success"); window.scrollTo(0, 0);
      } else {
        P2.addItem(Object.assign({ kind: "kit", tent: tent, cemb: code, under: "", sap: "", min: 1, max: 2, loaned: 0, maint: 0, deact: 0, last: P2.today.toISOString().slice(0, 10),
          places: loc ? [{ loc: loc, slot: P2.freeSlot(tent, loc), qty: 1 }] : [], numbered: false }, fields));
        P2.setKitTools({ tent: tent, cemb: code }, contents);
        P2.log("entry", code, 1, loc || P2.NO_LOC);
        location.href = "kit.html?code=" + encodeURIComponent(code) + "&new=1";
      }
    });
  }
  pages.kitnew = function (page) { kitForm(page, null); };
  pages.kit = function (page) {
    var tent = U.tent(), kit = P2.item(qs.get("code") || "", tent);
    if (!kit || kit.kind !== "kit") { location.replace("kits.html"); return; }
    kitForm(page, kit);
  };

  /* ------------------------------------------------------------------ boot */
  document.addEventListener("DOMContentLoaded", function () {
    var page = document.getElementById("gff-page"), key = document.body.dataset.p2;
    if (!key || !pages[key]) return;
    var run = function () { pages[key](page); I.apply(page); };
    if (U.needsPick()) U.openPicker({ first: true, done: run }); else run();
    I.onChange(function () { if (!document.querySelector(".p2-modal")) run(); });
  });
})();
