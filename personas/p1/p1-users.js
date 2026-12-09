/* ============================================================================
   P1 · Monitor · Users (CDU-L12 Cadastrar Usuários). Two tabs in one Atlas tab container:
     1. "Novos cadastros"  — registrations from IGA waiting for a tent (Nick's flow; not in the RFP)
     2. "Todos os usuários" — search/edit existing users: level, default tent, active (RFP L12 A01/A02)
   Mendix mapping: tab container → 2× Data Grid 2 (entity User) + one pop-up page (data view on User).
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, P1 = window.P1, SH = window.GFF_SHELL;
  var $ = U.$, $$ = U.$$, esc = U.esc;
  var tab = new URLSearchParams(location.search).get("tab") || "new";
  var page;

  function levelSel(cur, id) {
    return '<select class="form-control" id="' + id + '">' + P1.levels.map(function (l) { return '<option value="' + l + '"' + (l === cur ? " selected" : "") + ">" + t("p1.level." + l) + "</option>"; }).join("") + "</select>";
  }
  function tentSel(cur, id) {
    return '<select class="form-control" id="' + id + '">' + P1.tents.map(function (x) { return '<option value="' + x.code + '"' + (x.code === cur ? " selected" : "") + ">" + x.code + " · " + esc(x.name) + "</option>"; }).join("") + "</select>";
  }
  function field(label, html, id, extra) { return '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="' + id + '">' + label + "</label>" + html + (extra ? '<span class="p2-hint">' + extra + "</span>" : "") + "</div>"; }
  function ro(label, val) { return '<div class="p1-ro"><span class="text-eyebrow">' + label + "</span><span>" + val + "</span></div>"; }
  function activeBox(on) {
    return '<div class="mx-checkbox form-group no-columns"><div class="checkbox"><label><input type="checkbox" id="u-act"' + (on ? " checked" : "") + "> <span>" + t("p1.review.active") + '</span></label></div><span class="p2-hint">' + t("p1.review.activeHint") + "</span></div>";
  }

  /* New registration → review & assign (inferred flow) */
  function review(r) {
    U.modal({ icon: "user-pair", title: t("p1.review.title") + " · " + esc(r.name), wide: true,
      body: '<div class="p1-ro-grid">' + '<h3 class="p1-h3">' + t("p1.review.iga") + "</h3>" +
          ro(t("p1.col.badge"), '<span class="gff-code">' + r.badge + "</span>") + ro(t("p1.col.name"), esc(r.name)) + ro(t("p1.col.login"), '<span class="gff-code">' + esc(r.login) + "</span>") +
          ro(t("p1.col.email"), esc(r.email)) + ro(t("p1.col.iga"), '<span class="gff-code">' + r.iga + "</span>") + ro(t("p1.col.requestedAt"), U.d(r.at, true)) + ro(t("p1.col.reqLevel"), t("p1.level." + r.level)) + "</div>" +
        '<h3 class="p1-h3">' + t("p1.review.assign") + '</h3><div class="p2-row2">' + field(t("p1.col.level"), levelSel(r.level, "u-level"), "u-level", t("p1.review.levelHint")) +
        field(t("p1.col.tent"), tentSel(window.GFF_PERSONA("p1").user.tent, "u-tent"), "u-tent") + "</div>" + activeBox(true),
      buttons: [{ label: t("p1.review.reject"), icon: "close", cls: "btn-default p1-reject", onClick: function () { P1.reject(r.iga); SH.toast("p1.toast.rejected", { name: r.name }, "warning"); draw(); } },
        { label: t("action.cancel") },
        { label: t("p1.review.approve"), icon: "checkmark", cls: "btn-primary", onClick: function (d) {
          var tent = $("#u-tent", d).value;
          P1.approve(r.iga, { level: $("#u-level", d).value, tent: tent, active: $("#u-act", d).checked });
          SH.toast("p1.toast.approved", { name: r.name, tent: tent }, "success"); tab = "all"; draw();
        } }] });
  }

  /* Existing user → edit (RFP L12 A02): level, default tent, active */
  function edit(u) {
    U.modal({ icon: "user", title: t("p1.edit.title") + " · " + esc(u.name),
      body: '<div class="p1-ro-grid">' + ro(t("p1.col.badge"), '<span class="gff-code">' + u.badge + "</span>") + ro(t("p1.col.name"), esc(u.name)) + ro(t("p1.col.login"), '<span class="gff-code">' + esc(u.login) + "</span>") +
          ro(t("p1.col.created"), U.d(u.created)) + "</div>" +
        '<div class="p2-row2">' + field(t("p1.col.level"), levelSel(u.level, "u-level"), "u-level") + field(t("p1.col.tent"), tentSel(u.tent, "u-tent"), "u-tent") + "</div>" + activeBox(u.active),
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", onClick: function (d) {
        P1.saveUser(u.badge, { level: $("#u-level", d).value, tent: $("#u-tent", d).value, active: $("#u-act", d).checked });
        SH.toast("p1.toast.saved", { name: u.name }, "success"); draw();
      } }] });
  }

  function statusPill(a) { return '<span class="gff-status gff-status-' + (a ? "success" : "neutral") + '">' + t(a ? "p1.status.active" : "p1.status.inactive") + "</span>"; }
  function search() { return { type: "text", placeholder: t("p1.f.search"), text: function (r) { return [r.badge, r.name, r.login].join(" "); } }; }
  function levelFilter() { return { type: "dropdown", label: t("p1.col.level"), options: P1.levels.map(function (l) { return { value: l, label: t("p1.level." + l) }; }), match: function (r, v) { return r.level === v; } }; }

  function draw() {
    var np = P1.pending(), users = P1.users();
    page.innerHTML = U.header(t("nav.admin") + " · CDU-L12", t("p1.users.title"), U.btn(t("action.export"), "btn-default", "download-bottom", 'id="u-exp"'), t("p1.users.sub")) +
      '<div class="gff-card p2-card p2-card-flush"><div class="mx-tabcontainer p2-tabs"><ul class="mx-tabcontainer-tabs nav nav-tabs" role="tablist">' +
        [["new", t("p1.tab.new") + ' <span class="p1-count' + (np.length ? "" : " is-zero") + '">' + np.length + "</span>"], ["all", t("p1.tab.all")]].map(function (x) {
          return '<li role="presentation" class="' + (tab === x[0] ? "active" : "") + '"><a href="#" role="tab" aria-selected="' + (tab === x[0]) + '" data-tab="' + x[0] + '">' + x[1] + "</a></li>";
        }).join("") + '</ul><div class="mx-tabcontainer-content tab-content">' +
        '<div class="tab-pane mx-tabcontainer-pane' + (tab === "new" ? " active" : "") + '" role="tabpanel"><p class="p2-sub p2-pad p2-hist-note">' + t("p1.note.new") + '</p><div id="dg-new"></div></div>' +
        '<div class="tab-pane mx-tabcontainer-pane' + (tab === "all" ? " active" : "") + '" role="tabpanel"><p class="p2-sub p2-pad p2-hist-note">' + t("p1.note.all") + '</p><div id="dg-users"></div></div>' +
      "</div></div></div>";
    $$("[data-tab]", page).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); tab = a.dataset.tab; draw(); I.apply(page); }); });
    $("#u-exp", page).addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); });

    GFF_GRID.mount($("#dg-new", page), { id: "p1-new", clickable: true, rows: np, rowKey: function (r) { return r.iga; }, emptyKey: "p1.empty.new",
      onRowClick: function (r) { review(r); },
      filters: [search(), { type: "dropdown", label: t("p1.col.reqLevel"), options: P1.levels.map(function (l) { return { value: l, label: t("p1.level." + l) }; }), match: function (r, v) { return r.level === v; } }],
      columns: [
        { id: "at", title: t("p1.col.requestedAt"), width: "minmax(160px, .8fr)", sort: function (r) { return r.at; }, cell: function (r) { return U.d(r.at, true); } },
        { id: "badge", title: t("p1.col.badge"), width: "minmax(84px, .45fr)", sort: function (r) { return r.badge; }, cell: function (r) { return '<span class="gff-code">' + r.badge + "</span>"; }, custom: true },
        { id: "name", title: t("p1.col.name"), width: "minmax(180px, 1.4fr)", sort: function (r) { return r.name; }, cell: function (r) { return esc(r.name) + '<span class="p2-sub">' + esc(r.email) + "</span>"; } },
        { id: "login", title: t("p1.col.login"), width: "minmax(130px, .9fr)", sort: function (r) { return r.login; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.login) + "</span>"; } },
        { id: "level", title: t("p1.col.reqLevel"), width: "minmax(150px, 1fr)", sort: function (r) { return r.level; }, cell: function (r) { return t("p1.level." + r.level); } },
        { id: "iga", title: t("p1.col.iga"), width: "minmax(110px, .7fr)", hidden: true, sort: function (r) { return r.iga; }, custom: true, cell: function (r) { return '<span class="gff-code">' + r.iga + "</span>"; } },
        { id: "status", title: t("p1.col.status"), width: "minmax(140px, .8fr)", custom: true, cell: function () { return '<span class="gff-status gff-status-warning">' + t("p1.status.pending") + "</span>"; } },
        { id: "act", title: "", width: "minmax(120px, .6fr)", custom: true, cell: function (r) { return U.btn(t("p1.act.review"), "btn-primary", "", 'data-rev="' + r.iga + '" tabindex="-1"'); } }
      ] });

    GFF_GRID.mount($("#dg-users", page), { id: "p1-users", clickable: true, rows: users, rowKey: function (r) { return r.badge; }, emptyKey: "p1.empty.all",
      onRowClick: function (r) { edit(r); },
      filters: [search(), levelFilter(),
        { type: "dropdown", label: t("p1.col.tent"), options: P1.tents.map(function (x) { return { value: x.code, label: x.code + " · " + x.name }; }), match: function (r, v) { return r.tent === v; } },
        { type: "dropdown", label: t("p1.col.status"), options: [{ value: "1", label: t("p1.status.active") }, { value: "0", label: t("p1.status.inactive") }], match: function (r, v) { return String(r.active ? 1 : 0) === v; } }],
      columns: [
        { id: "badge", title: t("p1.col.badge"), width: "minmax(84px, .45fr)", sort: function (r) { return r.badge; }, custom: true, cell: function (r) { return '<span class="gff-code">' + r.badge + "</span>"; } },
        { id: "name", title: t("p1.col.name"), width: "minmax(170px, 1.3fr)", sort: function (r) { return r.name; }, cell: function (r) { return esc(r.name); } },
        { id: "login", title: t("p1.col.login"), width: "minmax(130px, .9fr)", sort: function (r) { return r.login; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.login) + "</span>"; } },
        { id: "level", title: t("p1.col.level"), width: "minmax(150px, 1fr)", sort: function (r) { return r.level; }, cell: function (r) { return t("p1.level." + r.level); } },
        { id: "tent", title: t("p1.col.tent"), width: "minmax(90px, .6fr)", sort: function (r) { return r.tent; }, custom: true, cell: function (r) { return '<span class="gff-code">' + r.tent + "</span>"; } },
        { id: "status", title: t("p1.col.status"), width: "minmax(100px, .6fr)", sort: function (r) { return r.active ? 1 : 0; }, custom: true, cell: function (r) { return statusPill(r.active); } },
        { id: "created", title: t("p1.col.created"), width: "minmax(100px, .6fr)", hidden: true, sort: function (r) { return r.created; }, cell: function (r) { return U.d(r.created); } },
        { id: "updated", title: t("p1.col.updated"), width: "minmax(100px, .6fr)", sort: function (r) { return r.updated; }, cell: function (r) { return U.d(r.updated); } }
      ] });
    I.apply(page);
  }

  document.addEventListener("DOMContentLoaded", function () {
    page = document.getElementById("gff-page");
    var b = document.createElement("button"); b.type = "button"; b.className = "gff-proto-btn"; b.setAttribute("data-i18n", "proto.p1.reset");
    b.addEventListener("click", function () { P1.reset(); location.reload(); }); SH.addProtoControl(b);
    draw();
    I.onChange(function () { draw(); });
  });
})();
