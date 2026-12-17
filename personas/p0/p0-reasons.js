/* ============================================================================
   P0 · Admin (lite) · Exchange reasons "Motivos da troca" (CDU-U04, Usinagem only).
   Jira story (Nick, 17 Dec 2026): enter code + description and Save; the system validates (E01) and saves; change and search;
   mark a reason "Obsolete" so it can no longer be picked but still shows on existing exchanges (NO delete);
   the reasons feed the machine operator's "Exchange tool" flow (P4, CDU-U01/U02).
   Fields (U04 RN01): Code (required, max 5, numeric per E01), Description (required, max 100), user, created, updated.
   INFERRED: Obsolete flag (not in U04), usage count column, sample list and codes, read-only code after save.
   Mendix mapping: Data Grid 2 (entity ExchangeReason) + pop-up page (Data view). Obsolete = Boolean attribute; the P4 combo box filters Obsolete = false.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, U = P2.ui, SH = window.GFF_SHELL;
  var $ = U.$, $$ = U.$$, esc = U.esc, KEY = "gff.p0.reasons.v1", page, rs;
  var PID = document.body.dataset.persona || "p0", ME = PID === "p1" ? "Mariana Costa" : "Helena Duarte";   // same list for P0 and P1 (one store)
  function seed() {
    return [
      { code: "01", desc: "Quebra da ferramenta (ANDON)", obsolete: false, uses: 42, user: "Helena Duarte", created: "2026-03-02", updated: "2026-03-02" },
      { code: "02", desc: "Desgaste / fim de vida útil", obsolete: false, uses: 118, user: "Helena Duarte", created: "2026-03-02", updated: "2026-03-02" },
      { code: "03", desc: "Ferramenta errada", obsolete: false, uses: 9, user: "Helena Duarte", created: "2026-03-02", updated: "2026-06-18" },
      { code: "04", desc: "Transferência para outra máquina", obsolete: false, uses: 17, user: "Ricardo Menezes", created: "2026-03-09", updated: "2026-03-09" },
      { code: "05", desc: "Outro", obsolete: false, uses: 6, user: "Helena Duarte", created: "2026-03-02", updated: "2026-03-02" },
      { code: "06", desc: "Ferramenta danificada no transporte", obsolete: true, uses: 3, user: "Ricardo Menezes", created: "2026-04-06", updated: "2026-10-05" }
    ];
  }
  function load() { try { rs = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { rs = null; } if (!rs) rs = seed(); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(rs)); } catch (e) { /* ignore */ } }
  function today() { return "2026-12-17"; }
  function find(c) { return rs.filter(function (x) { return x.code === c; })[0]; }
  function pill(r) { return '<span class="gff-status gff-status-' + (r.obsolete ? "neutral" : "success") + '">' + t(r.obsolete ? "p0.rs.obsolete" : "p0.rs.active") + "</span>"; }

  function dlg(r) {
    var isNew = !r;
    U.modal({ icon: isNew ? "add-circle" : "wrench", wide: true, title: t(isNew ? "p0.rs.dlgNew" : "p0.rs.dlgEdit") + (isNew ? "" : " · " + esc(r.code)),
      body: '<div class="p2-row2"><div class="mx-textbox form-group no-columns"><label class="control-label" for="rs-code">' + t("p0.rs.code") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control gff-code" id="rs-code" type="text" maxlength="5" inputmode="numeric" placeholder="07" value="' + (isNew ? "" : esc(r.code)) + '"' + (isNew ? "" : " readonly") + ">" +
          '<span class="p2-hint">' + t(isNew ? "p0.rs.codeHint" : "p0.rs.codeLocked") + '</span><span class="p2-hint p0-err" id="rs-err" hidden></span></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="rs-desc">' + t("p0.rs.desc") + ' <span class="p2-req">*</span></label>' +
          '<input class="form-control" id="rs-desc" type="text" maxlength="100" value="' + (isNew ? "" : esc(r.desc)) + '"><span class="p2-hint">' + t("p0.rs.descHint") + "</span></div></div>" +
        (isNew ? "" : '<div class="form-group no-columns"><label class="control-label">' + t("p0.rs.status") + '</label><div class="checkbox"><label><input type="checkbox" id="rs-obs"' + (r.obsolete ? " checked" : "") + "> " + t("p0.rs.obsCheck") + '</label></div><span class="p2-hint">' + t("p0.rs.obsHint") + "</span></div>"),
      buttons: [{ label: t("action.cancel") }, { label: t("p0.rs.save"), cls: "btn-primary", icon: "checkmark", onClick: function (d) {
        var desc = $("#rs-desc", d).value.trim().slice(0, 100), err = $("#rs-err", d);
        if (isNew) {
          var code = $("#rs-code", d).value.trim();
          if (code && !/^\d+$/.test(code)) { err.textContent = t("p0.rs.e01"); err.hidden = false; $("#rs-code", d).focus(); return false; }   // E01 (U04): non-numeric code
          if (find(code)) { err.textContent = t("p0.rs.dup"); err.hidden = false; return false; }
          rs.unshift({ code: code || String(rs.length + 1).padStart(2, "0"), desc: desc, obsolete: false, uses: 0, user: ME, created: today(), updated: today() });
          SH.toast("p0.rs.tCreated", { code: rs[0].code }, "success");
        } else {
          r.desc = desc; r.obsolete = $("#rs-obs", d).checked; r.user = ME; r.updated = today(); SH.toast("p0.rs.tSaved", { code: r.code }, "success");
        }
        save(); draw();
      } }] });
  }
  function toggle(r) { r.obsolete = !r.obsolete; r.user = ME; r.updated = today(); save(); SH.toast(r.obsolete ? "p0.rs.tObs" : "p0.rs.tAct", { code: r.code }, "success"); draw(); }

  function draw() {
    page.innerHTML = U.header(t("persona." + PID + ".name") + " · " + PID.toUpperCase(), t("p0.rs.title"), U.btn(t("p0.rs.new"), "btn-primary", "add-circle", 'id="rs-new"'), t("p0.rs.sub")) +
      '<section class="gff-card p2-card p2-card-flush"><div id="dg-rs"></div></section>';
    $("#rs-new", page).addEventListener("click", function () { dlg(null); });
    GFF_GRID.mount($("#dg-rs", page), { id: "p1-reasons", clickable: true, rows: rs, rowKey: function (r) { return r.code; }, emptyKey: "p0.rs.empty",
      onRowClick: function (r) { dlg(r); },
      onRender: function (root) { $$("[data-rs-obs]", root).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); toggle(find(b.dataset.rsObs)); }); }); },
      filters: [
        { type: "text", placeholder: t("p0.rs.search"), text: function (r) { return [r.code, r.desc, r.user, r.created, r.updated].join(" "); } },
        { type: "dropdown", label: t("p0.rs.status"), options: [{ value: "0", label: t("p0.rs.active") }, { value: "1", label: t("p0.rs.obsolete") }], match: function (r, v) { return String(r.obsolete ? 1 : 0) === v; } }
      ],
      columns: [
        { id: "code", title: t("p0.rs.code"), width: "minmax(100px, .6fr)", sort: function (r) { return r.code; }, custom: true, cell: function (r) { return '<span class="gff-code">' + esc(r.code) + "</span>"; } },
        { id: "desc", title: t("p0.rs.desc"), width: "minmax(240px, 2fr)", sort: function (r) { return r.desc; }, cell: function (r) { return esc(r.desc); } },
        { id: "status", title: t("p0.rs.status"), width: "minmax(110px, .6fr)", sort: function (r) { return r.obsolete ? 1 : 0; }, custom: true, cell: pill },
        { id: "uses", title: t("p0.rs.uses"), width: "minmax(110px, .6fr)", align: "right", sort: function (r) { return r.uses; }, cell: function (r) { return r.uses; } },
        { id: "user", title: t("p0.rs.user"), width: "minmax(140px, 1fr)", hidden: true, sort: function (r) { return r.user; }, cell: function (r) { return esc(r.user); } },
        { id: "created", title: t("p0.rs.created"), width: "minmax(110px, .7fr)", hidden: true, sort: function (r) { return r.created; }, cell: function (r) { return U.d(r.created); } },
        { id: "updated", title: t("p0.rs.updated"), width: "minmax(110px, .7fr)", sort: function (r) { return r.updated; }, cell: function (r) { return U.d(r.updated); } },
        { id: "act", title: "", width: "minmax(190px, .9fr)", custom: true, cell: function (r) { return U.btn(t(r.obsolete ? "p0.rs.reactivate" : "p0.rs.markObs"), "btn-default", "", 'data-rs-obs="' + esc(r.code) + '"'); } }
      ] });
    I.apply(page);
  }

  load();
  var b = document.createElement("button"); b.type = "button"; b.className = "gff-proto-btn"; b.setAttribute("data-i18n", "proto.p0.reset");
  b.addEventListener("click", function () { sessionStorage.removeItem(KEY); location.reload(); }); SH.addProtoControl(b);
  document.addEventListener("DOMContentLoaded", function () { page = document.getElementById("gff-page"); draw(); I.onChange(function () { draw(); }); });
})();
