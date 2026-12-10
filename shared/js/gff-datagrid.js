/* ============================================================================
   GFF prototype — Mendix Data Grid 2 (DOM + behaviour)
   ----------------------------------------------------------------------------
   STANDING RULE: every data table in the prototype is a Data Grid 2, built with
   this helper, so the markup maps 1:1 to the Studio Pro widget. Never hand-roll
   <table> lists for data (static key/value <dl> and simple <ul> lists are fine).

   Markup reference: the rendered Data Grid 2 from the Atlas Design System site
   (https://atlasdesignsystem.mendixcloud.com/p/datagrid-2), pasted by Nick on
   8 Dec 2026. Structure:
     .widget-datagrid
       .widget-datagrid-top-bar > .widget-datagrid-padding-top > .widget-datagrid-tb-start / -tb-end
       .widget-datagrid-header.header-filters  (text filter, drop-down filter, Reset button)
       .widget-datagrid-content > .widget-datagrid-grid.table[role=grid]
           .widget-datagrid-grid-head > .tr > .th[aria-sort] > .column-container > .column-header (+ .column-resizer)
                                              .th.column-selector > .column-selector-button
           .widget-datagrid-grid-body.table-content > .grid-mock-header + .tr[aria-selected] > .td[data-position]
       .widget-datagrid-footer > .widget-datagrid-paging-bottom > .pagination-bar > .paging-status

   Behaviour implemented for the prototype: column sort (aria-sort), text filter,
   drop-down filter, Reset, column selector (show/hide), column resize, click
   selection (single/multi), "n of total" status. Paging buttons are not used:
   the prototype lists are short ("infinite" loading, all rows shown).
   Approximations (not in the pasted HTML, confirm against Studio Pro):
   sort-direction icons, filter-type menu items, column-selector menu markup.

   Usage:
     var g = GFF_GRID.mount(el, {
       id: "stock", selectable: "click"|"multi"|false, clickable: bool,
       columns: [{ id, title, align:"left|right|center", width:"minmax(120px, 1fr)",
                   sort: function (row) {…}, cell: function (row) → html, custom: bool, wrap: bool }],
       rows: [...], rowKey: function (row), selectedKeys: [key…], onRowClick: function (row, ev),
       filters: [{ type:"text", placeholder, value, text: function (row) → string },
                 { type:"dropdown", label, options:[{value,label}], match: function (row, value) },
                 { type:"date", label, from: "YYYY-MM-DD", date: function (row) → ISO date }],
       topStart: html, topEnd: html, emptyKey: "app.empty"
     });
     g.setRows(rows); g.selected() → rows; g.refresh();
   ========================================================================== */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var SORT_SVG = '<svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="arrows-alt-v" class="svg-inline--fa fa-arrows-alt-v fa-w-8" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512"><path fill="currentColor" d="M214.059 377.941H168V134.059h46.059c21.382 0 32.09-25.851 16.971-40.971L144.971 7.029c-9.373-9.373-24.568-9.373-33.941 0L24.971 93.088c-15.119 15.119-4.411 40.971 16.971 40.971H88v243.882H41.941c-21.382 0-32.09 25.851-16.971 40.971l86.059 86.059c9.373 9.373 24.568 9.373 33.941 0l86.059-86.059c15.12-15.119 4.412-40.971-16.97-40.971z"></path></svg>';
  var ASC_SVG = '<svg aria-hidden="true" focusable="false" data-icon="arrow-up" class="svg-inline--fa fa-arrow-up fa-w-8" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512"><path fill="currentColor" d="M128 40 L236 168 H168 V472 H88 V168 H20 Z"></path></svg>';
  var DESC_SVG = '<svg aria-hidden="true" focusable="false" data-icon="arrow-down" class="svg-inline--fa fa-arrow-down fa-w-8" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512"><path fill="currentColor" d="M128 472 L20 344 H88 V40 H168 V344 H236 Z"></path></svg>';
  var CLEAR_SVG = '<svg width="14" height="14" viewBox="0 0 32 32" class="widget-dropdown-filter-clear-icon"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" d="M27.71 5.71004L26.29 4.29004L16 14.59L5.71004 4.29004L4.29004 5.71004L14.59 16L4.29004 26.29L5.71004 27.71L16 17.41L26.29 27.71L27.71 26.29L17.41 16L27.71 5.71004Z"></path></svg>';
  var CARET_SVG = '<svg width="16" height="16" viewBox="0 0 32 32" class="widget-dropdown-filter-state-icon"><path d="M16 23.41L4.29004 11.71L5.71004 10.29L16 20.59L26.29 10.29L27.71 11.71L16 23.41Z"></path></svg>';
  var EYE_SVG = '<svg aria-hidden="true" focusable="false" data-prefix="far" data-icon="eye" class="svg-inline--fa fa-eye fa-w-18" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.589893 7.715C0.724893 7.52 3.91989 3 7.99989 3C12.0799 3 15.2749 7.52 15.4099 7.715L15.6099 8L15.4099 8.285C15.2749 8.48 12.0799 13 7.99989 13C3.91989 13 0.724893 8.48 0.589893 8.285L0.389893 8L0.589893 7.715ZM1.62489 8C2.37489 8.96 4.98989 12 7.99989 12C11.0099 12 13.6249 8.96 14.3749 8C13.6249 7.04 11.0099 4 7.99989 4C4.98989 4 2.37489 7.04 1.62489 8ZM5.5 8C5.5 6.62 6.62 5.5 8 5.5C9.38 5.5 10.5 6.62 10.5 8C10.5 9.38 9.38 10.5 8 10.5C6.62 10.5 5.5 9.38 5.5 8ZM6.5 8C6.5 8.825 7.175 9.5 8 9.5C8.825 9.5 9.5 8.825 9.5 8C9.5 7.175 8.825 6.5 8 6.5C7.175 6.5 6.5 7.175 6.5 8Z" fill="currentColor"></path></svg>';

  var seq = 0;
  var TEXT_OPS = ["contains", "startsWith", "endsWith", "equal"];

  function mount(host, cfg) {
    var uid = "gffdg" + (++seq);
    var st = { rows: cfg.rows || [], sort: null, text: {}, op: {}, drop: {}, dfrom: {}, dto: {}, hidden: {}, widths: {}, selected: {} };
    (cfg.columns || []).forEach(function (c) { if (c.hidden) st.hidden[c.id] = true; });
    (cfg.filters || []).forEach(function (f, i) { if (f.value) st.text[i] = f.value; if (f.from) st.dfrom[i] = f.from; });
    st.rows.forEach(function (r, ri) { var k = String(cfg.rowKey ? cfg.rowKey(r) : ri); if ((cfg.selectedKeys || []).indexOf(k) >= 0) st.selected[k] = r; });
    var cls = "widget-datagrid table-hover table-striped" + (cfg.selectable ? " widget-datagrid-selectable-rows widget-datagrid-selection-method-click" : "") + (cfg.clickable ? " gff-dg-clickable" : "");

    function visCols() { return cfg.columns.filter(function (c) { return !st.hidden[c.id]; }); }
    function colWidth(c) { return st.widths[c.id] ? st.widths[c.id] + "px" : (c.width || "minmax(min-content, auto)"); }

    function filtered() {
      var rows = st.rows.slice();
      (cfg.filters || []).forEach(function (f, i) {
        if (f.type === "text" && st.text[i]) {
          var q = st.text[i].toLowerCase(), op = st.op[i] || "contains";
          rows = rows.filter(function (r) {
            var s = String(f.text(r) || "").toLowerCase();
            return op === "startsWith" ? s.indexOf(q) === 0 : op === "endsWith" ? s.slice(-q.length) === q : op === "equal" ? s === q : s.indexOf(q) >= 0;
          });
        }
        if (f.type === "dropdown" && st.drop[i] != null && st.drop[i] !== "") rows = rows.filter(function (r) { return f.match(r, st.drop[i]); });
        if (f.type === "date" && (st.dfrom[i] || st.dto[i])) rows = rows.filter(function (r) {
          var d = String(f.date(r) || "").slice(0, 10);
          return (!st.dfrom[i] || d >= st.dfrom[i]) && (!st.dto[i] || d <= st.dto[i]);
        });
      });
      if (st.sort) {
        var col = cfg.columns.filter(function (c) { return c.id === st.sort.id; })[0], dir = st.sort.dir === "asc" ? 1 : -1;
        if (col && col.sort) rows.sort(function (a, b) {
          var x = col.sort(a), y = col.sort(b);
          return (x < y ? -1 : x > y ? 1 : 0) * dir;
        });
      }
      return rows;
    }

    function filterHtml(f, i) {
      // Date filter (approximation of the Mendix Date filter in "between" mode: from / to)
      if (f.type === "date") {
        return '<div class="filter-container gff-dg-date" data-fd="' + i + '" role="group" aria-label="' + esc(f.label || "") + '">' +
          '<span class="gff-dg-date-lbl">' + esc(f.label || "") + "</span>" +
          '<input class="form-control" type="date" data-k="from" aria-label="' + t("grid.from") + '" value="' + esc(st.dfrom[i] || "") + '">' +
          '<span aria-hidden="true">–</span><input class="form-control" type="date" data-k="to" aria-label="' + t("grid.to") + '" value="' + esc(st.dto[i] || "") + '"></div>';
      }
      if (f.type === "text") {
        var op = st.op[i] || "contains";
        return '<div class="filter-container" data-focusindex="' + i + '" data-f="' + i + '"><div class="filter-selector"><div class="filter-selector-content">' +
          '<button class="btn btn-default filter-selector-button button-icon ' + op.toLowerCase() + '" aria-expanded="false" aria-haspopup="listbox" role="combobox" tabindex="0" aria-label="' + t("grid.op." + op) + '">&nbsp;</button>' +
          '<ul class="filter-selectors hidden" role="listbox" aria-label="' + t("grid.filterType") + '">' + TEXT_OPS.map(function (o) {
            return '<li role="option" data-op="' + o + '" aria-selected="' + (o === op) + '" tabindex="-1">' + t("grid.op." + o) + "</li>";
          }).join("") + "</ul></div></div>" +
          '<input aria-label="' + t("app.search") + '" class="form-control filter-input" placeholder="' + esc(f.placeholder || t("app.search")) + '" type="text" value="' + esc(st.text[i] || "") + '"></div>';
      }
      var cur = (f.options.filter(function (o) { return String(o.value) === String(st.drop[i]); })[0] || {}).label || "";
      return '<div class="widget-dropdown-filter form-control variant-tag-picker" data-expanded="false" data-f="' + i + '"><div class="widget-dropdown-filter-input-container">' +
        '<input class="widget-dropdown-filter-input" aria-autocomplete="list" aria-expanded="false" autocomplete="off" role="combobox" readonly aria-label="' + esc(f.label) + '" placeholder="' + esc(f.label) + '" value="' + esc(cur) + '"></div>' +
        '<button class="widget-dropdown-filter-clear" aria-label="' + t("grid.clear") + '"' + (cur ? "" : " hidden") + ">" + CLEAR_SVG + "</button>" +
        '<button class="widget-dropdown-filter-toggle" aria-expanded="false" tabindex="-1" aria-label="' + t("grid.showOptions") + '">' + CARET_SVG + "</button>" +
        '<div class="widget-dropdown-filter-popover" hidden><div class="widget-dropdown-filter-menu-slot"><ul role="listbox" class="widget-dropdown-filter-menu" aria-label="' + esc(f.label) + '">' +
        f.options.map(function (o) { return '<li role="option" class="widget-dropdown-filter-menu-item" data-v="' + esc(o.value) + '" aria-selected="' + (String(o.value) === String(st.drop[i])) + '" tabindex="-1">' + esc(o.label) + "</li>"; }).join("") +
        "</ul></div></div></div>";
    }

    function headHtml() {
      var cols = visCols();
      return '<div class="tr" role="row">' + cols.map(function (c) {
        var sorted = st.sort && st.sort.id === c.id ? st.sort.dir : null;
        var can = !!c.sort;
        return '<div class="th" role="columnheader" title="' + esc(c.title || "") + '" data-column-id="' + c.id + '"' + (can ? ' aria-sort="' + (sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none") + '"' : ' style="cursor: unset;"') + ">" +
          '<div class="column-container" id="' + uid + "-col-" + c.id + '"><div class="column-header' + (can ? " clickable" : "") + " align-column-" + (c.align || "left") + '"' + (can ? ' role="button" tabindex="0" aria-label="' + t("grid.sortBy", { c: esc(c.title) }) + '"' : "") + ">" +
          "<span>" + (c.title ? esc(c.title) : "&nbsp;") + "</span>" + (can ? (sorted === "asc" ? ASC_SVG : sorted === "desc" ? DESC_SVG : SORT_SVG) : "") + "</div></div>" +
          (c.resizable === false ? "" : '<div aria-hidden="true" class="column-resizer"><div class="column-resizer-bar"></div></div>') + "</div>";
      }).join("") +
        '<div aria-label="' + t("grid.columnSelector") + '" class="th column-selector" role="columnheader" title="' + t("grid.columnSelector") + '"><div class="column-selector-content">' +
        '<button aria-label="' + t("grid.columnSelector") + '" class="btn btn-default column-selector-button" aria-haspopup="true" aria-expanded="false" aria-controls="' + uid + '-colsel">' + EYE_SVG + "</button>" +
        '<ul class="column-selectors hidden" id="' + uid + '-colsel" role="menu">' + cfg.columns.map(function (c) {
          return '<li role="none"><label class="column-selectors-item"><input type="checkbox" data-col="' + c.id + '"' + (st.hidden[c.id] ? "" : " checked") + "> <span>" + esc(c.title || "—") + "</span></label></li>";
        }).join("") + "</ul></div></div></div>";
    }

    function bodyHtml(rows) {
      var cols = visCols();
      var mock = '<div class="grid-mock-header" aria-hidden="true">' + cols.map(function (c) { return '<div data-column-id="' + c.id + '"></div>'; }).join("") + '<div data-column-id="selector"></div></div>';
      if (!rows.length) return mock + '<div class="gff-dg-empty">' + t(cfg.emptyKey || "app.empty") + "</div>";
      return mock + rows.map(function (r, ri) {
        var key = cfg.rowKey ? cfg.rowKey(r) : ri, sel = !!st.selected[key];
        return '<div class="tr' + (cfg.rowClass ? " " + (cfg.rowClass(r) || "") : "") + '" role="row"' + (cfg.selectable ? ' aria-selected="' + sel + '"' : "") + ' data-key="' + esc(key) + '"' + (cfg.clickable ? ' tabindex="0"' : "") + ">" + cols.map(function (c, ci) {
          var inner = c.custom ? '<div class="td-custom-content">' + c.cell(r) + "</div>" : '<span class="td-text">' + c.cell(r) + "</span>";
          return '<div class="td' + (ri === 0 ? " td-borders" : "") + (cfg.selectable || cfg.clickable ? " clickable" : "") + " align-column-" + (c.align || "left") + (c.wrap ? " wrap-text" : "") + '" role="gridcell" tabindex="' + (ri === 0 && ci === 0 ? 0 : -1) + '" data-position="' + ci + "," + ri + '">' + inner + "</div>";
        }).join("") + '<div class="td' + (cfg.selectable || cfg.clickable ? " clickable" : "") + ' column-selector" role="gridcell" tabindex="-1"></div></div>';
      }).join("");
    }

    function template() { return visCols().map(colWidth).join(" ") + " 44px"; }

    function ext(v) { return typeof v === "function" ? v() : (v || ""); }

    function render() {
      var rows = filtered(), total = st.rows.length;
      var hasFilters = (cfg.filters || []).length > 0;
      host.innerHTML = '<div class="' + cls + '" id="' + uid + '">' +
        (cfg.topStart || cfg.topEnd ? '<div class="widget-datagrid-top-bar table-header"><div class="widget-datagrid-padding-top"><div class="widget-datagrid-tb-start">' + ext(cfg.topStart) + '</div><div class="widget-datagrid-tb-end">' + ext(cfg.topEnd) + '</div></div></div>' : "") +
        (hasFilters ? '<div class="widget-datagrid-header header-filters"><div class="flex-row flex-items-auto spacing-inner-bottom-medium">' + cfg.filters.map(filterHtml).join("") +
          '<div style="flex: var(--none);"><button type="button" class="btn mx-button btn-default" data-reset><span class="mx-icon-lined mx-icon-undo" aria-hidden="true"></span> ' + t("grid.reset") + "</button></div></div></div>" : "") +
        '<div class="widget-datagrid-content"><div class="widget-datagrid-grid table" role="grid" style="--widgets-grid-template-columns: ' + template() + "; --widgets-grid-template-columns-head: " + template() + '; --widgets-grid-scrollbar-size: 0px;">' +
        '<div class="widget-datagrid-grid-head" role="rowgroup" data-scrolled-y="false" data-scrolled-x="false">' + headHtml() + "</div>" +
        '<div class="widget-datagrid-grid-body table-content" role="rowgroup">' + bodyHtml(rows) + "</div></div></div>" +
        '<div class="widget-datagrid-footer table-footer"><div class="widget-datagrid-paging-bottom"><div class="widget-datagrid-pb-start"></div><div class="widget-datagrid-pb-end">' +
        '<div aria-label="' + t("grid.pagination") + '" class="pagination-bar"><span class="sr-only sr-only-focusable">' + t("grid.showing", { n: rows.length, total: total }) + '</span><div aria-hidden="true" class="paging-status">' + t("grid.of", { n: rows.length, total: total }) + "</div></div></div></div></div></div>";
      bind(rows);
    }

    function bind(rows) {
      var root = host.querySelector(".widget-datagrid");
      var q = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
      function closeMenus(except) {
        q(".filter-selectors").forEach(function (u) { if (u !== except) u.classList.add("hidden"); });
        q(".widget-dropdown-filter-popover").forEach(function (u) { if (u !== except) u.hidden = true; });
        q(".column-selectors").forEach(function (u) { if (u !== except) u.classList.add("hidden"); });
      }
      // sort
      q(".th[aria-sort] .column-header").forEach(function (h) {
        var go = function () {
          var id = h.closest(".th").dataset.columnId;
          st.sort = !st.sort || st.sort.id !== id ? { id: id, dir: "asc" } : st.sort.dir === "asc" ? { id: id, dir: "desc" } : null;
          render();
        };
        h.addEventListener("click", go); h.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
      // text filters
      q(".gff-dg-date").forEach(function (fc) {
        var i = fc.dataset.fd;
        Array.prototype.forEach.call(fc.querySelectorAll("input"), function (inp) {
          inp.addEventListener("change", function () { if (inp.dataset.k === "from") st.dfrom[i] = inp.value; else st.dto[i] = inp.value; refreshBody(); });
        });
      });
      q(".filter-container:not(.gff-dg-date)").forEach(function (fc) {
        var i = fc.dataset.f, input = fc.querySelector(".filter-input"), btn = fc.querySelector(".filter-selector-button"), ul = fc.querySelector(".filter-selectors");
        input.addEventListener("input", function () {
          st.text[i] = input.value;
          var pos = input.selectionStart; refreshBody();
        });
        btn.addEventListener("click", function (e) { e.stopPropagation(); closeMenus(ul); ul.classList.toggle("hidden"); btn.setAttribute("aria-expanded", String(!ul.classList.contains("hidden"))); });
        Array.prototype.forEach.call(ul.children, function (li) { li.addEventListener("click", function () { st.op[i] = li.dataset.op; var keep = st.text[i]; render(); var inp = host.querySelector('.filter-container[data-f="' + i + '"] .filter-input'); if (inp) inp.focus(); }); });
      });
      // drop-down filters
      q(".widget-dropdown-filter").forEach(function (df) {
        var i = df.dataset.f, pop = df.querySelector(".widget-dropdown-filter-popover"), input = df.querySelector(".widget-dropdown-filter-input");
        var toggle = function (e) { e.stopPropagation(); var open = pop.hidden; closeMenus(pop); pop.hidden = !open; df.dataset.expanded = String(open); };
        df.querySelector(".widget-dropdown-filter-toggle").addEventListener("click", toggle); input.addEventListener("click", toggle);
        df.querySelector(".widget-dropdown-filter-clear").addEventListener("click", function (e) { e.stopPropagation(); st.drop[i] = ""; render(); });
        Array.prototype.forEach.call(pop.querySelectorAll("li"), function (li) { li.addEventListener("click", function () { st.drop[i] = li.dataset.v; render(); }); });
      });
      var rs = root.querySelector("[data-reset]"); if (rs) rs.addEventListener("click", function () { st.text = {}; st.op = {}; st.drop = {}; st.dfrom = {}; st.dto = {}; render(); });
      // column selector
      var cb = root.querySelector(".column-selector-button"), cul = root.querySelector(".column-selectors");
      cb.addEventListener("click", function (e) { e.stopPropagation(); closeMenus(cul); cul.classList.toggle("hidden"); cb.setAttribute("aria-expanded", String(!cul.classList.contains("hidden"))); });
      cul.addEventListener("click", function (e) { e.stopPropagation(); });
      Array.prototype.forEach.call(cul.querySelectorAll("input"), function (c) {
        c.addEventListener("change", function () {
          if (!c.checked && visCols().length <= 1) { c.checked = true; return; }
          st.hidden[c.dataset.col] = !c.checked; render();
          var again = host.querySelector(".column-selector-button"); if (again) again.click();
        });
      });
      document.addEventListener("click", function off() { if (!document.body.contains(root)) { document.removeEventListener("click", off); return; } closeMenus(null); });
      // resize
      q(".column-resizer").forEach(function (rz) {
        rz.addEventListener("mousedown", function (e) {
          e.preventDefault(); e.stopPropagation();
          var th = rz.closest(".th"), id = th.dataset.columnId, startX = e.clientX, startW = th.getBoundingClientRect().width;
          var move = function (ev) {
            st.widths[id] = Math.max(60, Math.round(startW + ev.clientX - startX));
            var grid = root.querySelector(".widget-datagrid-grid"); grid.style.setProperty("--widgets-grid-template-columns", template()); grid.style.setProperty("--widgets-grid-template-columns-head", template());
          };
          var up = function () { document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up); };
          document.addEventListener("mousemove", move); document.addEventListener("mouseup", up);
        });
        rz.addEventListener("click", function (e) { e.stopPropagation(); });
      });
      bindRows(rows);
      if (cfg.onRender) cfg.onRender(root);
    }

    function bindRows(rows) {
      var root = host.querySelector(".widget-datagrid");
      Array.prototype.forEach.call(root.querySelectorAll(".widget-datagrid-grid-body .tr"), function (tr) {
        var row = rows.filter(function (r, ri) { return String(cfg.rowKey ? cfg.rowKey(r) : ri) === tr.dataset.key; })[0];
        var act = function (ev) {
          if (ev.target.closest("button, a, input, select, label")) return;
          if (cfg.selectable) {
            var k = tr.dataset.key;
            if (cfg.selectable === "multi") { if (st.selected[k]) delete st.selected[k]; else st.selected[k] = row; }
            else { st.selected = {}; st.selected[k] = row; }
            Array.prototype.forEach.call(root.querySelectorAll(".widget-datagrid-grid-body .tr"), function (x) { x.setAttribute("aria-selected", String(!!st.selected[x.dataset.key])); });
            if (cfg.onSelect) cfg.onSelect(Object.keys(st.selected).map(function (x) { return st.selected[x]; }));
          }
          if (cfg.onRowClick) cfg.onRowClick(row, ev);
        };
        tr.addEventListener("click", act);
        tr.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target === tr) act(e); });
        if (cfg.onRowRender) cfg.onRowRender(tr, row);
      });
    }

    // typing in a filter must not lose focus: only the body, status and sort state are repainted
    function refreshBody() {
      var rows = filtered(), root = host.querySelector(".widget-datagrid");
      root.querySelector(".widget-datagrid-grid-body").innerHTML = bodyHtml(rows);
      root.querySelector(".paging-status").textContent = t("grid.of", { n: rows.length, total: st.rows.length });
      root.querySelector(".pagination-bar .sr-only").textContent = t("grid.showing", { n: rows.length, total: st.rows.length });
      bindRows(rows);
      if (cfg.onRender) cfg.onRender(root);
    }

    render();
    return {
      setRows: function (r) { st.rows = r; render(); },
      setText: function (i, v) { st.text[i] = v; render(); },
      refresh: render,
      selected: function () { return Object.keys(st.selected).map(function (k) { return st.selected[k]; }); },
      clearSelection: function () { st.selected = {}; render(); },
      el: host
    };
  }

  window.GFF_GRID = { mount: mount };

  I.extend({
    "pt-BR": {
      "grid.reset": "Limpar filtros", "grid.from": "De", "grid.to": "Até", "grid.clear": "Limpar seleção", "grid.showOptions": "Mostrar opções", "grid.filterType": "Tipo de filtro",
      "grid.columnSelector": "Seletor de colunas", "grid.sortBy": "ordenar por {c}", "grid.pagination": "Paginação",
      "grid.of": "{n} de {total}", "grid.showing": "Exibindo {n} de {total}",
      "grid.op.contains": "Contém", "grid.op.startsWith": "Começa com", "grid.op.endsWith": "Termina com", "grid.op.equal": "Igual a"
    },
    "en": {
      "grid.reset": "Reset", "grid.from": "From", "grid.to": "To", "grid.clear": "Clear selection", "grid.showOptions": "Show options", "grid.filterType": "Select filter type",
      "grid.columnSelector": "Column selector", "grid.sortBy": "sort {c}", "grid.pagination": "Pagination",
      "grid.of": "{n} of {total}", "grid.showing": "Currently showing {n} of {total}",
      "grid.op.contains": "Contains", "grid.op.startsWith": "Starts with", "grid.op.endsWith": "Ends with", "grid.op.equal": "Equal"
    }
  });
})();
