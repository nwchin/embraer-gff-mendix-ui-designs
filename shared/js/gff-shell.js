/* ============================================================================
   GFF prototype — app shell
   ----------------------------------------------------------------------------
   Wraps a persona page in an Atlas-style layout and adds the prototype bar.

   Page contract (see personas/_template.html):
     <body data-persona="p4" data-nav="nav.home" data-root="../../">
       <main id="gff-page"> …page content (Atlas widget markup)… </main>
     Scripts: strings.js → gff-i18n.js → personas.js → master-data.js → gff-shell.js

   Layouts (persona.layout):
     "sidebar" → Atlas_Default / Atlas_Sidebar: Deep Blue navigation tree + white topbar
     "topbar"  → Atlas_Topbar: horizontal menu bar, used for the P4 machine terminal
   Everything in .gff-proto-* is prototype chrome, not part of the GFF app.
   ========================================================================== */
(function () {
  var I = window.GFF_I18N;
  var t = function (k, v) { return I.t(k, v); };

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function icon(name, filled) {
    return el("span", { "class": (filled ? "mx-icon-filled" : "mx-icon-lined") + " mx-icon-" + name, "aria-hidden": "true" });
  }
  function i18n(key, tag, cls) {
    return el(tag || "span", { "data-i18n": key, "class": cls || "" });
  }
  function initials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (s) { return s[0]; }).join("").toUpperCase();
  }

  // --- Toast (Mendix-style message bar) ----------------------------------
  var toastTimer;
  function toast(key, vars, tone) {
    var host = document.querySelector(".gff-toast") || document.body.appendChild(el("div", { "class": "gff-toast", role: "status", "aria-live": "polite" }));
    host.className = "gff-toast gff-toast-" + (tone || "info") + " is-visible";
    host.textContent = t(key, vars);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { host.classList.remove("is-visible"); }, 3200);
  }

  // --- Language selector (part of the app: functional requirement) -------
  function langSwitch() {
    var wrap = el("div", { "class": "gff-lang", role: "group", "data-i18n-attr": "aria-label:app.language" }, [icon("globe")]);
    I.supported.forEach(function (l) {
      var b = el("button", { type: "button", "class": "gff-lang-btn", "data-lang": l,
        "data-i18n-attr": "title:" + (l === "en" ? "app.lang.en" : "app.lang.pt") },
        [i18n(l === "en" ? "app.lang.short.en" : "app.lang.short.pt")]);
      b.addEventListener("click", function () { I.setLang(l); });
      wrap.appendChild(b);
    });
    function sync() {
      wrap.querySelectorAll(".gff-lang-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.lang === I.lang));
      });
    }
    I.onChange(sync); sync();
    return wrap;
  }

  // --- User block ---------------------------------------------------------
  function userBlock(p) {
    var u = window.GFF_CURRENT_USER || p.user;
    return el("div", { "class": "gff-user" }, [
      el("div", { "class": "gff-user-text" }, [
        el("span", { "class": "gff-user-name", text: u.name }),
        el("span", { "class": "gff-user-meta" }, [
          i18n("app.badge"), document.createTextNode(" "), el("span", { "class": "gff-code", text: u.badge }),
          p.noTent ? null : document.createTextNode(" · "), p.noTent ? null : i18n("app.tent"), p.noTent ? null : document.createTextNode(" "), p.noTent ? null : el("span", { "class": "gff-code gff-user-tent", text: u.tent })
        ])
      ]),
      el("span", { "class": "gff-avatar", "aria-hidden": "true", text: initials(u.name) })
    ]);
  }

  function logo(root, white) {
    return el("img", { "class": "gff-logo", alt: "Embraer", src: root + "shared/img/" + (white ? "embraer-logo-white.svg" : "embraer-logo-blue.svg") });
  }

  function navLink(item, active, root, persona) {
    var a = el("a", { href: item.built ? (item.href.charAt(0) === "@" ? root + item.href.slice(1) : item.href) : "#", role: "menuitem", "class": active ? "active" : "", "data-i18n-attr": "title:" + item.key },
      [item.icon ? icon(item.icon) : null, i18n(item.key)]);
    if (active) a.setAttribute("aria-current", "page");
    if (!item.built) {
      a.addEventListener("click", function (e) { e.preventDefault(); toast("home.placeholder.title", null, "info"); });
      a.classList.add("gff-not-built");
    }
    return a;
  }

  // --- Kiosk sign-out (shared screen: always visible) -----------------------
  function logoutBtn(root, p) {
    var b = el("button", { type: "button", "class": "btn mx-button btn-default gff-logout" }, [icon("logout"), i18n("app.logout")]);
    b.addEventListener("click", function () {
      document.dispatchEvent(new CustomEvent("gff:logout"));
      if (window.GFF_TENT) window.GFF_TENT.clear();      // the next sign-in picks its tent again
      window.location.href = (p.kiosk && p.kiosk.loginHref) || "index.html";
    });
    return b;
  }

  // --- Sidebar layout (Atlas_Default) -------------------------------------
  // Groups with children are accordions: the group holding the current page starts open, others closed.
  // Items tagged env:"machining" only show for operators whose tents are machining tents (prototype profile, see personas/p2/p2-data.js)
  function envOk(item) {
    var prof = "machining"; try { prof = sessionStorage.getItem("gff.p2.profile") || "machining"; } catch (e) { /* ignore */ }
    return !item.env || item.env === prof;
  }
  function buildSidebar(p, root, activeKey) {
    var ul = el("ul", { role: "menu" });
    p.nav.filter(envOk).forEach(function (item) {
      var hasActiveChild = (item.children || []).filter(envOk).some(function (c) { return c.key === activeKey; });
      var isActive = item.key === activeKey;
      var li = el("li", { role: "none", "class": (isActive || hasActiveChild ? "active" : "") }, []);
      if (item.children) {
        var open = hasActiveChild || isActive;
        var id = "gff-sub-" + item.key.replace(/\W/g, "-");
        var head = el("button", { type: "button", "class": "gff-nav-group" + (open ? " is-open" : ""), "aria-expanded": String(open), "aria-controls": id,
          "data-i18n-attr": "title:" + item.key },
          [item.icon ? icon(item.icon) : null, i18n(item.key), el("span", { "class": "gff-nav-caret" }, [icon("chevron-down")])]);
        var sub = el("ul", { role: "menu", id: id, "class": "gff-subnav" + (open ? " is-open" : "") });
        item.children.filter(envOk).forEach(function (c) { sub.appendChild(el("li", { role: "none" }, [navLink(c, c.key === activeKey, root, p)])); });
        head.addEventListener("click", function () {
          var shell = document.querySelector(".gff-shell");
          if (shell.classList.contains("gff-sidebar-collapsed")) shell.classList.remove("gff-sidebar-collapsed");   // rail: expand first
          var willOpen = head.getAttribute("aria-expanded") !== "true";
          ul.querySelectorAll(".gff-nav-group").forEach(function (h) { h.setAttribute("aria-expanded", "false"); h.classList.remove("is-open"); });
          ul.querySelectorAll(".gff-subnav").forEach(function (u) { u.classList.remove("is-open"); });
          if (willOpen) { head.setAttribute("aria-expanded", "true"); head.classList.add("is-open"); sub.classList.add("is-open"); }
        });
        li.appendChild(head); li.appendChild(sub);
      } else {
        li.appendChild(navLink(item, isActive, root, p));
      }
      ul.appendChild(li);
    });
    return el("aside", { "class": "region-sidebar", id: "gff-sidebar", "data-i18n-attr": "aria-label:app.menu" }, [
      el("nav", { "class": "mx-navigationtree" }, [el("div", { "class": "navbar-inner" }, [ul])])
    ]);
  }

  // --- Topbar menu (Atlas_Topbar) -----------------------------------------
  function buildTopMenu(p, root, activeKey) {
    var ul = el("ul", { "class": "nav navbar-nav", role: "menubar" });
    p.nav.forEach(function (item) {
      ul.appendChild(el("li", { role: "none", "class": "mx-navbar-item" + (item.key === activeKey ? " active" : "") }, [navLink(item, item.key === activeKey, root, p)]));
    });
    return el("nav", { "class": "navbar mx-navbar gff-topmenu", "data-i18n-attr": "aria-label:app.menu" }, [ul]);
  }

  // --- Prototype bar (NOT part of the app) ---------------------------------
  function buildProtoBar(p, root) {
    var select = el("select", { "class": "gff-proto-select", id: "gff-proto-persona", "data-i18n-attr": "aria-label:proto.bar.persona" });
    (window.GFF_PERSONAS || []).forEach(function (x) {
      var o = el("option", { value: x.id });
      o.textContent = x.code + " · " + t("persona." + x.id + ".name");
      if (x.id === p.id) o.selected = true;
      select.appendChild(o);
    });
    I.onChange(function () {
      Array.prototype.forEach.call(select.options, function (o) {
        var x = window.GFF_PERSONA(o.value); o.textContent = x.code + " · " + t("persona." + x.id + ".name");
      });
    });
    select.addEventListener("change", function () {
      try { sessionStorage.removeItem("gff.actAs"); } catch (e) { /* ignore */ }
      window.location.href = root + "personas/" + select.value + "/index.html";
    });
    var hide = el("button", { type: "button", "class": "gff-proto-icon", "data-i18n-attr": "title:proto.bar.hide,aria-label:proto.bar.hide", text: "×" });
    var extras = el("span", { "class": "gff-proto-extras" });
    (protoControls || []).forEach(function (c) { extras.appendChild(c); });
    if (!document.body.hasAttribute("data-public")) {
      var nl = el("button", { type: "button", "class": "gff-proto-btn", "data-i18n": "proto.p2.newLogin" });
      nl.addEventListener("click", function () { TENT.clear(); location.reload(); });      // next page load asks for the tent again
      extras.appendChild(nl);
    }
    var bar = el("div", { "class": "gff-proto-bar", role: "region", "data-i18n-attr": "aria-label:proto.bar.label" }, [
      el("span", { "class": "gff-proto-tag" }, [i18n("proto.bar.label")]),
      select,
      extras,
      el("a", { "class": "gff-proto-link", href: root + "index.html" }, [i18n("proto.bar.hub")]),
      hide
    ]);
    hide.addEventListener("click", function () { bar.classList.add("is-hidden"); });
    document.addEventListener("keydown", function (e) {
      if (!e.altKey) return;
      if (e.code === "KeyH") { e.preventDefault(); bar.classList.toggle("is-hidden"); }
      if (e.code === "KeyP") { e.preventDefault(); bar.classList.remove("is-hidden"); select.focus(); }
    });
    return bar;
  }


  // --- Tent scope (all personas) ------------------------------------------
  // A user works in ONE tent at a time. The tent is chosen once per sign-in session in a full-screen picker and can be switched
  // from the header chip ("Trocar de tenda") without signing out. Users get only machining tents or only FOE tents.
  // Mendix: tent list = users' assigned tents (IGA role + GFF assignment); current tent = session variable; picker = pop-up page.
  I.extend({
    "pt-BR": {
      "proto.p2.profile": "Perfil", "proto.p2.newLogin": "Simular novo login",
      "p2.tent.pickTitle": "Em qual tenda você vai operar?",
      "p2.tent.pickSub": "Todas as telas ficam limitadas à tenda escolhida. Você pode trocar a qualquer momento, sem sair.",
      "p2.tent.typeMach": "Tendas de Usinagem", "p2.tent.typeFoe": "Tendas FOE (Logística)",
      "p2.tent.switch": "Trocar de tenda", "p2.tent.current": "atual", "p2.tent.cancel": "Cancelar", "p2.tent.items": "{n} itens",
      "p2.tent.search": "Buscar tenda por código ou nome", "p2.tent.empty": "Nenhuma tenda encontrada para \"{q}\".", "p2.tent.count": "{n} tendas", "p2.tent.countOf": "{n} de {m} tendas"
    },
    "en": {
      "proto.p2.profile": "Profile", "proto.p2.newLogin": "Simulate new sign-in",
      "p2.tent.pickTitle": "Which tent are you working in?",
      "p2.tent.pickSub": "Every screen is scoped to the tent you choose. You can switch at any time without signing out.",
      "p2.tent.typeMach": "Machining tents", "p2.tent.typeFoe": "FOE (Logistics) tents",
      "p2.tent.switch": "Switch tent", "p2.tent.current": "current", "p2.tent.cancel": "Cancel", "p2.tent.items": "{n} items",
      "p2.tent.search": "Search tents by code or name", "p2.tent.empty": "No tents match \"{q}\".", "p2.tent.count": "{n} tents", "p2.tent.countOf": "{n} of {m} tents"
    }
  });
  var TENT = (function () {
    var PKEY = "gff.p2.profile";
    function ss(k, v) {
      try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { /* ignore */ }
      return null;
    }
    function persona() {
      var pid = document.body.dataset.persona;
      return pid === "p2" && ss("gff.actAs") === "p1" ? "p1" : pid;
    }
    function scope() { return window.GFF_TENT_SCOPE || { profiles: { machining: [], foe: [] } }; }
    function profile() { var v = ss(PKEY); return scope().profiles[v] ? v : "machining"; }
    function mine() {
      var pid = persona(), sc = scope(), codes = pid === "p2" ? sc.profiles[profile()] : (sc[pid] || sc.profiles.machining);
      return (window.GFF_TENTS || []).filter(function (x) { return codes.indexOf(x.code) >= 0; });
    }
    function key() { return "gff.tent." + persona(); }
    function info(c) { return (window.GFF_TENTS || []).filter(function (x) { return x.code === c; })[0] || { code: c || "", name: "", type: "machining" }; }
    function needsPick() { var c = ss(key()); return !mine().some(function (x) { return x.code === c; }); }
    function current() { var c = ss(key()), m = mine(); return m.some(function (x) { return x.code === c; }) ? c : (m[0] ? m[0].code : ""); }
    function esc(v) { return String(v == null ? "" : v).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

    function syncChip() {
      var host = document.querySelector(".gff-topbar-tent"), c = current();
      if (host && c && !document.body.hasAttribute("data-public")) {
        var x = info(c);
        host.innerHTML = '<span class="gff-code">' + esc(x.code) + "</span> · " + esc(x.name) +
          ' <button type="button" class="btn mx-button btn-default p2-tent-switch" title="' + esc(t("p2.tent.switch")) + '">' + icon("swap").outerHTML + "<span>" + esc(t("p2.tent.switch")) + "</span></button>";
        host.querySelector(".p2-tent-switch").addEventListener("click", function () { open({}); });
      }
      var u = document.querySelector(".gff-user-tent"); if (u && c) u.textContent = c;
    }
    function set(c) {
      ss(key(), c);
      if (persona() === "p1") ss(PKEY, info(c).type);   // P1 holds one tent of each kind: the tent decides the P2 profile
      syncChip();
      document.dispatchEvent(new CustomEvent("gff:tentchange", { detail: { tent: c } }));
    }

    // Full-screen "Choose your tent" picker. opts.first: sign-in step (no cancel); opts.done: callback after choosing.
    function open(opts) {
      opts = opts || {};
      var prev = document.querySelector(".p2-tent-picker"); if (prev) prev.parentNode.removeChild(prev);
      var cur = ss(key()), list = mine();
      var host = document.createElement("div");
      host.className = "p2-tent-picker"; host.setAttribute("role", "dialog"); host.setAttribute("aria-modal", "true"); host.setAttribute("aria-labelledby", "p2-tp-title");
      var onKey = function (e) { if (e.key === "Escape" && !opts.first) close(); };
      var close = function () { if (host.parentNode) host.parentNode.removeChild(host); document.removeEventListener("keydown", onKey); };
      // Mendix: pop-up page "Tent_Select" = Text box (search) + List view over the user's assigned tents, filtered by the search text.
      // Each List view row: type icon (cog = Usinagem, shipment box = Logística/FOE), code, name, items count, "current" badge.
      var query = "";
      var typeLabel = function (x) { return t(x.type === "foe" ? "p2.tent.typeFoe" : "p2.tent.typeMach"); };
      var norm = function (v) { return String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
      var rows = function () {
        var q = norm(query).trim();
        var hits = list.filter(function (x) { return !q || norm(x.code + " " + x.name + " " + typeLabel(x)).indexOf(q) >= 0; });
        host.querySelector(".p2-tp-count").textContent = q ? t("p2.tent.countOf", { n: hits.length, m: list.length }) : t("p2.tent.count", { n: list.length });
        host.querySelector(".p2-tp-list").innerHTML = hits.length ? hits.map(function (x) {
          var meta = window.P2 && window.P2.items ? t("p2.tent.items", { n: window.P2.items(x.code).length }) : "";
          return '<li class="mx-name-listItem"><button type="button" class="p2-tp-row' + (x.code === cur ? " is-current" : "") + '" data-code="' + esc(x.code) + '">' +
            '<span class="p2-tp-icon is-' + esc(x.type) + '" title="' + esc(typeLabel(x)) + '">' + icon(x.type === "foe" ? "shipment-box" : "cog").outerHTML + "</span>" +
            '<span class="p2-tp-text"><span class="p2-tp-code gff-code">' + esc(x.code) + '</span><span class="p2-tp-name">' + esc(x.name) + "</span></span>" +
            '<span class="p2-tp-meta text-muted">' + esc(typeLabel(x)) + (meta ? " · " + esc(meta) : "") + "</span>" +
            (x.code === cur ? '<span class="badge mx-badge label-info p2-tp-current">' + esc(t("p2.tent.current")) + "</span>" : "") + "</button></li>";
        }).join("") : '<li class="mx-listview-empty p2-tp-empty text-muted">' + esc(t("p2.tent.empty", { q: query })) + "</li>";
        Array.prototype.forEach.call(host.querySelectorAll(".p2-tp-row"), function (b) {
          b.addEventListener("click", function () {
            var changed = b.dataset.code !== cur;
            set(b.dataset.code); close();
            if (opts.done) opts.done();
            else if (changed && document.body.dataset.p2) location.href = "index.html";   // P2 screens land on the new tent's dashboard
          });
        });
      };
      var draw = function () {
        host.innerHTML = '<div class="p2-tp-panel mx-dialog-body">' +
          '<img class="p2-tp-logo" alt="Embraer" src="' + (document.body.dataset.root || "../../") + 'shared/img/embraer-logo-blue.svg">' +
          '<h1 id="p2-tp-title" class="mx-title">' + t("p2.tent.pickTitle") + '</h1><p class="text-muted">' + t("p2.tent.pickSub") + "</p>" +
          '<div class="mx-listview mx-name-listViewTents"><div class="mx-listview-searchbar form-group">' +
            '<div class="p2-tp-search">' + icon("search").outerHTML +
            '<input type="search" class="form-control mx-textbox-input p2-tp-q" autocomplete="off" placeholder="' + esc(t("p2.tent.search")) + '" aria-label="' + esc(t("p2.tent.search")) + '" value="' + esc(query) + '"></div>' +
            '<span class="p2-tp-count text-muted" aria-live="polite"></span></div>' +
          '<ul class="p2-tp-list" role="list"></ul></div>' +
          (opts.first ? "" : '<div class="p2-tp-actions"><button type="button" class="btn mx-button btn-default" id="p2-tp-cancel"><span>' + t("p2.tent.cancel") + "</span></button></div>") + "</div>";
        rows();
        var q = host.querySelector(".p2-tp-q");
        q.addEventListener("input", function () { query = q.value; rows(); });
        q.addEventListener("keydown", function (e) {
          var first = host.querySelector(".p2-tp-row");
          if (e.key === "Enter" && first) { e.preventDefault(); first.click(); }
          else if (e.key === "ArrowDown" && first) { e.preventDefault(); first.focus(); }
        });
        host.addEventListener("keydown", function (e) {
          if (e.target.classList && e.target.classList.contains("p2-tp-row") && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            var all = Array.prototype.slice.call(host.querySelectorAll(".p2-tp-row")), i = all.indexOf(e.target) + (e.key === "ArrowDown" ? 1 : -1);
            if (i < 0) q.focus(); else if (all[i]) all[i].focus();
          }
        });
        var cb = host.querySelector("#p2-tp-cancel"); if (cb) cb.addEventListener("click", close);
        q.focus();
      };
      document.addEventListener("keydown", onKey);
      document.body.appendChild(host); draw(); I.onChange(function () { if (host.isConnected) draw(); });
    }

    return {
      persona: persona, profile: profile, mine: mine, info: info, current: current, needsPick: needsPick, open: open, set: set, syncChip: syncChip,
      setProfile: function (v) { ss(PKEY, v); ss(key(), null); },
      clear: function () { ss(key(), null); }
    };
  })();
  window.GFF_TENT = TENT;

  function build() {
    var body = document.body;
    // P1 (Monitor) acts as P2: P2 screens opened from the P1 menu keep the P1 menu and user (flag cleared when another persona is picked)
    var pid = body.dataset.persona;
    try {
      if (pid === "p1") sessionStorage.setItem("gff.actAs", "p1");
      else if (pid === "p2" && sessionStorage.getItem("gff.actAs") === "p1") pid = "p1";
      else sessionStorage.removeItem("gff.actAs");
    } catch (e) { /* ignore */ }
    var p = window.GFF_PERSONA(pid);
    if (!p) { console.error("Unknown persona", body.dataset.persona); return; }
    var root = body.dataset.root || "../../";
    var activeKey = body.dataset.nav || "nav.home";
    var page = document.getElementById("gff-page");

    var menuBtn = el("button", { type: "button", "class": "btn mx-button btn-default gff-menu-toggle", "aria-controls": "gff-sidebar", "aria-expanded": "false",
      "data-i18n-attr": "aria-label:app.toggleMenu,title:app.toggleMenu" }, [icon("navigation-menu", true)]);

    var context = el("div", { "class": "gff-topbar-context" }, [
      el("span", { "class": "text-eyebrow" }, [i18n("app.fullName")]),
      el("span", { "class": "gff-topbar-tent" }, [el("span", { "class": "gff-code", text: p.user.tent }), document.createTextNode(" · " + p.user.tentName)])
    ]);
    if (p.noTent) context = el("div", { "class": "gff-topbar-context" }, [          // P0 admin: not scoped to one tent
      el("span", { "class": "text-eyebrow" }, [i18n("app.fullName")]),
      el("span", { "class": "gff-topbar-scope", "data-i18n": "p0.scope" })
    ]);
    var kiosk = p.layout === "kiosk";
    var isPublic = body.hasAttribute("data-public");   // e.g. kiosk login: nobody signed in yet
    if (kiosk && p.kiosk) {
      context = el("div", { "class": "gff-topbar-context" }, [
        el("span", { "class": "text-eyebrow" }, [i18n(p.kiosk.labelKey)]),
        el("span", { "class": "gff-topbar-tent" }, [el("span", { "class": "gff-code", text: p.kiosk.tent }), document.createTextNode(" · " + p.kiosk.tentName)])
      ]);
    }
    var topbarLeft = el("div", { "class": "gff-topbar-left" }, [p.layout === "sidebar" ? menuBtn : null]);
    if (p.layout === "topbar" || p.layout === "sidebar" || kiosk) {
      topbarLeft.appendChild(el("a", { "class": "gff-topbar-brand", href: kiosk && p.kiosk && !isPublic ? (p.kiosk.homeHref || "index.html") : "index.html" }, [logo(root, false), el("span", { "class": "gff-appname" }, [i18n("app.name")])]));
    }
    topbarLeft.appendChild(context);

    var topbar = el("header", { "class": "region-topbar" }, [
      el("div", { "class": "gff-topbar-row" }, [
        topbarLeft,
        el("div", { "class": "gff-topbar-right" }, kiosk
          ? [langSwitch(), isPublic ? null : userBlock(p), isPublic ? null : logoutBtn(root, p)]
          : [langSwitch(), userBlock(p)])
      ]),
      // Atlas_Topbar: menu bar on its own row (wide touch targets on the machine terminal)
      p.layout === "topbar" ? el("div", { "class": "gff-topbar-navrow" }, [buildTopMenu(p, root, activeKey)]) : null
    ]);

    var content = el("div", { "class": "region-content", id: "gff-content", tabindex: "-1" }, [el("div", { "class": "mx-placeholder" })]);
    content.firstChild.appendChild(page);

    var sidebarLayout = p.layout === "sidebar";
    var main = el("div", { "class": "gff-main" }, sidebarLayout ? [content] : [topbar, content]);
    var shell = el("div", {
      "class": "mx-page layout-atlas gff-shell gff-layout-" + p.layout + (p.touch ? " gff-touch" : "") + (isPublic ? " gff-public" : ""),
      "data-persona": p.id
    }, [
      el("a", { "class": "gff-skip", href: "#gff-content" }, [i18n("app.skipToContent")]),
      sidebarLayout ? topbar : null,
      sidebarLayout ? el("div", { "class": "gff-body" }, [buildSidebar(p, root, activeKey), main]) : null,
      sidebarLayout ? null : main
    ]);

    body.insertBefore(shell, body.firstChild);
    body.appendChild(buildProtoBar(p, root));
    body.classList.add("gff-ready", "profile-desktop");

    // Menu toggle (left of the branding): icon rail on desktop, slide-in drawer on small screens
    var narrow = function () { return window.matchMedia("(max-width: 991px)").matches; };
    try { if (localStorage.getItem("gff.sidebar") === "collapsed") shell.classList.add("gff-sidebar-collapsed"); } catch (e) { /* ignore */ }
    menuBtn.addEventListener("click", function () {
      if (narrow()) {
        var open = shell.classList.toggle("gff-nav-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      } else {
        var on = shell.classList.toggle("gff-sidebar-collapsed");
        menuBtn.setAttribute("aria-expanded", String(!on));
        try { localStorage.setItem("gff.sidebar", on ? "collapsed" : "open"); } catch (e) { /* private mode */ }
      }
    });

    document.title = t(activeKey) + " · " + t("app.name") + " · " + p.code;
    I.onChange(function () { document.title = t(activeKey) + " · " + t("app.name") + " · " + p.code; });
    I.apply(document);

    // Tent switching for every persona (kiosk login screen excluded: nobody is signed in yet)
    if (!isPublic && !p.noTent) {
      TENT.syncChip(); I.onChange(TENT.syncChip);
      if (!p.noTent && TENT.needsPick() && !body.dataset.p2) TENT.open({ first: true });   // P2 screens open it from their own boot (they render data after the choice)
    }
  }

  // Pages can add prototype-only controls (scenario switches, demo reset) before DOMContentLoaded
  var protoControls = [];
  function addProtoControl(node) { protoControls.push(node); }

  window.GFF_SHELL = { toast: toast, icon: icon, el: el, addProtoControl: addProtoControl };
  document.addEventListener("DOMContentLoaded", build);
})();
