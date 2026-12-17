/* ============================================================================
   P1 · Monitor · Routes "Rotas" (CDU-L19, common to FOE and Usinagem).
   Jira story (Nick, 17 Dec 2026): "New route" screen, enter the route code and the supply points (boxes) it serves, Save;
   the system validates (E01); change, delete and search routes.
   Fields (L19 RN01): Route code (required, max 5, numeric per E01), Route description (required, max 100), Service points (required, list),
   Latitude/Longitude (optional text), user name, created, updated. Delete asks "Deseja excluir o registro selecionado?" (A03). Search = Data Grid 2 filters (A01).
   INFERRED / TBD with Embraer: E01 text (RFP says "Código de Série Inválido", copy-paste from another use case, reworded here); description is
   SUGGESTED by the system (P03 "O Sistema informa a Descrição") and editable (open: typed vs generated); box codes and sample routes; read-only code after save.
   Excel export (A04) not built (not in the story).
   Mendix mapping: Data Grid 2 (entity Route) + pop-up page (Data view). Service points = reference set Route_SupplyPoint edited with the Combo box (Multi selection).
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, SH = window.GFF_SHELL;
  var $ = U.$, $$ = U.$$, esc = U.esc, KEY = "gff.p1.routes.v1", ME = "Mariana Costa", page, rs;
  var BOXES = [];   // sample supply-point boxes (placeholders)
  ["A", "B", "C", "D"].forEach(function (z) { for (var n = 1; n <= 6; n++) BOXES.push({ code: "CX-" + z + "0" + n, name: "Linha " + z + " · caixa " + n }); });
  var chev = '<svg class="widget-combobox-down-arrow-icon" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 23.41L4.29004 11.71L5.71004 10.29L16 20.59L26.29 10.29L27.71 11.71L16 23.41Z"></path></svg>';

  function seed() {
    return [
      { code: "101", desc: "Rota 101: linha A (CX-A01 a CX-A03)", points: ["CX-A01", "CX-A02", "CX-A03"], latlng: "", user: "Mariana Costa", created: "2026-03-02", updated: "2026-03-02" },
      { code: "102", desc: "Rota 102: linha B", points: ["CX-B01", "CX-B02", "CX-B03", "CX-B04"], latlng: "-23.2237, -45.9009", user: "Mariana Costa", created: "2026-03-02", updated: "2026-07-14" },
      { code: "103", desc: "Rota 103: linhas C e D", points: ["CX-C01", "CX-C02", "CX-D01"], latlng: "", user: "Ricardo Menezes", created: "2026-04-06", updated: "2026-04-06" },
      { code: "201", desc: "Rota 201: reposição noturna", points: ["CX-A04", "CX-B05", "CX-C06", "CX-D06"], latlng: "", user: "Ricardo Menezes", created: "2026-05-11", updated: "2026-10-05" }
    ];
  }
  function load() { try { rs = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { rs = null; } if (!rs) rs = seed(); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(rs)); } catch (e) { /* ignore */ } }
  function today() { return "2026-12-17"; }
  function find(c) { return rs.filter(function (x) { return x.code === c; })[0]; }
  function chips(list) { return '<span class="p1-chips">' + list.map(function (c) { return '<span class="p1-chip">' + esc(c) + "</span>"; }).join("") + "</span>"; }

  /* Combo box (Multi selection). Markup follows the Mendix Combo box widget DOM; styles come from _gff-p1.scss (.p2-modal .gff-combobox). */
  function combo() {
    return '<div class="widget-combobox widget-combobox-multiselect gff-combobox" id="sp"><div class="widget-combobox-input-container form-control"><div class="widget-combobox-selected-items" id="sp-items"></div>' +
      '<div class="widget-combobox-down-arrow"><span class="widget-combobox-icon-container">' + chev + '</span></div></div>' +
      '<div class="widget-combobox-menu" id="sp-menu" hidden><ul class="widget-combobox-menu-list" role="listbox" aria-multiselectable="true">' + BOXES.map(function (x) {
        return '<li class="widget-combobox-item" role="option" data-v="' + x.code + '"><label class="p1-opt"><input type="checkbox"><span class="gff-code">' + x.code + "</span> · " + esc(x.name) + "</label></li>";
      }).join("") + "</ul></div></div>";
  }
  function bind(d, sel, onChange) {
    var box = $("#sp", d), menu = $("#sp-menu", d), items = $("#sp-items", d), cur = sel.slice();
    function paint() {
      items.innerHTML = cur.length ? cur.map(function (c) {
        return '<div class="widget-combobox-selected-item"><span class="widget-combobox-caption-text">' + c + '</span><span class="widget-combobox-selected-item-remove-button" role="button" tabindex="0" data-rm="' + c + '" aria-label="' + t("p1.cb.remove") + " " + c + '">×</span></div>';
      }).join("") : '<span class="widget-combobox-placeholder-text is-empty"><span class="widget-combobox-caption-text">' + t("p1.rt.pointsHint") + "</span></span>";
      $$(".widget-combobox-item", menu).forEach(function (li) { var on = cur.indexOf(li.dataset.v) >= 0; li.classList.toggle("widget-combobox-item-selected", on); $("input", li).checked = on; });
      $$("[data-rm]", items).forEach(function (x) { x.addEventListener("click", function (e) { e.stopPropagation(); cur = cur.filter(function (c) { return c !== x.dataset.rm; }); paint(); }); });
      if (onChange) onChange(cur);
    }
    $(".widget-combobox-input-container", box).addEventListener("click", function () { menu.hidden = !menu.hidden; box.classList.toggle("is-open", !menu.hidden); });
    $$(".widget-combobox-item", menu).forEach(function (li) { li.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); var v = li.dataset.v, i = cur.indexOf(v); if (i >= 0) cur.splice(i, 1); else cur.push(v); cur.sort(); paint(); setTimeout(paint, 0);
    }); });
    paint();
    return function () { return cur; };
  }

  function dlg(r) {
    var isNew = !r, get, touched = !isNew;
    U.modal({ icon: isNew ? "add-circle" : "wrench", wide: true, title: t(isNew ? "p1.rt.dlgNew" : "p1.rt.dlgEdit") + (isNew ? "" : " · " + esc(r.code)),
      body: '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="rt-code">' + t("p1.rt.code") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control gff-code" id="rt-code" type="text" maxlength="5" inputmode="numeric" placeholder="104" value="' + (isNew ? "" : esc(r.code)) + '"' + (isNew ? "" : " readonly") + ">" +
          '<span class="p2-hint">' + t(isNew ? "p1.rt.codeHint" : "p1.rt.codeLocked") + '</span><span class="p2-hint p0-err" id="rt-err" hidden></span></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="rt-lat">' + t("p1.rt.latlng") + '</label>' +
          '<input class="form-control" id="rt-lat" type="text" value="' + (isNew ? "" : esc(r.latlng)) + '"><span class="p2-hint">' + t("p1.rt.latlngHint") + "</span></div></div>" +
        '<div class="form-group no-columns"><label class="control-label">' + t("p1.rt.points") + ' <span class="p2-req">*</span></label>' + combo() + "</div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="rt-desc">' + t("p1.rt.desc") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control" id="rt-desc" type="text" maxlength="100" value="' + (isNew ? "" : esc(r.desc)) + '"><span class="p2-hint">' + t("p1.rt.descHint") + '</span><span class="p2-hint p0-err" id="rt-err2" hidden></span></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("p1.rt.save"), cls: "btn-primary", icon: "checkmark", onClick: function (d) {
        var desc = $("#rt-desc", d).value.trim().slice(0, 100), pts = get(), err = $("#rt-err", d), err2 = $("#rt-err2", d), code = isNew ? $("#rt-code", d).value.trim() : r.code;
        err.hidden = err2.hidden = true;
        if (isNew) {
          if (code && !/^\d+$/.test(code)) { err.textContent = t("p1.rt.e01"); err.hidden = false; $("#rt-code", d).focus(); return false; }   // E01: invalid code, cursor stays in the field
          if (find(code)) { err.textContent = t("p1.rt.dup"); err.hidden = false; return false; }
        }
        if (!desc || !pts.length) { err2.textContent = t("p1.rt.eReq"); err2.hidden = false; return false; }
        var ll = $("#rt-lat", d).value.trim();
        if (isNew) { rs.unshift({ code: code || String(100 + rs.length + 1), desc: desc, points: pts, latlng: ll, user: ME, created: today(), updated: today() }); SH.toast("p1.rt.tCreated", { code: rs[0].code }, "success"); }
        else { r.desc = desc; r.points = pts; r.latlng = ll; r.user = ME; r.updated = today(); SH.toast("p1.rt.tSaved", { code: r.code }, "success"); }
        save(); draw();
      } }],
      onOpen: function (d) {
        var descEl = $("#rt-desc", d), codeEl = $("#rt-code", d);
        function suggest() { if (!touched) descEl.value = t("p1.rt.autoDesc", { code: codeEl.value.trim() || "…", pts: get().join(", ") || "…" }).slice(0, 100); }
        get = bind(d, isNew ? [] : r.points, function () { if (get) suggest(); });
        descEl.addEventListener("input", function () { touched = true; }); codeEl.addEventListener("input", suggest);
      } });
  }
  function del(r) {
    U.modal({ icon: "alert-circle", danger: true, title: t("p1.rt.delTitle"), body: "<p>" + t("p1.rt.delQ", { code: esc(r.code), desc: esc(r.desc) }) + "</p>",
      buttons: [{ label: t("p1.rt.delNo") }, { label: t("p1.rt.delYes"), cls: "btn-danger", onClick: function () {
        rs = rs.filter(function (x) { return x.code !== r.code; }); save(); SH.toast("p1.rt.tDeleted", { code: r.code }, "success"); draw();
      } }] });
  }

  function draw() {
    page.innerHTML = U.header(t("persona.p1.name") + " · P1", t("p1.rt.title"), U.btn(t("p1.rt.new"), "btn-primary", "add-circle", 'id="rt-new"'), t("p1.rt.sub")) +
      '<section class="gff-card p2-card p2-card-flush"><div id="dg-rt"></div></section>';
    $("#rt-new", page).addEventListener("click", function () { dlg(null); });
    GFF_GRID.mount($("#dg-rt", page), { id: "p1-routes", clickable: true, rows: rs, rowKey: function (r) { return r.code; }, emptyKey: "p1.rt.empty",
      onRowClick: function (r) { dlg(r); },
      onRender: function (root) {
        $$("[data-rt-edit]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); dlg(find(b.dataset.rtEdit)); }); });
        $$("[data-rt-del]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); del(find(b.dataset.rtDel)); }); });
      },
      filters: [{ type: "text", placeholder: t("p1.rt.search"), text: function (r) { return [r.code, r.desc, r.user, r.points.join(" "), r.created, r.updated].join(" "); } }],
      columns: [
        { id: "code", title: t("p1.rt.code"), width: "minmax(100px, .6fr)", sort: function (r) { return r.code; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.code) + "</span>"; } },
        { id: "desc", title: t("p1.rt.desc"), width: "minmax(240px, 2fr)", sort: function (r) { return r.desc; }, cell: function (r) { return esc(r.desc); } },
        { id: "pts", title: t("p1.rt.pointsN"), width: "minmax(220px, 1.6fr)", sort: function (r) { return r.points.length; }, custom: true, cell: function (r) { return chips(r.points); } },
        { id: "user", title: t("p1.rt.user"), width: "minmax(140px, 1fr)", hidden: true, sort: function (r) { return r.user; }, cell: function (r) { return esc(r.user); } },
        { id: "created", title: t("p1.rt.created"), width: "minmax(110px, .7fr)", hidden: true, sort: function (r) { return r.created; }, cell: function (r) { return U.d(r.created); } },
        { id: "updated", title: t("p1.rt.updated"), width: "minmax(110px, .7fr)", sort: function (r) { return r.updated; }, cell: function (r) { return U.d(r.updated); } },
        { id: "act", title: "", width: "minmax(200px, .9fr)", custom: true, cell: function (r) { return U.btn(t("p1.rt.edit"), "btn-default", "", 'data-rt-edit="' + esc(r.code) + '"') + " " + U.btn(t("p1.rt.del"), "btn-default", "", 'data-rt-del="' + esc(r.code) + '"'); } }
      ] });
    I.apply(page);
  }

  load();
  var b = document.createElement("button"); b.type = "button"; b.className = "gff-proto-btn"; b.setAttribute("data-i18n", "proto.p1.reset");
  b.addEventListener("click", function () { sessionStorage.removeItem(KEY); location.reload(); }); SH.addProtoControl(b);
  document.addEventListener("DOMContentLoaded", function () { page = document.getElementById("gff-page"); draw(); I.onChange(function () { draw(); }); });
})();
