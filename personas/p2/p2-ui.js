/* ============================================================================
   P2 · shared UI pieces (flag pills, qty meter, modals, labels, tent switch)
   Markup follows Atlas / Mendix 11 DOM so each piece maps to a widget:
   .btn.mx-button · .mx-textbox / .form-group · .mx-dropdown · .widget-datagrid · pop-up page (.modal-dialog.mx-dialog)
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P2 = window.P2, SH = window.GFF_SHELL;
  var U = P2.ui = {};

  U.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var esc = U.esc;
  U.ic = function (n, filled) { return '<span class="' + (filled ? "mx-icon-filled" : "mx-icon-lined") + " mx-icon-" + n + '" aria-hidden="true"></span>'; };
  var ic = U.ic;
  U.$ = function (sel, root) { return (root || document).querySelector(sel); };
  U.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  U.n = function (v) { return I.fmtNumber(v); };
  U.d = function (v, time) { return I.fmtDate(v, time); };
  U.lang = function (o) { return I.lang === "en" ? (o.en || o.pt) : (o.pt || o.en); };
  U.btn = function (label, cls, icon, attrs) {
    return '<button type="button" class="btn mx-button ' + (cls || "btn-default") + '"' + (attrs ? " " + attrs : "") + ">" + (icon ? ic(icon) : "") + "<span>" + label + "</span></button>";
  };

  /* Current tent (P2 can be responsible for more than one) */
  U.tent = function () { return sessionStorage.getItem("gff.p2.tent") || P2.tents[0].code; };
  U.setTent = function (c) { sessionStorage.setItem("gff.p2.tent", c); };
  U.tentSelect = function () {
    var cur = U.tent();
    return '<label class="p2-tent-select"><span class="text-eyebrow">' + t("p2.tent") + "</span>" +
      '<select class="form-control" id="p2-tent">' + P2.tents.map(function (x) {
        return '<option value="' + x.code + '"' + (x.code === cur ? " selected" : "") + ">" + x.code + " · " + esc(x.name) + "</option>";
      }).join("") + "</select></label>";
  };
  U.bindTent = function (render) {
    var s = U.$("#p2-tent"); if (!s) return;
    s.addEventListener("change", function () { U.setTent(s.value); render(); });
  };

  /* Flag pill: shortage / excess / ok (min/max balance) */
  U.flag = function (f) {
    var m = { low: ["danger", "p2.flag.low"], over: ["warning", "p2.flag.over"], ok: ["success", "p2.flag.ok"] }[f];
    return '<span class="gff-status gff-status-' + m[0] + '">' + t(m[1]) + "</span>";
  };
  U.assetStatus = function (s) {
    var m = { avail: ["success", "p2.st.avail"], loan: ["info", "p2.st.loan"], maint: ["brand", "p2.st.maint"], deact: ["neutral", "p2.st.deact"] }[s];
    return '<span class="gff-status gff-status-' + m[0] + '">' + t(m[1]) + "</span>";
  };

  /* Min/max balance bar. Built to be reproduced 1:1 in Mendix with the Marketplace
     "HTML Element" widget + Atlas SCSS (no custom pluggable widget, no JS):
       scale ceiling = Max × 1.25, so the Max tick always sits at 80% (pure CSS) and
       an over-max balance still shows headroom.
       <div class="p2-meter p2-meter--{BalanceState}">          class   ← enum below | within | above
         <div class="p2-meter-track">
           <div class="p2-meter-fill" style="width:{BalancePct}%"></div>   ← min(100, Balance / (Max × 1.25) × 100)
           <div class="p2-meter-tick" style="left:{MinPct}%"></div>       ← Min / (Max × 1.25) × 100
           <div class="p2-meter-tick p2-meter-tick--max"></div>           ← fixed at 80% in SCSS
         </div>
       </div>
     BalancePct / MinPct are calculated attributes (or nanoflow-set) on the stock row entity. */
  U.meter = function (it) {
    var ceil = Math.max(it.max * 1.25, 1);
    var pct = function (v) { return Math.min(100, Math.round(v / ceil * 100)); };
    var state = { low: "below", ok: "within", over: "above" }[it.flag];
    return '<div class="p2-meter p2-meter--' + state + '" role="img" aria-label="' + it.ok + " / " + it.min + "–" + it.max + '">' +
      '<div class="p2-meter-track"><div class="p2-meter-fill" style="width:' + pct(it.ok) + '%"></div>' +
      '<div class="p2-meter-tick" style="left:' + pct(it.min) + '%"></div><div class="p2-meter-tick p2-meter-tick--max"></div></div></div>';
  };

  U.locs = function (it, max) {
    var seen = {}, out = [];
    it.places.forEach(function (p) { if (!seen[p.loc]) { seen[p.loc] = 1; out.push(p.loc); } });
    if (!out.length) return '<span class="text-muted">—</span>';
    var shown = out.slice(0, max || 2).map(function (a) {
      return '<span class="p2-addr' + (a === P2.NO_LOC ? " is-none" : "") + '">' + (a === P2.NO_LOC ? t("p2.noLoc") : a) + "</span>";
    }).join("");
    return shown + (out.length > (max || 2) ? '<span class="p2-addr-more">+' + (out.length - (max || 2)) + "</span>" : "");
  };

  /* --- Pop-up page (Mendix dialog) ---------------------------------------- */
  U.modal = function (o) {
    var under = document.createElement("div"); under.className = "mx-underlay";
    var dlg = document.createElement("div");
    dlg.className = "modal-dialog mx-dialog p2-modal" + (o.wide ? " p2-modal-wide" : "") + (o.danger ? " is-danger" : "");
    dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true");
    dlg.innerHTML = '<div class="modal-content"><div class="modal-header">' + (o.icon ? ic(o.icon, true) : "") +
      '<h4 class="modal-title">' + o.title + '</h4><button type="button" class="p2-modal-x btn mx-button btn-default" aria-label="' + t("action.cancel") + '">' + ic("close") + "</button></div>" +
      '<div class="modal-body">' + o.body + '</div><div class="modal-footer"></div></div>';
    var foot = U.$(".modal-footer", dlg);
    function close() { under.remove(); dlg.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    (o.buttons || []).forEach(function (b) {
      var x = document.createElement("button"); x.type = "button"; x.className = "btn mx-button " + (b.cls || "btn-default");
      x.innerHTML = (b.icon ? ic(b.icon) : "") + "<span>" + b.label + "</span>";
      x.addEventListener("click", function () { if (b.onClick && b.onClick(dlg) === false) return; close(); });
      foot.appendChild(x);
    });
    U.$(".p2-modal-x", dlg).addEventListener("click", close);
    document.body.appendChild(under); document.body.appendChild(dlg);
    under.addEventListener("click", close); document.addEventListener("keydown", onKey);
    I.apply(dlg);
    if (o.onOpen) o.onOpen(dlg);
    return { close: close, el: dlg };
  };

  /* --- Cascading location picker: cabinet → shelf ------------------------ */
  U.locPicker = function (tent, idp, selected) {
    var cabs = P2.cabinets(tent), cur = selected ? selected.split("-")[0] : "";
    var cabOpts = '<option value="">' + t("p2.pick") + "</option>" + cabs.map(function (c) {
      return '<option value="' + c.id + '"' + (c.id === cur ? " selected" : "") + ">" + c.id + " · " + esc(U.lang(c)) + "</option>";
    }).join("") + '<option value="' + P2.NO_LOC + '"' + (selected === P2.NO_LOC ? " selected" : "") + ">" + t("p2.noLoc") + "</option>";
    return '<div class="p2-row2"><div class="mx-dropdown form-group no-columns"><label class="control-label" for="' + idp + '-cab">' + t("p2.cabinet") + "</label>" +
      '<select class="form-control" id="' + idp + '-cab">' + cabOpts + "</select></div>" +
      '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="' + idp + '-shelf">' + t("p2.shelf") + "</label>" +
      '<select class="form-control" id="' + idp + '-shelf"></select></div></div>';
  };
  U.bindLocPicker = function (root, tent, idp, selected, onChange) {
    var cab = U.$("#" + idp + "-cab", root), shelf = U.$("#" + idp + "-shelf", root);
    function fill(keep) {
      var c = P2.cabinet(cab.value, tent);
      if (cab.value === P2.NO_LOC) { shelf.innerHTML = '<option value="">—</option>'; shelf.disabled = true; }
      else if (!c) { shelf.innerHTML = '<option value="">—</option>'; shelf.disabled = true; }
      else {
        shelf.disabled = false;
        shelf.innerHTML = P2.shelvesOf(c).map(function (s) {
          return '<option value="' + s + '"' + (keep === s ? " selected" : "") + ">" + s + " · " + esc(P2.locInfo(tent, c.id + "-" + s).desc) + "</option>";
        }).join("");
      }
      if (onChange) onChange(U.locValue(root, idp));
    }
    cab.addEventListener("change", function () { fill(); });
    shelf.addEventListener("change", function () { if (onChange) onChange(U.locValue(root, idp)); });
    fill(selected && selected.indexOf("-") > 0 ? selected.split("-")[1] : "");
  };
  U.locValue = function (root, idp) {
    var c = U.$("#" + idp + "-cab", root).value, s = U.$("#" + idp + "-shelf", root).value;
    if (c === P2.NO_LOC) return P2.NO_LOC;
    return c && s ? c + "-" + s : "";
  };

  /* --- Move stock inside the tent (reorganise storage) ------------------- */
  U.moveModal = function (it, from, done) {
    var have = it.places.filter(function (p) { return p.loc === from; }).reduce(function (s, p) { return s + p.qty; }, 0) || 1;
    U.modal({
      icon: "swap", title: t("p2.move.title"),
      body: '<p class="p2-modal-lead"><span class="gff-code">' + it.cemb + "</span> · " + esc(it.desc) + "<br>" +
        '<span class="text-muted">' + t("p2.move.from") + ' <span class="p2-addr">' + (from === P2.NO_LOC ? t("p2.noLoc") : from) + "</span></span></p>" +
        U.locPicker(it.tent, "mv", "") +
        '<div class="mx-textbox form-group no-columns p2-narrow"><label class="control-label" for="mv-qty">' + t("p2.qty") + "</label>" +
        '<input class="form-control" id="mv-qty" type="number" min="1" value="' + have + '"><span class="p2-hint">' + t("p2.move.max", { n: have }) + "</span></div>",
      buttons: [{ label: t("action.cancel") }, { label: t("p2.move.confirm"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        var to = U.locValue(dlg, "mv"), q = Math.max(1, parseInt(U.$("#mv-qty", dlg).value, 10) || have);
        if (!to) to = P2.NO_LOC;
        q = Math.min(q, have);
        var slot = P2.freeSlot(it.tent, to);
        P2.takeFrom(it, from, q);
        P2.putAt(P2.item(it.cemb, it.tent), to, q, slot);
        P2.log("move", it.cemb, q, to);
        SH.toast("p2.toast.moved", { n: q, loc: to === P2.NO_LOC ? t("p2.noLoc") : to }, "success");
        if (done) done();
      } }],
      onOpen: function (dlg) { U.bindLocPicker(dlg, it.tent, "mv", ""); }
    });
  };

  /* --- Reallocate to another tent (L13) ------------------------------------ */
  U.transferModal = function (it, done) {
    var excess = Math.max(0, it.ok - it.max) || Math.min(it.ok, 1);
    var tents = P2.otherTents.concat(P2.tents.filter(function (x) { return x.code !== it.tent; }));
    U.modal({
      icon: "arrows-retweet", title: t("p2.transfer.title"),
      body: '<p class="p2-modal-lead"><span class="gff-code">' + it.cemb + "</span> · " + esc(it.desc) + "<br>" +
        '<span class="text-muted">' + t("p2.transfer.have", { ok: it.ok, max: it.max }) + "</span></p>" +
        '<div class="mx-dropdown form-group no-columns"><label class="control-label" for="tr-tent">' + t("p2.transfer.dest") + "</label>" +
        '<select class="form-control" id="tr-tent">' + tents.map(function (x) { return '<option value="' + x.code + '">' + x.code + " · " + esc(x.name) + "</option>"; }).join("") + "</select></div>" +
        '<div class="mx-textbox form-group no-columns p2-narrow"><label class="control-label" for="tr-qty">' + t("p2.qty") + "</label>" +
        '<input class="form-control" id="tr-qty" type="number" min="1" value="' + excess + '"></div>' +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="tr-note">' + t("p2.transfer.note") + "</label>" +
        '<input class="form-control" id="tr-note" type="text" placeholder="' + t("p2.optional") + '"></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("p2.transfer.confirm"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        var q = Math.max(1, parseInt(U.$("#tr-qty", dlg).value, 10) || 1), dest = U.$("#tr-tent", dlg).value, left = q;
        it.places.slice().sort(function (a, b) { return b.qty - a.qty; }).forEach(function (p) {
          if (left > 0) { var d = Math.min(p.qty, left); P2.takeFrom(P2.item(it.cemb, it.tent), p.loc, d); left -= d; }
        });
        P2.log("transfer", it.cemb, q, dest);
        SH.toast("p2.toast.transferred", { n: q, tent: dest }, "success");
        if (done) done();
      } }]
    });
  };

  /* --- Request new tools (shortage) ---------------------------------------- */
  U.requestModal = function (it, done) {
    var need = Math.max(1, Math.round((it.min + it.max) / 2) - it.ok);
    U.modal({
      icon: "shipment-box", title: t("p2.req.title"),
      body: '<p class="p2-modal-lead"><span class="gff-code">' + it.cemb + "</span> · " + esc(it.desc) + "<br>" +
        '<span class="text-muted">' + t("p2.req.have", { ok: it.ok, min: it.min }) + "</span></p>" +
        '<div class="mx-textbox form-group no-columns p2-narrow"><label class="control-label" for="rq-qty">' + t("p2.req.qty") + "</label>" +
        '<input class="form-control" id="rq-qty" type="number" min="1" value="' + need + '"><span class="p2-hint">' + t("p2.req.hint", { n: Math.round((it.min + it.max) / 2) }) + "</span></div>" +
        '<div class="mx-textbox form-group no-columns"><label class="control-label" for="rq-note">' + t("p2.transfer.note") + "</label>" +
        '<input class="form-control" id="rq-note" type="text" placeholder="' + t("p2.optional") + '"></div>',
      buttons: [{ label: t("action.cancel") }, { label: t("p2.req.confirm"), cls: "btn-primary", icon: "checkmark", onClick: function (dlg) {
        P2.markRequested(it); SH.toast("p2.toast.requested", { cemb: it.cemb }, "success"); if (done) done();
      } }]
    });
  };

  /* --- Labels (L14 tool / kit · L18 location) ------------------------------ */
  /* Layout follows the RFP "Modelo etiqueta pretendida" (CDU-D03, Figure 12, p.56): monochrome,
     thermal-printer friendly, no logo or colour.
       line 1: description · line 2: PN (left) + CEMB (right)
       line 3: Mín. (left) · barcode (centre) · Máx. (right) · under the barcode: location code, large.
     Guess to confirm: the barcode and the big number encode the stock location code
     (the RFP sample shows "0923"; our location code is 6 digits). */
  U.toolLabel = function (it, loc, asset) {
    var addr = loc || (it.places[0] && it.places[0].loc) || P2.NO_LOC;
    var li = P2.locInfo(it.tent, addr);
    var code = addr === P2.NO_LOC ? "000000" : li.code;
    return '<div class="p2-label p2-label-tool">' +
      '<div class="p2-label-desc">' + (esc(it.desc) || "&nbsp;") + "</div>" +
      '<div class="p2-label-ids"><span class="p2-label-pn">' + esc(it.pn || "—") + '</span><span class="p2-label-cemb">' + esc(it.cemb) + (asset && asset !== "—" ? " · " + esc(asset) : "") + "</span></div>" +
      '<div class="p2-label-code-row"><span class="p2-label-lim">' + t("p2.label.min") + (it.min == null || it.min === "" ? "—" : it.min) + '</span><span class="p2-label-bar">' + P2.barcode(code, 30) + "</span>" +
      '<span class="p2-label-lim">' + t("p2.label.max") + (it.max == null || it.max === "" ? "—" : it.max) + "</span></div>" +
      '<div class="p2-label-num">' + code + "</div></div>";
  };
  /* Location label: same layout as Figure 11 (p.56), with the shelf in place of the tool. */
  U.locLabel = function (tent, addr) {
    var li = P2.locInfo(tent, addr);
    var cab = li.cab ? P2.cabinet(li.cab, tent) : null;
    return '<div class="p2-label p2-label-loc">' +
      '<div class="p2-label-desc">' + esc(li.desc || (cab ? U.lang(cab) : "")) + "</div>" +
      '<div class="p2-label-ids"><span class="p2-label-pn">' + (addr === P2.NO_LOC ? t("p2.noLoc") : esc(addr)) + '</span><span class="p2-label-cemb">' + esc(tent) + "</span></div>" +
      '<div class="p2-label-code-row"><span class="p2-label-lim"></span><span class="p2-label-bar">' + P2.barcode(li.code, 30) + '</span><span class="p2-label-lim"></span></div>' +
      '<div class="p2-label-num">' + li.code + "</div></div>";
  };
  U.printModal = function (html, count) {
    U.modal({
      wide: true, icon: "print", title: t("p2.print.title"),
      body: '<div class="p2-label-sheet">' + html + '</div><p class="p2-hint">' + t("p2.print.hint", { n: count || 1 }) + "</p>",
      buttons: [{ label: t("action.cancel") }, { label: t("p2.print.send"), cls: "btn-primary", icon: "print", onClick: function () { SH.toast("p2.toast.printed", { n: count || 1 }, "success"); } }]
    });
  };

  /* --- Page chrome --------------------------------------------------------- */
  U.header = function (eyebrow, title, actions, sub) {
    return '<div class="gff-page-header"><div><span class="text-eyebrow">' + eyebrow + '</span><h1 class="mx-title">' + title + "</h1>" +
      (sub ? '<div class="gff-page-header-context">' + sub + "</div>" : "") + '</div><div class="gff-page-header-actions">' + (actions || "") + "</div></div>";
  };
  U.legend = function () {
    return '<div class="p2-legend">' + [["ok", "p2.flag.ok"], ["low", "p2.flag.low"], ["over", "p2.flag.over"]].map(function (x) {
      return '<span class="p2-legend-i p2-lg-' + x[0] + '"><i></i>' + t(x[1]) + "</span>";
    }).join("") + "</div>";
  };

  /* Prototype-bar controls */
  U.protoReset = function () {
    var b = document.createElement("button"); b.type = "button"; b.className = "gff-proto-btn"; b.setAttribute("data-i18n", "proto.p2.reset");
    b.addEventListener("click", function () { P2.reset(); location.reload(); });
    SH.addProtoControl(b);
  };
})();
