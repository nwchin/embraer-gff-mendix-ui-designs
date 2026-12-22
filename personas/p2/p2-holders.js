/* ============================================================================
   P2 · Tool holders "Porta-ferramentas" (machining tents only, Delta Usinagem).
   Jira story (Nick, 22 Dec 2026): register a tool holder with its barcode and reprint its label.
   CDU-D04 Cadastrar Porta Ferramenta (RFP p.56-58) · CDU-D05 Reimprimir Etiqueta Porta-Ferramenta (RFP p.59-60).
   Pages: holders.html (data-p2="holders", D04 list + dialog) and holder-reprint.html (data-p2="holderprint", D05).

   D04 fields (RN02): Barcode (required, 6 digits, numeric), Embraer code (required, list), Description (display only),
   Status 0 Active / 1 Inactive (required), Tent (required, the operator's tent), Note (max 255, shown only when Inactive),
   User, created, updated. Search (A01) = Data Grid 2 filters; edit (A02) = dialog; export (A03) = toast like other P2 grids.
   E01 (non-numeric barcode): "Código de Barras Inválido", cursor stays in the field (RFP p.58).
   D05 (RN01): barcode, then display-only Machine, WC, Tool T-Code, Tool PN, UnderSize, Length, Actual diameter, Actual length.
   E01 on reprint: "Código de Barra Inválido". Shows only tools "E-Entregue" in a request "A-Atendido", "L-Liberado" or "M-Montado" (A01 says A/M, the precondition says A/L/M; Nick chose A/L/M on 22 Dec).

   INFERRED / TO CONFIRM WITH EMBRAER (also in the README):
   - Duplicate barcode message; "no open request" message (the RFP gives no text); which Embraer codes count as holders (we offer the tent's tools).
   - Precondition says A/L/M but alternative flow A01 says A/M only; Nick decided (22 Dec) to include Released, so A, L and M are accepted.
   - Where Machine / WC / UnderSize / actual dimensions come from (mocked per holder, not from the RFP data).
   - Label layout (reuses the RFP p.56 label template; the holder barcode replaces the location code).
   NOT BUILT (future scope): A04 write electronic tag with the Balluff head (+ E02), P09 balance recalculation (shown here only as the
   "Active balance" column).
   Prototype rule: no hard validation beyond E01. Failure states sit behind the prototype bar ("Consulta do porta-ferramenta").
   Mendix mapping: Data Grid 2 (entity ToolHolder) + pop-up page (Data view) for D04; plain page with a text box + Data view for D05.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, SH = window.GFF_SHELL, page = null;
  var $ = U.$, $$ = U.$$, esc = U.esc, ic = U.ic, KEY = "gff.p2.holders.v1", ME = "mcosta", lookup = "ok", rows = [];
  var qs = new URLSearchParams(location.search);

  var S = {
    "nav.toolHolders": ["Porta-ferramentas", "Tool holders"], "nav.holderReprint": ["Reimprimir etiqueta de porta-ferramenta", "Reprint holder label"],
    "proto.p2.holderCheck": ["Consulta do porta-ferramenta", "Holder lookup"], "proto.p2.holder.ok": ["Com solicitação em aberto", "With open request"], "proto.p2.holder.none": ["Sem solicitação em aberto", "No open request"],
    "p2.hd.title": ["Porta-ferramentas", "Tool holders"], "p2.hd.sub": ["Cadastre o código de barras dos acessórios (porta-ferramentas) da tenda, pesquise e altere.", "Register the barcode of the tent's accessories (tool holders), search and edit."],
    "p2.hd.new": ["Novo porta-ferramenta", "New tool holder"], "p2.hd.dlgNew": ["Cadastrar porta-ferramenta", "Register tool holder"], "p2.hd.dlgEdit": ["Alterar porta-ferramenta", "Edit tool holder"],
    "p2.hd.barcode": ["Código de barras", "Barcode"], "p2.hd.barcodeHint": ["6 dígitos numéricos, como lido na etiqueta.", "6 numeric digits, as read from the label."],
    "p2.hd.cemb": ["Código Embraer", "Embraer code"], "p2.hd.cembPick": ["Selecione o código", "Select the code"], "p2.hd.desc": ["Descrição da ferramenta", "Tool description"], "p2.hd.descHint": ["Preenchida pelo sistema ao escolher o código Embraer.", "Filled by the system when the Embraer code is chosen."],
    "p2.hd.status": ["Status", "Status"], "p2.hd.active": ["Ativo", "Active"], "p2.hd.inactive": ["Inativo", "Inactive"], "p2.hd.note": ["Observação", "Note"], "p2.hd.noteHint": ["Visível apenas quando o status é Inativo (máx. 255).", "Shown only when the status is Inactive (max 255)."],
    "p2.hd.user": ["Usuário", "User"], "p2.hd.created": ["Criado em", "Created"], "p2.hd.updated": ["Atualizado em", "Updated"], "p2.hd.balance": ["Saldo ativo", "Active balance"],
    "p2.hd.search": ["Pesquisar por código de barras, código Embraer ou descrição", "Search by barcode, Embraer code or description"], "p2.hd.statusAll": ["Todos os status", "All statuses"],
    "p2.hd.edit": ["Alterar", "Edit"], "p2.hd.reprint": ["Reimprimir", "Reprint"], "p2.hd.export": ["Exportar", "Export"], "p2.hd.empty": ["Nenhum porta-ferramenta cadastrado.", "No tool holders registered."],
    "p2.hd.save": ["Salvar", "Save"], "p2.hd.e01": ["Código de Barras Inválido", "Invalid Barcode"], "p2.hd.dup": ["Já existe um porta-ferramenta com este código de barras.", "A tool holder with this barcode already exists."],
    "p2.hd.eReq": ["Informe o código de barras e o código Embraer.", "Enter the barcode and the Embraer code."],
    "p2.hd.tCreated": ["Porta-ferramenta {code} cadastrado.", "Tool holder {code} registered."], "p2.hd.tSaved": ["Porta-ferramenta {code} alterado.", "Tool holder {code} updated."],
    "p2.hr.title": ["Reimprimir etiqueta de porta-ferramenta", "Reprint tool holder label"], "p2.hr.sub": ["Leia ou digite o código de barras do porta-ferramenta para ver a ferramenta e reimprimir a etiqueta.", "Scan or type the tool holder barcode to see the tool and reprint the label."],
    "p2.hr.find": ["Consultar", "Look up"], "p2.hr.e01": ["Código de Barra Inválido", "Invalid Barcode"], "p2.hr.none": ["Não há solicitação em aberto (Atendida, Liberada ou Montada) com este porta-ferramenta entregue.", "No open request (Fulfilled, Released or Assembled) has this tool holder delivered."],
    "p2.hr.info": ["Informações da ferramenta", "Tool information"], "p2.hr.machine": ["Máquina", "Machine"], "p2.hr.wc": ["CT", "WC"], "p2.hr.tcode": ["Código T da ferramenta", "Tool T-Code"], "p2.hr.pn": ["PN da ferramenta", "Tool PN"],
    "p2.hr.under": ["UnderSize", "UnderSize"], "p2.hr.len": ["Comprimento (cm)", "Length (cm)"], "p2.hr.dreal": ["Diâmetro real (DREAL)", "Actual diameter (DREAL)"], "p2.hr.creal": ["Comprimento real (cm)", "Actual length (cm)"],
    "p2.hr.req": ["Solicitação", "Request"], "p2.hr.reqSt": ["Status da solicitação", "Request status"], "p2.hr.st.A": ["Atendida", "Fulfilled"], "p2.hr.st.M": ["Montada", "Assembled"], "p2.hr.st.L": ["Liberada", "Released"],
    "p2.hr.delivered": ["Entregue", "Delivered"], "p2.hr.reprint": ["Reimprimir etiqueta", "Reprint label"], "p2.hr.hint": ["O porta-ferramenta precisa estar em uma solicitação em aberto.", "The tool holder must be in an open request."],
    "p2.hr.sent": ["Etiqueta do porta-ferramenta {code} enviada à impressora.", "Label of tool holder {code} sent to the printer."]
  };
  var out = { "pt-BR": {}, en: {} }; Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; }); I.extend(out);

  /* --- Sample data (fictional): holders of the current tent, with the tool assembled on each one --------------------------- */
  function z(n) { return n < 10 ? "0" + n : "" + n; }
  function tools(tent) { return P2.items(tent).filter(function (i) { return i.kind !== "kit"; }); }
  function seed(tent) {
    var base = tent === "F107/1" ? 410200 : 520300 + (tent.charCodeAt(3) || 0) * 7, list = tools(tent), out2 = [];
    var machines = ["CNC-0112", "CNC-0118", "CNC-0124", "CNC-0131", "CNC-0207"];
    for (var i = 0; i < 6 && list.length; i++) {
      var it = list[(i * 3) % list.length], open = i !== 4, inactive = i === 5;
      out2.push({ id: tent + "|" + (base + i * 13), tent: tent, barcode: String(base + i * 13), cemb: it.cemb, status: inactive ? 1 : 0, note: inactive ? "Cone danificado, aguardando descarte." : "",
        user: ME, created: "2026-11-" + z(3 + i * 3), updated: "2026-12-" + z(1 + i),
        req: open ? "SOL-" + (84120 + i * 7) : "", reqSt: open ? ["A", "M", "L"][i % 3] : "", machine: machines[i % machines.length], wc: "CT-" + (210 + i * 4),
        tcode: "T" + (1010 + i * 11), pn: it.pn || "—", under: it.under || "—", len: (112.5 + i * 6.25).toFixed(2), dreal: (it.desc.match(/Ø\s?([\d,]+)/) ? it.desc.match(/Ø\s?([\d,]+)/)[1] : "12,00"), creal: (111.9 + i * 6.25).toFixed(2) });
    }
    return out2;
  }
  function load() {
    var all = null; try { all = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { all = null; }
    if (!all) all = {};
    var tent = U.tent(); if (!all[tent]) { all[tent] = seed(tent); try { sessionStorage.setItem(KEY, JSON.stringify(all)); } catch (e2) { /* ignore */ } }
    rows = all[tent]; load.all = all;
  }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(load.all)); } catch (e) { /* ignore */ } }
  function find(code) { return rows.filter(function (r) { return r.barcode === code; })[0]; }
  function item(cemb) { return P2.item(cemb, U.tent()); }
  function descOf(cemb) { var it = item(cemb); return it ? it.desc : ""; }
  function balance(cemb) { return rows.filter(function (r) { return r.cemb === cemb && r.status === 0; }).length; }   // D04 P09: active only
  function pill(r) { return '<span class="gff-status gff-status-' + (r.status === 0 ? "success" : "neutral") + '">' + t(r.status === 0 ? "p2.hd.active" : "p2.hd.inactive") + "</span>"; }
  function today() { return "2026-12-22"; }

  /* --- D04 · list + register / edit dialog ---------------------------------------------------------------------------------- */
  function dlg(r) {
    var isNew = !r, tent = U.tent(), list = tools(tent);
    var opts = '<option value="">' + t("p2.hd.cembPick") + "</option>" + list.map(function (i) { return '<option value="' + esc(i.cemb) + '"' + (!isNew && r.cemb === i.cemb ? " selected" : "") + ">" + esc(i.cemb + " · " + i.desc) + "</option>"; }).join("");
    U.modal({ icon: isNew ? "add-circle" : "wrench", wide: true, title: t(isNew ? "p2.hd.dlgNew" : "p2.hd.dlgEdit") + (isNew ? "" : " · " + esc(r.barcode)),
      body: '<div class="p2-row2"><div class="form-group no-columns"><label class="control-label">' + t("p2.tent") + "</label>" + U.tentReadonly() + "</div>" +
          '<div class="mx-textbox form-group no-columns"><label class="control-label" for="hd-bc">' + t("p2.hd.barcode") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control gff-code" id="hd-bc" type="text" maxlength="6" inputmode="numeric" placeholder="410265" value="' + (isNew ? "" : esc(r.barcode)) + '">' +
          '<span class="p2-hint">' + t("p2.hd.barcodeHint") + '</span><span class="p2-hint p0-err" id="hd-err" hidden></span></div></div>' +
        '<div class="p2-row2"><div class="mx-dropdown form-group no-columns"><label class="control-label" for="hd-cemb">' + t("p2.hd.cemb") + ' <span class="p2-req">*</span></label><select class="form-control" id="hd-cemb">' + opts + "</select></div>" +
          '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="hd-st">' + t("p2.hd.status") + ' <span class="p2-req">*</span></label><select class="form-control" id="hd-st">' +
          '<option value="0"' + (isNew || r.status === 0 ? " selected" : "") + ">0 · " + t("p2.hd.active") + '</option><option value="1"' + (!isNew && r.status === 1 ? " selected" : "") + ">1 · " + t("p2.hd.inactive") + "</option></select></div></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="hd-desc">' + t("p2.hd.desc") + '</label><input class="form-control" id="hd-desc" type="text" readonly value="' + (isNew ? "" : esc(descOf(r.cemb))) + '"><span class="p2-hint">' + t("p2.hd.descHint") + "</span></div>" +
        '<div class="mx-textarea form-group no-columns" id="hd-notebox"><label class="control-label" for="hd-note">' + t("p2.hd.note") + '</label><textarea class="form-control" id="hd-note" rows="2" maxlength="255">' + (isNew ? "" : esc(r.note)) + '</textarea><span class="p2-hint">' + t("p2.hd.noteHint") + "</span></div>",
      buttons: [{ label: t("action.cancel") }, { label: t("p2.hd.save"), cls: "btn-primary", icon: "checkmark", onClick: function (d) {
        var bc = $("#hd-bc", d).value.trim(), cemb = $("#hd-cemb", d).value, st = +$("#hd-st", d).value, err = $("#hd-err", d);
        err.hidden = true;
        if (bc && !/^\d+$/.test(bc)) { err.textContent = t("p2.hd.e01"); err.hidden = false; $("#hd-bc", d).focus(); return false; }   // E01: cursor stays in the field
        if (!bc || !cemb) { err.textContent = t("p2.hd.eReq"); err.hidden = false; return false; }
        var other = find(bc); if (other && other !== r) { err.textContent = t("p2.hd.dup"); err.hidden = false; return false; }
        var note = st === 1 ? $("#hd-note", d).value.trim().slice(0, 255) : "";
        if (isNew) {
          rows.unshift({ id: tent + "|" + bc, tent: tent, barcode: bc, cemb: cemb, status: st, note: note, user: ME, created: today(), updated: today(), req: "", reqSt: "", machine: "CNC-0112", wc: "CT-210", tcode: "T1000", pn: (item(cemb) || {}).pn || "—", under: (item(cemb) || {}).under || "—", len: "112.50", dreal: "12,00", creal: "111.90" });
          SH.toast("p2.hd.tCreated", { code: bc }, "success");
        } else { r.barcode = bc; r.id = tent + "|" + bc; r.cemb = cemb; r.status = st; r.note = note; r.user = ME; r.updated = today(); SH.toast("p2.hd.tSaved", { code: bc }, "success"); }
        save(); drawList();
      } }],
      onOpen: function (d) {
        var sel = $("#hd-cemb", d), stEl = $("#hd-st", d), box = $("#hd-notebox", d);
        function sync() { $("#hd-desc", d).value = descOf(sel.value); box.hidden = stEl.value !== "1"; }
        sel.addEventListener("change", sync); stEl.addEventListener("change", sync); sync();
      } });
  }
  function drawList() {
    page.innerHTML = U.header(t("nav.setupTools") + " · CDU-D04", t("p2.hd.title"),
        U.btn(t("p2.hd.export"), "btn-default", "download", 'id="hd-exp"') + " " + U.btn(t("p2.hd.new"), "btn-primary", "add-circle", 'id="hd-new"'), t("p2.hd.sub")) +
      '<section class="gff-card p2-card p2-card-flush"><div id="dg-hd"></div></section>';
    $("#hd-new", page).addEventListener("click", function () { dlg(null); });
    $("#hd-exp", page).addEventListener("click", function () { SH.toast("p2.toast.exported", null, "success"); });
    GFF_GRID.mount($("#dg-hd", page), { id: "p2-holders", clickable: true, rows: rows, rowKey: function (r) { return r.barcode; }, emptyKey: "p2.hd.empty",
      onRowClick: function (r) { dlg(r); },
      onRender: function (root) {
        $$("[data-hd-edit]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); dlg(find(b.dataset.hdEdit)); }); });
        $$("[data-hd-rp]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "holder-reprint.html?code=" + encodeURIComponent(b.dataset.hdRp); }); });
      },
      filters: [
        { type: "text", placeholder: t("p2.hd.search"), text: function (r) { return [r.barcode, r.cemb, descOf(r.cemb), r.note].join(" "); } },
        { type: "dropdown", label: t("p2.hd.statusAll"), options: [{ value: "0", label: t("p2.hd.active") }, { value: "1", label: t("p2.hd.inactive") }], match: function (r, v) { return String(r.status) === v; } }
      ],
      columns: [
        { id: "bc", title: t("p2.hd.barcode"), width: "minmax(150px, .7fr)", sort: function (r) { return r.barcode; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.barcode) + "</span>"; } },
        { id: "cemb", title: t("p2.hd.cemb"), width: "minmax(260px, 2fr)", sort: function (r) { return r.cemb; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.cemb) + '</span><span class="p2-sub">' + esc(descOf(r.cemb)) + "</span>"; } },
        { id: "st", title: t("p2.hd.status"), width: "minmax(104px, .6fr)", sort: function (r) { return r.status; }, custom: true, cell: pill },
        { id: "bal", title: t("p2.hd.balance"), align: "right", width: "minmax(130px, .5fr)", sort: function (r) { return balance(r.cemb); }, cell: function (r) { return balance(r.cemb); } },
        { id: "note", title: t("p2.hd.note"), width: "minmax(200px, 1.4fr)", hidden: true, sort: function (r) { return r.note; }, cell: function (r) { return esc(r.note || "—"); } },
        { id: "user", title: t("p2.hd.user"), width: "minmax(100px, .6fr)", hidden: true, sort: function (r) { return r.user; }, cell: function (r) { return '<span class="gff-code">' + esc(r.user) + "</span>"; } },
        { id: "created", title: t("p2.hd.created"), width: "minmax(110px, .7fr)", hidden: true, sort: function (r) { return r.created; }, cell: function (r) { return U.d(r.created); } },
        { id: "updated", title: t("p2.hd.updated"), width: "minmax(110px, .7fr)", sort: function (r) { return r.updated; }, cell: function (r) { return U.d(r.updated); } },
        { id: "act", title: "", width: "minmax(290px, 1fr)", custom: true, cell: function (r) { return U.btn(t("p2.hd.edit"), "btn-default", "", 'data-hd-edit="' + esc(r.barcode) + '"') + " " + U.btn(t("p2.hd.reprint"), "btn-default", "print", 'data-hd-rp="' + esc(r.barcode) + '"'); } }
      ] });
    I.apply(page);
  }

  /* --- D05 · reprint -------------------------------------------------------------------------------------------------------- */
  function holderLabel(h) {
    return '<div class="p2-label p2-label-tool"><div class="p2-label-desc">' + (esc(descOf(h.cemb)) || "&nbsp;") + "</div>" +
      '<div class="p2-label-ids"><span class="p2-label-pn">' + esc(h.pn) + '</span><span class="p2-label-cemb">' + esc(h.tcode) + "</span></div>" +
      '<div class="p2-label-code-row"><span class="p2-label-lim"></span><span class="p2-label-bar">' + P2.barcode(h.barcode, 30) + '</span><span class="p2-label-lim"></span></div>' +
      '<div class="p2-label-num">' + esc(h.barcode) + "</div></div>";
  }
  function holderFor(code) {   // plausible 6-digit codes move the flow forward: unknown ones get generated tool data (prototype rule)
    var h = find(code); if (h) return h;
    var n = +code.slice(-2), it = tools(U.tent())[n % Math.max(1, tools(U.tent()).length)] || { cemb: "—", pn: "—", under: "" };
    return { barcode: code, cemb: it.cemb, req: "SOL-" + (84200 + n), reqSt: ["A", "M", "L"][n % 3], machine: "CNC-01" + z(10 + n % 20), wc: "CT-2" + z(n % 40), tcode: "T" + (1100 + n), pn: it.pn || "—", under: it.under || "—", len: "118.75", dreal: "12,00", creal: "118.10", status: 0 };
  }
  function info(h) {
    var f = function (k, v, code) { return '<div class="p2-kv"><span class="p2-kv-k">' + t(k) + '</span><span class="p2-kv-v' + (code ? " gff-code" : "") + '">' + esc(v) + "</span></div>"; };
    return '<section class="gff-card p2-card"><h2 class="p2-card-title">' + t("p2.hr.info") + '</h2><div class="p2-hr-grid">' +
      f("p2.hr.req", h.req, true) + '<div class="p2-kv"><span class="p2-kv-k">' + t("p2.hr.reqSt") + '</span><span class="p2-kv-v"><span class="gff-status gff-status-info">' + t("p2.hr.st." + h.reqSt) + "</span> <span class=\"gff-status gff-status-success\">" + t("p2.hr.delivered") + "</span></span></div>" +
      f("p2.hr.machine", h.machine) + f("p2.hr.wc", h.wc) + f("p2.hr.tcode", h.tcode, true) + f("p2.hr.pn", h.pn, true) + f("p2.hr.under", h.under) +
      f("p2.hr.len", h.len) + f("p2.hr.dreal", h.dreal) + f("p2.hr.creal", h.creal) + "</div>" +
      '<div class="p2-hr-actions">' + U.btn(t("p2.hr.reprint"), "btn-primary", "print", 'id="hr-print"') + "</div></section>";
  }
  function drawReprint() {
    page.innerHTML = U.header(t("nav.setupTools") + " · CDU-D05", t("p2.hr.title"), "", t("p2.hr.sub")) +
      '<section class="gff-card p2-card"><div class="p2-row2"><div class="form-group no-columns"><label class="control-label">' + t("p2.tent") + "</label>" + U.tentReadonly() + "</div>" +
      '<div class="mx-textbox form-group no-columns"><label class="control-label" for="hr-bc">' + t("p2.hd.barcode") + ' <span class="p2-req">*</span></label><div class="p2-input-btn">' +
      '<input class="form-control gff-code" id="hr-bc" type="text" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="410200" value="' + esc(qs.get("code") || "") + '">' + U.btn(t("p2.hr.find"), "btn-default", "search", 'id="hr-find"') + "</div>" +
      '<span class="p2-hint">' + t("p2.hr.hint") + '</span><span class="p2-hint p0-err" id="hr-err" hidden></span></div></div></section><div id="hr-res"></div>';
    var bc = $("#hr-bc", page), err = $("#hr-err", page), res = $("#hr-res", page);
    function go() {
      var v = bc.value.trim(); err.hidden = true; res.innerHTML = "";
      if (!v) return;
      if (!/^\d+$/.test(v)) { err.textContent = t("p2.hr.e01"); err.hidden = false; bc.focus(); return; }   // E01: cursor stays in the field
      var h = holderFor(v);
      if (lookup === "none" || !h.req) { res.innerHTML = '<div class="p2-banner p2-banner-over">' + ic("alert-triangle", true) + "<div>" + t("p2.hr.none") + "</div></div>"; I.apply(res); return; }
      res.innerHTML = info(h); I.apply(res);
      $("#hr-print", res).addEventListener("click", function () {
        U.modal({ wide: true, icon: "print", title: t("p2.print.title"), body: '<div class="p2-label-sheet">' + holderLabel(h) + '</div><p class="p2-hint">' + t("p2.print.hint", { n: 1 }) + "</p>",
          buttons: [{ label: t("action.cancel") }, { label: t("p2.print.send"), cls: "btn-primary", icon: "print", onClick: function () { SH.toast("p2.hr.sent", { code: h.barcode }, "success"); } }] });
      });
    }
    $("#hr-find", page).addEventListener("click", go);
    bc.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); go(); } });
    I.apply(page);
    if (bc.value) go(); else bc.focus();
  }

  /* --- boot ----------------------------------------------------------------------------------------------------------------- */
  var kind = document.body.dataset.p2;
  var lab = document.createElement("label"); lab.className = "gff-proto-check";
  lab.innerHTML = '<span data-i18n="proto.p2.holderCheck"></span><select class="gff-proto-select"><option value="ok" data-i18n="proto.p2.holder.ok"></option><option value="none" data-i18n="proto.p2.holder.none"></option></select>';
  lab.querySelector("select").addEventListener("change", function (e) { lookup = e.target.value; var b = $("#hr-bc", page); if (kind === "holderprint" && b && b.value) $("#hr-find", page).click(); });
  if (kind === "holderprint") SH.addProtoControl(lab);
  var rb = document.createElement("button"); rb.type = "button"; rb.className = "gff-proto-btn"; rb.setAttribute("data-i18n", "proto.p2.reset");
  rb.addEventListener("click", function () { sessionStorage.removeItem(KEY); location.reload(); }); SH.addProtoControl(rb);

  document.addEventListener("DOMContentLoaded", function () {
    page = document.getElementById("gff-page");
    var run = function () { load(); (kind === "holders" ? drawList : drawReprint)(); I.apply(page); };
    if (U.needsPick()) U.openPicker({ first: true, done: run }); else run();
    I.onChange(function () { if (!document.querySelector(".p2-modal")) run(); });
  });
})();
