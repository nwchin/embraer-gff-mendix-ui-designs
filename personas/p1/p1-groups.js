/* ============================================================================
   P1 · Monitor · Operation groups "Grupos de operação" (CDU-L06 + L07, common to FOE and Usinagem).
   Nick's story (18 Dec 2026): tent pre-filled; choose the group; enter operators by badge (chapa) or employee area, the system shows the
   name, press "Incluir"; then link tools to an operator of the group (Embraer code or PN + description, "Incluir"). Group registry (L05: new / change / delete pop-up, 21 Dec) is on the same page.
   STATED (RFP L06/L07 RN01): Tenda (list), Grupo (list), Operador = chapa (max 9), Nome do operador (read-only, max 40), Nome do usuário (login), created/updated,
   search / change / delete (A01-A03). Save buttons: "Salvar Operadores" (L06 P08) and "Salvar Ferramentas" (L07 P08).
   INFERRED / TBD with Embraer (the story lists them as open):
   - Add by area: adds EVERY employee of the area not yet in the group (preview count shown). Open.
   - Remove operators / tools: built ("Remover" per row, applied on Save), RFP A03 "Excluir" suggests yes. Open.
   - Duplicates: blocked with an inline message, nothing is added twice. Open.
   - Tools: no quantity field (RFP L07 has none); quantity, save rules and errors are TBD. Tool not found in the master data shows an inline message.
   - Sample groups, employees, areas. Excel export (A04) not built.
   Mendix mapping: Data Grid 2 (entity GroupOperator, GroupOperatorTool), Drop-down (group), text boxes with a microflow on change for the name lookup.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, SH = window.GFF_SHELL;
  var $ = U.$, $$ = U.$$, esc = U.esc, KEY = "gff.p1.opgroups.v1", ME = "Mariana Costa", page, st, sel = "", tab = "ops", draft = null, mode = "badge", selOp = "", dirty = false;
  var EMP = [   // production employees (sample, fictional)
    ["267623", "Carlos Souza", "Fresamento CNC"], ["153410", "Thiago Martins", "Fresamento CNC"], ["152877", "Rafael Oliveira", "Torneamento"],
    ["149775", "Luciana Prado", "Ajustagem"], ["271044", "Paulo Henrique Lima", "Fresamento CNC"], ["259310", "Renata Gomes", "Torneamento"],
    ["248876", "Marcelo Tavares", "Ajustagem"], ["263115", "Vanessa Cunha", "Montagem estrutural"], ["270502", "Diego Ramos", "Montagem estrutural"], ["266840", "Beatriz Nogueira", "Fresamento CNC"]
  ].map(function (e) { return { badge: e[0], name: e[1], area: e[2] }; });
  var AREAS = EMP.map(function (e) { return e.area; }).filter(function (a, i, l) { return l.indexOf(a) === i; });
  function emp(b) { return EMP.filter(function (e) { return e.badge === b; })[0]; }
  function tool(q) { q = q.trim().toLowerCase(); return q && (window.GFF_DATA.tools || []).filter(function (x) { return x.embraerCode.toLowerCase() === q || x.pn.toLowerCase() === q; })[0]; }
  function seed() {
    function op(b, tools) { var e = emp(b); return { badge: b, name: e.name, area: e.area, tools: tools || [], user: ME, updated: "2026-12-10" }; }
    return [
      { code: "000000001", desc: "Fresamento CNC · turno A", ops: [op("267623", ["9100412", "7040398"]), op("153410", ["8600157"]), op("271044")] },
      { code: "000000002", desc: "Ajustagem e torneamento", ops: [op("152877"), op("149775", ["7820471"])] },
      { code: "000000003", desc: "Montagem estrutural", ops: [] }
    ];
  }
  function load() { try { st = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { st = null; } if (!st) st = { groups: seed() }; }
  function persist() { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
  function grp(c) { return st.groups.filter(function (g) { return g.code === c; })[0]; }
  function pick(c) { sel = c; var g = grp(c); draft = g ? JSON.parse(JSON.stringify(g)) : null; selOp = draft && draft.ops[0] ? draft.ops[0].badge : ""; dirty = false; mode = "badge"; }
  function curOp() { return draft && draft.ops.filter(function (o) { return o.badge === selOp; })[0]; }
  function msg(id, key, vars) { var el = $("#" + id, page); if (!el) return; el.textContent = key ? t(key, vars) : ""; el.hidden = !key; }
  function chips(n) { return '<span class="p1-chip' + (n ? "" : " is-out") + '">' + n + "</span>"; }

  function entry() {
    var by = '<div class="p1-og-by" role="radiogroup" aria-label="' + t("p1.og.by") + '">' + ["badge", "area"].map(function (m) {
      return '<label class="p1-og-radio"><input type="radio" name="og-mode" value="' + m + '"' + (mode === m ? " checked" : "") + "><span>" + t(m === "badge" ? "p1.og.byBadge" : "p1.og.byArea") + "</span></label>";
    }).join("") + "</div>";
    var field = mode === "badge"
      ? '<div class="mx-textbox form-group no-columns"><label class="control-label" for="og-badge">' + t("p1.og.badge") + '</label><input class="form-control gff-code" id="og-badge" type="text" maxlength="9" inputmode="numeric" autocomplete="off"><span class="p2-hint">' + t("p1.og.badgeHint") + '</span><span class="p2-hint p0-err" id="og-err" hidden></span></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="og-name">' + t("p1.og.name") + '</label><input class="form-control" id="og-name" type="text" readonly placeholder="' + t("p1.og.nameEmpty") + '"></div>'
      : '<div class="form-group no-columns"><label class="control-label" for="og-area">' + t("p1.og.area") + '</label><select class="form-control" id="og-area"><option value="">' + t("p1.og.areaPh") + "</option>" + AREAS.map(function (a) { return '<option value="' + esc(a) + '">' + esc(a) + "</option>"; }).join("") + '</select><span class="p2-hint" id="og-areainfo"></span><span class="p2-hint p0-err" id="og-err" hidden></span></div>';
    return by + '<div class="p1-og-entry' + (mode === "area" ? " is-area" : "") + '">' + field + '<div class="p1-og-go">' + U.btn(t("p1.og.include"), "btn-primary", "add-circle", 'id="og-add" disabled') + "</div></div>";
  }
  function bindEntry() {
    var add = $("#og-add", page);
    $$('input[name="og-mode"]', page).forEach(function (r) { r.addEventListener("change", function () { mode = r.value; draw(); }); });
    if (mode === "badge") {
      var inp = $("#og-badge", page), nm = $("#og-name", page), cur = null;
      inp.addEventListener("input", function () {
        var v = inp.value.trim(); cur = emp(v); nm.value = cur ? cur.name : ""; msg("og-err", v.length >= 6 && !cur ? "p1.og.notFound" : "");
        add.disabled = !cur;
      });
      add.addEventListener("click", function () {
        if (!cur) return;
        if (draft.ops.some(function (o) { return o.badge === cur.badge; })) { msg("og-err", "p1.og.dupOp", { name: cur.name }); return; }
        draft.ops.push({ badge: cur.badge, name: cur.name, area: cur.area, tools: [], user: ME, updated: "2026-12-18" }); if (!selOp) selOp = cur.badge;
        dirty = true; SH.toast("p1.og.tAdded", { name: cur.name }, "success"); draw();
      });
    } else {
      var sa = $("#og-area", page), info = $("#og-areainfo", page);
      sa.addEventListener("change", function () {
        var all = EMP.filter(function (e) { return e.area === sa.value; }), fresh = all.filter(function (e) { return !draft.ops.some(function (o) { return o.badge === e.badge; }); });
        info.textContent = sa.value ? t("p1.og.areaInfo", { n: all.length, m: fresh.length }) : ""; add.disabled = !sa.value; msg("og-err", sa.value && !fresh.length ? "p1.og.tAllIn" : "");
      });
      add.addEventListener("click", function () {
        var fresh = EMP.filter(function (e) { return e.area === sa.value && !draft.ops.some(function (o) { return o.badge === e.badge; }); });
        if (!fresh.length) { msg("og-err", "p1.og.tAllIn"); return; }
        fresh.forEach(function (e) { draft.ops.push({ badge: e.badge, name: e.name, area: e.area, tools: [], user: ME, updated: "2026-12-18" }); });
        if (!selOp) selOp = fresh[0].badge; dirty = true; SH.toast("p1.og.tAddedN", { n: fresh.length }, "success"); draw();
      });
    }
  }
  function opsGrid() {
    GFF_GRID.mount($("#dg-ops", page), { id: "p1-og-ops", clickable: true, rows: draft.ops, rowKey: function (o) { return o.badge; }, emptyKey: "p1.og.emptyOps",
      onRowClick: function (o) { selOp = o.badge; draw(); },
      onRender: function (root) {
        $$("[data-og-tools]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); selOp = b.dataset.ogTools; tab = "tools"; draw(); }); });
        $$("[data-og-rm]", root).forEach(function (b) { b.addEventListener("click", function (e) {
          e.stopPropagation(); var o = draft.ops.filter(function (x) { return x.badge === b.dataset.ogRm; })[0];
          draft.ops = draft.ops.filter(function (x) { return x !== o; }); if (selOp === o.badge) selOp = draft.ops[0] ? draft.ops[0].badge : "";
          dirty = true; SH.toast("p1.og.removed", { name: o.name }); draw();
        }); });
      },
      filters: [{ type: "text", placeholder: t("p1.og.search"), text: function (o) { return [o.badge, o.name, o.area].join(" "); } }],
      columns: [
        { id: "badge", title: t("p1.og.col.badge"), width: "minmax(100px, .6fr)", sort: function (o) { return o.badge; }, custom: true, cell: function (o) { return '<span class="gff-code">' + esc(o.badge) + "</span>"; } },
        { id: "name", title: t("p1.og.col.name"), width: "minmax(180px, 1.4fr)", sort: function (o) { return o.name; }, cell: function (o) { return esc(o.name) + (o.badge === selOp ? ' <span class="p1-chip">' + t("p1.og.operator") + "</span>" : ""); }, custom: true },
        { id: "area", title: t("p1.og.col.area"), width: "minmax(140px, 1fr)", hidden: true, sort: function (o) { return o.area; }, cell: function (o) { return esc(o.area); } },
        { id: "tools", title: t("p1.og.col.tools"), width: "minmax(100px, .6fr)", sort: function (o) { return o.tools.length; }, custom: true, cell: function (o) { return chips(o.tools.length); } },
        { id: "user", title: t("p1.og.col.user"), width: "minmax(140px, 1fr)", hidden: true, sort: function (o) { return o.user; }, cell: function (o) { return esc(o.user); } },
        { id: "updated", title: t("p1.og.col.updated"), width: "minmax(110px, .7fr)", hidden: true, sort: function (o) { return o.updated; }, cell: function (o) { return U.d(o.updated); } },
        { id: "act", title: "", width: "minmax(260px, 1fr)", custom: true, cell: function (o) { return '<span class="p1-actions">' + U.btn(t("p1.og.manage"), "btn-default", "", 'data-og-tools="' + esc(o.badge) + '"') + U.btn(t("p1.og.remove"), "btn-default p1-reject-btn", "", 'data-og-rm="' + esc(o.badge) + '"') + "</span>"; } }
      ] });
  }
  function toolsCard() {
    var o = curOp();
    if (!draft.ops.length || !o) return '<section class="gff-card p2-card" id="og-tools-card"><h2 class="p1-h3">' + t("p1.og.toolsTitle") + '</h2><p class="p2-hint">' + t("p1.og.toolsNeedOp") + "</p></section>";
    return '<section class="gff-card p2-card" id="og-tools-card"><h2 class="p1-h3">' + t("p1.og.toolsTitle") + "</h2>" +
      '<div class="p1-og-entry is-tool"><div class="form-group no-columns"><label class="control-label" for="og-op">' + t("p1.og.operator") + '</label><select class="form-control" id="og-op">' +
        draft.ops.map(function (x) { return '<option value="' + esc(x.badge) + '"' + (x.badge === selOp ? " selected" : "") + ">" + esc(x.badge + " · " + x.name) + "</option>"; }).join("") + "</select></div>" +
      '<div class="mx-textbox form-group no-columns"><label class="control-label" for="og-tc">' + t("p1.og.toolCode") + '</label><input class="form-control gff-code" id="og-tc" type="text" autocomplete="off"><span class="p2-hint">' + t("p1.og.toolHint") + '</span><span class="p2-hint p0-err" id="og-terr" hidden></span></div>' +
      '<div class="mx-textbox form-group no-columns"><label class="control-label" for="og-td">' + t("p1.og.toolDesc") + '</label><input class="form-control" id="og-td" type="text" readonly placeholder="' + t("p1.og.nameEmpty") + '"></div>' +
      '<div class="p1-og-go">' + U.btn(t("p1.og.include"), "btn-primary", "add-circle", 'id="og-tadd" disabled') + "</div></div>" +
      '<div id="dg-tools"></div><div class="p1-og-save">' + U.btn(t("p1.og.saveTools"), "btn-primary", "checkmark", 'id="og-tsave"') + "</div></section>";
  }
  function bindTools() {
    var o = curOp(); if (!o || !$("#og-tc", page)) return;
    var tc = $("#og-tc", page), td = $("#og-td", page), add = $("#og-tadd", page), cur = null;
    $("#og-op", page).addEventListener("change", function (e) { selOp = e.target.value; draw(); });
    tc.addEventListener("input", function () {
      var v = tc.value; cur = tool(v) || null; td.value = cur ? cur.desc : ""; add.disabled = !cur;
      msg("og-terr", v.trim().length >= 5 && !cur ? "p1.og.toolNotFound" : "");
    });
    add.addEventListener("click", function () {
      if (!cur) return;
      if (o.tools.indexOf(cur.embraerCode) >= 0) { msg("og-terr", "p1.og.dupTool"); return; }
      o.tools.push(cur.embraerCode); dirty = true; draw();
    });
    $("#og-tsave", page).addEventListener("click", function () { commit("p1.og.tSavedTools", { name: o.name }); });
    GFF_GRID.mount($("#dg-tools", page), { id: "p1-og-tools", rows: o.tools.map(function (c) { return (window.GFF_DATA.tools || []).filter(function (x) { return x.embraerCode === c; })[0] || { embraerCode: c, pn: "", desc: "" }; }),
      rowKey: function (x) { return x.embraerCode; }, emptyKey: "p1.og.emptyTools",
      onRender: function (root) { $$("[data-og-trm]", root).forEach(function (b) { b.addEventListener("click", function () { o.tools = o.tools.filter(function (c) { return c !== b.dataset.ogTrm; }); dirty = true; draw(); }); }); },
      columns: [
        { id: "code", title: t("p1.og.col.code"), width: "minmax(120px, .8fr)", sort: function (x) { return x.embraerCode; }, custom: true, cell: function (x) { return '<span class="gff-code">' + esc(x.embraerCode) + "</span>"; } },
        { id: "pn", title: t("p1.og.col.pn"), width: "minmax(140px, 1fr)", sort: function (x) { return x.pn; }, cell: function (x) { return esc(x.pn); } },
        { id: "desc", title: t("p1.og.col.desc"), width: "minmax(220px, 2fr)", sort: function (x) { return x.desc; }, cell: function (x) { return esc(x.desc); } },
        { id: "act", title: "", width: "minmax(120px, .5fr)", custom: true, cell: function (x) { return U.btn(t("p1.og.remove"), "btn-default p1-reject-btn", "", 'data-og-trm="' + esc(x.embraerCode) + '"'); } }
      ] });
  }
  /* Group registry (CDU-L05): new / change / delete in a pop-up. Code is sequential (RN01, max 9), description max 50. */
  function nextCode() { var m = 0; st.groups.forEach(function (g) { m = Math.max(m, parseInt(g.code, 10) || 0); }); return ("000000000" + (m + 1)).slice(-9); }
  function gdlg(g) {
    var isNew = !g, ti = U.tentInfo(U.tent());
    U.modal({ icon: isNew ? "add-circle" : "wrench", title: t(isNew ? "p1.og.gNew" : "p1.og.gEdit") + (isNew ? "" : " · " + esc(g.code)),
      body: '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label">' + t("p1.og.tent") + "</label>" + U.tentReadonly() + "</div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label">' + t("p1.og.gCode") + '</label><input class="form-control gff-code" type="text" readonly value="' + (isNew ? "" : esc(g.code)) + '" placeholder="' + t("p1.og.gCodeAuto") + '"></div></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="og-gdesc">' + t("p1.og.gDesc") + ' <span class="p2-req">*</span></label><input class="form-control" id="og-gdesc" type="text" maxlength="50" value="' + (isNew ? "" : esc(g.desc)) + '"><span class="p2-hint">' + t("p1.og.gDescHint") + '</span><span class="p2-hint p0-err" id="og-gerr" hidden></span></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("p1.og.gSave"), cls: "btn-primary", icon: "checkmark", onClick: function (d) {
        var desc = $("#og-gdesc", d).value.trim().slice(0, 50), err = $("#og-gerr", d);
        if (!desc) { err.textContent = t("p1.og.gReq"); err.hidden = false; $("#og-gdesc", d).focus(); return false; }
        if (isNew) { var ng = { code: nextCode(), desc: desc, tent: U.tent(), ops: [], user: ME, created: "2026-12-21", updated: "2026-12-21" }; st.groups.push(ng); persist(); pick(ng.code); SH.toast("p1.og.tGCreated", { g: ng.code }, "success"); }
        else { g.desc = desc; g.user = ME; g.updated = "2026-12-21"; if (draft && draft.code === g.code) draft.desc = desc; persist(); SH.toast("p1.og.tGSaved", { g: g.code }, "success"); }
        draw();
      } }],
      onOpen: function (d) { $("#og-gdesc", d).focus(); } });
  }
  function gdel(g) {
    var blocked = g.ops.length > 0;
    U.modal({ icon: "alert-circle", danger: !blocked, title: t("p1.og.gDelTitle"),
      body: "<p>" + (blocked ? t("p1.og.gDelBlocked", { g: esc(g.code), n: g.ops.length }) : t("p1.og.gDelQ", { g: esc(g.code), d: esc(g.desc) })) + "</p>",
      buttons: blocked ? [{ label: t("p1.og.gClose") }] : [{ label: t("p1.rt.delNo") }, { label: t("p1.rt.delYes"), cls: "btn-danger", onClick: function () {
        st.groups = st.groups.filter(function (x) { return x !== g; }); persist(); sel = ""; draft = null; SH.toast("p1.og.tGDeleted", { g: g.code }, "success"); draw();
      } }] });
  }
  function commit(key, vars) {
    var g = grp(sel); g.ops = JSON.parse(JSON.stringify(draft.ops)); g.ops.forEach(function (o) { o.user = ME; }); persist(); dirty = false; SH.toast(key, vars, "success"); draw();
  }

  function draw() {
    var ti = U.tentInfo(U.tent());
    var cur = U.tent(), groups = st.groups.filter(function (g) { return !g.tent || g.tent === cur; });
    var head = U.header(t("persona.p1.name") + " · P1", t("p1.og.title"), U.btn(t("p1.og.gNewBtn"), "btn-primary", "add-circle", 'id="og-gnew"'), t("p1.og.sub"));
    var top = '<section class="gff-card p2-card"><div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label">' + t("p1.og.tent") + "</label>" + U.tentReadonly() + "</div>" +
      '<div class="form-group no-columns"><label class="control-label" for="og-group">' + t("p1.og.group") + ' <span class="p2-req">*</span></label><select class="form-control" id="og-group"><option value="">' + t("p1.og.groupPh") + "</option>" +
      groups.map(function (g) { return '<option value="' + g.code + '"' + (g.code === sel ? " selected" : "") + ">" + esc(g.code + " · " + g.desc) + "</option>"; }).join("") + '</select><span class="p2-hint">' + t("p1.og.groupHint") + "</span></div></div>" +
      (draft ? '<div class="p1-og-gactions">' + U.btn(t("p1.og.gEditBtn"), "btn-default", "", 'id="og-gedit"') + U.btn(t("p1.og.gDelBtn"), "btn-default p1-reject-btn", "", 'id="og-gdel"') + "</div>" : "") + "</section>";
    if (!draft) { page.innerHTML = head + top; }
    else {
      var unsaved = dirty ? ' <span class="gff-status warning">' + t("p1.og.unsaved") + "</span>" : "";
      var tabs = [["ops", t("p1.og.tabOps")], ["tools", t("p1.og.tabTools")]];
      page.innerHTML = head + top +
        '<div class="mx-tabcontainer p2-tabs p1-og-tabs"><ul class="mx-tabcontainer-tabs nav nav-tabs" role="tablist">' + tabs.map(function (x) {
          return '<li role="presentation" class="' + (tab === x[0] ? "active" : "") + '"><a href="#" role="tab" aria-selected="' + (tab === x[0]) + '" data-tab="' + x[0] + '">' + x[1] + "</a></li>"; }).join("") + "</ul>" +
        '<div class="mx-tabcontainer-content tab-content">' +
        '<div class="tab-pane mx-tabcontainer-pane' + (tab === "ops" ? " active" : "") + '" role="tabpanel"><div class="p1-og-split">' +
          '<section class="gff-card p2-card p1-og-side"><div class="p1-og-title"><h2 class="p1-h3">' + t("p1.og.opsTitle") + "</h2>" + unsaved + "</div>" + entry() + "</section>" +
          '<section class="gff-card p2-card p2-card-flush p1-og-main"><div class="p1-og-title p2-pad"><h2 class="p1-h3">' + t("p1.og.listTitle") + " · " + esc(draft.desc) + '</h2></div><div id="dg-ops"></div>' +
          '<div class="p1-og-save p2-pad">' + U.btn(t("p1.og.saveOps"), "btn-primary", "checkmark", 'id="og-osave"') + "</div></section></div></div>" +
        '<div class="tab-pane mx-tabcontainer-pane' + (tab === "tools" ? " active" : "") + '" role="tabpanel">' + toolsCard() + "</div></div></div>";
      $$("[data-tab]", page).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); tab = a.dataset.tab; draw(); }); });
      bindEntry(); opsGrid(); bindTools();
      $("#og-osave", page).addEventListener("click", function () { commit("p1.og.tSavedOps", { g: draft.code }); });
    }
    $("#og-gnew", page).addEventListener("click", function () { gdlg(null); });
    if (draft) { $("#og-gedit", page).addEventListener("click", function () { gdlg(grp(sel)); }); $("#og-gdel", page).addEventListener("click", function () { gdel(grp(sel)); }); }
    $("#og-group", page).addEventListener("change", function (e) { pick(e.target.value); draw(); });
    I.apply(page);
  }

  load();
  var b = document.createElement("button"); b.type = "button"; b.className = "gff-proto-btn"; b.setAttribute("data-i18n", "proto.p1.reset");
  b.addEventListener("click", function () { sessionStorage.removeItem(KEY); location.reload(); }); SH.addProtoControl(b);
  document.addEventListener("DOMContentLoaded", function () { page = document.getElementById("gff-page"); draw(); I.onChange(function () { draw(); }); document.addEventListener("gff:tentchange", function () { sel = ""; draft = null; draw(); }); });
})();
