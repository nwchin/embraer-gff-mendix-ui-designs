/* ============================================================================
   P6 · Produção · FOE Tent kiosk — page logic
   ----------------------------------------------------------------------------
   One controller per page (<body data-page="…">):
     login        index.html          Badge scan or Embraer account (Azure AD)
     list         requests.html       Open/closed · mine/whole tent · multi-select
     detail       request.html?no=    Request data, kit composition, history
     return       return.html?nos=    RFID/manual check-in → done or FOE stop
     transfer     transfer.html?nos=  Change owner (badge scan or search)
     new          new-request.html    New loan request (L07a): SAP doc lookup, operation, kits
   Markup uses Atlas widget DOM + classes from widgets/_gff-kiosk.scss.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, S = window.GFF_SHELL, P6 = window.P6;
  var t = function (k, v) { return I.t(k, v); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var ic = function (name, filled) { return '<span class="' + (filled ? "mx-icon-filled" : "mx-icon-lined") + " mx-icon-" + name + '" aria-hidden="true"></span>'; };
  var params = new URLSearchParams(window.location.search);
  // Scripts run in <head>, before <body> exists, so the page comes from the file name
  var file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  // Coordinator mode: the same screens served from personas/p2/ (P2, and P1 acting as P2). A desk operator coordinates the
  // tent's requests centrally instead of a self-managed kiosk: no sign-in, every request of the tent, return/transfer on behalf of the employee.
  var COORD = window.location.pathname.indexOf("/personas/p2/") >= 0;
  var page = { "index.html": "login", "requests.html": "list", "request.html": "detail", "return.html": "return", "transfer.html": "transfer", "new-request.html": "new" }[file] || "login";

  function initials(name) { return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (s) { return s[0]; }).join("").toUpperCase(); }
  function fmt(iso, withTime) { return I.fmtDate(iso, withTime !== false); }
  function timeOnly(iso) { return new Intl.DateTimeFormat(I.lang === "en" ? "en-US" : "pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso)); }
  function kitName(code) { var k = P6.kits[code]; return k ? (I.lang === "en" ? k.descEn : k.desc) : code; }
  function me() { return P6.state.user; }
  function go(href) { window.location.href = href; }
  function statusBadge(st) { return '<span class="gff-status gff-status-' + P6.statusTone[st] + '">' + t("loan.status." + st) + "</span>"; }
  function itemBadge(st) { var tone = st === "D" ? "success" : st === "F" ? "danger" : "info"; return '<span class="gff-status gff-status-' + tone + '">' + st + " · " + t("item.status." + st) + "</span>"; }
  function overdueText(r) {
    var ms = Date.now() - new Date(r.dueAt).getTime();
    if (ms <= 0) return null;
    var h = Math.floor(ms / 3600e3);
    return h >= 24 ? t("list.overdueDays", { n: Math.floor(h / 24) }) : t("list.overdueHours", { n: Math.max(1, h) });
  }
  function kitSummary(r) {
    var codes = P6.kitCodes(r);
    var looseN = r.items.filter(function (i) { return !i.kit; }).length;
    var parts = codes.map(function (c) { return t("f.kit") + " " + c + " · " + kitName(c); });
    if (looseN) parts.push("+" + looseN + " " + t("detail.looseTools").toLowerCase());
    return parts.join(" · ");
  }

  // --- Mendix-style pop-up page -------------------------------------------
  function modal(opts) {
    var under = document.createElement("div"); under.className = "mx-underlay";
    var dlg = document.createElement("div");
    dlg.className = "modal-dialog mx-dialog" + (opts.danger ? " is-danger" : "");
    dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true"); dlg.setAttribute("aria-labelledby", "gff-modal-title");
    dlg.innerHTML = '<div class="modal-content">' +
      '<div class="modal-header">' + (opts.icon ? ic(opts.icon, true) : "") + '<h4 class="modal-title" id="gff-modal-title">' + opts.title + "</h4></div>" +
      '<div class="modal-body">' + opts.body + "</div>" +
      '<div class="modal-footer"></div></div>';
    var foot = $(".modal-footer", dlg);
    function close() { under.remove(); dlg.remove(); document.removeEventListener("keydown", onKey); if (opts.returnFocus) opts.returnFocus.focus(); }
    function onKey(e) { if (e.key === "Escape") close(); }
    (opts.buttons || []).forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn mx-button " + (b.cls || "btn-default");
      btn.innerHTML = (b.icon ? ic(b.icon) + " " : "") + "<span>" + b.label + "</span>";
      btn.addEventListener("click", function () { close(); if (b.onClick) b.onClick(); });
      foot.appendChild(btn);
    });
    document.body.appendChild(under); document.body.appendChild(dlg);
    under.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    var first = $(".modal-footer .btn", dlg); if (first) first.focus();
    return { close: close };
  }

  // --- Session (shared kiosk) --------------------------------------------
  function sessionTimer() {
    var cfg = window.GFF_PERSONA("p6").kiosk;
    var left = cfg.idleSeconds, banner = null;
    var chip = document.createElement("span");
    chip.className = "gff-session";
    var right = $(".gff-topbar-right");
    if (right) right.insertBefore(chip, right.firstChild);
    function paint() {
      var m = Math.floor(left / 60), s = String(left % 60).padStart(2, "0");
      chip.innerHTML = ic("time-clock") + '<span class="sr-only">' + t("kiosk.session") + " </span>" + m + ":" + s;
      chip.classList.toggle("is-ending", left <= 15);
      if (P6.state.autoLogout && left <= 15) {
        if (!banner) { banner = document.createElement("div"); banner.className = "gff-session-banner"; banner.setAttribute("role", "alert"); document.body.appendChild(banner); }
        banner.textContent = t("kiosk.sessionEnding", { s: left });
      } else if (banner) { banner.remove(); banner = null; }
    }
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
      document.addEventListener(ev, function () { left = cfg.idleSeconds; paint(); }, { passive: true });
    });
    setInterval(function () {
      left = Math.max(0, left - 1); paint();
      if (left === 0 && P6.state.autoLogout) { P6.logout(); go("index.html"); }
    }, 1000);
    I.onChange(paint); paint();
  }

  // --- Prototype-only controls ---------------------------------------------
  function protoBtn(label, onClick) {
    var b = document.createElement("button"); b.type = "button"; b.className = "gff-proto-btn";
    b.setAttribute("data-i18n", label); b.addEventListener("click", onClick); return b;
  }
  function protoBadgeSelect(includeUnknown, exclude) {
    var wrap = document.createElement("label"); wrap.className = "gff-proto-check";
    var span = document.createElement("span"); span.setAttribute("data-i18n", "proto.p6.badgeAs");
    var sel = document.createElement("select"); sel.className = "gff-proto-select"; sel.id = "gff-proto-badge";
    P6.operators.forEach(function (o) {
      if (exclude && o.badge === exclude) return;
      var opt = document.createElement("option"); opt.value = o.badge; opt.textContent = o.badge + " · " + o.name; sel.appendChild(opt);
    });
    if (includeUnknown) { var u = document.createElement("option"); u.value = "000000"; u.textContent = "000000 · ?"; sel.appendChild(u); }
    wrap.appendChild(span); wrap.appendChild(sel);
    return wrap;
  }
  function addCommonProto() {
    var auto = document.createElement("label"); auto.className = "gff-proto-check";
    auto.innerHTML = '<input type="checkbox" id="gff-proto-auto"' + (P6.state.autoLogout ? " checked" : "") + '> <span data-i18n="proto.p6.autoLogout"></span>';
    auto.querySelector("input").addEventListener("change", function (e) { P6.state.autoLogout = e.target.checked; P6.save(); });
    S.addProtoControl(auto);
    S.addProtoControl(protoBtn("proto.p6.reset", function () { P6.reset(); window.location.reload(); }));
  }

  // --- Guard: every page but login needs a signed-in operator -------------
  if (!COORD && page !== "login" && !me()) { go("index.html"); return; }

  // ==========================================================================
  // LOGIN
  // ==========================================================================
  if (page === "login") {
    P6.logout();
    var loginStep = 1, pendingBadge = null, pendingOp = null;

    S.addProtoControl(protoBadgeSelect(true));
    S.addProtoControl(protoBtn("proto.p6.scan", function () { if (loginStep === 2) tapBadge(); }));
    S.addProtoControl(protoBtn("proto.p6.reset", function () { P6.reset(); window.location.reload(); }));

    function tapBadge() {
      var zone = $("#gff-badge-zone");
      if (!zone || !pendingBadge) return;
      zone.classList.add("is-reading");
      $(".gff-scan-title", zone).textContent = t("login.step2.reading");
      setTimeout(function () { P6.login(pendingBadge); go("requests.html"); }, 700);
    }

    function renderLogin() { if (loginStep === 1) renderStep1(); else renderStep2(); }

    function renderStep1(errorKey) {
      var protoSel = $("#gff-proto-badge");
      var protoVal = protoSel && protoSel.value !== "000000" ? protoSel.value : "";
      $("#gff-page").innerHTML =
        '<div class="gff-login">' +
          '<div class="gff-login-head">' +
            '<span class="text-eyebrow">' + esc(t("app.fullName")) + '</span>' +
            '<h1 class="mx-title">' + t("login.title") + '</h1>' +
            '<p class="gff-page-header-context">' + t("login.subtitle") + '</p>' +
          '</div>' +
          (errorKey ? '<div class="alert alert-danger" role="alert">' + t(errorKey) + '</div>' : '') +
          '<div class="gff-card gff-login-step-form">' +
            '<div class="gff-empty-icon" aria-hidden="true">' + ic("user-neutral-shield") + '</div>' +
            '<h2 class="h5">' + t("login.step1.title") + '</h2>' +
            '<p>' + t("login.step1.hint") + '</p>' +
            '<div class="form-group no-columns">' +
              '<label class="control-label" for="gff-badge-input">' + t("login.step1.label") + '</label>' +
              '<input class="form-control gff-code gff-badge-input" id="gff-badge-input" type="text" maxlength="10" autocomplete="off" placeholder="' + esc(t("login.step1.placeholder")) + '"' + (protoVal ? ' value="' + esc(protoVal) + '"' : '') + '>' +
            '</div>' +
            '<button type="button" class="btn mx-button btn-primary" id="gff-badge-submit">' + ic("arrow-right") + ' <span>' + t("login.step1.button") + '</span></button>' +
            '<p id="gff-step1-status" role="status" class="gff-login-redirect" hidden></p>' +
          '</div>' +
          '<p class="gff-login-help">' + ic("info-circle") + ' ' + t("login.help") + '</p>' +
        '</div>';
      var input = $("#gff-badge-input"), submitBtn = $("#gff-badge-submit");
      input.focus();
      function attemptVerify() {
        var badge = input.value.trim();
        if (!badge) { renderStep1("login.step1.invalid"); return; }
        var statusEl = $("#gff-step1-status");
        statusEl.textContent = t("login.step1.validating"); statusEl.hidden = false;
        submitBtn.disabled = true; input.disabled = true;
        setTimeout(function () {
          // Prototype: any badge gets in; 000000 (prototype bar "Crachá de … ?") shows the not-found state
          if (badge === "000000") { renderStep1("login.step1.notFound"); return; }
          var op = P6.addGuest(badge);
          loginStep = 2; pendingBadge = badge; pendingOp = op; renderStep2();
        }, 900);
      }
      submitBtn.addEventListener("click", attemptVerify);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); attemptVerify(); } });
    }

    function renderStep2() {
      var firstName = pendingOp ? pendingOp.name.split(/\s+/)[0] : "";
      $("#gff-page").innerHTML =
        '<div class="gff-login">' +
          '<div class="gff-login-head">' +
            '<span class="text-eyebrow">' + esc(t("app.fullName")) + '</span>' +
            '<p class="gff-login-step2-welcome">' + t("login.step2.welcome", { name: esc(firstName) }) + '</p>' +
            '<p class="gff-page-header-context">' + t("login.step2.instruction") + '</p>' +
          '</div>' +
          '<div class="gff-card gff-login-step-form">' +
            '<div class="gff-scan" id="gff-badge-zone" role="button" tabindex="0" aria-describedby="gff-badge-hint">' +
              '<div class="gff-scan-icon">' + ic("data-transfer") + '</div>' +
              '<p class="gff-scan-title">' + t("login.step2.title") + '</p>' +
              '<p class="gff-scan-hint" id="gff-badge-hint">' + t("login.step2.hint") + '</p>' +
            '</div>' +
            '<button type="button" class="btn mx-button btn-link gff-login-step2-back" id="gff-step2-back">' + ic("arrow-left") + ' <span>' + t("login.step2.back") + '</span></button>' +
          '</div>' +
          '<p class="gff-login-help">' + ic("info-circle") + ' ' + t("login.help") + '</p>' +
        '</div>';
      var zone = $("#gff-badge-zone");
      zone.addEventListener("click", tapBadge);
      zone.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tapBadge(); } });
      $("#gff-step2-back").addEventListener("click", function () {
        loginStep = 1; pendingBadge = null; pendingOp = null; renderStep1();
      });
    }

    document.addEventListener("DOMContentLoaded", function () { renderStep1(); I.onChange(renderLogin); });
    return;
  }

  // Every signed-in page
  if (COORD) S.addProtoControl(protoBtn("proto.p6.reset", function () { P6.reset(); window.location.reload(); }));
  else addCommonProto();
  document.addEventListener("DOMContentLoaded", function () {
    if (!COORD) sessionTimer();
    var msg = P6.flash();
    if (msg) setTimeout(function () { S.toast(msg.key, msg.vars, msg.tone || "success"); }, 250);
  });

  // ==========================================================================
  // LIST
  // ==========================================================================
  if (page === "list") {
    var ui = COORD ? (P6.state.coord || (P6.state.coord = { status: "open", owner: "all" })) : (P6.state.ui || (P6.state.ui = { status: "open", owner: "mine" }));
    var selected = {};
    var query = ui.q || "";

    function rows() {
      return P6.state.requests.filter(function (r) {
        var open = P6.isOpen(r);
        if (ui.status === "open" ? !open : open) return false;
        if (ui.owner === "mine" && r.owner !== me()) return false;
        var q = query.trim().toLowerCase();
        if (q) { var o = P6.op(r.owner) || {}; if ((r.no + " " + r.docNo + " " + r.owner + " " + (o.name || "")).toLowerCase().indexOf(q) < 0) return false; }
        return true;
      }).sort(function (a, b) {
        // mine first, then problems first, then newest
        var rank = { foe: 0, overdue: 1, partial: 2, open: 3, closed: 4 };
        if (!COORD && (a.owner === me()) !== (b.owner === me())) return a.owner === me() ? -1 : 1;
        if (rank[P6.status(a)] !== rank[P6.status(b)]) return rank[P6.status(a)] - rank[P6.status(b)];
        return new Date(b.loanAt) - new Date(a.loanAt);
      });
    }
    // Any open request with items still out can be ticked: mine to return, a peer's to take over (pull model)
    function selectable(r) { return P6.isOpen(r) && P6.counts(r).out > 0; }
    function isMine(no) { if (COORD) return true; var r = P6.find(no); return !!r && r.owner === me(); }
    // the group the "select all" box acts on: my own when filtered to Mine, colleagues' on Whole tent
    function inGroup(r) { return COORD || (ui.owner === "mine" ? r.owner === me() : r.owner !== me()); }
    function selNos() { return Object.keys(selected).filter(function (k) { return selected[k]; }); }
    function count(status, owner) {
      return P6.state.requests.filter(function (r) {
        return (status === "open" ? P6.isOpen(r) : !P6.isOpen(r)) && (owner === "all" || r.owner === me());
      }).length;
    }
    function seg(name, value, current, labelKey, n) {
      var id = "seg-" + name + "-" + value;
      return '<div class="radio"><input type="radio" name="' + name + '" id="' + id + '" value="' + value + '"' + (current === value ? " checked" : "") + ">" +
        '<label for="' + id + '">' + t(labelKey) + (n !== undefined ? ' <span class="gff-seg-count">' + n + "</span>" : "") + "</label></div>";
    }

    function rowHtml(r) {
      var st = P6.status(r), c = P6.counts(r), o = P6.op(r.owner) || { name: r.owner, area: "" };
      var mine = COORD || r.owner === me(), can = selectable(r);
      var tone = st === "foe" ? "tone-danger" : st === "overdue" ? "tone-warning" : st === "closed" ? "tone-neutral" : "";
      var od = overdueText(r);
      var due = st === "closed" ? t("list.closedAt", { t: fmt(r.closedAt) }) : od || t("list.dueIn", { t: fmt(r.dueAt) });
      var check = can
        ? '<label class="gff-check" onclick="event.stopPropagation()"><input type="checkbox" data-no="' + r.no + '"' + (selected[r.no] ? " checked" : "") +
          ' aria-label="' + esc(t("list.select", { no: r.no })) + '"></label>'
        : '<span class="gff-check" aria-hidden="true"></span>';
      var pct = Math.round(100 * c.returned / c.total);
      return '<li class="mx-listview-item ' + tone + (mine ? "" : " is-other") + (selected[r.no] ? " is-selected" : "") + '" data-open="' + r.no + '" tabindex="0" role="link" aria-label="' + esc(t("list.open", { no: r.no })) + '">' +
        check +
        '<div><span class="gff-cell-main gff-code">' + r.no + '</span><span class="gff-cell-sub">' + esc(kitSummary(r)) + "</span></div>" +
        '<div><span class="gff-cell-label">' + t("f.owner") + '</span><span class="gff-cell-main">' + esc(o.name) + (mine && !COORD ? '<span class="gff-you">' + t("list.you") + "</span>" : "") + '</span><span class="gff-cell-sub"><span class="gff-code">' + r.owner + "</span> · " + esc(o.area) + "</span></div>" +
        '<div class="gff-col-hide-md"><span class="gff-cell-label">' + t("f.document") + '</span><span class="gff-cell-main"><span class="gff-code">' + esc(r.docType) + " " + esc(r.docNo) + '</span></span><span class="gff-cell-sub">' + t("type." + r.type) + "</span></div>" +
        '<div class="gff-col-hide-md"><span class="gff-cell-label">' + t("f.loanDate") + '</span><span class="gff-cell-main">' + fmt(r.loanAt) + '</span><span class="gff-cell-sub' + (od && st !== "closed" ? " text-danger" : "") + '">' + due + "</span></div>" +
        '<div><div class="gff-ratio' + (c.missing ? " has-missing" : "") + '"><span class="gff-cell-label">' + t("f.returned") + '</span><span class="gff-ratio-text">' + c.returned + "/" + c.total + "</span>" +
          '<div class="progress" aria-hidden="true"><div class="progress-bar" style="width:' + pct + '%"></div></div></div>' +
          '<div style="margin-top:8px">' + statusBadge(st) + "</div></div>" +
        '<span class="gff-chevron">' + ic("chevron-right") + "</span>" +
      "</li>";
    }

    function render() {
      var u = COORD ? null : P6.op(me()), list = rows(), block = COORD ? null : P6.userBlock(me());
      var n = selNos().length;
      var mineSelectable = list.filter(selectable).filter(inGroup);
      var allSel = mineSelectable.length && mineSelectable.every(function (r) { return selected[r.no]; });
      var nMine = selNos().filter(isMine).length, nPeer = n - nMine;
      var emptyMine = !list.length && ui.status === "open" && ui.owner === "mine";

      var html =
        '<div class="gff-page-header"><div><span class="text-eyebrow">' + (COORD ? "CDU-L07 · L08 · D08–D11" : t("list.title")) + "</span>" +
        '<h1 class="mx-title">' + (COORD ? t("co.title") : t("list.greeting", { name: esc(u.name.split(" ")[0]) })) + "</h1>" +
        '<p class="gff-page-header-context">' + (COORD ? t("co.subtitle") : t("list.subtitle")) + "</p></div></div>" +
        (block ? '<div class="alert alert-' + (block === "foe" ? "danger" : "warning") + '" role="alert">' + ic("alert-triangle", true) + " " + t("block." + block) + "</div>" : "") +
        '<div class="gff-action-bar"' + (emptyMine ? " hidden" : "") + ">" +
          '<button type="button" class="btn mx-button btn-primary gff-btn-tile" id="act-new"' + (block ? ' aria-disabled="true"' : "") + ">" + ic("add-circle") + "<span>" + t("act.new") + "</span></button>" +
          '<button type="button" class="btn mx-button btn-default gff-btn-tile" id="act-transfer"' + (COORD ? (n ? "" : " disabled") : (nPeer && !nMine ? "" : " disabled")) + ">" + ic("user-neutral-sync") + "<span>" + t(COORD ? "co.changeOwner" : "act.claim") + "</span>" + (COORD ? (n ? '<span class="gff-btn-count">' + n + "</span>" : "") : (nPeer ? '<span class="gff-btn-count">' + nPeer + "</span>" : "")) + "</button>" +
          '<button type="button" class="btn mx-button btn-default gff-btn-tile" id="act-return"' + (nMine && !nPeer ? "" : " disabled") + ">" + ic("download-bottom") + "<span>" + t("act.return") + "</span>" + (nMine ? '<span class="gff-btn-count">' + nMine + "</span>" : "") + "</button>" +
        "</div>" +
        '<div class="gff-list-toolbar">' +
          '<div class="form-group no-columns gff-list-search"><label class="sr-only" for="l-q">' + t("list.search") + "</label>" +
            '<span class="gff-list-search-icon" aria-hidden="true">' + ic("search") + "</span>" +
            '<input class="form-control" id="l-q" type="search" autocomplete="off" value="' + esc(query) + '" placeholder="' + esc(t(COORD ? "co.searchPh" : "list.searchPh")) + '"></div>' +
          '<div class="mx-radiobuttons gff-segmented" role="group" aria-label="' + esc(t("list.filter.status")) + '"><div class="mx-radiogroup" role="radiogroup">' +
            seg("status", "open", ui.status, "list.filter.open", count("open", ui.owner)) + seg("status", "closed", ui.status, "list.filter.closed", count("closed", ui.owner)) + "</div></div>" +
          (COORD ? "" : '<div class="mx-radiobuttons gff-segmented" role="group" aria-label="' + esc(t("list.filter.owner")) + '"><div class="mx-radiogroup" role="radiogroup">' +
            seg("owner", "mine", ui.owner, "list.filter.mine") + seg("owner", "all", ui.owner, "list.filter.all") + "</div></div>") +
          '<div class="gff-list-select">' +
            (mineSelectable.length ? '<label class="gff-check-label"><span class="gff-check"><input type="checkbox" id="sel-all"' + (allSel ? " checked" : "") + "></span>" + t(COORD ? "co.selectAll" : ui.owner === "mine" ? "list.selectAll" : "list.selectAllPeers") + "</label>" : "") +
            (n ? '<span class="gff-sel-count" role="status">' + t("list.selected", { n: n }) + '</span><button type="button" class="btn mx-button btn-link" id="sel-clear">' + t("list.clearSelection") + "</button>" : "") +
          "</div>" +
        "</div>";

      if (emptyMine) {
        html += '<div class="gff-empty">' +
          '<div class="gff-empty-icon">' + ic("shipment-box") + "</div>" +
          '<h2 class="h4">' + t("empty.title") + "</h2><p>" + t("empty.body") + "</p>" +
          '<button type="button" class="btn mx-button btn-primary gff-btn-hero" id="empty-new"' + (block ? ' aria-disabled="true"' : "") + ">" + ic("add-circle") + " <span>" + t("empty.cta") + "</span></button>" +
          '<button type="button" class="btn mx-button btn-link" id="empty-all">' + t("empty.seeAll") + "</button>" +
        "</div>";
      } else if (!list.length) {
        html += '<div class="gff-empty"><p>' + t("empty.none") + "</p></div>";
      } else {
        html += '<div class="mx-listview gff-req-list"><ul>' + list.map(rowHtml).join("") + "</ul></div>";
      }
      $("#gff-page").innerHTML = html;
      wire();
    }

    function startNew() {
      var block = P6.userBlock(me());
      if (block) { S.toast("block." + block, null, block === "foe" ? "danger" : "warning"); return; }
      go("new-request.html");
    }
    function wire() {
      var qi = $("#l-q");
      qi.addEventListener("input", function () {
        query = qi.value; ui.q = query; P6.save(); render();
        var again = $("#l-q"); again.focus(); again.setSelectionRange(query.length, query.length);
      });
      $$('input[name="status"]').forEach(function (r) { r.addEventListener("change", function () { ui.status = r.value; selected = {}; P6.save(); render(); }); });
      $$('input[name="owner"]').forEach(function (r) { r.addEventListener("change", function () { ui.owner = r.value; P6.save(); render(); }); });
      $$("input[data-no]").forEach(function (cb) {
        cb.addEventListener("change", function () {
          // a selection is either mine (→ Return) or colleagues' (→ Take over), never both
          if (cb.checked) Object.keys(selected).forEach(function (k) { if (isMine(k) !== isMine(cb.dataset.no)) delete selected[k]; });
          selected[cb.dataset.no] = cb.checked; render(); var again = $('input[data-no="' + cb.dataset.no + '"]'); if (again) again.focus(); });
      });
      $$("[data-open]").forEach(function (li) {
        var open = function () { go("request.html?no=" + li.dataset.open); };
        li.addEventListener("click", open);
        li.addEventListener("keydown", function (e) { if (e.key === "Enter") open(); });
      });
      var all = $("#sel-all");
      if (all) all.addEventListener("change", function () { selected = {}; if (all.checked) rows().filter(selectable).filter(inGroup).forEach(function (r) { selected[r.no] = true; }); render(); });
      var clr = $("#sel-clear"); if (clr) clr.addEventListener("click", function () { selected = {}; render(); });
      $("#act-new").addEventListener("click", startNew);
      var en = $("#empty-new"); if (en) en.addEventListener("click", startNew);
      var ea = $("#empty-all"); if (ea) ea.addEventListener("click", function () { ui.owner = "all"; P6.save(); render(); });
      $("#act-return").addEventListener("click", function () { go("return.html?nos=" + selNos().join(",")); });
      $("#act-transfer").addEventListener("click", function () { go("transfer.html?nos=" + selNos().join(",")); });
    }
    document.addEventListener("DOMContentLoaded", function () { render(); I.onChange(render); });
    return;
  }

  // ==========================================================================
  // DETAIL
  // ==========================================================================
  function compositionHtml(r, opts) {
    opts = opts || {};
    var groups = {}, order = [];
    r.items.forEach(function (i) { var k = i.kit || "_loose"; if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(i); });
    return order.map(function (k) {
      var list = groups[k];
      var d = list.filter(function (i) { return i.st === "D"; }).length;
      var head = k === "_loose"
        ? ic("wrench") + '<span class="gff-kit-title">' + t("detail.looseTools") + "</span>"
        : ic("shipment-box") + '<span class="gff-kit-title">' + t("f.kit") + ' <span class="gff-code">' + k + "</span> · " + esc(kitName(k)) + "</span>";
      return '<section class="gff-kit"><div class="gff-kit-head">' + head +
        '<span class="gff-kit-meta">' + t("detail.kitItems", { n: list.length }) + " · " + t("f.returned") + " " + d + "/" + list.length + "</span></div>" +
        '<div class="table-responsive"><table class="table gff-table"><thead><tr>' +
          "<th>" + t("f.toolNo") + "</th><th>" + t("f.embraerCode") + "</th><th>" + t("f.toolPn") + "</th><th>" + t("f.toolDesc") + '</th><th class="text-right">' + t("f.qty") + "</th><th>" + t("f.class") + "</th><th>" + t("f.status") + "</th>" +
        "</tr></thead><tbody>" +
        list.map(function (i) {
          return '<tr class="' + (i.st === "F" ? "gff-row-missing" : "") + '"><td class="gff-code">' + i.toolNo + '</td><td class="gff-code">' + i.embraerCode + '</td><td class="gff-code">' + esc(i.pn) + "</td><td>" + esc(i.desc) +
            '</td><td class="text-right">' + i.qty + "</td><td>" + i.cls + " · " + t("class." + i.cls) + "</td><td>" + itemBadge(i.st) + "</td></tr>";
        }).join("") + "</tbody></table></div></section>";
    }).join("");
  }
  function historyHtml(r) {
    return '<ul class="gff-history">' + r.history.slice().reverse().map(function (h) {
      var nm = function (b) { var o = P6.op(b); return o ? o.name : b; };
      var text = h.k === "created" ? t("hist.created", { name: nm(h.by) })
        : h.k === "transferred" ? t("hist.transferred", { from: nm(h.from), to: nm(h.to) })
        : h.k === "partial" ? t("hist.partial", { n: h.n })
        : h.k === "foe" ? t("hist.foe", { no: h.no, n: h.n })
        : t("hist.closed");
      var cls = h.k === "foe" ? "is-danger" : h.k === "closed" ? "is-success" : "";
      return '<li class="' + cls + '"><span class="gff-history-dot" aria-hidden="true"></span><div><div>' + esc(text) + (h.note ? ' <span class="text-detail">— ' + esc(h.note) + "</span>" : "") + '</div><div class="gff-history-time">' + fmt(h.at) + "</div></div></li>";
    }).join("") + "</ul>";
  }

  if (page === "detail") {
    function renderDetail() {
      var r = P6.find(params.get("no"));
      if (!r) { go("requests.html"); return; }
      var st = P6.status(r), c = P6.counts(r), o = P6.op(r.owner) || { name: r.owner, area: "", cr: "" };
      var mine = COORD || r.owner === me(), canAct = mine && P6.isOpen(r) && c.out > 0, canClaim = !mine && P6.isOpen(r) && c.out > 0;
      var od = st !== "closed" ? overdueText(r) : null;
      $("#gff-page").innerHTML =
        '<button type="button" class="btn mx-button btn-link gff-back" id="back">' + ic("arrow-left") + " <span>" + t("act.back") + "</span></button>" +
        '<div class="gff-page-header"><div><span class="text-eyebrow">' + t("f.requestNo") + "</span>" +
          '<h1 class="mx-title">' + t("detail.title", { no: '<span class="gff-code">' + r.no + "</span>" }) + " " + statusBadge(st) + "</h1>" +
          '<p class="gff-page-header-context">' + esc(kitSummary(r)) + "</p></div>" +
          (canAct ? '<div class="gff-page-header-actions">' +
            (COORD ? '<button type="button" class="btn mx-button btn-default" id="d-transfer">' + ic("user-neutral-sync") + " <span>" + t("co.changeOwner") + "</span></button>" : "") +
            '<button type="button" class="btn mx-button btn-primary" id="d-return">' + ic("download-bottom") + " <span>" + t("act.return") + "</span></button></div>" : "") +
          (canClaim ? '<div class="gff-page-header-actions">' +
            '<button type="button" class="btn mx-button btn-primary" id="d-transfer">' + ic("user-neutral-sync") + " <span>" + t("act.claim") + "</span></button></div>" : "") +
        "</div>" +
        (canClaim ? '<div class="alert alert-info" role="note">' + t("detail.claimHint", { name: esc(o.name) }) + "</div>" : "") +
        (r.foe && c.missing ? '<div class="alert alert-danger" role="alert">' + ic("alert-triangle", true) + " " + t("detail.foe", { no: r.foe, n: c.missing }) + "</div>" : "") +
        '<div class="gff-detail-grid">' +
          '<section class="gff-card"><h2 class="h6">' + t("detail.info") + '</h2><dl class="gff-dl">' +
            "<dt>" + t("f.owner") + "</dt><dd>" + esc(o.name) + (mine && !COORD ? '<span class="gff-you">' + t("list.you") + "</span>" : "") + ' · <span class="gff-code">' + r.owner + "</span></dd>" +
            "<dt>" + t("f.ownerArea") + "</dt><dd>" + esc(o.area) + "</dd>" +
            "<dt>" + t("f.tent") + '</dt><dd>' + tentHtml() + '</dd>' +
            "<dt>" + t("f.requestType") + "</dt><dd>" + t("type." + r.type) + "</dd>" +
            "<dt>" + t("f.document") + '</dt><dd><span class="gff-code">' + esc(r.docType) + " · " + esc(r.docNo) + "</span></dd>" +
            (r.operation
              ? "<dt>" + t("f.operation") + "</dt><dd>" + esc(r.operation) + "</dd>" +
                "<dt>" + t("f.revision") + "</dt><dd>" + esc(r.revision || "—") + "</dd>"
              : "<dt>" + t("f.activity") + "</dt><dd>" + esc(r.activity || "—") + "</dd>") +
            "<dt>" + t("f.loanDate") + "</dt><dd>" + fmt(r.loanAt) + "</dd>" +
            "<dt>" + t("f.dueDate") + "</dt><dd>" + fmt(r.dueAt) + (od ? ' <span class="text-danger">· ' + od + "</span>" : "") + "</dd>" +
            "<dt>" + t("f.returned") + '</dt><dd><span class="gff-code">' + c.returned + "/" + c.total + "</span></dd>" +
          "</dl></section>" +
          '<section class="gff-card"><h2 class="h6">' + t("detail.history") + "</h2>" + historyHtml(r) + "</section>" +
        "</div>" +
        '<h2 class="h5 gff-section-title">' + t("detail.composition") + '</h2><p class="gff-page-header-context" style="margin-top:-8px">' + t("detail.compositionHint") + "</p>" +
        compositionHtml(r);
      $("#back").addEventListener("click", function () { go("requests.html"); });
      if (canAct) {
        $("#d-return").addEventListener("click", function () { go("return.html?nos=" + r.no); });
      }
      if (COORD && canAct) $("#d-transfer").addEventListener("click", function () { go("transfer.html?nos=" + r.no); });
      if (canClaim) $("#d-transfer").addEventListener("click", function () { go("transfer.html?nos=" + r.no); });
    }
    document.addEventListener("DOMContentLoaded", function () { renderDetail(); I.onChange(renderDetail); });
    return;
  }

  // Requests from ?nos= that the signed-in operator can act on
  function actionable() {
    return (params.get("nos") || "").split(",").map(P6.find).filter(function (r) {
      return r && (COORD || r.owner === me()) && P6.isOpen(r) && P6.counts(r).out > 0;
    });
  }
  // Tent shown on the cards: the P6 kiosk is fixed to L210/1, a P2/P1 desk follows the tent chosen in the shell
  function tentHtml() {
    var x = COORD && window.GFF_TENT ? window.GFF_TENT.info(window.GFF_TENT.current()) : { code: "L210/1", name: "Tenda FOE – Hangar F55" };
    return '<span class="gff-code">' + esc(x.code) + "</span> · " + esc(x.name);
  }

  // ==========================================================================
  // RETURN
  // ==========================================================================
  if (page === "return") {
    var reqs = actionable();
    var checked = {};      // "<no>|<toolNo>" → { how, at }
    var result = null;
    var collapsed = {};    // "<no>|<group>" -> true when collapsed (default expanded)
    function pending() {
      var out = [];
      reqs.forEach(function (r) { r.items.forEach(function (i) { if (i.st === "E") out.push(r.no + "|" + i.toolNo); }); });
      return out;
    }
    function readNext() {
      var next = pending().filter(function (k) { return !checked[k]; })[0];
      if (!next) return;
      checked[next] = { how: "rfid", at: new Date().toISOString() };
      renderReturn(next);
    }
    S.addProtoControl(protoBtn("proto.p6.scan", function () { readNext(); }));

    function renderReturn(flashKey) {
      if (result) return renderResult();
      if (!reqs.length) {
        $("#gff-page").innerHTML = '<button type="button" class="btn mx-button btn-link gff-back" id="back">' + ic("arrow-left") + " <span>" + t("act.back") + '</span></button><div class="gff-empty"><p>' + t("ret.nothing") + "</p></div>";
        $("#back").addEventListener("click", function () { go("requests.html"); });
        return;
      }
      var all = pending(), done = all.filter(function (k) { return checked[k]; }).length;
      var html =
        '<button type="button" class="btn mx-button btn-link gff-back" id="back">' + ic("arrow-left") + " <span>" + t("act.back") + "</span></button>" +
        '<div class="gff-page-header"><div><span class="text-eyebrow">' + reqs.map(function (r) { return r.no; }).join(" · ") + "</span>" +
        '<h1 class="mx-title">' + t("ret.title") + '</h1><p class="gff-page-header-context">' + t(COORD ? "co.ret.subtitle" : "ret.subtitle") + "</p></div></div>" +
        '<div class="gff-return-top">' +
          '<div class="gff-scan is-compact" id="rfid" role="button" tabindex="0">' +
            '<div class="gff-scan-icon">' + ic("data-transfer") + '</div><div><p class="gff-scan-title">' + t("ret.reader") + '</p><p class="gff-scan-hint">' + t("ret.readerHint") + "</p></div></div>" +
          '<div class="gff-card gff-return-progress"><div class="gff-ratio' + "" + '"><span class="gff-ratio-text" role="status">' + t("ret.progress", { done: done, total: all.length }) + "</span>" +
            '<div class="progress" aria-hidden="true"><div class="progress-bar" style="width:' + Math.round(100 * done / all.length) + '%"></div></div></div>' +
            '<button type="button" class="btn mx-button btn-link" id="check-all">' + ic("checkmark-circle") + " <span>" + t("act.checkAll") + "</span></button></div>" +
        "</div>";
      reqs.forEach(function (r) {
        var groups = {}, order = [];
        r.items.forEach(function (i) { if (i.st !== "E") return; var k = i.kit || "_loose"; if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(i); });
        var already = r.items.length - r.items.filter(function (i) { return i.st === "E"; }).length;
        html += '<h2 class="h6 gff-section-title">' + t("detail.title", { no: '<span class="gff-code">' + r.no + "</span>" }) +
          ' <span class="text-detail" style="font-weight:400">· <span class="gff-code">' + esc(r.docType + " " + r.docNo) + "</span>" + (already ? " · " + t("hist.partial", { n: already }) : "") + "</span></h2>";
        order.forEach(function (k) {
          var head = k === "_loose" ? ic("wrench") + '<span class="gff-kit-title">' + t("detail.looseTools") + "</span>"
            : ic("shipment-box") + '<span class="gff-kit-title">' + t("f.kit") + ' <span class="gff-code">' + k + "</span> · " + esc(kitName(k)) + "</span>";
          var list = groups[k];
          var kd = list.filter(function (i) { return checked[r.no + "|" + i.toolNo]; }).length;
          var gk = r.no + "|" + k, open = !collapsed[gk], gid = "ret-acc-" + (r.no + "-" + k).replace(/[^\w-]/g, "_");
          html += '<section class="gff-kit gff-kit-acc widget-accordion-group ' + (open ? "widget-accordion-group-expanded" : "widget-accordion-group-collapsed") + '">' +
            '<header class="widget-accordion-group-header"><button type="button" class="gff-kit-head widget-accordion-group-header-button widget-accordion-group-header-button-clickable" data-acc="' + esc(gk) + '" aria-expanded="' + open + '" aria-controls="' + gid + '">' + head +
              '<span class="gff-kit-meta">' + kd + "/" + list.length + "</span>" +
              '<svg class="widget-accordion-group-header-button-icon" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 23.41L4.29004 11.71L5.71004 10.29L16 20.59L26.29 10.29L27.71 11.71L16 23.41Z"></path></svg></button></header>' +
            '<div class="widget-accordion-group-content-wrapper" id="' + gid + '"' + (open ? "" : " hidden") + '><ul class="gff-item-rows">' +
            list.map(function (i) {
              var key = r.no + "|" + i.toolNo, c = checked[key];
              var state = c ? (c.how === "rfid" ? t("ret.readAt", { t: timeOnly(c.at) }) : t("ret.manual", { t: timeOnly(c.at) })) : t("ret.pending");
              return '<li><button type="button" class="gff-item-row' + (c ? " is-checked" : "") + (flashKey === key ? " is-flash" : "") + '" data-key="' + key + '" aria-pressed="' + (!!c) + '">' +
                '<span class="gff-item-mark">' + ic("checkmark", true) + "</span>" +
                '<span><span class="gff-item-desc">' + esc(i.desc) + '</span><br><span class="gff-item-meta"><span class="gff-code">' + i.toolNo + "</span> · " + t("f.qty") + " " + i.qty + "</span></span>" +
                '<span class="gff-item-meta"><span class="gff-code">' + i.embraerCode + "</span><br>" + esc(i.pn) + "</span>" +
                '<span class="gff-item-state">' + state + "</span></button></li>";
            }).join("") + "</ul></div></section>";
        });
      });
      html += '<div class="gff-footer-bar gff-footer-float" role="region" aria-label="' + esc(t("ret.title")) + '"><div class="gff-footer-actions"><button type="button" class="btn mx-button btn-default" id="r-cancel">' + t("act.cancel") + "</button>" +
        '<button type="button" class="btn mx-button btn-primary" id="r-finish">' + ic("checkmark-circle") + " <span>" + t(COORD ? "co.returnSelected" : "act.finishReturn") + '</span><span class="gff-btn-count">' + done + "/" + all.length + "</span></button></div></div>";
      $("#gff-page").innerHTML = '<div class="gff-has-dock">' + html + "</div>";

      $("#back").addEventListener("click", function () { go("requests.html"); });
      $("#r-cancel").addEventListener("click", function () { go("requests.html"); });
      var z = $("#rfid");
      z.addEventListener("click", readNext);
      z.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); readNext(); } });
      $("#check-all").addEventListener("click", function () { pending().forEach(function (k) { if (!checked[k]) checked[k] = { how: "manual", at: new Date().toISOString() }; }); renderReturn(); });
      $$(".gff-kit-head[data-acc]").forEach(function (b) {
        b.addEventListener("click", function () {
          var open = b.getAttribute("aria-expanded") !== "true", grp = b.closest(".widget-accordion-group");
          collapsed[b.dataset.acc] = !open;
          b.setAttribute("aria-expanded", open);
          grp.classList.toggle("widget-accordion-group-expanded", open); grp.classList.toggle("widget-accordion-group-collapsed", !open);
          document.getElementById(b.getAttribute("aria-controls")).hidden = !open;
        });
      });
      $$(".gff-item-row").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = b.dataset.key;
          if (checked[k]) delete checked[k]; else checked[k] = { how: "manual", at: new Date().toISOString() };
          renderReturn();
          var again = $('.gff-item-row[data-key="' + k + '"]'); if (again) again.focus();
        });
      });
      if (COORD && !done) $("#r-finish").disabled = true;
      $("#r-finish").addEventListener("click", function () {
        if (COORD) return commit();   // desk: only the checked items are returned, the rest stays out on loan (no missing-item stop)
        var missing = pending().filter(function (k) { return !checked[k]; });
        if (!missing.length) return commit();
        var names = missing.map(function (k) {
          var parts = k.split("|"); var r = P6.find(parts[0]); var i = r.items.filter(function (x) { return x.toolNo === parts[1]; })[0];
          return "<li><span class=\"gff-code\">" + i.toolNo + "</span> · " + esc(i.desc) + (i.kit ? ' <span class="text-detail">(' + t("f.kit") + " " + i.kit + ")</span>" : "") + "</li>";
        }).join("");
        modal({
          danger: true, icon: "alert-triangle", title: t("ret.missingTitle", { n: missing.length }),
          body: "<p>" + t("ret.missingBody") + '</p><ul class="gff-missing-list">' + names + "</ul>",
          returnFocus: $("#r-finish"),
          buttons: [
            { label: t("act.keepChecking"), cls: "btn-default" },
            { label: t("act.registerMissing"), cls: "btn-danger", icon: "alert-triangle", onClick: commit }
          ]
        });
      });
    }
    function commit() {
      var map = {};
      Object.keys(checked).forEach(function (k) { map[k] = checked[k].how; });
      result = P6.returnItems(reqs.map(function (r) { return r.no; }), map, COORD);
      if (COORD) result.left = reqs.reduce(function (n, r) { return n + P6.counts(r).out; }, 0);
      renderResult();
    }
    function renderResult() {
      var foe = !!result.missing;
      $("#gff-page").innerHTML =
        '<div class="gff-result' + (foe ? " is-danger" : "") + '" role="status">' +
          '<span class="gff-result-icon">' + ic(foe ? "alert-triangle" : "checkmark-circle", true) + "</span>" +
          '<h1 class="mx-title">' + (foe ? t("ret.foeTitle", { no: '<span class="gff-code">' + result.foe + "</span>" }) : t("ret.successTitle")) + "</h1>" +
          "<p>" + (foe ? t("ret.foeBody", { returned: result.returned, missing: result.missing }) : COORD && result.left ? t("co.ret.partialBody", { n: result.returned, left: result.left }) : t("ret.successBody", { n: result.returned })) + "</p>" +
          (COORD ? "" : '<p class="text-detail">' + t("ret.signOutHint") + "</p>") +
          '<div class="gff-result-actions"><button type="button" class="btn mx-button ' + (COORD ? "btn-primary" : "btn-default") + '" id="res-back">' + t(COORD ? "co.backToRequests" : "act.back") + "</button>" +
          (COORD ? "" : '<button type="button" class="btn mx-button btn-primary" id="res-out">' + ic("logout") + " <span>" + t("act.signOut") + "</span></button>") + "</div>" +
        "</div>";
      $("#res-back").addEventListener("click", function () { go("requests.html"); });
      var ro = $("#res-out"); if (ro) ro.addEventListener("click", function () { P6.logout(); go("index.html"); });
    }
    document.addEventListener("DOMContentLoaded", function () { renderReturn(); I.onChange(function () { renderReturn(); }); });
    return;
  }

  // ==========================================================================
  // TRANSFER (change owner)
  // ==========================================================================
  // Tent desk (P2 / P1 as P2): original push-style "Change owner". The operator selects requests on the main list and hands them to
  // another employee, typically at the end of the shift / start of the next. Recipient by badge (chapa) or search, plus the mandatory Motivo.
  if (page === "transfer" && COORD) {
    var creqs = actionable();
    var target = null, query = "", reasonC = "", reasonErrC = false;
    S.addProtoControl(protoBadgeSelect(false));
    S.addProtoControl(protoBtn("proto.p6.scan", function () { var sel = $("#gff-proto-badge"); pick(sel ? sel.value : null); }));
    function pick(badge) {
      if (!badge) return;
      var o = P6.op(badge) || P6.addGuest(badge);
      if (creqs.length && creqs.every(function (r) { return r.owner === badge; })) { S.toast("co.tr.same", null, "warning"); return; }
      if (P6.userBlock(badge)) { S.toast("co.tr.blocked", { name: o.name }, "warning"); return; }
      target = badge; renderCoordTransfer();
    }
    function renderCoordTransfer() {
      var back = '<button type="button" class="btn mx-button btn-link gff-back" id="back">' + ic("arrow-left") + " <span>" + t("act.back") + "</span></button>";
      if (!creqs.length) {
        $("#gff-page").innerHTML = back + '<div class="gff-empty"><p>' + t("ret.nothing") + "</p></div>";
        $("#back").addEventListener("click", function () { go("requests.html"); });
        return;
      }
      var items = creqs.reduce(function (a, r) { return a + P6.counts(r).out; }, 0);
      var from = []; creqs.forEach(function (r) { if (from.indexOf(r.owner) < 0) from.push(r.owner); });
      var fromOps = from.map(function (b) { return P6.op(b) || { name: b, area: "", badge: b }; });
      var html = back +
        '<div class="gff-page-header"><div><span class="text-eyebrow">' + t("co.tr.selected") + "</span>" +
        '<h1 class="mx-title">' + t("co.changeOwner") + '</h1><p class="gff-page-header-context">' + t("co.tr.subtitle") + "</p></div></div>" +
        '<div class="gff-chips">' + creqs.map(function (r) {
          return '<a class="gff-chip gff-chip-link" href="request.html?no=' + r.no + '" aria-label="' + esc(t("tr.view") + " " + r.no) + '"><span class="gff-code">' + r.no + "</span> · " + esc(kitSummary(r)) + " · " + esc((P6.op(r.owner) || { name: r.owner }).name) + " · " + t("list.items", { n: P6.counts(r).out }) + "</a>";
        }).join("") + "</div>";
      if (!target) {
        var q = query.trim().toLowerCase(), digits = query.replace(/\D/g, "");
        var people = P6.operators.filter(function (o) { return !q || o.name.toLowerCase().indexOf(q) >= 0 || o.badge.indexOf(q) >= 0; });
        html += '<h2 class="h5 gff-section-title">' + t("co.tr.who") + "</h2>" +
          '<div class="form-group no-columns gff-tr-search"><label class="control-label" for="tr-q">' + t("co.tr.search") + "</label>" +
          '<input class="form-control" id="tr-q" type="search" autocomplete="off" value="' + esc(query) + '" placeholder="' + esc(t("co.tr.searchPh")) + '"></div>' +
          '<ul class="gff-pick-list">' + people.map(function (o) {
            var bl = !!P6.userBlock(o.badge);
            return '<li><button type="button" data-badge="' + o.badge + '"' + (bl ? " disabled" : "") + ">" +
              '<span class="gff-avatar" aria-hidden="true">' + initials(o.name) + "</span>" +
              '<span><span class="gff-cell-main">' + esc(o.name) + '</span><br><span class="gff-cell-sub"><span class="gff-code">' + o.badge + "</span> · " + esc(o.area) + "</span>" +
              (bl ? '<br><span class="text-danger" style="font-size:13px">' + t("co.tr.blocked", { name: esc(o.name.split(" ")[0]) }) + "</span>" : "") + "</span></button></li>";
          }).join("") +
          (!people.length && digits.length >= 4 ? '<li><button type="button" data-badge="' + digits + '"><span class="gff-avatar" aria-hidden="true">' + ic("user-neutral") + '</span><span><span class="gff-cell-main">' + t("co.tr.useBadge", { badge: digits }) + "</span></span></button></li>" : "") +
          "</ul>";
      } else {
        var o = P6.op(target);
        html += '<h2 class="h5 gff-section-title">' + t("tr.summary", { n: creqs.length, items: items }) + "</h2>" +
          '<div class="gff-handover">' +
            '<div class="gff-person"><span class="gff-avatar-lg" aria-hidden="true">' + (fromOps.length === 1 ? initials(fromOps[0].name) : fromOps.length) + '</span><p class="text-eyebrow">' + t("tr.from") + '</p><span class="gff-person-name">' +
              (fromOps.length === 1 ? esc(fromOps[0].name) : t("tr.fromMany", { n: fromOps.length })) + "</span>" + (fromOps.length === 1 ? '<span class="gff-person-meta gff-code">' + esc(fromOps[0].badge) + "</span>" : "") + "</div>" +
            '<span class="gff-handover-arrow" aria-hidden="true">' + ic("arrow-right") + "</span>" +
            '<div class="gff-person"><span class="gff-avatar-lg is-target" aria-hidden="true">' + initials(o.name) + '</span><p class="text-eyebrow">' + t("co.tr.to") + '</p><span class="gff-person-name">' + esc(o.name) + '</span><span class="gff-person-meta gff-code">' + o.badge + "</span></div>" +
          "</div>" +
          '<button type="button" class="btn mx-button btn-link" id="tr-change">' + ic("user-neutral-sync") + " <span>" + t("co.tr.changeRecipient") + "</span></button>" +
          '<div class="alert alert-info gff-section-title" role="note">' + t("co.tr.notice", { name: esc(o.name) }) + "</div>" +
          '<div class="form-group no-columns required' + (reasonErrC ? " has-error" : "") + '"><label class="control-label" for="tr-reason">' + t("f.reason") + "</label>" +
            '<select class="form-control" id="tr-reason" aria-required="true"><option value="">' + t("tr.reasonPh") + "</option>" +
            P6.transferReasons.map(function (c) { return '<option value="' + c + '"' + (reasonC === c ? " selected" : "") + ">" + c + " · " + t("tr.reason." + c) + "</option>"; }).join("") + "</select>" +
            (reasonErrC ? '<div class="alert alert-danger mx-validation-message">' + t("tr.reasonReq") + "</div>" : "") + "</div>" +
          '<div class="gff-footer-bar gff-footer-float" role="region" aria-label="' + esc(t("co.changeOwner")) + '"><div class="gff-footer-actions">' +
            '<button type="button" class="btn mx-button btn-default" id="tr-cancel">' + t("act.cancel") + "</button>" +
            '<button type="button" class="btn mx-button btn-primary" id="tr-confirm">' + ic("user-neutral-sync") + " <span>" + t("act.confirmTransfer") + "</span></button></div></div>";
      }
      $("#gff-page").innerHTML = target ? '<div class="gff-has-dock">' + html + "</div>" : html;
      $("#back").addEventListener("click", function () { go("requests.html"); });
      if (!target) {
        var qi = $("#tr-q");
        qi.addEventListener("input", function () { query = qi.value; renderCoordTransfer(); var again = $("#tr-q"); again.focus(); again.setSelectionRange(query.length, query.length); });
        qi.addEventListener("keydown", function (e) { var d = qi.value.replace(/\D/g, ""); if (e.key === "Enter" && d.length >= 4) { e.preventDefault(); pick(d); } });
        $$(".gff-pick-list button").forEach(function (b) { b.addEventListener("click", function () { pick(b.dataset.badge); }); });
      } else {
        $("#tr-reason").addEventListener("change", function (e) { reasonC = e.target.value; if (reasonC && reasonErrC) { reasonErrC = false; renderCoordTransfer(); $("#tr-reason").focus(); } });
        $("#tr-change").addEventListener("click", function () { target = null; renderCoordTransfer(); });
        $("#tr-cancel").addEventListener("click", function () { go("requests.html"); });
        $("#tr-confirm").addEventListener("click", function () {
          if (!reasonC) { reasonErrC = true; renderCoordTransfer(); $("#tr-reason").focus(); return; }
          var name = P6.op(target).name;
          P6.transfer(creqs.map(function (r) { return r.no; }), target, reasonC + " · " + t("tr.reason." + reasonC));
          P6.flash({ key: "co.tr.done", vars: { n: creqs.length, name: name }, tone: "success" });
          go("requests.html");
        });
      }
    }
    document.addEventListener("DOMContentLoaded", function () { renderCoordTransfer(); I.onChange(renderCoordTransfer); });
    return;
  }

  // Pull model: the incoming P6 takes over colleagues' open requests; the outgoing P6 never pushes.
  if (page === "transfer") {
    var treqs = (params.get("nos") || "").split(",").map(P6.find).filter(function (r) {
      return r && r.owner !== me() && P6.isOpen(r) && P6.counts(r).out > 0;
    });
    var reason = "", reasonErr = false; // Motivo: mandatory combo box (codes are MOCK, see P6.transferReasons)

    function renderTransfer() {
      var u = P6.op(me()), block = P6.userBlock(me());
      if (!treqs.length) {
        $("#gff-page").innerHTML = '<button type="button" class="btn mx-button btn-link gff-back" id="back">' + ic("arrow-left") + " <span>" + t("act.back") + '</span></button><div class="gff-empty"><p>' + t("tr.nothing") + "</p></div>";
        $("#back").addEventListener("click", function () { go("requests.html"); });
        return;
      }
      var items = treqs.reduce(function (a, r) { return a + P6.counts(r).out; }, 0);
      var from = [];
      treqs.forEach(function (r) { if (from.indexOf(r.owner) < 0) from.push(r.owner); });
      var fromOps = from.map(function (b) { return P6.op(b) || { name: b, area: "", badge: b }; });
      var html =
        '<button type="button" class="btn mx-button btn-link gff-back" id="back">' + ic("arrow-left") + " <span>" + t("act.back") + "</span></button>" +
        '<div class="gff-page-header"><div><span class="text-eyebrow">' + t("tr.selected") + "</span>" +
        '<h1 class="mx-title">' + t("tr.title") + '</h1><p class="gff-page-header-context">' + t("tr.subtitle") + "</p></div></div>" +
        (block ? '<div class="alert alert-' + (block === "foe" ? "danger" : "warning") + '" role="alert">' + ic("alert-triangle", true) + " " + t("block." + block) + "</div>" : "") +
        '<div class="gff-chips">' + treqs.map(function (r) {
          // Link to the parent request so the user can review its contents before confirming.
          // Mendix: Link button / Action button (show page request detail) in a List view.
          return '<a class="gff-chip gff-chip-link" href="request.html?no=' + r.no + '" aria-label="' + esc(t("tr.view") + " " + r.no) + '"><span class="gff-code">' + r.no + "</span> · " + esc(kitSummary(r)) + " · " + esc((P6.op(r.owner) || { name: r.owner }).name) + '<span class="gff-chip-action">' + t("tr.view") + " " + ic("arrow-right") + "</span></a>";
        }).join("") + "</div>" +
        '<h2 class="h5 gff-section-title">' + t("tr.summary", { n: treqs.length, items: items }) + "</h2>" +
        '<div class="gff-handover">' +
          '<div class="gff-person"><span class="gff-avatar-lg" aria-hidden="true">' + (fromOps.length === 1 ? initials(fromOps[0].name) : fromOps.length) + '</span><p class="text-eyebrow">' + t("tr.from") + '</p><span class="gff-person-name">' + (fromOps.length === 1 ? esc(fromOps[0].name) : t("tr.fromMany", { n: fromOps.length })) + '</span><span class="gff-person-meta">' + (fromOps.length === 1 ? '<span class="gff-code">' + fromOps[0].badge + "</span> · " + esc(fromOps[0].area) : fromOps.map(function (o) { return esc(o.name.split(" ")[0]); }).join(", ")) + "</span></div>" +
          '<span class="gff-handover-arrow" aria-hidden="true">' + ic("arrow-right") + "</span>" +
          '<div class="gff-person"><span class="gff-avatar-lg is-target" aria-hidden="true">' + initials(u.name) + '</span><p class="text-eyebrow">' + t("tr.me") + '</p><span class="gff-person-name">' + esc(u.name) + '</span><span class="gff-person-meta"><span class="gff-code">' + u.badge + "</span> · " + esc(u.area) + "</span></div>" +
        "</div>" +
        '<div class="alert alert-info gff-section-title" role="note">' + t("tr.notice") + "</div>" +
        '<div class="form-group no-columns required' + (reasonErr ? " has-error" : "") + '"><label class="control-label" for="tr-reason">' + t("f.reason") + "</label>" +
          '<select class="form-control" id="tr-reason" aria-required="true"><option value="">' + t("tr.reasonPh") + "</option>" +
          P6.transferReasons.map(function (c) { return '<option value="' + c + '"' + (reason === c ? " selected" : "") + ">" + c + " · " + t("tr.reason." + c) + "</option>"; }).join("") + "</select>" +
          (reasonErr ? '<div class="alert alert-danger mx-validation-message">' + t("tr.reasonReq") + "</div>" : "") + "</div>" +
        // Floating dock, same pattern as New Request / Return (gff-footer-float + gff-has-dock)
        '<div class="gff-footer-bar gff-footer-float" role="region" aria-label="' + esc(t("tr.title")) + '"><div class="gff-footer-actions"><button type="button" class="btn mx-button btn-default" id="tr-cancel">' + t("act.cancel") + "</button>" +
        '<button type="button" class="btn mx-button btn-primary" id="tr-confirm"' + (block ? ' aria-disabled="true"' : "") + ">" + ic("user-neutral-sync") + " <span>" + t("act.confirmTransfer") + "</span></button></div></div>";
      $("#gff-page").innerHTML = '<div class="gff-has-dock">' + html + "</div>";
      $("#back").addEventListener("click", function () { go("requests.html"); });
      $("#tr-reason").addEventListener("change", function (e) { reason = e.target.value; if (reason && reasonErr) { reasonErr = false; renderTransfer(); $("#tr-reason").focus(); } });
      $("#tr-cancel").addEventListener("click", function () { go("requests.html"); });
      $("#tr-confirm").addEventListener("click", function () {
        if (block) { S.toast("block." + block, null, block === "foe" ? "danger" : "warning"); return; }
        if (!reason) { reasonErr = true; renderTransfer(); $("#tr-reason").focus(); return; } // only hard rule: a Motivo is required
        P6.transfer(treqs.map(function (r) { return r.no; }), me(), reason + " · " + t("tr.reason." + reason));
        P6.flash({ key: "tr.done", vars: { n: treqs.length }, tone: "success" });
        go("requests.html");
      });
    }
    document.addEventListener("DOMContentLoaded", function () { renderTransfer(); I.onChange(renderTransfer); });
    return;
  }

  // ==========================================================================
  // NEW REQUEST (CDU-L07a)
  //   1 Request type  2 Document type + full number → "Pesquisar" (SAP check, E02)
  //   3 Operation (combo box, from the SAP document)  4 Revision (free text)
  //   5 Loan period  6 Kits/tools: typed "Código do Kit" (L04/L10) or RFID read
  // Studio Pro mapping: requester card = Data view + layout grid; operation =
  // Combo box widget; selected kits = List view whose kit rows hold a one-group
  // Accordion widget (header = kit, content = kit items).
  // ==========================================================================
  if (page === "new") {
    var form = { requester: null, chapa: "", type: "kit", docType: "OP/OM", docNo: "", sap: null, operation: "", revision: "", period: "default", dueAt: "", reads: [] };
    var errors = {}, kitDraft = "", kitErr = null, expanded = {}, cb = { open: false, filter: "", hi: 0 }, loanErr = null;
    // Tent desk: loan checks E01/E03/E04/E05 are mocked; the prototype bar picks the answer for the next Create
    var loanCheck = "ok";
    if (COORD) {
      var lw = document.createElement("label"); lw.className = "gff-proto-check";
      lw.innerHTML = '<span data-i18n="proto.p2.loanCheck"></span><select class="gff-proto-select" id="gff-proto-loan">' + ["ok", "e01", "e03", "e04", "e05"].map(function (k) { return '<option value="' + k + '" data-i18n="proto.p2.loan.' + k + '"></option>'; }).join("") + "</select>";
      lw.querySelector("select").addEventListener("change", function (e) { loanCheck = e.target.value; });
      S.addProtoControl(lw);
    }

    function outNow() {
      var out = {};
      P6.state.requests.forEach(function (r) { if (P6.isOpen(r)) r.items.forEach(function (i) { if (i.st === "E") { out[i.kit || i.toolNo] = 1; } }); });
      return out;
    }
    function hasRead(code) { return form.reads.some(function (x) { return x.code === code; }); }
    function available() {
      var out = outNow();
      return Object.keys(P6.kits).concat(Object.keys(P6.looseTools)).filter(function (c) { return !out[c] && !hasRead(c); });
    }
    function readOne() { var a = available(); if (!a.length) return; form.reads.push({ code: a[0], via: "rfid" }); delete errors.reads; kitErr = null; renderNew(); }
    function addTyped() {
      var code = kitDraft.trim().toUpperCase();
      if (!code) return;
      // Prototype: any code is accepted; an unknown one becomes a generic kit
      if (hasRead(code)) kitErr = { key: "new.kitDup", vars: { code: code } };
      else {
        if (!P6.kits[code] && !P6.looseTools[code]) {
          // desk: a code that is a tool of the tent's stock becomes a loose tool, with its real description
          var st = COORD && window.P2 && window.GFF_TENT ? window.P2.item(code, window.GFF_TENT.current()) : null;
          if (st && st.kind === "tool") P6.looseTools[code] = [code, code, st.pn, st.desc, 1, "F"]; else P6.addKit(code);
        }
        kitErr = null; kitDraft = ""; form.reads.push({ code: code, via: "manual" }); delete errors.reads;
      }
      renderNew("n-kit");
    }

    // Prototype bar: scan, a known-good OP, SAP outage
    S.addProtoControl(protoBtn("proto.p6.scan", readOne));
    S.addProtoControl(protoBtn("proto.p6.sampleOp", function () {
      form.docType = "OP/OM"; form.docNo = "1000458201"; form.sap = null; form.operation = ""; delete errors.docNo; renderNew("n-lookup");
    }));
    // SAP response for the next lookup: success (default) / invalid document / offline
    var sapWrap = document.createElement("label"); sapWrap.className = "gff-proto-check";
    sapWrap.innerHTML = '<span data-i18n="proto.p6.sapMode"></span> <select class="gff-proto-select" id="gff-proto-sap">' +
      ["ok", "notFound", "offline"].map(function (m) { return '<option value="' + m + '" data-i18n="proto.p6.sapMode.' + m + '"' + ((P6.state.sapMode || "ok") === m ? " selected" : "") + "></option>"; }).join("") + "</select>";
    sapWrap.querySelector("select").addEventListener("change", function (e) { P6.state.sapMode = e.target.value; P6.save(); });
    S.addProtoControl(sapWrap);

    function segN(name, value, labelKey) {
      var id = "n-" + name + "-" + value;
      return '<div class="radio"><input type="radio" name="' + name + '" id="' + id + '" value="' + value + '"' + (form[name] === value ? " checked" : "") + '><label for="' + id + '">' + t(labelKey) + "</label></div>";
    }
    function ops() {
      if (!form.sap || form.sap.status !== "ok") return [];
      return form.sap.doc.ops.map(function (o) { return { code: o[0], label: o[0] + " · " + (I.lang === "en" ? o[2] : o[1]) }; });
    }
    function opLabel(code) { var o = ops().filter(function (x) { return x.code === code; })[0]; return o ? o.label : ""; }
    var chevron = '<svg class="widget-combobox-down-arrow-icon" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 23.41L4.29004 11.71L5.71004 10.29L16 20.59L26.29 10.29L27.71 11.71L16 23.41Z"></path></svg>';

    // --- Blocks -------------------------------------------------------------
    // Desk: the requester is entered by badge (chapa), then the same card as the kiosk shows who they are
    function chapaCardHtml() {
      return '<section class="gff-card gff-chapa"><div class="form-group no-columns required' + (errors.requester ? " has-error" : "") + '">' +
        '<label class="control-label" for="n-chapa">' + t("co.new.chapa") + "</label>" +
        '<div class="gff-lookup"><input class="form-control gff-code" id="n-chapa" type="text" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="' + esc(t("co.new.chapaPh")) + '" value="' + esc(form.chapa) + '">' +
        '<button type="button" class="btn mx-button btn-primary" id="n-chapa-ok">' + ic("search") + " <span>" + t("co.new.chapaOk") + "</span></button></div>" +
        (errors.requester ? '<div class="alert alert-danger mx-validation-message">' + t(errors.requester) + "</div>" : "") +
        '<p class="help-block">' + t("co.new.chapaHint") + "</p></div></section>";
    }
    function requesterHtml(u, block) {
      if (COORD && !u) return chapaCardHtml();
      var open = P6.state.requests.filter(function (r) { return r.owner === u.badge && P6.isOpen(r); }).length;
      return '<section class="gff-card gff-requester" aria-labelledby="n-who-name">' +
        '<div class="gff-requester-avatar" aria-hidden="true">' + esc(initials(u.name)) +
          '<span class="gff-requester-check">' + ic("checkmark-circle", true) + "</span></div>" +
        '<div class="gff-requester-body">' +
          '<span class="text-eyebrow">' + t("new.who.eyebrow") + "</span>" +
          '<h2 class="gff-requester-name" id="n-who-name">' + esc(u.name) + "</h2>" +
          '<p class="gff-requester-area">' + esc(u.area) + "</p>" +
          '<p class="gff-requester-verified">' + ic("user-neutral-shield") + " " + t(COORD ? "co.new.verified" : "new.who.verified") + "</p>" +
        "</div>" +
        '<dl class="gff-requester-facts">' +
          "<div><dt>" + t("f.badge") + '</dt><dd class="gff-code">' + u.badge + "</dd></div>" +
          "<div><dt>" + t("f.costCenter") + '</dt><dd class="gff-code">' + u.cr + "</dd></div>" +
          "<div><dt>" + t("f.tent") + '</dt><dd>' + tentHtml() + '</dd></div>' +
        "</dl>" +
        (COORD ? '<button type="button" class="btn mx-button btn-link gff-requester-change" id="n-chapa-change">' + t("co.new.chapaChange") + "</button>" : "") +
        '<div class="gff-requester-status">' +
          (block ? '<span class="gff-status gff-status-danger">' + ic("lock", true) + " " + t("new.who.blocked") + "</span>"
                 : '<span class="gff-status gff-status-success">' + ic("checkmark-circle", true) + " " + t("new.who.clear") + "</span>") +
          '<span class="text-detail">' + t("new.who.openLoans", { n: open }) + "</span>" +
        "</div>" +
      "</section>";
    }

    function sapHtml() {
      var s = form.sap;
      if (!s) return "";
      if (s.status === "busy") return '<div class="gff-sap is-busy" role="status"><span class="gff-spinner" aria-hidden="true"></span>' + t("new.lookupBusy") + "</div>";
      if (s.status === "ok") {
        var d = s.doc;
        return '<div class="alert alert-success gff-sap" role="status">' + ic("checkmark-circle", true) +
          '<div><strong>' + t("new.lookupOk") + '</strong><div class="gff-sap-meta">' +
          t("new.lookupOkMeta", { doc: '<span class="gff-code">' + esc(form.docType + " " + form.docNo) + "</span>", pn: '<span class="gff-code">' + esc(d.pn) + "</span>", desc: esc(I.lang === "en" ? d.descEn : d.descPt), n: d.ops.length }) +
          "</div></div></div>";
      }
      if (s.status === "offline") return '<div class="alert alert-warning gff-sap" role="alert">' + ic("alert-triangle", true) +
        "<div>" + t("new.lookupOffline") + ' <button type="button" class="btn mx-button btn-link" id="n-retry">' + t("new.lookupRetry") + "</button></div></div>";
      return "";
    }

    function opFieldHtml() {
      var ready = form.sap && form.sap.status === "ok";
      var val = form.operation ? opLabel(form.operation) : "";
      return '<div class="form-group no-columns' + (ready ? " required" : "") + (errors.operation ? " has-error" : "") + '">' +
        '<label class="control-label" for="n-op">' + t("f.operation") + "</label>" +
        '<div class="widget-combobox gff-combobox" id="n-op-cb">' +
          '<div class="widget-combobox-input-container form-control' + (ready ? "" : " widget-combobox-input-container-disabled") + '">' +
            '<div class="widget-combobox-selected-items">' +
              '<input id="n-op" class="widget-combobox-input" type="text" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-controls="n-op-list" ' +
                'placeholder="' + esc(t(ready ? "new.opPh" : "new.opLocked")) + '" value="' + esc(val) + '"' + (ready ? "" : " disabled") + ">" +
              '<div class="widget-combobox-placeholder-text' + (val ? "" : " is-empty") + '" aria-hidden="true"><span class="widget-combobox-caption-text">' + esc(val || t(ready ? "new.opPh" : "new.opLocked")) + "</span></div>" +
            "</div>" +
            '<div class="widget-combobox-down-arrow"><span class="widget-combobox-icon-container">' + chevron + "</span></div>" +
          "</div>" +
          '<div class="widget-combobox-menu" id="n-op-menu" hidden><ul class="widget-combobox-menu-list" id="n-op-list" role="listbox" aria-label="' + esc(t("f.operation")) + '"></ul></div>' +
        "</div>" + err("operation") + "</div>" +
        '<div class="form-group no-columns">' +
          '<label class="control-label" for="n-rev">' + t("f.revision") + "</label>" +
          '<input class="form-control gff-code gff-input-short" id="n-rev" type="text" maxlength="10" autocomplete="off" placeholder="' + esc(t("new.revPh")) + '" value="' + esc(form.revision) + '"' + (ready ? "" : " disabled") + ' aria-describedby="n-rev-hint">' +
          '<p class="help-block" id="n-rev-hint">' + t("new.revHint") + "</p>" +
        "</div>";
    }

    function kitItemsTable(code) {
      return '<table class="table gff-table gff-table-compact"><thead><tr><th>' + t("f.toolNo") + "</th><th>" + t("f.toolPn") + "</th><th>" + t("f.toolDesc") + '</th><th class="text-right">' + t("f.qty") + "</th></tr></thead><tbody>" +
        P6.kits[code].items.map(function (r) {
          return '<tr><td class="gff-code">' + r[0] + '</td><td class="gff-code">' + esc(r[2]) + "</td><td>" + esc(r[3]) + '</td><td class="text-right">' + r[4] + "</td></tr>";
        }).join("") + "</tbody></table>";
    }
    function readRowHtml(x, idx) {
      var c = x.code, isKit = !!P6.kits[c];
      var via = '<span class="gff-via">' + t(x.via === "rfid" ? "new.viaRfid" : "new.viaManual") + "</span>";
      var rm = '<button type="button" class="btn mx-button btn-link gff-read-rm" data-rm="' + idx + '" aria-label="' + esc(t("act.remove") + " " + c) + '">' + ic("trash-can") + "</button>";
      if (!isKit) {
        return '<li class="mx-listview-item gff-read-item">' +
          '<div class="gff-read-head">' + ic("wrench") + '<span class="gff-read-title"><span class="gff-code">' + c + "</span> · " + esc(P6.looseTools[c][3]) + '</span><span class="text-detail">' + t("list.items", { n: 1 }) + "</span>" + via + "</div>" + rm + "</li>";
      }
      var open = !!expanded[c], gid = "n-acc-" + c;
      return '<li class="mx-listview-item gff-read-item">' +
        '<div class="widget-accordion gff-kit-accordion"><section class="widget-accordion-group ' + (open ? "widget-accordion-group-expanded" : "widget-accordion-group-collapsed") + '">' +
          '<header class="widget-accordion-group-header"><button type="button" class="widget-accordion-group-header-button widget-accordion-group-header-button-clickable" data-acc="' + c + '" aria-expanded="' + open + '" aria-controls="' + gid + '" title="' + esc(t("new.showItems")) + '">' +
            ic("shipment-box") + '<span class="gff-read-title">' + t("f.kit") + ' <span class="gff-code">' + c + "</span> · " + esc(kitName(c)) + '</span><span class="text-detail">' + t("list.items", { n: P6.kits[c].items.length }) + "</span>" + via +
            '<svg class="widget-accordion-group-header-button-icon" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 23.41L4.29004 11.71L5.71004 10.29L16 20.59L26.29 10.29L27.71 11.71L16 23.41Z"></path></svg>' +
          "</button></header>" +
          '<div class="widget-accordion-group-content-wrapper" id="' + gid + '"' + (open ? "" : " hidden") + '><div class="widget-accordion-group-content">' + kitItemsTable(c) + "</div></div>" +
        "</section></div>" + rm + "</li>";
    }

    function err(k) { return errors[k] ? '<div class="alert alert-danger mx-validation-message">' + t(errors[k]) + "</div>" : ""; }

    // --- Page -----------------------------------------------------------------
    function renderNew(focusId) {
      cb.open = false;
      var u = P6.op(COORD ? form.requester : me()), block = u ? P6.userBlock(u.badge) : null;
      var isOp = form.docType === "OP/OM";
      var docErr = errors.docNo ? '<div class="alert alert-danger mx-validation-message">' + t(errors.docNo) +
        (errors.docNo === "new.lookupInvalid" ? '<div class="gff-validation-hint">' + t("new.lookupInvalidHint") + "</div>" : "") + "</div>" : "";
      var kits = form.reads.filter(function (x) { return P6.kits[x.code]; }).length;
      var nItems = form.reads.reduce(function (n, x) { return n + (P6.kits[x.code] ? P6.kits[x.code].items.length : 1); }, 0);

      $("#gff-page").innerHTML =
        '<button type="button" class="btn mx-button btn-link gff-back" id="back">' + ic("arrow-left") + " <span>" + t("act.back") + "</span></button>" +
        '<div class="gff-page-header"><div><span class="text-eyebrow">CDU-L07</span><h1 class="mx-title">' + t("new.title") + '</h1><p class="gff-page-header-context">' + t(COORD ? "co.new.subtitle" : "new.subtitle2") + "</p></div></div>" +
        (block ? '<div class="alert alert-' + (block === "foe" ? "danger" : "warning") + '" role="alert">' + t("block." + block) + "</div>" : "") +
        requesterHtml(u, block) +
        (loanErr ? '<div class="alert alert-danger" role="alert">' + ic("alert-triangle", true) + " " + esc(loanErr) + "</div>" : "") +
        '<div class="gff-new-grid gff-has-dock">' +
          '<section class="gff-card">' +
            '<div class="form-group no-columns"><span class="control-label" id="lbl-type">' + t("f.requestType") + "</span>" +
              '<div class="mx-radiobuttons gff-segmented"><div class="mx-radiogroup" role="radiogroup" aria-labelledby="lbl-type">' +
              P6.types.map(function (x) { return segN("type", x, "type." + x); }).join("") + "</div></div></div>" +
            '<div class="gff-form-row">' +
              '<div class="form-group no-columns required"><label class="control-label" for="n-doctype">' + t("f.docType") + '</label><select class="form-control" id="n-doctype">' +
                P6.docTypes.map(function (d) { return "<option" + (form.docType === d ? " selected" : "") + ">" + d + "</option>"; }).join("") + "</select></div>" +
              '<div class="form-group no-columns required' + (errors.docNo ? " has-error" : "") + '"><label class="control-label" for="n-docno">' + t("f.docNo") + "</label>" +
                '<div class="gff-lookup">' +
                  '<input class="form-control gff-code" id="n-docno" type="text" autocomplete="off"' + (isOp ? ' maxlength="10"' : ' maxlength="20"') +
                    ' placeholder="' + esc(t(isOp ? "new.lookupPh.op" : "new.lookupPh.other")) + '" value="' + esc(form.docNo) + '" aria-describedby="n-docno-hint">' +
                  '<button type="button" class="btn mx-button btn-primary" id="n-lookup"' + (form.sap && form.sap.status === "busy" ? " disabled" : "") + ">" + ic("search") + " <span>" + t("new.lookup") + "</span></button>" +
                "</div>" + docErr +
                (form.sap && form.sap.status === "ok" ? "" : '<p class="help-block" id="n-docno-hint">' + t("new.lookupHint") + "</p>") +
              "</div>" +
            "</div>" +
            '<div id="n-sap" aria-live="polite">' + sapHtml() + "</div>" +
            opFieldHtml() +
            '<div class="form-group no-columns"><span class="control-label" id="lbl-period">' + t("f.loanPeriod") + "</span>" +
              '<div class="mx-radiobuttons gff-segmented"><div class="mx-radiogroup" role="radiogroup" aria-labelledby="lbl-period">' +
              segN("period", "default", "f.loanPeriod.default") + segN("period", "fixed", "f.loanPeriod.fixed") + "</div></div>" +
              (form.period === "fixed" ? '<input class="form-control" id="n-due" type="datetime-local" value="' + esc(form.dueAt) + '" aria-labelledby="lbl-period" style="margin-top:12px;max-width:320px">' : "") +
            "</div>" +
          "</section>" +
          '<section class="gff-card">' +
            '<h2 class="h6">' + t("new.tools") + "</h2>" +
            '<div class="form-group no-columns' + (kitErr ? " has-error" : "") + '"><label class="control-label" for="n-kit">' + t(COORD ? "co.new.kitCode" : "f.kitCode") + "</label>" +
              '<div class="gff-lookup"><input class="form-control gff-code" id="n-kit" type="text" maxlength="10" autocomplete="off" placeholder="' + esc(t("new.kitCodePh")) + '" value="' + esc(kitDraft) + '" aria-describedby="n-kit-hint">' +
              '<button type="button" class="btn mx-button btn-default" id="n-kit-add">' + ic("add-circle") + " <span>" + t("new.add") + "</span></button></div>" +
              (kitErr ? '<div class="alert alert-danger mx-validation-message">' + t(kitErr.key, kitErr.vars) + "</div>" : "") +
              '<p class="help-block" id="n-kit-hint">' + t(COORD ? "co.new.kitCodeHint" : "new.kitCodeHint") + "</p>" +
            "</div>" +
            '<div class="gff-or"><span>' + t("new.or") + "</span></div>" +
            '<div class="gff-scan is-compact" id="n-scan" role="button" tabindex="0"><div class="gff-scan-icon">' + ic("data-transfer") + '</div><div><p class="gff-scan-title">' + t("new.scan") + '</p><p class="gff-scan-hint">' + t("new.scanHint") + "</p></div></div>" +
            err("reads") +
            '<div class="gff-read-head-row"><h3 class="h6">' + t("new.selected") + "</h3>" +
              (form.reads.length ? '<span class="text-detail">' + t("new.selectedCount", { kits: kits, tools: form.reads.length - kits }) + "</span>" : "") + "</div>" +
            (form.reads.length
              ? '<div class="mx-listview gff-read-listview"><ul>' + form.reads.map(readRowHtml).join("") + "</ul></div>"
              : '<p class="gff-read-empty">' + t("new.noTools") + "</p>") +
          "</section>" +
        "</div>" +
        '<div class="gff-footer-bar gff-footer-float" role="region" aria-label="' + esc(t("new.title")) + '"><div class="gff-footer-actions"><button type="button" class="btn mx-button btn-default" id="n-cancel">' + t("act.cancel") + "</button>" +
        '<button type="button" class="btn mx-button btn-primary" id="n-create"' + (block ? " disabled" : "") + ">" + ic("checkmark-circle") + " <span>" + t("act.create") + "</span>" +
          (nItems ? '<span class="gff-btn-count">' + t("list.items", { n: nItems }) + "</span>" : "") + "</button></div></div>";

      wireNew();
      if (focusId) { var f = document.getElementById(focusId); if (f) { f.focus(); if (f.setSelectionRange && f.type === "text") f.setSelectionRange(f.value.length, f.value.length); } }
    }

    function lookup() {
      var no = form.docNo.trim();
      errors = {};
      if (!no) { errors.docNo = "new.docRequired"; renderNew("n-docno"); return; }
      form.sap = { status: "busy" }; form.operation = "";
      renderNew();
      P6.sapLookup(form.docType, no, function (res) {
        if (res.ok) { form.sap = { status: "ok", doc: res.doc }; renderNew("n-op"); }
        else if (res.reason === "offline") { form.sap = { status: "offline" }; renderNew("n-retry"); }
        else { form.sap = null; errors.docNo = "new.lookupInvalid"; renderNew("n-docno"); }
      });
    }
    function resetSap() {
      if (!form.sap && !errors.docNo) return false;
      form.sap = null; form.operation = ""; delete errors.docNo; delete errors.operation; return true;
    }

    // --- Combo box (Mendix Combo box widget DOM) ------------------------------
    function wireCombo() {
      var input = $("#n-op"), menu = $("#n-op-menu"), list = $("#n-op-list"), box = $("#n-op-cb");
      if (!input || input.disabled) return;
      function matches() {
        var f = cb.filter.trim().toLowerCase();
        return ops().filter(function (o) { return !f || o.label.toLowerCase().indexOf(f) >= 0; });
      }
      function paint() {
        var m = matches();
        cb.hi = Math.min(cb.hi, Math.max(0, m.length - 1));
        list.innerHTML = m.length ? m.map(function (o, i) {
          var sel = o.code === form.operation;
          return '<li class="widget-combobox-item' + (sel ? " widget-combobox-item-selected" : "") + (i === cb.hi ? " widget-combobox-item-highlighted" : "") + '" role="option" id="n-op-o' + i + '" aria-selected="' + sel + '" data-code="' + o.code + '">' + esc(o.label) + "</li>";
        }).join("") : '<li class="widget-combobox-no-options" role="presentation">' + t("new.opNone") + "</li>";
        input.setAttribute("aria-activedescendant", m.length ? "n-op-o" + cb.hi : "");
      }
      function openMenu() { if (cb.open) return; cb.open = true; cb.filter = ""; var m = ops(); cb.hi = Math.max(0, m.map(function (o) { return o.code; }).indexOf(form.operation)); menu.hidden = false; box.classList.add("widget-combobox-open"); input.setAttribute("aria-expanded", "true"); input.select(); paint(); }
      function closeMenu() { if (!cb.open) return; cb.open = false; menu.hidden = true; box.classList.remove("widget-combobox-open"); input.setAttribute("aria-expanded", "false"); input.value = opLabel(form.operation);
        var cap = $(".widget-combobox-placeholder-text", box); cap.classList.toggle("is-empty", !form.operation); cap.firstChild.textContent = opLabel(form.operation) || t("new.opPh"); }
      function pick(code) {
        form.operation = code;
        if (errors.operation) { delete errors.operation; renderNew("n-rev"); return; }
        closeMenu(); $("#n-rev").focus();
      }
      input.addEventListener("focus", openMenu);
      input.addEventListener("click", openMenu);
      $(".widget-combobox-down-arrow", box).addEventListener("mousedown", function (e) { e.preventDefault(); if (cb.open) closeMenu(); else { input.focus(); openMenu(); } });
      input.addEventListener("input", function () { cb.filter = input.value; cb.hi = 0; if (!cb.open) openMenu(); paint(); });
      input.addEventListener("keydown", function (e) {
        var m = matches();
        if (e.key === "ArrowDown") { e.preventDefault(); if (!cb.open) openMenu(); else { cb.hi = Math.min(m.length - 1, cb.hi + 1); paint(); } }
        else if (e.key === "ArrowUp") { e.preventDefault(); cb.hi = Math.max(0, cb.hi - 1); paint(); }
        else if (e.key === "Enter") { e.preventDefault(); if (cb.open && m[cb.hi]) pick(m[cb.hi].code); }
        else if (e.key === "Escape") { e.stopPropagation(); closeMenu(); }
        else if (e.key === "Tab") closeMenu();
      });
      list.addEventListener("mousedown", function (e) { var li = e.target.closest("[data-code]"); if (li) { e.preventDefault(); pick(li.dataset.code); } });
      input.addEventListener("blur", function () { setTimeout(closeMenu, 0); });
    }

    function wireNew() {
      $("#back").addEventListener("click", function () { go("requests.html"); });
      $("#n-cancel").addEventListener("click", function () { go("requests.html"); });
      var ch = $("#n-chapa");
      if (ch) {
        var verify = function () {
          var c = form.chapa.replace(/\D/g, "");
          if (c.length < 4) { errors.requester = "co.new.chapaReq"; renderNew("n-chapa"); return; }   // prototype: any plausible badge resolves
          delete errors.requester; form.requester = (P6.op(c) || P6.addGuest(c)).badge; renderNew("n-docno");
        };
        ch.addEventListener("input", function (e) { form.chapa = e.target.value; });
        ch.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); verify(); } });
        $("#n-chapa-ok").addEventListener("click", verify);
      }
      var chg = $("#n-chapa-change"); if (chg) chg.addEventListener("click", function () { form.requester = null; form.chapa = ""; loanErr = null; renderNew("n-chapa"); });
      $$('input[name="type"]').forEach(function (r) { r.addEventListener("change", function () { form.type = r.value; renderNew(); }); });
      $$('input[name="period"]').forEach(function (r) { r.addEventListener("change", function () { form.period = r.value; renderNew(); }); });
      $("#n-doctype").addEventListener("change", function (e) { form.docType = e.target.value; resetSap(); renderNew("n-docno"); });
      $("#n-docno").addEventListener("input", function (e) { form.docNo = e.target.value; if (resetSap()) renderNew("n-docno"); });
      $("#n-docno").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); lookup(); } });
      $("#n-lookup").addEventListener("click", lookup);
      var rt = $("#n-retry"); if (rt) rt.addEventListener("click", lookup);
      wireCombo();
      var rev = $("#n-rev"); if (rev) rev.addEventListener("input", function (e) { form.revision = e.target.value; });
      var due = $("#n-due"); if (due) due.addEventListener("input", function (e) { form.dueAt = e.target.value; });
      $("#n-kit").addEventListener("input", function (e) {
        kitDraft = e.target.value;
        if (kitErr) { kitErr = null; var g = e.target.closest(".form-group"); g.classList.remove("has-error"); var m = g.querySelector(".mx-validation-message"); if (m) m.remove(); }
      });
      $("#n-kit").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); addTyped(); } });
      $("#n-kit-add").addEventListener("click", addTyped);
      var z = $("#n-scan");
      z.addEventListener("click", readOne);
      z.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); readOne(); } });
      $$("[data-acc]").forEach(function (b) {
        b.addEventListener("click", function () {
          var c = b.dataset.acc, open = !expanded[c]; expanded[c] = open;
          var grp = b.closest(".widget-accordion-group");
          grp.classList.toggle("widget-accordion-group-expanded", open); grp.classList.toggle("widget-accordion-group-collapsed", !open);
          b.setAttribute("aria-expanded", String(open)); document.getElementById(b.getAttribute("aria-controls")).hidden = !open;
        });
      });
      $$("[data-rm]").forEach(function (b) { b.addEventListener("click", function () { var x = form.reads.splice(+b.dataset.rm, 1)[0]; delete expanded[x.code]; renderNew(); }); });
      $("#n-create").addEventListener("click", function () {
        errors = {}; loanErr = null;
        if (COORD && !form.requester) errors.requester = "co.new.chapaReq";
        else if (!form.docNo.trim()) errors.docNo = "new.docRequired";
        else if (!form.sap || form.sap.status !== "ok") errors.docNo = "new.lookupFirst";
        else if (!form.operation) errors.operation = "new.opRequired";
        if (!form.reads.length) errors.reads = "new.toolsRequired";
        if (Object.keys(errors).length) {
          var first = errors.requester ? "n-chapa" : errors.docNo ? "n-docno" : errors.operation ? "n-op" : "n-kit";
          cb.open = false; renderNew(first); return;
        }
        if (COORD && loanCheck !== "ok") { loanErr = t("p2.rq.chk." + loanCheck, { tool: form.reads[0].code }); renderNew(); window.scrollTo(0, 0); return; }
        var opText = opLabel(form.operation);
        var r = P6.create({ owner: COORD ? form.requester : undefined, type: form.type, docType: form.docType, docNo: form.docNo.trim(), activity: opText, operation: opText, revision: form.revision.trim(),
          partPn: form.sap.doc.pn, reads: form.reads.map(function (x) { return x.code; }), dueAt: form.period === "fixed" && form.dueAt ? form.dueAt : null });
        if (COORD) {
          (P6.state.coord || (P6.state.coord = { owner: "all" })).status = "open";
          // D14: on machining tents, check-out feeds the "tools x manufactured PN" history (tool codes that exist in the tent's stock)
          var tent = window.GFF_TENT.current();
          if (window.GFF_TENT.info(tent).type === "machining") {
            var pd = window.P2.partFromDoc(form.docNo), opRow = pd && (pd.ops.filter(function (o) { return o[0] === form.operation; })[0] || pd.ops[0]);
            form.reads.forEach(function (x) {
              if (!window.P2.item(x.code, tent)) return;
              window.P2.addUsage({ tent: tent, cemb: x.code, part: form.sap.doc.pn, op: form.operation, rev: form.revision.trim() || (opRow ? opRow[1] : ""), wc: opRow ? opRow[2] : "", cr: opRow ? opRow[3] : "", user: form.requester, at: window.P2.today.toISOString().slice(0, 10), request: r.no });
            });
          }
        } else { (P6.state.ui || (P6.state.ui = {})).status = "open"; P6.state.ui.owner = "mine"; }
        P6.save();
        P6.flash({ key: "new.created", vars: { no: r.no, t: fmt(r.dueAt) }, tone: "success" });
        go("requests.html");
      });
    }
    document.addEventListener("DOMContentLoaded", function () { renderNew(); I.onChange(function () { cb.open = false; renderNew(); }); });
  }
})();
