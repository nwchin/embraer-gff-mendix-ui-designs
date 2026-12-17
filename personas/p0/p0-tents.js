/* ============================================================================
   P0 · Admin (lite) · Tent management — master-detail home page.
   Left: Data Grid 2 of tents (select a row). Right: drilldown with 3 tabs (Atlas Tab container):
     1. Tent details  (Data view on Tent: Code read-only, Name, Location, Site, Type, Presetters) + deactivate / reactivate
     2. Monitors      (Data Grid 2 of the assigned P1 users + "Assign Monitor" pop-up with a Combo box, multi selection)
     3. Activity      (Data Grid 2 of Audit Trail lines for this tent: who, when, what changed)
   Create tent = pop-up page (same Data view fields, Code editable once).
   Mendix mapping: Data Grid 2 (Tent) → selection → Data view / tab container on the selected Tent;
   audit = Audit Trail module (Audit Log + Audit Log Line), nothing custom.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, P0 = window.P0, SH = window.GFF_SHELL;
  var $ = U.$, $$ = U.$$, esc = U.esc;
  var page, sel = new URLSearchParams(location.search).get("tent") || "", dtab = "data", MODE = document.body.dataset.p0Page || "list";

  var chev = '<svg class="widget-combobox-down-arrow-icon" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 23.41L4.29004 11.71L5.71004 10.29L16 20.59L26.29 10.29L27.71 11.71L16 23.41Z"></path></svg>';
  function pill(tone, label) { return '<span class="gff-status gff-status-' + tone + '">' + label + "</span>"; }
  function statusPill(a) { return pill(a ? "success" : "neutral", t(a ? "p0.status.active" : "p0.status.inactive")); }
  function typePill(ty) { return pill(ty === "foe" ? "info" : "brand", t("p0.type." + ty)); }
  function siteLabel(c) { return c ? '<span class="gff-code">' + esc(c) + "</span> · " + esc(P0.siteName(c)) : "—"; }
  function otherTents(badge, code) { return P0.tents().filter(function (x) { return x.code !== code && x.monitors.indexOf(badge) >= 0; }).map(function (x) { return x.code; }); }

  /* Combo box, multi selection (Mendix Combo box widget). Used for both sides of the many-to-many User<->Tent:
     tent page picks Monitors, Monitor page picks Tents. items: [{ v, label, sub }]. Same markup/behaviour as the P1 tent combo box. */
  function comboBox(items, placeholderKey) {
    return '<div class="widget-combobox widget-combobox-multiselect gff-combobox p0-combo" id="mc" data-ph="' + (placeholderKey || "p0.cb.placeholder") + '"><div class="widget-combobox-input-container form-control"><div class="widget-combobox-selected-items" id="mc-items"></div>' +
      '<div class="widget-combobox-down-arrow"><span class="widget-combobox-icon-container">' + chev + '</span></div></div>' +
      '<div class="widget-combobox-menu" id="mc-menu" hidden><ul class="widget-combobox-menu-list" role="listbox" aria-multiselectable="true">' + (items.length ? items.map(function (m) {
        return '<li class="widget-combobox-item" role="option" data-v="' + esc(m.v) + '"><label class="p1-opt"><input type="checkbox"><span>' + m.label + "</span>" + (m.sub ? ' <span class="gff-code">' + esc(m.sub) + "</span>" : "") + "</label></li>";
      }).join("") : '<li class="p0-cb-none text-muted">' + t("p0.cb.none") + "</li>") + "</ul></div></div>";
  }
  function bindCombo(d, sel0, labels) {
    var box = $("#mc", d), menu = $("#mc-menu", d), items = $("#mc-items", d), cur = sel0.slice();
    function paint() {
      items.innerHTML = cur.length ? cur.map(function (b) {
        return '<div class="widget-combobox-selected-item"><span class="widget-combobox-caption-text">' + (labels[b] || esc(b)) + '</span><span class="widget-combobox-selected-item-remove-button" role="button" tabindex="0" data-rm="' + esc(b) + '" aria-label="' + t("p0.cb.remove") + '">×</span></div>';
      }).join("") : '<span class="widget-combobox-placeholder-text is-empty"><span class="widget-combobox-caption-text">' + t(box.dataset.ph) + "</span></span>";
      $$(".widget-combobox-item", menu).forEach(function (li) { var on = cur.indexOf(li.dataset.v) >= 0; li.classList.toggle("widget-combobox-item-selected", on); $("input", li).checked = on; });
      $$("[data-rm]", items).forEach(function (x) { x.addEventListener("click", function (e) { e.stopPropagation(); cur = cur.filter(function (c) { return c !== x.dataset.rm; }); paint(); }); });
    }
    $(".widget-combobox-input-container", box).addEventListener("click", function () { menu.hidden = !menu.hidden; box.classList.toggle("is-open", !menu.hidden); });
    $$(".widget-combobox-item", menu).forEach(function (li) { li.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); var v = li.dataset.v, i = cur.indexOf(v);
      if (i >= 0) cur.splice(i, 1); else cur.push(v);
      paint(); setTimeout(paint, 0);
    }); });
    paint();
    return function () { return cur; };
  }
  function monItems(list) { return list.map(function (m) { return { v: m.badge, label: esc(m.name), sub: m.badge }; }); }
  function monLabels(list) { var o = {}; list.forEach(function (m) { o[m.badge] = esc(m.name); }); return o; }
  function tentItems() { return P0.tents().map(function (x) { return { v: x.code, label: '<span class="gff-code">' + esc(x.code) + "</span> · " + esc(x.name) + (x.active ? "" : t("p0.mons.inactiveSfx")) }; }); }
  function tentLabels() { var o = {}; P0.tents().forEach(function (x) { o[x.code] = esc(x.code); }); return o; }

  /* Tent fields (Data view). id prefix ip; codeMode: "new" (editable) | "locked" (read-only) */
  function fields(x, ip, codeMode, ro) {
    var dis = ro ? " disabled" : "";
    var siteOpts = '<option value="">' + t("p0.f.pick") + "</option>" + P0.sites().map(function (s) { return '<option value="' + s.code + '"' + (x.site === s.code ? " selected" : "") + ">" + s.code + " · " + esc(s.name) + "</option>"; }).join("");
    var typeOpts = P0.types.map(function (ty) { return '<option value="' + ty + '"' + (x.type === ty ? " selected" : "") + ">" + t("p0.type." + ty) + "</option>"; }).join("");
    return '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="' + ip + '-code">' + t("p0.f.code") + ' <span class="p2-req">*</span></label>' +
        '<input class="form-control gff-code" id="' + ip + '-code" type="text" placeholder="F107/1" value="' + esc(x.code) + '"' + (codeMode === "locked" ? " readonly" : "") + ">" +
        '<span class="p2-hint">' + t(codeMode === "locked" ? "p0.f.codeLocked" : "p0.f.codeNew") + '</span><span class="p2-hint p0-err" id="' + ip + '-codeerr" hidden>' + t("p0.new.dup") + "</span></div>" +
      '<div class="mx-textbox form-group no-columns"><label class="control-label" for="' + ip + '-name">' + t("p0.f.name") + ' <span class="p2-req">*</span></label><input class="form-control" id="' + ip + '-name" type="text" value="' + esc(x.name) + '"' + dis + "></div></div>" +
      '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="' + ip + '-loc">' + t("p0.f.location") + '</label><input class="form-control" id="' + ip + '-loc" type="text" value="' + esc(x.location) + '"' + dis + "></div>" +
      '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="' + ip + '-site">' + t("p0.f.site") + ' <span class="p2-req">*</span></label><select class="form-control" id="' + ip + '-site"' + dis + ">" + siteOpts + "</select><span class=\"p2-hint\">" + t("p0.f.siteHint") + "</span></div></div>" +
      '<div class="p2-row2"><div class="mx-dropdown form-group no-columns"><label class="control-label" for="' + ip + '-type">' + t("p0.f.type") + ' <span class="p2-req">*</span></label><select class="form-control" id="' + ip + '-type"' + dis + ">" + typeOpts + "</select></div>" +
      '<div class="mx-textbox form-group no-columns" id="' + ip + '-pbox"' + (x.type === "foe" ? " hidden" : "") + '><label class="control-label" for="' + ip + '-pre">' + t("p0.f.presetters") + '</label><input class="form-control" id="' + ip + '-pre" type="number" min="0" value="' + (x.presetters || 0) + '"' + dis + '><span class="p2-hint">' + t("p0.f.presetHint") + "</span></div></div>";
  }
  function readFields(root, ip) {
    var v = function (s) { var e = $("#" + ip + "-" + s, root); return e ? e.value : ""; };
    return { code: v("code"), name: v("name").trim(), location: v("loc").trim(), site: v("site"), type: v("type"), presetters: v("pre") };
  }
  function bindType(root, ip) {
    var ty = $("#" + ip + "-type", root); if (ty) ty.addEventListener("change", function () { $("#" + ip + "-pbox", root).hidden = ty.value === "foe"; });
  }

  /* ---- Create tent (pop-up) ---- */
  function createDlg() {
    var get;
    U.modal({ icon: "add-circle", wide: true, title: t("p0.new.title"),
      body: fields({ code: "", name: "", location: "", site: "", type: "cutting", presetters: 0 }, "nw", "new", false) +
        '<div class="form-group no-columns p0-mon-field"><label class="control-label">' + t("p0.new.mon") + '</label><span class="p2-hint p1-hint">' + t("p0.new.monHint") + "</span>" + comboBox(monItems(P0.monitors)) + "</div>",
      buttons: [{ label: t("action.cancel") }, { label: t("p0.new.save"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        var d = readFields(dlg, "nw"); d.monitors = get();
        var r = P0.create(d);
        if (!r.ok) { $("#nw-codeerr", dlg).hidden = false; $("#nw-code", dlg).focus(); return false; }   // failure state: unique Code (prototype-bar switch)
        SH.toast("p0.toast.created", { code: r.tent.code }, "success"); location.href = "tent.html?tent=" + encodeURIComponent(r.tent.code);
      } }],
      onOpen: function (dlg) { bindType(dlg, "nw"); get = bindCombo(dlg, [], monLabels(P0.monitors)); } });
  }

  /* ---- Deactivate / reactivate (pop-up) ---- */
  function activeDlg(x, on) {
    var reasons = ["", "Tenda desativada pela Embraer", "Mudança de prédio", "Fusão com outra tenda"];
    U.modal({ icon: on ? "refresh" : "close-circle", danger: !on, title: t(on ? "p0.react.title" : "p0.deact.title") + " · " + esc(x.code),
      body: '<p class="p2-modal-lead">' + t(on ? "p0.react.body" : "p0.deact.body", { t: '<span class="gff-code">' + esc(x.code) + "</span>" }) + "</p>" +
        (on ? "" : '<div class="mx-textbox form-group no-columns"><label class="control-label" for="dc-why">' + t("p0.deact.reason") + '</label><input class="form-control" id="dc-why" type="text"></div>'),
      buttons: [{ label: t("action.cancel") }, { label: t(on ? "p0.react.confirm" : "p0.deact.confirm"), cls: on ? "btn-primary" : "btn-danger", onClick: function (dlg) {
        var w = $("#dc-why", dlg); P0.setActive(x.code, on, w ? w.value.trim() : ""); SH.toast(on ? "p0.toast.reactivated" : "p0.toast.deactivated", { code: x.code }, "success"); draw();
      } }] });
  }

  /* ---- Assign monitors (pop-up) ---- */
  function assignDlg(x) {
    var get, free = P0.monitors.filter(function (m) { return x.monitors.indexOf(m.badge) < 0; });
    U.modal({ icon: "user-pair", wide: true, title: t("p0.mon.dlgTitle") + " · " + esc(x.code),
      body: '<div class="form-group no-columns"><span class="p2-hint p1-hint">' + t("p0.mon.dlgHint") + "</span>" + comboBox(monItems(free)) + "</div>",
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", onClick: function () {
        P0.setMonitors(x.code, x.monitors.concat(get())); SH.toast("p0.toast.monitors", { code: x.code }, "success"); drawDetail();
      } }],
      onOpen: function (dlg) { get = bindCombo(dlg, [], monLabels(P0.monitors)); } });
  }

  /* ---- Audit value formatting (Audit Trail stores raw strings; the prototype shows readable ones) ---- */
  function val(member, v) {
    if (v === "" || v == null) return '<span class="text-muted">—</span>';
    if (member === "type") return t("p0.type." + v);
    if (member === "active") return t(v === "true" ? "p0.status.active" : "p0.status.inactive");
    if (member === "site") return '<span class="gff-code">' + esc(v) + "</span>";
    return esc(v);
  }
  var EV = { create: "success", change: "info", deactivate: "danger", reactivate: "success" };   // Monitor assignment is deliberately not audited

  /* ---- Monitors (user side of the many-to-many): P1 accounts and their tents ---- */
  function tentChips(codes) {
    if (!codes.length) return '<span class="text-muted">' + t("p0.none") + "</span>";
    return '<span class="p1-chips">' + codes.map(function (c) { var x = P0.tent(c); return '<span class="p1-chip' + (x && !x.active ? " is-out" : "") + '">' + esc(c) + "</span>"; }).join("") + "</span>";
  }
  function ro(label, v) { return '<div class="p1-ro"><span class="text-eyebrow">' + label + "</span><span>" + v + "</span></div>"; }
  function monDlg(m) {
    var get;
    U.modal({ icon: "user-pair", wide: true, title: t("p0.mons.dlgTitle") + " · " + esc(m.name),
      body: '<h3 class="p1-h3">' + t("p0.mons.account") + '</h3><div class="p1-ro-grid">' + ro(t("p0.mon.badge"), '<span class="gff-code">' + m.badge + "</span>") + ro(t("p0.mon.name"), esc(m.name)) +
          ro(t("p0.mon.login"), '<span class="gff-code">' + esc(m.login) + "</span>") + "</div>" +
        '<h3 class="p1-h3">' + t("p0.mons.tents") + '</h3><div class="form-group no-columns"><span class="p2-hint p1-hint">' + t("p0.mons.dlgHint") + "</span>" + comboBox(tentItems(), "p0.mons.cbPlaceholder") + "</div>",
      buttons: [{ label: t("action.cancel") }, { label: t("action.save"), cls: "btn-primary", onClick: function () {
        P0.setTentsOf(m.badge, get()); SH.toast("p0.toast.monTents", { name: m.name }, "success"); drawMonitors();
      } }],
      onOpen: function (dlg) { get = bindCombo(dlg, P0.tentsOf(m.badge), tentLabels()); } });
  }
  function drawMonitors() {
    var rows = P0.monitors.map(function (m) { return { badge: m.badge, name: m.name, login: m.login, demo: m.demo, tents: P0.tentsOf(m.badge) }; });
    page.innerHTML = U.header(t("persona.p0.name") + " · P0", t("p0.mons.title"), "", t("p0.mons.sub")) +
      '<div class="alert alert-info" role="note">' + t("p0.mons.demo") + "</div>" +
      '<section class="gff-card p2-card p2-card-flush"><div id="dg-mons"></div></section>';
    GFF_GRID.mount($("#dg-mons", page), { id: "p0-mons", clickable: true, rows: rows, rowKey: function (r) { return r.badge; }, emptyKey: "p0.mons.empty",
      onRowClick: function (r) { monDlg(P0.monitor(r.badge)); },
      onRender: function (root) { $$("[data-m]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); monDlg(P0.monitor(b.dataset.m)); }); }); },
      filters: [
        { type: "text", placeholder: t("p0.mon.f.search"), text: function (r) { return [r.badge, r.name, r.login].join(" "); } },
        { type: "dropdown", label: t("p0.mons.f.tent"), options: P0.tents().map(function (x) { return { value: x.code, label: x.code + " · " + x.name }; }), match: function (r, v) { return r.tents.indexOf(v) >= 0; } }
      ],
      columns: [
        { id: "badge", title: t("p0.mon.badge"), width: "minmax(90px, .5fr)", sort: function (r) { return r.badge; }, custom: true, cell: function (r) { return '<span class="gff-code">' + r.badge + "</span>"; } },
        { id: "name", title: t("p0.mon.name"), width: "minmax(160px, 1fr)", sort: function (r) { return r.name; }, cell: function (r) { return esc(r.name); } },
        { id: "login", title: t("p0.mon.login"), width: "minmax(120px, .8fr)", sort: function (r) { return r.login; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.login) + "</span>"; } },
        { id: "acct", title: t("p0.mons.acct"), width: "minmax(90px, .5fr)", custom: true, cell: function (r) { return r.demo ? pill("warning", t("p0.mons.demoTag")) : ""; } },
        { id: "tents", title: t("p0.mons.tents"), width: "minmax(200px, 1.6fr)", sort: function (r) { return r.tents.join(); }, custom: true, cell: function (r) { return tentChips(r.tents); } },
        { id: "count", title: "#", width: "minmax(60px, .3fr)", align: "right", sort: function (r) { return r.tents.length; }, cell: function (r) { return r.tents.length; } },
        { id: "act", title: "", width: "minmax(170px, .8fr)", custom: true, cell: function (r) { return U.btn(t("p0.mons.assign"), "btn-default", "", 'data-m="' + r.badge + '"'); } }
      ] });
    I.apply(page);
  }

  /* ---- Loan reasons (CDU-U04 pattern): Data Grid 2 + add/edit pop-up + delete confirmation. Not in the RFP. ---- */
  function reasonDlg(r) {
    var isNew = !r;
    U.modal({ icon: isNew ? "add-circle" : "wrench", wide: true, title: t(isNew ? "p0.rs.dlgNew" : "p0.rs.dlgEdit") + (isNew ? "" : " · " + esc(r.code)),
      body: '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="rs-code">' + t("p0.rs.code") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control gff-code" id="rs-code" type="text" maxlength="5" placeholder="PROD" value="' + (isNew ? "" : esc(r.code)) + '"' + (isNew ? "" : " readonly") + ">" +
          '<span class="p2-hint">' + t("p0.rs.codeHint") + '</span><span class="p2-hint p0-err" id="rs-err" hidden>' + t("p0.rs.dup") + "</span></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="rs-desc">' + t("p0.rs.desc") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control" id="rs-desc" type="text" maxlength="100" value="' + (isNew ? "" : esc(r.desc)) + '"><span class="p2-hint">' + t("p0.rs.descHint") + "</span></div></div>",
      buttons: [{ label: t("action.cancel") }, { label: t("p0.rs.create"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        var desc = $("#rs-desc", dlg).value;
        if (isNew) {
          var res = P0.addReason($("#rs-code", dlg).value, desc);
          if (!res.ok) { $("#rs-err", dlg).hidden = false; $("#rs-code", dlg).focus(); return false; }   // failure state behind the prototype-bar switch (or a real duplicate)
          SH.toast("p0.rs.tCreated", { code: res.reason.code }, "success");
        } else { P0.editReason(r.code, desc); SH.toast("p0.rs.tSaved", { code: r.code }, "success"); }
        drawReasons();
      } }] });
  }
  function deleteReasonDlg(r) {
    U.modal({ icon: "trash-can", danger: true, title: t("p0.rs.delTitle") + " · " + esc(r.code),
      body: '<p class="p2-modal-lead">' + t("p0.rs.delBody", { c: '<span class="gff-code">' + esc(r.code) + "</span>" }) + "</p>",
      buttons: [{ label: t("p0.rs.delNo") }, { label: t("p0.rs.delYes"), cls: "btn-danger", onClick: function () { P0.deleteReason(r.code); SH.toast("p0.rs.tDeleted", { code: r.code }, "success"); drawReasons(); } }] });
  }
  function drawReasons() {
    page.innerHTML = U.header(t("persona.p0.name") + " · P0", t("p0.rs.title"),
        U.btn(t("p0.rs.export"), "btn-default", "download-bottom", 'id="rs-export"') + U.btn(t("p0.rs.new"), "btn-primary", "add-circle", 'id="rs-new"'), t("p0.rs.sub")) +
      '<div class="alert alert-info" role="note">' + t("p0.rs.note") + "</div>" +
      '<section class="gff-card p2-card p2-card-flush"><div id="dg-reasons"></div></section>';
    $("#rs-new", page).addEventListener("click", function () { reasonDlg(null); });
    $("#rs-export", page).addEventListener("click", function () { SH.toast("p0.rs.tExport", null, "info"); });
    GFF_GRID.mount($("#dg-reasons", page), { id: "p0-reasons", clickable: true, rows: P0.reasons(), rowKey: function (r) { return r.code; }, emptyKey: "p0.rs.empty",
      onRowClick: function (r) { reasonDlg(r); },
      onRender: function (root) {
        $$("[data-rs-edit]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); reasonDlg(P0.reason(b.dataset.rsEdit)); }); });
        $$("[data-rs-del]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); deleteReasonDlg(P0.reason(b.dataset.rsDel)); }); });
      },
      filters: [{ type: "text", placeholder: t("p0.rs.search"), text: function (r) { return [r.code, r.desc, r.user, r.created, r.updated].join(" "); } }],
      columns: [
        { id: "code", title: t("p0.rs.code"), width: "minmax(100px, .6fr)", sort: function (r) { return r.code; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.code) + "</span>"; } },
        { id: "desc", title: t("p0.rs.desc"), width: "minmax(240px, 2fr)", sort: function (r) { return r.desc; }, cell: function (r) { return esc(r.desc); } },
        { id: "user", title: t("p0.rs.user"), width: "minmax(140px, 1fr)", sort: function (r) { return r.user; }, cell: function (r) { return esc(r.user); } },
        { id: "created", title: t("p0.rs.created"), width: "minmax(110px, .7fr)", sort: function (r) { return r.created; }, cell: function (r) { return U.d(r.created); } },
        { id: "updated", title: t("p0.rs.updated"), width: "minmax(110px, .7fr)", sort: function (r) { return r.updated; }, cell: function (r) { return U.d(r.updated); } },
        { id: "act", title: "", width: "minmax(170px, .8fr)", custom: true, cell: function (r) { return U.btn(t("p0.rs.edit"), "btn-default", "", 'data-rs-edit="' + esc(r.code) + '"') + " " + U.btn(t("p0.rs.delete"), "btn-default p0-danger", "", 'data-rs-del="' + esc(r.code) + '"'); } }
      ] });
    I.apply(page);
  }

  /* ---- Overview: all tents ---- */
  function drawList() {
    var tents = P0.tents();
    page.innerHTML = U.header(t("persona.p0.name") + " · P0", t("p0.title"), U.btn(t("p0.new"), "btn-primary", "add-circle", 'id="p0-new"'), t("p0.sub")) +
      '<section class="gff-card p2-card p2-card-flush" aria-label="' + t("p0.list") + '"><div id="dg-tents"></div></section>';
    $("#p0-new", page).addEventListener("click", createDlg);
    GFF_GRID.mount($("#dg-tents", page), { id: "p0-tents", clickable: true, rows: tents, rowKey: function (r) { return r.code; }, emptyKey: "p0.empty",
      onRowClick: function (r) { location.href = "tent.html?tent=" + encodeURIComponent(r.code); },
      filters: [
        { type: "text", placeholder: t("p0.f.search"), text: function (r) { return [r.code, r.name, r.location].join(" "); } },
        { type: "dropdown", label: t("p0.col.type"), options: P0.types.map(function (ty) { return { value: ty, label: t("p0.type." + ty) }; }), match: function (r, v) { return r.type === v; } },
        { type: "dropdown", label: t("p0.col.site"), options: P0.sites().map(function (x) { return { value: x.code, label: x.code + " · " + x.name }; }), match: function (r, v) { return r.site === v; } },
        { type: "dropdown", label: t("p0.col.status"), options: [{ value: "1", label: t("p0.status.active") }, { value: "0", label: t("p0.status.inactive") }], match: function (r, v) { return String(r.active ? 1 : 0) === v; } }
      ],
      columns: [
        { id: "code", title: t("p0.col.code"), width: "minmax(90px, .5fr)", sort: function (r) { return r.code; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.code) + "</span>"; } },
        { id: "name", title: t("p0.col.name"), width: "minmax(220px, 1.8fr)", sort: function (r) { return r.name; }, cell: function (r) { return esc(r.name); } },
        { id: "location", title: t("p0.col.location"), width: "minmax(130px, 1fr)", sort: function (r) { return r.location; }, cell: function (r) { return esc(r.location); } },
        { id: "site", title: t("p0.col.site"), width: "minmax(160px, 1.1fr)", sort: function (r) { return r.site; }, custom: true, cell: function (r) { return siteLabel(r.site); } },
        { id: "type", title: t("p0.col.type"), width: "minmax(150px, 1fr)", sort: function (r) { return r.type; }, custom: true, cell: function (r) { return typePill(r.type); } },
        { id: "presetters", title: t("p0.col.presetters"), width: "minmax(90px, .5fr)", align: "right", hidden: true, sort: function (r) { return r.presetters; }, cell: function (r) { return r.type === "foe" ? "—" : r.presetters; } },
        { id: "monitors", title: t("p0.col.monitors"), width: "minmax(110px, .6fr)", align: "right", sort: function (r) { return r.monitors.length; }, cell: function (r) { return r.monitors.length; } },
        { id: "status", title: t("p0.col.status"), width: "minmax(100px, .6fr)", sort: function (r) { return r.active ? 1 : 0; }, custom: true, cell: function (r) { return statusPill(r.active); } }
      ] });
    I.apply(page);
  }

  /* ---- Details ---- */
  function drawDetail() {
    var x = P0.tent(sel), host = page;
    if (!x) { location.replace("index.html"); return; }
    var ro = !x.active, ev = P0.audit(x.code);
    host.innerHTML =
      '<nav class="p0-crumb" aria-label="breadcrumb"><a href="index.html">' + U.ic("chevron-left") + "<span>" + t("p0.back") + "</span></a></nav>" +
      '<div class="gff-page-header"><div><span class="text-eyebrow">' + t("p0.col.code") + ' <span class="gff-code">' + esc(x.code) + '</span></span><h1 class="mx-title">' + esc(x.name) + "</h1>" +
        '<div class="gff-page-header-context p0-dpills">' + statusPill(x.active) + typePill(x.type) + "<span>" + siteLabel(x.site) + "</span></div></div>" +
        '<div class="gff-page-header-actions">' + (x.active ? U.btn(t("p0.act.deactivate"), "btn-default p0-danger", "close-circle", 'id="d-act"') : U.btn(t("p0.act.reactivate"), "btn-primary", "refresh", 'id="d-act"')) + "</div></div>" +
      '<div class="gff-card p2-card p2-card-flush"><div class="mx-tabcontainer p2-tabs"><ul class="mx-tabcontainer-tabs nav nav-tabs" role="tablist">' +
        [["data", t("p0.tab.data")], ["audit", t("p0.tab.audit")]].map(function (k) {
          return '<li role="presentation" class="' + (dtab === k[0] ? "active" : "") + '"><a href="#" role="tab" aria-selected="' + (dtab === k[0]) + '" data-tab="' + k[0] + '">' + k[1] + "</a></li>"; }).join("") +
      '</ul><div class="mx-tabcontainer-content tab-content">' +
        '<div class="tab-pane mx-tabcontainer-pane' + (dtab === "data" ? " active" : "") + '" role="tabpanel"><div class="p2-pad p0-form">' +
          (ro ? '<div class="alert alert-warning" role="note">' + t("p0.inactive.note") + "</div>" : "") +
          '<h3 class="p0-h3">' + t("p0.sec.attrs") + "</h3>" + fields(x, "ed", "locked", ro) +
          (ro ? "" : '<div class="p2-form-actions">' + U.btn(t("p0.f.discard"), "btn-default", "", 'id="ed-discard"') + U.btn(t("p0.f.save"), "btn-primary", "checkmark", 'id="ed-save"') + "</div>") + "</div>" +
          '<div class="p0-section"><div class="p0-toolbar p2-pad"><div><h3 class="p0-h3">' + t("p0.mon.title") + ' <span class="p1-count is-zero">' + x.monitors.length + '</span></h3><p class="p2-sub">' + t("p0.mon.note") + "</p></div>" +
          (ro ? "" : U.btn(t("p0.mon.assign"), "btn-primary", "add-circle", 'id="mon-add"')) + '</div><div id="dg-mon"></div></div></div>' +
        '<div class="tab-pane mx-tabcontainer-pane' + (dtab === "audit" ? " active" : "") + '" role="tabpanel"><p class="p2-sub p2-pad p2-hist-note">' + t("p0.audit.note") + '</p><div id="dg-audit"></div></div>' +
      "</div></div></div>";
    $$("[data-tab]", host).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); dtab = a.dataset.tab; drawDetail(); }); });
    $("#d-act", host).addEventListener("click", function () { activeDlg(x, !x.active); });
    bindType(host, "ed");
    var sv = $("#ed-save", host);
    if (sv) {
      $("#ed-discard", host).addEventListener("click", function () { drawDetail(); });
      sv.addEventListener("click", function () {
        var n = P0.update(x.code, readFields(host, "ed"));
        if (!n) { SH.toast("p0.toast.nochange", null, "info"); return; }
        SH.toast("p0.toast.saved", { code: x.code }, "success"); drawDetail();
      });
    }
    var add = $("#mon-add", host); if (add) add.addEventListener("click", function () { assignDlg(x); });

    var mons = x.monitors.map(function (b) { return P0.monitor(b); });
    GFF_GRID.mount($("#dg-mon", host), { id: "p0-mon", rows: mons, rowKey: function (r) { return r.badge; }, emptyKey: "p0.mon.empty",
      filters: [{ type: "text", placeholder: t("p0.mon.f.search"), text: function (r) { return [r.badge, r.name, r.login].join(" "); } }],
      onRender: function (root) { $$("[data-rm]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation();
        P0.setMonitors(x.code, x.monitors.filter(function (m) { return m !== b.dataset.rm; })); SH.toast("p0.toast.monitors", { code: x.code }, "success"); drawDetail(); }); }); },
      columns: [
        { id: "badge", title: t("p0.mon.badge"), width: "minmax(84px, .5fr)", sort: function (r) { return r.badge; }, custom: true, cell: function (r) { return '<span class="gff-code">' + r.badge + "</span>"; } },
        { id: "name", title: t("p0.mon.name"), width: "minmax(150px, 1.2fr)", sort: function (r) { return r.name; }, cell: function (r) { return esc(r.name); } },
        { id: "login", title: t("p0.mon.login"), width: "minmax(120px, 1fr)", sort: function (r) { return r.login; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.login) + "</span>"; } },
        { id: "other", title: t("p0.mon.other"), width: "minmax(120px, 1fr)", custom: true, cell: function (r) { var o = otherTents(r.badge, x.code); return o.length ? '<span class="p1-chips">' + o.map(function (c) { return '<span class="p1-chip">' + esc(c) + "</span>"; }).join("") + "</span>" : '<span class="text-muted">' + t("p0.none") + "</span>"; } },
        { id: "act", title: "", width: "minmax(96px, .5fr)", custom: true, cell: function (r) { return ro ? "" : U.btn(t("p0.mon.remove"), "btn-default", "", 'data-rm="' + r.badge + '"'); } }
      ] });

    GFF_GRID.mount($("#dg-audit", host), { id: "p0-audit", rows: ev, rowKey: function (r) { return r.id; }, emptyKey: "p0.audit.empty",
      filters: [
        { type: "text", placeholder: t("p0.audit.f.search"), text: function (r) { return [r.user.name, r.user.badge, r.member, r.oldV, r.newV].join(" "); } },
        { type: "dropdown", label: t("p0.audit.event"), options: Object.keys(EV).map(function (k) { return { value: k, label: t("p0.ev." + k) }; }), match: function (r, v) { return r.event === v; } }
      ],
      columns: [
        { id: "ts", title: t("p0.audit.when"), wrap: true, width: "minmax(118px, .8fr)", sort: function (r) { return r.ts; }, cell: function (r) { return U.d(r.ts, true); } },
        { id: "who", wrap: true, title: t("p0.audit.who"), width: "minmax(130px, 1fr)", sort: function (r) { return r.user.name; }, custom: true, cell: function (r) { return esc(r.user.name) + ' <span class="gff-code text-muted">' + r.user.badge + "</span>"; } },
        { id: "event", title: t("p0.audit.event"), width: "minmax(120px, .9fr)", sort: function (r) { return r.event; }, custom: true, cell: function (r) { return pill(EV[r.event], t("p0.ev." + r.event)); } },
        { id: "member", title: t("p0.audit.member"), width: "minmax(90px, .6fr)", sort: function (r) { return r.member; }, cell: function (r) { return r.member ? t("p0.mem." + r.member) : "—"; } },
        { id: "old", wrap: true, title: t("p0.audit.old"), width: "minmax(110px, 1fr)", custom: true, cell: function (r) { return r.event === "create" ? "" : val(r.member, r.oldV); } },
        { id: "new", wrap: true, title: t("p0.audit.new"), width: "minmax(110px, 1fr)", custom: true, cell: function (r) { return r.event === "create" ? "" : val(r.member, r.newV) + (r.reason ? '<br><span class="p2-hint">' + esc(r.reason) + "</span>" : ""); } }
      ] });
    I.apply(host);
  }


  function draw() { if (MODE === "detail") drawDetail(); else if (MODE === "monitors") drawMonitors(); else if (MODE === "reasons") drawReasons(); else drawList(); }

  // Prototype-bar controls must be registered before the shell builds the bar (on DOMContentLoaded)
  var reset = document.createElement("button"); reset.type = "button"; reset.className = "gff-proto-btn"; reset.setAttribute("data-i18n", "proto.p0.reset");
  reset.addEventListener("click", function () { P0.reset(); P0.dupSim(false); location.reload(); }); SH.addProtoControl(reset);
  var dup = document.createElement("button"); dup.type = "button"; dup.className = "gff-proto-btn";
  function lbl() { dup.setAttribute("data-i18n", P0.dupSim() ? "proto.p0.dup.on" : "proto.p0.dup"); dup.setAttribute("aria-pressed", String(P0.dupSim())); I.apply(dup.parentNode || document); }
  dup.addEventListener("click", function () { P0.dupSim(!P0.dupSim()); lbl(); }); SH.addProtoControl(dup);

  document.addEventListener("DOMContentLoaded", function () {
    page = document.getElementById("gff-page");
    draw(); lbl();
    I.onChange(function () { draw(); });
  });
})();
