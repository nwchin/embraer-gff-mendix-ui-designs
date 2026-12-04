/* ============================================================================
   GFF prototype — i18n runtime
   ----------------------------------------------------------------------------
   Markup:
     <span data-i18n="nav.home"></span>                     → textContent
     <input data-i18n-attr="placeholder:app.search">        → attribute(s)
     <span data-i18n="home.greeting" data-i18n-vars='{"name":"Ana"}'>
   JS:
     GFF_I18N.t("msg.requestCreated", { no: "6480613" })
     GFF_I18N.setLang("en")   GFF_I18N.toggle()   GFF_I18N.lang
     GFF_I18N.extend({ "pt-BR": {...}, "en": {...} })   // flow-specific strings
     GFF_I18N.onChange(fn)                              // re-render dynamic UI
   Language source, in order: ?lang= URL param → saved choice → pt-BR.
   In the Mendix app this is System.Language on the user (Account settings /
   topbar language selector), with pt_BR as the default language.
   ========================================================================== */
(function () {
  var DEFAULT = "pt-BR";
  var SUPPORTED = ["pt-BR", "en"];
  var STORE_KEY = "gff.prototype.lang";
  var listeners = [];
  var dict = window.GFF_STRINGS || { "pt-BR": {}, en: {} };

  function normalize(l) {
    if (!l) return null;
    l = String(l).toLowerCase();
    if (l.indexOf("pt") === 0) return "pt-BR";
    if (l.indexOf("en") === 0) return "en";
    return null;
  }

  function readStored() {
    try { return window.localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function writeStored(v) {
    try { window.localStorage.setItem(STORE_KEY, v); } catch (e) { /* storage unavailable: keep in memory */ }
  }

  var params = new URLSearchParams(window.location.search);
  var lang = normalize(params.get("lang")) || normalize(readStored()) || DEFAULT;

  function format(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] !== undefined ? vars[k] : m;
    });
  }

  function t(key, vars, forceLang) {
    var l = forceLang || lang;
    var v = (dict[l] && dict[l][key]);
    if (v === undefined) v = dict[DEFAULT] && dict[DEFAULT][key];
    if (v === undefined) {
      if (window.console) console.warn("[i18n] missing key:", key);
      return "⟦" + key + "⟧";
    }
    return format(v, vars);
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      var vars = null;
      if (el.dataset.i18nVars) { try { vars = JSON.parse(el.dataset.i18nVars); } catch (e) { vars = null; } }
      // Resolve {persona}-style vars that are themselves keys: data-i18n-vars='{"persona":"@persona.p1.name"}'
      if (vars) Object.keys(vars).forEach(function (k) {
        if (typeof vars[k] === "string" && vars[k].charAt(0) === "@") vars[k] = t(vars[k].slice(1));
      });
      el.textContent = t(el.dataset.i18n, vars);
    });
    root.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(",").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    root.querySelectorAll("[data-lang-only]").forEach(function (el) {
      el.hidden = normalize(el.dataset.langOnly) !== lang;
    });
  }

  function setLang(l, opts) {
    var n = normalize(l);
    if (!n || SUPPORTED.indexOf(n) < 0) return;
    lang = n;
    api.lang = n;
    document.documentElement.lang = n;
    if (!opts || opts.persist !== false) writeStored(n);
    apply(document);
    listeners.forEach(function (fn) { try { fn(n); } catch (e) { console.error(e); } });
  }

  function extend(more) {
    Object.keys(more || {}).forEach(function (l) {
      dict[l] = dict[l] || {};
      Object.keys(more[l]).forEach(function (k) { dict[l][k] = more[l][k]; });
    });
  }

  // Locale-aware formatting helpers (dates/numbers follow the UI language)
  function fmtDate(d, withTime) {
    if (!(d instanceof Date)) d = new Date(d);
    var o = { day: "2-digit", month: "2-digit", year: "numeric" };
    if (withTime) { o.hour = "2-digit"; o.minute = "2-digit"; }
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "pt-BR", o).format(d);
  }
  function fmtNumber(n, digits) {
    return new Intl.NumberFormat(lang === "en" ? "en-US" : "pt-BR", {
      minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0
    }).format(n);
  }

  var api = {
    get lang() { return lang; },
    set lang(v) { /* use setLang */ },
    supported: SUPPORTED,
    t: t,
    apply: apply,
    setLang: setLang,
    toggle: function () { setLang(lang === "pt-BR" ? "en" : "pt-BR"); },
    extend: extend,
    onChange: function (fn) { listeners.push(fn); },
    fmtDate: fmtDate,
    fmtNumber: fmtNumber
  };
  window.GFF_I18N = api;

  document.documentElement.lang = lang;
  document.addEventListener("DOMContentLoaded", function () { apply(document); });
  document.addEventListener("keydown", function (e) {
    if (e.altKey && (e.key === "l" || e.key === "L" || e.code === "KeyL")) { e.preventDefault(); api.toggle(); }
  });
})();
