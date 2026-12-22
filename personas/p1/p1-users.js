/* ============================================================================
   P1 · Monitor · Users (CDU-L12). in one Atlas tab container:
     1. "Sem tenda"  — users with no tent yet (access requests)
     2. "Todos os usuários" — search + change tents (RFP L12 A01/A02, adapted: level and identity are read-only)
   Mendix mapping: tab container → 2× Data Grid 2 (entity User) + one pop-up page (data view on User).
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, P1 = window.P1, SH = window.GFF_SHELL;
  var $ = U.$, $$ = U.$$, esc = U.esc;
  var tab = new URLSearchParams(location.search).get("tab") || (window.P1.users().some(function (u) { return !u.tents.length; }) ? "new" : "all");
  var page;
  function cur() { var c = U.tent(); return P1.permitted.indexOf(c) >= 0 ? c : P1.permitted[0]; }

  var chev = '<svg class="widget-combobox-down-arrow-icon" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 23.41L4.29004 11.71L5.71004 10.29L16 20.59L26.29 10.29L27.71 11.71L16 23.41Z"></path></svg>';
  function ro(label, val) { return '<div class="p1-ro"><span class="text-eyebrow">' + label + "</span><span>" + val + "</span></div>"; }
  function tentTip(c) { var x = P1.tents.filter(function (y) { return y.code === c; })[0]; return x && x.monitor ? ' title="' + esc(t("p1.other.tip", { m: x.monitor })) + '"' : ""; }
  function chips(tents) {
    if (!tents.length) return '<span class="text-muted">' + t("p1.tents.na") + "</span>";
    return '<span class="p1-chips">' + tents.map(function (c) { return '<span class="p1-chip' + (P1.permitted.indexOf(c) < 0 ? " is-out" : "") + '"' + (P1.permitted.indexOf(c) < 0 ? tentTip(c) : "") + ">" + esc(c) + "</span>"; }).join("") + "</span>";
  }

  /* Tent combo box. Mendix: Marketplace/Atlas "Combo box" widget, selection = Multi selection (association User_Tent, reference set),
     "Single" when the level is Gestor. Markup follows the widget's DOM (chips + checkbox menu). */
  function comboBox(sel, multi) {
    var opts = P1.tents.filter(function (x) { return P1.permitted.indexOf(x.code) >= 0; });
    return '<div class="widget-combobox widget-combobox-multiselect gff-combobox" id="tc"><div class="widget-combobox-input-container form-control"><div class="widget-combobox-selected-items" id="tc-items"></div>' +
      '<div class="widget-combobox-down-arrow"><span class="widget-combobox-icon-container">' + chev + '</span></div></div>' +
      '<div class="widget-combobox-menu" id="tc-menu" hidden><ul class="widget-combobox-menu-list" role="listbox" aria-multiselectable="' + multi + '">' + opts.map(function (x) {
        return '<li class="widget-combobox-item" role="option" data-v="' + x.code + '"><label class="p1-opt"><input type="checkbox"><span class="gff-code">' + x.code + "</span> · " + esc(x.name) + "</label></li>";
      }).join("") + "</ul></div></div>";
  }
  function bindCombo(d, sel, multi) {
    var box = $("#tc", d), menu = $("#tc-menu", d), items = $("#tc-items", d), cur = sel.slice();
    function paint() {
      items.innerHTML = cur.length ? cur.map(function (c) {
        return '<div class="widget-combobox-selected-item"><span class="widget-combobox-caption-text">' + c + '</span><span class="widget-combobox-selected-item-remove-button" role="button" tabindex="0" data-rm="' + c + '" aria-label="' + t("p1.cb.remove") + " " + c + '">×</span></div>';
      }).join("") : '<span class="widget-combobox-placeholder-text is-empty"><span class="widget-combobox-caption-text">' + t("p1.cb.placeholder") + "</span></span>";
      $$(".widget-combobox-item", menu).forEach(function (li) { var on = cur.indexOf(li.dataset.v) >= 0; li.classList.toggle("widget-combobox-item-selected", on); $("input", li).checked = on; });
      $$("[data-rm]", items).forEach(function (x) { x.addEventListener("click", function (e) { e.stopPropagation(); cur = cur.filter(function (c) { return c !== x.dataset.rm; }); paint(); }); });
    }
    $(".widget-combobox-input-container", box).addEventListener("click", function () { menu.hidden = !menu.hidden; box.classList.toggle("is-open", !menu.hidden); });
    $$(".widget-combobox-item", menu).forEach(function (li) { li.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); var v = li.dataset.v, i = cur.indexOf(v);
      if (i >= 0) cur.splice(i, 1); else if (multi) cur.push(v); else { cur = [v]; menu.hidden = true; box.classList.remove("is-open"); }
      paint(); setTimeout(paint, 0);
    }); });
    paint();
    return function () { return cur; };
  }

  /* Assign / edit tents. RFP L12 A02 (edit user) adapted: identity and level are read-only, only P1's own tents change; other tents are shown read-only. */
  function assign(u, preadd) {
    var multi = !P1.singleTent(u.level), mine = P1.mine(u), other = P1.others(u), get;
    if (preadd && mine.indexOf(cur()) < 0) mine = multi ? mine.concat([cur()]) : [cur()];
    U.modal({ icon: "user-pair", wide: true, title: t("p1.assign.title") + " · " + esc(u.name),
      body: '<h3 class="p1-h3">' + t("p1.assign.iga") + '</h3><div class="p1-ro-grid">' + ro(t("p1.col.badge"), '<span class="gff-code">' + u.badge + "</span>") + ro(t("p1.col.name"), esc(u.name)) +
          ro(t("p1.col.login"), '<span class="gff-code">' + esc(u.login) + "</span>") + ro(t("p1.col.level"), t("p1.level." + u.level)) + ro(t("p1.col.status"), statusPill(u.active)) + ro(t("p1.col.created"), U.d(u.created)) + "</div>" +
        '<h3 class="p1-h3">' + t("p1.assign.access") + '</h3><div class="form-group no-columns"><span class="p2-hint p1-hint">' + t("p1.assign.hint") + (multi ? "" : " " + t("p1.assign.hintOne")) + "</span>" + comboBox(mine, multi) + "</div>" +
        (other.length ? '<div class="p1-readonly">' + U.ic("lock") + '<div><span class="text-eyebrow">' + t("p1.assign.other") + "</span>" + chips(other) + '<span class="p2-hint">' + t("p1.assign.otherHint") + "</span></div></div>" : ""),
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", onClick: function () {
        P1.assign(u.badge, get()); SH.toast("p1.toast.saved", { name: u.name }, "success"); draw();
      } }],
      onOpen: function (d) { get = bindCombo(d, mine, multi); } });
  }

  function statusPill(a) { return '<span class="gff-status gff-status-' + (a ? "success" : "neutral") + '">' + t(a ? "p1.status.active" : "p1.status.inactive") + "</span>"; }
  /* Reject an access request (confirmation dialog like RFP L12 A03: "Deseja excluir o registro selecionado?" Sim/Não) */
  function reject(u) {
    U.modal({ icon: "remove-circle", danger: true, title: t("p1.reject.title") + " · " + esc(u.name),
      body: '<p class="p2-modal-lead">' + t("p1.reject.q", { name: esc(u.name), badge: u.badge }) + "</p>",
      buttons: [{ label: t("action.cancel") }, { label: t("p1.act.reject"), cls: "btn-danger", onClick: function () { P1.reject(u.badge); SH.toast("p1.toast.rejected", { name: u.name }, "warning"); draw(); } }] });
  }
  function search() { return { type: "text", placeholder: t("p1.f.search"), text: function (r) { return [r.badge, r.name, r.login].join(" "); } }; }
  function levelFilter() { return { type: "dropdown", label: t("p1.col.level"), options: P1.levels.map(function (l) { return { value: l, label: t("p1.level." + l) }; }), match: function (r, v) { return r.level === v; } }; }
  function cols(isRequests) {
    var c = [
      { id: "badge", title: t("p1.col.badge"), width: "minmax(84px, .45fr)", sort: function (r) { return r.badge; }, custom: true, cell: function (r) { return '<span class="gff-code">' + r.badge + "</span>"; } },
      { id: "name", title: t("p1.col.name"), width: "minmax(170px, 1.3fr)", sort: function (r) { return r.name; }, cell: function (r) { return esc(r.name); } },
      { id: "login", title: t("p1.col.login"), width: "minmax(130px, .9fr)", sort: function (r) { return r.login; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.login) + "</span>"; } },
      { id: "level", title: t("p1.col.level"), width: "minmax(150px, 1fr)", sort: function (r) { return r.level; }, cell: function (r) { return t("p1.level." + r.level); } },
      { id: "tents", title: t("p1.col.mine"), width: "minmax(130px, .9fr)", sort: function (r) { return P1.mine(r).join(); }, custom: true, cell: function (r) { return chips(P1.mine(r)); } },
      { id: "others", title: t("p1.col.others"), width: "minmax(170px, 1fr)", sort: function (r) { return P1.others(r).join(); }, custom: true, cell: function (r) { return chips(P1.others(r)); } },
      { id: "status", title: t("p1.col.status"), width: "minmax(100px, .6fr)", sort: function (r) { return r.active ? 1 : 0; }, custom: true, cell: function (r) { return statusPill(r.active); } },
      { id: "created", title: t("p1.col.created"), width: "minmax(100px, .6fr)", hidden: !isRequests, sort: function (r) { return r.created; }, cell: function (r) { return U.d(r.created); } },
      { id: "updated", title: t("p1.col.updated"), width: "minmax(100px, .6fr)", hidden: true, sort: function (r) { return r.updated; }, cell: function (r) { return U.d(r.updated); } },
      { id: "act", title: "", width: isRequests ? "minmax(210px, .9fr)" : "minmax(130px, .6fr)", custom: true, cell: function (r) {
        if (isRequests) return '<span class="p1-actions">' + U.btn(t("p1.act.assign"), "btn-primary", "", 'data-u="' + r.badge + '" data-pre="1"') + U.btn(t("p1.act.reject"), "btn-default p1-reject-btn", "remove-circle", 'data-rej="' + r.badge + '"') + "</span>";
        // One primary action per row: Edit if already in the current tent, Assign if not; nothing for inactive users outside it
        var inCur = r.tents.indexOf(cur()) >= 0;
        if (!inCur && !r.active) return '<span class="text-muted">' + t("p1.act.inactive") + "</span>";
        return U.btn(t(inCur ? "p1.act.edit" : "p1.act.assign"), inCur ? "btn-default" : "btn-primary", "", 'data-u="' + r.badge + '"' + (inCur ? "" : ' data-pre="1"')); } }
    ];
    return c;
  }

  // The grid ignores clicks that start on a button (row click handles the rest), so the Edit/Assign buttons open the dialog themselves
  function bindBtns(root) {
    $$("[data-u]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); assign(P1.users().filter(function (u) { return u.badge === b.dataset.u; })[0], !!b.dataset.pre); }); });
  }

  function bindReject(root) {
    $$("[data-rej]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); reject(P1.users().filter(function (u) { return u.badge === b.dataset.rej; })[0]); }); });
  }

  function draw() {
    var users = P1.users(), np = users.filter(function (u) { return !u.tents.length; }).sort(function (a, b) { return a.created < b.created ? 1 : a.created > b.created ? -1 : 0; });

    var inT = function (c) { return users.filter(function (u) { return u.active && u.tents.indexOf(c) >= 0; }).length; };
    var kpis = [[t("p1.kpi.none"), np.length, np.length ? "is-alert" : ""]].concat(P1.tents.filter(function (x) { return P1.permitted.indexOf(x.code) >= 0; }).map(function (x) { return [t("p1.kpi.inTent", { t: '<span class="gff-code">' + x.code + "</span>" }), inT(x.code), ""]; }));
    page.innerHTML = U.header(t("nav.tentAssign") + " · CDU-L12", t("p1.home.title"), U.btn(t("action.export"), "btn-default", "download-bottom", 'id="u-exp"'), t("p1.users.sub")) +
      '<section class="p2-kpis p2-kpis-3" aria-label="KPI">' + kpis.map(function (k) {
        return '<div class="p2-stat ' + k[2] + '"><div class="p2-stat-head"><span>' + k[0] + '</span></div><div class="p2-stat-value p2-stat-n">' + k[1] + "</div></div>"; }).join("") + "</section>" +
      '<div class="gff-card p2-card p2-card-flush"><div class="mx-tabcontainer p2-tabs"><ul class="mx-tabcontainer-tabs nav nav-tabs" role="tablist">' +
        [["new", t("p1.tab.new") + ' <span class="p1-count' + (np.length ? "" : " is-zero") + '">' + np.length + "</span>"], ["all", t("p1.tab.all")]].map(function (x) {
          return '<li role="presentation" class="' + (tab === x[0] ? "active" : "") + '"><a href="#" role="tab" aria-selected="' + (tab === x[0]) + '" data-tab="' + x[0] + '">' + x[1] + "</a></li>";
        }).join("") + '</ul><div class="mx-tabcontainer-content tab-content">' +
        '<div class="tab-pane mx-tabcontainer-pane' + (tab === "new" ? " active" : "") + '" role="tabpanel"><p class="p2-sub p2-pad p2-hist-note">' + t("p1.note.new") + '</p><div id="dg-new"></div></div>' +
        '<div class="tab-pane mx-tabcontainer-pane' + (tab === "all" ? " active" : "") + '" role="tabpanel"><p class="p2-sub p2-pad p2-hist-note">' + t("p1.note.all") + '</p><div id="dg-users"></div></div>' +
      "</div></div></div>";
    $$("[data-tab]", page).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); tab = a.dataset.tab; draw(); I.apply(page); }); });
    $("#u-exp", page).addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); });
    var linkFilter = { type: "dropdown", label: t("p1.f.link", { t: cur() }), options: [{ value: "in", label: t("p1.f.in", { t: cur() }) }, { value: "out", label: t("p1.f.out", { t: cur() }) }],
      match: function (r, v) { return (r.tents.indexOf(cur()) >= 0) === (v === "in"); } };
    var tentFilter = { type: "dropdown", label: t("p1.col.tents"), options: P1.tents.map(function (x) { return { value: x.code, label: x.code + " · " + x.name }; }).concat([{ value: "none", label: t("p1.noTent") }]),
      match: function (r, v) { return v === "none" ? !r.tents.length : r.tents.indexOf(v) >= 0; } };
    GFF_GRID.mount($("#dg-new", page), { id: "p1-new", clickable: true, rows: np, rowKey: function (r) { return r.badge; }, emptyKey: "p1.empty.new", onRowClick: function (r) { assign(r, true); }, onRender: function (r) { bindBtns(r); bindReject(r); }, filters: [search(), levelFilter()], columns: cols(true).filter(function (c) { return c.id !== "tents" && c.id !== "others" && c.id !== "updated" && c.id !== "status"; }) });
    GFF_GRID.mount($("#dg-users", page), { id: "p1-users", clickable: true, rows: users.filter(function (u) { return u.tents.length; }), rowKey: function (r) { return r.badge; }, emptyKey: "p1.empty.all", onRowClick: function (r) { var inCur = r.tents.indexOf(cur()) >= 0; if (inCur || r.active) assign(r, !inCur); }, onRender: bindBtns, filters: [search(), levelFilter(), linkFilter, tentFilter, { type: "dropdown", label: t("p1.col.status"), options: [{ value: "1", label: t("p1.status.active") }, { value: "0", label: t("p1.status.inactive") }], match: function (r, v) { return String(r.active ? 1 : 0) === v; } }], columns: cols() });
    I.apply(page);
  }

  document.addEventListener("DOMContentLoaded", function () {
    page = document.getElementById("gff-page");
    var b = document.createElement("button"); b.type = "button"; b.className = "gff-proto-btn"; b.setAttribute("data-i18n", "proto.p1.reset");
    b.addEventListener("click", function () { P1.reset(); location.reload(); }); SH.addProtoControl(b);
    draw();
    I.onChange(function () { draw(); });
    document.addEventListener("gff:tentchange", function () { draw(); I.apply(page); });
  });
})();
