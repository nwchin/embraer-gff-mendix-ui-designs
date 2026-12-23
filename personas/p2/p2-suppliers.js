/* ============================================================================
   P2 · Suppliers "Fornecedores" (CDU-D21 Cadastrar Fornecedor, RFP p.98-100). Used by resharpening requests (D19/D20).
   Jira story (Nick, 22 Dec 2026): P2 registers, changes, searches and deletes suppliers. Own nav item (not tent-scoped: no tent in D21).
   D21 fields (RN01): Supplier code (required, max 5, numeric), Description (required, max 100), Active 0 / Inactive 1 (required),
   User (max 40), Created, Updated. Search (A01/RN02) = Data Grid 2 filters; edit (A02) = dialog; delete (A03) asks
   "Deseja excluir o registro selecionado?" (Sim/Não = SF01); export (A04) = toast like other P2 grids.
   INFERRED / TO CONFIRM: E01 text (the RFP copy says "Código de Série Inválido", pasted from the Series case; we show
   "Código do Fornecedor Inválido"); duplicate-code message; CNPJ, contact and e-mail appear in Nick's sample form but NOT in the RFP: NOT built.
   The RFP actor is "Gestor"; Nick's story gives it to P2 (P1 reaches it as P2).
   Mendix mapping: Data Grid 2 (entity Supplier) + pop-up page (Data view); delete = Confirmation dialog on the row action.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, SH = window.GFF_SHELL, page = null;
  var $ = U.$, $$ = U.$$, esc = U.esc, KEY = "gff.p2.suppliers.v1", ME = "mcosta", rows = [];

  var S = {
    "nav.suppliers": ["Fornecedores", "Suppliers"],
    "p2.sp.title": ["Fornecedores", "Suppliers"], "p2.sp.sub": ["Cadastre e mantenha os fornecedores que recebem as solicitações de reafiação.", "Register and maintain the suppliers that receive resharpening requests."],
    "p2.sp.new": ["Novo fornecedor", "New supplier"], "p2.sp.dlgNew": ["Novo fornecedor", "New supplier"], "p2.sp.dlgEdit": ["Alterar fornecedor", "Edit supplier"],
    "p2.sp.code": ["Código do fornecedor", "Supplier code"], "p2.sp.codeHint": ["Até 5 dígitos numéricos.", "Up to 5 numeric digits."],
    "p2.sp.desc": ["Descrição", "Description"], "p2.sp.status": ["Status", "Status"], "p2.sp.active": ["Ativo", "Active"], "p2.sp.inactive": ["Inativo", "Inactive"],
    "p2.sp.user": ["Usuário", "User"], "p2.sp.created": ["Criado em", "Created"], "p2.sp.updated": ["Atualizado em", "Updated"],
    "p2.sp.search": ["Pesquisar por código ou descrição", "Search by code or description"], "p2.sp.statusAll": ["Todos os status", "All statuses"],
    "p2.sp.edit": ["Alterar", "Edit"], "p2.sp.openTools": ["Ferramentas em reafiação", "Tools in resharpening"],
    "p2.sp.blocked": ["Não é possível inativar: {n} ferramenta(s) ativa(s) com este fornecedor.", "Cannot deactivate: {n} active tool(s) with this supplier."],
    "p2.sp.canOff": ["Todas as ferramentas deste fornecedor estão inativas, ele pode ser inativado.", "All tools of this supplier are inactive, it can be deactivated."], "p2.sp.export": ["Exportar", "Export"], "p2.sp.empty": ["Nenhum fornecedor cadastrado.", "No suppliers registered."],
    "p2.sp.save": ["Salvar", "Save"], "p2.sp.e01": ["Código do Fornecedor Inválido", "Invalid Supplier Code"],
    "p2.sp.dup": ["Já existe um fornecedor com este código.", "A supplier with this code already exists."], "p2.sp.eReq": ["Informe o código e a descrição.", "Enter the code and the description."],
    "p2.sp.tCreated": ["Fornecedor {code} cadastrado.", "Supplier {code} registered."], "p2.sp.tSaved": ["Fornecedor {code} alterado.", "Supplier {code} updated."]
  };
  var out = { "pt-BR": {}, en: {} }; Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; }); I.extend(out);

  // store lives in p2-data.js (P2.suppliers) so the resharpening request can read the same list
  function load() { rows = P2.suppliers.load(); }
  function save() { P2.suppliers.save(rows); }
  function find(c) { return rows.filter(function (r) { return r.code === c; })[0]; }
  function pill(r) { return '<span class="gff-status gff-status-' + (r.status === 0 ? "success" : "neutral") + '">' + t(r.status === 0 ? "p2.sp.active" : "p2.sp.inactive") + "</span>"; }

  function dlg(r) {
    var isNew = !r, nTools = isNew ? 0 : P2.suppliers.activeTools(r.code), blocked = !isNew && r.status === 0 && nTools > 0;   // active tools tied to it: cannot be deactivated
    U.modal({ icon: isNew ? "add-circle" : "handshake-business", wide: true, title: t(isNew ? "p2.sp.dlgNew" : "p2.sp.dlgEdit") + (isNew ? "" : " · " + esc(r.code)),
      body: '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="sp-code">' + t("p2.sp.code") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control gff-code" id="sp-code" type="text" maxlength="5" inputmode="numeric" placeholder="10231" value="' + (isNew ? "" : esc(r.code)) + '">' +
          '<span class="p2-hint">' + t("p2.sp.codeHint") + '</span><span class="p2-hint p0-err" id="sp-err" hidden></span></div>' +
        '<div class="form-group no-columns"><span class="control-label">' + t("p2.sp.status") + '</span><label class="p2-qe mx-switch"><input type="checkbox" id="sp-st"' + (isNew || r.status === 0 ? " checked" : "") + (blocked ? " disabled" : "") + '><span class="p2-qe-track"></span> <span id="sp-st-lbl"></span></label>' +
          '<span class="p2-hint' + (blocked ? " p0-err" : "") + '" id="sp-st-hint"' + (blocked || (!isNew && r.status === 0) ? "" : " hidden") + ">" + (blocked ? t("p2.sp.blocked", { n: nTools }) : t("p2.sp.canOff")) + "</span></div></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="sp-desc">' + t("p2.sp.desc") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control" id="sp-desc" type="text" maxlength="100" value="' + (isNew ? "" : esc(r.desc)) + '"></div>',
      onOpen: function (d) { var sw = $("#sp-st", d), lb = $("#sp-st-lbl", d), paint = function () { lb.textContent = t(sw.checked ? "p2.sp.active" : "p2.sp.inactive"); }; sw.addEventListener("change", paint); paint(); },
      buttons: [{ label: t("action.cancel") }, { label: t("p2.sp.save"), cls: "btn-primary", icon: "checkmark", onClick: function (d) {
        var c = $("#sp-code", d).value.trim(), desc = $("#sp-desc", d).value.trim(), st = $("#sp-st", d).checked ? 0 : 1, err = $("#sp-err", d);
        if (!isNew && st === 1 && P2.suppliers.activeTools(r.code) > 0) { err.textContent = t("p2.sp.blocked", { n: P2.suppliers.activeTools(r.code) }); err.hidden = false; return false; }
        err.hidden = true;
        if (c && !/^\d+$/.test(c)) { err.textContent = t("p2.sp.e01"); err.hidden = false; $("#sp-code", d).focus(); return false; }   // E01: cursor stays in the field
        if (!c || !desc) { err.textContent = t("p2.sp.eReq"); err.hidden = false; return false; }
        var other = find(c); if (other && other !== r) { err.textContent = t("p2.sp.dup"); err.hidden = false; return false; }
        var today = "2026-12-22";
        if (isNew) { rows.unshift({ code: c, desc: desc, status: st, user: ME, created: today, updated: today }); SH.toast("p2.sp.tCreated", { code: c }, "success"); }
        else { r.code = c; r.desc = desc; r.status = st; r.user = ME; r.updated = today; SH.toast("p2.sp.tSaved", { code: c }, "success"); }
        save(); draw();
      } }] });
  }
  function draw() {
    page.innerHTML = U.header(t("nav.suppliers") + " · CDU-D21", t("p2.sp.title"),
        U.btn(t("p2.sp.export"), "btn-default", "download", 'id="sp-exp"') + " " + U.btn(t("p2.sp.new"), "btn-primary", "add-circle", 'id="sp-new"'), t("p2.sp.sub")) +
      '<section class="gff-card p2-card p2-card-flush"><div id="dg-sp"></div></section>';
    $("#sp-new", page).addEventListener("click", function () { dlg(null); });
    $("#sp-exp", page).addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); });
    GFF_GRID.mount($("#dg-sp", page), { id: "p2-suppliers", clickable: true, rows: rows, rowKey: function (r) { return r.code; }, emptyKey: "p2.sp.empty",
      onRowClick: function (r) { dlg(r); },
      onRender: function (root) {
        $$("[data-sp-edit]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); dlg(find(b.dataset.spEdit)); }); });
      },
      filters: [
        { type: "text", placeholder: t("p2.sp.search"), text: function (r) { return r.code + " " + r.desc; } },
        { type: "dropdown", label: t("p2.sp.statusAll"), options: [{ value: "0", label: t("p2.sp.active") }, { value: "1", label: t("p2.sp.inactive") }], match: function (r, v) { return String(r.status) === v; } }
      ],
      columns: [
        { id: "code", title: t("p2.sp.code"), width: "minmax(150px, .7fr)", sort: function (r) { return r.code; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.code) + "</span>"; } },
        { id: "desc", title: t("p2.sp.desc"), width: "minmax(260px, 2fr)", sort: function (r) { return r.desc; }, cell: function (r) { return esc(r.desc); } },
        { id: "st", title: t("p2.sp.status"), width: "minmax(104px, .6fr)", sort: function (r) { return r.status; }, custom: true, cell: pill },
        { id: "tools", title: t("p2.sp.openTools"), align: "right", width: "minmax(130px, .7fr)", sort: function (r) { return P2.suppliers.activeTools(r.code); }, cell: function (r) { return P2.suppliers.activeTools(r.code) || '<span class="text-muted">0</span>'; } },
        { id: "user", title: t("p2.sp.user"), width: "minmax(100px, .6fr)", hidden: true, sort: function (r) { return r.user; }, cell: function (r) { return '<span class="gff-code">' + esc(r.user) + "</span>"; } },
        { id: "created", title: t("p2.sp.created"), width: "minmax(110px, .7fr)", hidden: true, sort: function (r) { return r.created; }, cell: function (r) { return U.d(r.created); } },
        { id: "updated", title: t("p2.sp.updated"), width: "minmax(110px, .7fr)", sort: function (r) { return r.updated; }, cell: function (r) { return U.d(r.updated); } },
        { id: "act", title: "", width: "minmax(120px, .5fr)", custom: true, cell: function (r) { return U.btn(t("p2.sp.edit"), "btn-default", "", 'data-sp-edit="' + esc(r.code) + '"'); } }
      ] });
    I.apply(page);
  }

  var rb = document.createElement("button"); rb.type = "button"; rb.className = "gff-proto-btn"; rb.setAttribute("data-i18n", "proto.p2.reset");
  rb.addEventListener("click", function () { sessionStorage.removeItem(KEY); location.reload(); }); SH.addProtoControl(rb);
  document.addEventListener("DOMContentLoaded", function () {
    page = document.getElementById("gff-page");
    var run = function () { load(); draw(); };
    if (U.needsPick()) U.openPicker({ first: true, done: run }); else run();
    I.onChange(function () { if (!document.querySelector(".p2-modal")) run(); });
  });
})();
