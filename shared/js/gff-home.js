/* ============================================================================
   GFF prototype — persona home page (REQ_FUN_02 user info + REQ_FUN_03–06
   pending items). Renders into <main id="gff-page" data-gff-home>.
   Replace per persona with a hand-built page once that persona's home is
   designed; this keeps every persona clickable from day one.
   ========================================================================== */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var page = document.querySelector("#gff-page[data-gff-home]");
    if (!page) return;
    var p = window.GFF_PERSONA(document.body.dataset.persona);
    var u = p.user;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

    var tiles = p.pending.map(function (x) {
      var tone = x.tone === "alert" ? " gff-kpi-alert" : x.tone === "warning" ? " gff-kpi-warning" : "";
      return '<a href="' + (x.href || "#") + '" class="gff-kpi' + tone + '"' + (x.href ? "" : " data-not-built") + '>' +
        '<span class="gff-kpi-value">' + x.value + '</span>' +
        '<span class="gff-kpi-label" data-i18n="' + x.key + '"></span></a>';
    }).join("");

    page.innerHTML =
      '<div class="gff-page-header">' +
        '<div>' +
          '<span class="text-eyebrow"><span>' + p.code + '</span> · <span data-i18n="persona.' + p.id + '.name"></span></span>' +
          '<h1 class="mx-title" data-i18n="home.greeting" data-i18n-vars=\'{"name":"' + esc(u.name.split(" ")[0]) + '"}\'></h1>' +
          '<p class="gff-page-header-context" data-i18n="persona.' + p.id + '.summary"></p>' +
        '</div>' +
      '</div>' +

      (p.status === "placeholder"
        ? '<div class="alert alert-warning" role="note"><strong data-i18n="persona.status.placeholder"></strong> — <span data-i18n="persona.' + p.id + '.summary"></span></div>'
        : '') +

      (tiles
        ? '<h2 class="h6 gff-section-title" data-i18n="home.pending"></h2><div class="gff-grid gff-grid-kpi">' + tiles + '</div>'
        : '') +

      '<h2 class="h6 gff-section-title" data-i18n="home.userInfo"></h2>' +
      '<div class="gff-card"><dl class="gff-dl">' +
        '<dt data-i18n="field.userName"></dt><dd>' + esc(u.name) + '</dd>' +
        '<dt data-i18n="app.badge"></dt><dd class="gff-code">' + esc(u.badge) + '</dd>' +
        '<dt data-i18n="app.defaultTent"></dt><dd><span class="gff-code">' + esc(u.tent) + '</span> · ' + esc(u.tentName) + '</dd>' +
        '<dt data-i18n="app.site"></dt><dd>' + esc(u.site) + '</dd>' +
        (u.workCenter ? '<dt data-i18n="field.workCenter"></dt><dd class="gff-code">' + esc(u.workCenter) + '</dd>' : '') +
        (u.machine ? '<dt data-i18n="field.machine"></dt><dd>' + esc(u.machine) + '</dd>' : '') +
      '</dl></div>' +

      '<div class="alert alert-info gff-section-title" role="note">' +
        '<strong data-i18n="home.placeholder.title"></strong><br>' +
        '<span data-i18n="home.placeholder.body" data-i18n-vars=\'{"persona":"@persona.' + p.id + '.name"}\'></span>' +
      '</div>';

    page.querySelectorAll("[data-not-built]").forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); window.GFF_SHELL && window.GFF_SHELL.toast("home.placeholder.title"); });
    });
    window.GFF_I18N.apply(page);
  });
})();
