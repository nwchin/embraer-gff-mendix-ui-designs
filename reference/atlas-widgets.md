# Atlas widgets reference (Mendix 11.12)

Source: the Atlas Design System site (atlasdesignsystem.mendixcloud.com, Dec 2026), which is itself a Mendix app, so the DOM below is what Mendix 11 renders. Use these structures and classes in prototype pages so every screen maps 1:1 to a Studio Pro widget. The live versions with the Embraer theme are in `component-gallery.html`.

## Catalog (as listed on the Atlas site) and where GFF will use it

| Category | Widgets | GFF use |
|---|---|---|
| Data containers | Data grid 2, Gallery, List view, Tree node | **Data grid 2** for every search → list screen (U03, D15–D18, L08–L11…). List view for shop-floor tool lists on touch screens. Tree node for kits with sub-kits (L04, L10) |
| Text | Text, Label | Field values, statuses (`.gff-status-*`) |
| Structure | Layout grid, Container, Group box, Tab container, Table, Navigation list, Accordion | Forms in Group boxes; Tab container for request detail (header / tools / history) |
| Input | Text box, Text area, Check box, Radio buttons, Date picker, Combo box, Range slider, Slider, Switch, Rich text | U01 form: Combo box (Tenda, CT, CR, Máquina), Radio buttons (Prioridade), Date picker (Data e hora da necessidade), Text box (Nº da confirmação) |
| Media & files | File manager, Image | Tool drawing files (T07) |
| Badges & buttons | Button, Badge, Badge button | Actions per RFP button names; request-count badges in tabs |
| Menus & navigation | Menu bar, Navigation tree, Pop-up menu | Navigation tree (sidebar personas), Menu bar (P4 topbar), Pop-up menu for row actions (Montar, Reservar, Cancelar) |
| Display | Carousel, Progress bar, Progress circle, Rating, Timeline, Tooltip, Markdown viewer | Progress bar for "15/15 delivered"; Timeline for request status history (dates per status, REQ_FUN_23) |
| Charts | Area, Bar, Bubble, Column, Heat map, Line, Pie, Time series | Reports REQ_FUN_07–23 |
| Other | Barcode scanner | Scanning tool holders, locations and badges at the crib counter (D08–D13) |

Layouts on the site: Atlas Topbar, Atlas Sidebar, Atlas Default (responsive); tablet Default / Bottom bar / Sidebar; mobile Default / Bottom bar. GFF prototypes use **Atlas Default** (sidebar) for back-office personas and **Atlas Topbar** with touch density for P4 at the machine.

## Page skeleton (Atlas Topbar, Mendix 11)

```
div.mx-page.layout-atlas.layout-atlas-responsive-topbar
  div.mx-scrollcontainer…
    div.mx-scrollcontainer-left.region-sidebar        (navigation tree, toggled on mobile)
    div.mx-scrollcontainer-center
      div.mx-scrollcontainer-top.region-topbar          (toggle button, logo, menu bar)
      div.mx-scrollcontainer-middle.region-content
        div.mx-placeholder → page content
```

The prototype shell (`shared/js/gff-shell.js`) keeps the `region-*`, `mx-navigationtree` and `mx-navbar` classes but replaces the runtime scroll containers with plain flexbox.

## Widget DOM (captured)

**Text box** — horizontal form (default):
```html
<div class="mx-name-textBox2 mx-textbox form-group">
  <label class="control-label col-sm-3" for="…">Label</label>
  <div class="col-sm-9"><input class="form-control" type="text"></div>
</div>
```
Vertical form orientation renders `form-group no-columns` with the label and input as direct children (no `col-sm-*`). **GFF prototypes use vertical forms.**

**Date picker**
```html
<div class="mx-datepicker form-group">
  <label class="control-label col-sm-3">Date</label>
  <div class="col-sm-9"><div class="mx-compound-control">
    <input class="form-control" type="text" placeholder="m/d/yyyy">
    <button type="button" class="btn mx-button"><span class="mx-icon-filled mx-icon-calendar"></span></button>
  </div></div>
</div>
```

**Combo box** (single select, no filter)
```html
<div class="widget-combobox">
  <div class="widget-combobox-input-container form-control">
    <div class="widget-combobox-selected-items">
      <input class="widget-combobox-input widget-combobox-input-nofilter" role="combobox" readonly placeholder=" ">
      <div class="widget-combobox-placeholder-text"><span class="widget-combobox-caption-text">Selected value</span></div>
    </div>
    <div class="widget-combobox-down-arrow"><span class="widget-combobox-icon-container"><svg class="widget-combobox-down-arrow-icon">…</svg></span></div>
  </div>
  <div class="widget-combobox-menu widget-combobox-menu-hidden"><ul class="widget-combobox-menu-list" role="listbox"></ul></div>
</div>
```

**Radio buttons** (inline)
```html
<div class="mx-radiobuttons inline form-group">
  <label class="control-label col-sm-3">Options</label>
  <div class="col-sm-9"><div class="mx-radiogroup" role="radiogroup">
    <div class="radio"><input type="radio" name="g" value="A"><label for="g_0">Option 1</label></div>
    <div class="radio"><input type="radio" name="g" value="B"><label for="g_1">Option 2</label></div>
  </div></div>
</div>
```

**Check box** (label after)
```html
<div class="mx-checkbox label-after form-group">
  <div class="col-sm-9 col-sm-offset-3"><input type="checkbox"><label class="control-label">Option</label></div>
</div>
```

**Switch**
```html
<div class="widget-switch"><div class="widget-switch-btn-wrapper widget-switch-btn-wrapper-default checked" role="switch"><div class="widget-switch-btn right"></div></div></div>
```

**Button / Badge / Progress bar**
```html
<button type="button" class="btn mx-button btn-primary">Text only</button>
<span class="widget-badge badge">Primary</span>
<div class="widget-progress-bar progress-bar-medium progress-bar-primary"><div class="progress"><div class="progress-bar" title="50%">50%</div></div></div>
```

**Tab container**
```html
<div class="mx-tabcontainer">
  <ul class="nav nav-tabs mx-tabcontainer-tabs" role="tablist">
    <li class="active" role="presentation"><a href="#" role="tab">Page 1<span class="mx-tabcontainer-badge">1</span></a></li>
    <li role="presentation"><a href="#" role="tab">Page 2</a></li>
  </ul>
  <div class="tab-content mx-tabcontainer-content"><div class="tab-pane mx-tabcontainer-pane active" role="tabpanel">…</div></div>
</div>
```

**Group box** (collapsible). The header element follows the Studio Pro setting (H1–H6); use **H4** inside forms.
```html
<div class="mx-groupbox mx-groupbox-collapsible">
  <h4 class="mx-groupbox-header" role="button"><i class="mx-icon-filled mx-groupbox-collapse-icon mx-icon-substract"></i>Group box</h4>
  <div class="mx-groupbox-body" role="region">…</div>
</div>
```

**Data grid 2** (trimmed; the widget sets `grid-template-columns` inline on `.widget-datagrid-grid`)
```html
<div class="table-hover table-striped widget-datagrid widget-datagrid-selectable-rows">
  <div class="widget-datagrid-header header-filters">… text filter (.filter-container) / drop-down filter …</div>
  <div class="widget-datagrid-content">
    <div class="widget-datagrid-grid table" role="grid">
      <div class="widget-datagrid-grid-head" role="rowgroup"><div class="tr" role="row">
        <div class="th" role="columnheader"><div class="column-container"><div class="column-header clickable align-column-left"><span>First name</span></div></div></div>
      </div></div>
      <div class="widget-datagrid-grid-body table-content" role="rowgroup">
        <div class="tr" role="row"><div class="td" role="gridcell"><span class="td-text">…</span></div></div>
      </div>
    </div>
  </div>
</div>
```

**Navigation tree** (sidebar)
```html
<div class="mx-navigationtree"><div class="navbar-inner"><ul role="menu">
  <li role="none"><a href="#" role="menuitem"><span class="mx-icon-lined mx-icon-home" aria-hidden="true"></span> Home</a></li>
</ul></div></div>
```

## Atlas icons (368)

Class: `mx-icon-lined mx-icon-<name>` (outline) or `mx-icon-filled mx-icon-<name>` (solid). Font files: `vendor/atlas/fonts/Atlas_Core$Atlas*.ttf`.

Picked for GFF so far: `home` (Início), `add-circle` (Nova solicitação), `notes-checklist` (Solicitações), `swap` (Trocar ferramenta), `user-neutral-sync` (Empréstimos), `wrench` (Montagem), `shipment-box` (Estoque), `location-pin` (Locais), `barcode` (Porta-ferramentas), `refresh` (Reafiação), `dashboard` (Relatórios), `user-neutral-group` (Usuários), `upload-bottom` / `download-bottom` (Retirada / Devolução), `print` (Etiquetas), `camping-tent` (Tenda), `globe` (Idioma).

<details><summary>All icon names</summary>

`add`, `add-circle`, `airplane`, `alarm-bell`, `alarm-bell-off`, `alert-circle`, `alert-triangle`, `align-bottom`, `align-center`, `align-left`, `align-middle`, `align-right`, `align-top`, `analytics-bars`, `analytics-graph-bar`, `arrow-circle-down`, `arrow-circle-left`, `arrow-circle-right`, `arrow-circle-up`, `arrow-down`, `arrow-left`, `arrow-narrow-down`, `arrow-narrow-left`, `arrow-narrow-right`, `arrow-narrow-up`, `arrow-right`, `arrow-square-down`, `arrow-square-left`, `arrow-square-right`, `arrow-square-up`, `arrow-thick-down`, `arrow-thick-left`, `arrow-thick-right`, `arrow-thick-up`, `arrow-triangle-down`, `arrow-triangle-left`, `arrow-triangle-right`, `arrow-triangle-up`, `arrow-up`, `arrows-retweet`, `asterisk`, `badge`, `barcode`, `binoculars`, `bitcoin`, `blocks`, `book-closed`, `book-open`, `bookmark`, `briefcase`, `browser`, `browser-code`, `browser-page-text`, `browser-search`, `browser-trophy`, `calendar`, `calendar-1`, `camera`, `camping-tent`, `cash-payment-bill`, `cash-payment-bill-2`, `cd`, `charger`, `checkmark`, `checkmark-circle`, `checkmark-shield`, `checkmark-square`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `cloud`, `cloud-check`, `cloud-data-transfer`, `cloud-disable`, `cloud-download`, `cloud-lock`, `cloud-off`, `cloud-refresh`, `cloud-remove`, `cloud-search`, `cloud-settings`, `cloud-subtract`, `cloud-sync`, `cloud-upload`, `cloud-warning`, `cog`, `cog-hand-give`, `cog-play`, `cog-shield`, `color-bucket-brush`, `color-painting-palette`, `compass-directions`, `compressed`, `computer-chip`, `connect`, `connect-1`, `console-terminal`, `contacts`, `contrast`, `controls-backward`, `controls-eject`, `controls-fast-backward`, `controls-fast-forward`, `controls-forward`, `controls-pause`, `controls-play`, `controls-record`, `controls-shuffle`, `controls-step-backward`, `controls-step-forward`, `controls-stop`, `controls-volume-full`, `controls-volume-low`, `controls-volume-off`, `conversation-question-warning`, `copy`, `credit-card`, `crossroad-sign`, `cube`, `cutlery`, `dashboard`, `data-transfer`, `desktop`, `diamond`, `direction-buttons`, `direction-buttons-arrows`, `disable`, `document`, `document-open`, `document-save`, `dollar`, `double-bed`, `double-chevron-left`, `double-chevron-right`, `download-bottom`, `download-button`, `duplicate`, `email`, `equalizer`, `eraser`, `euro`, `expand-horizontal`, `expand-vertical`, `external`, `file-pdf`, `file-zip`, `filled`, `film`, `filter`, `fire`, `flag`, `flash`, `floppy-disk`, `floppy-disk-arrow-down`, `floppy-disk-arrow-up`, `floppy-disk-checkmark`, `floppy-disk-group`, `floppy-disk-remove`, `folder-closed`, `folder-open`, `folder-upload`, `fruit-apple`, `fullscreen`, `gift`, `github`, `globe`, `globe-1`, `graduation-hat`, `hammer`, `hammer-wench`, `hand-down`, `hand-left`, `hand-right`, `hand-up`, `handshake-business`, `hard-drive`, `headphones`, `headphones-mic`, `heart`, `hierarchy-files`, `home`, `hourglass`, `hyperlink`, `image`, `image-collection`, `images`, `info-circle`, `laptop`, `layout`, `layout-1`, `layout-2`, `layout-column`, `layout-horizontal`, `layout-list`, `layout-rounded`, `layout-rounded-1`, `leaf`, `legal-certificate`, `lego-block-stack`, `light-bulb-shine`, `lined`, `list-bullets`, `location-pin`, `lock`, `lock-key`, `login`, `login-1`, `login-2`, `logout`, `logout-1`, `luggage-travel`, `magnet`, `map-location-pin`, `martini`, `megaphone`, `message-bubble`, `message-bubble-add`, `message-bubble-check`, `message-bubble-disable`, `message-bubble-edit`, `message-bubble-information`, `message-bubble-quotation`, `message-bubble-remove`, `message-bubble-typing`, `mobile-phone`, `modal-window`, `monitor`, `monitor-camera`, `monitor-cash`, `monitor-e-learning`, `monitor-pie-line-graph`, `moon-new`, `mountain-flag`, `move-down`, `move-left`, `move-right`, `move-up`, `music-note`, `navigation-menu`, `navigation-next`, `notes-checklist`, `notes-checklist-flip`, `notes-paper-edit`, `notes-paper-text`, `office-sheet`, `org-chart`, `paper-clipboard`, `paper-holder`, `paper-holder-full`, `paper-list`, `paper-plane`, `paperclip`, `password-lock`, `password-type`, `paste`, `pen-write-paper`, `pencil`, `pencil-write-paper`, `performance-graph-calculator`, `phone`, `phone-handset`, `piggy-bank`, `pin`, `plane-ticket`, `play-circle`, `pound-sterling`, `power-button`, `print`, `progress-bars`, `qr-code`, `question-circle`, `redo`, `refresh`, `remove`, `remove-circle`, `remove-shield`, `repeat`, `resize-full`, `resize-small`, `road`, `robot-head`, `rss-feed`, `ruble`, `scissors`, `search`, `server`, `settings-slider`, `settings-slider-1`, `share`, `share-1`, `share-arrow`, `shipment-box`, `shopping-cart`, `shopping-cart-full`, `signal-full`, `smart-house-garage`, `smart-watch-circle`, `smart-watch-square`, `sort`, `sort-alphabet-ascending`, `sort-alphabet-descending`, `sort-ascending`, `sort-descending`, `sort-numerical-ascending`, `sort-numerical-descending`, `star`, `stopwatch`, `substract`, `subtract-circle`, `sun`, `swap`, `synchronize-arrow-clock`, `table-lamp`, `tablet`, `tag`, `tag-group`, `task-list-multiple`, `text-align-center`, `text-align-justify`, `text-align-left`, `text-align-right`, `text-background`, `text-bold`, `text-color`, `text-font`, `text-header`, `text-height`, `text-indent-left`, `text-indent-right`, `text-italic`, `text-size`, `text-subscript`, `text-superscript`, `text-width`, `three-dots-menu-horizontal`, `three-dots-menu-vertical`, `thumbs-down`, `thumbs-up`, `time-clock`, `tint`, `trash-can`, `tree`, `trophy`, `ui-webpage-slider`, `unchecked`, `undo`, `unlock`, `upload-bottom`, `upload-button`, `user`, `user-3d-box`, `user-man`, `user-neutral-group`, `user-neutral-pair`, `user-neutral-shield`, `user-neutral-sync`, `user-pair`, `user-woman`, `video-camera`, `view`, `view-off`, `wheat`, `whiteboard`, `wrench`, `yen`, `zoom-in`, `zoom-out`

</details>
