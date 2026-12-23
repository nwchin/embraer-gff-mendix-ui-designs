/* ============================================================================
   GFF prototype — persona configuration (P1–P6)
   ----------------------------------------------------------------------------
   Single source of truth for the persona hub, the in-prototype persona
   switcher, each persona's navigation and its home page.

   SOURCE
     Embraer deck "Personas_e_Locais_GFF 2.pptx" (Dec 2026) — names, locations
     and the use cases (CDU) each persona owns. Reference notes:
     ../Resources Provided by Embraer/Personas Defined by Team/
       GFF personas P1-P6 (Embraer deck).md
     Where the RFP has two use cases with the same number (L05–L08), the RFP
     suffix is used here: L05a/L05b, L06a/L06b, L07a/L07b, L08a/L08b.

   STATUS
     confirmed   → defined by Embraer (label: persona.status.confirmed)
     placeholder → numbering kept; name/description still open

   nav[].href is relative to the persona folder (personas/pX/). Items with
   built:false render in the menu but show a "flow in progress" note.
   nav[].cdu is documentation only: the RFP use cases behind the menu item.
   Icons are Atlas icon names (mx-icon-lined / mx-icon-filled + mx-icon-<name>);
   see reference/atlas-widgets.md for the full list.

   Mendix mapping: each persona = one user role (+ module roles). The nav lists
   become the role-filtered Navigation profile ("Responsive"). P1 = P2's module
   roles + an admin module role, so P1's menu is P2's menu plus "Administração".
   ========================================================================== */
(function () {
  /* P2's operation, shared with P1 (deck: "Acesso P2 + administração e parametrização") */
  /* Nav follows how a tent is set up (Nick, 9 Dec 2026): locations → tools → kits → requests, then stock consults.
     (1 "who works in this tent" is P1-only, added to P1's menu below.) env:"machining" items only show when the signed-in
     operator's tents are machining tents; there is no separate "Machining Tent" menu (a user has only machining OR only FOE tents). */
  var TENT_OPERATION = [
    { key: "nav.setupLocations", icon: "map-location-pin", href: "#locations", children: [
      { key: "nav.locations", href: "#locations", cdu: "D01 / L03, D02 / L05a" },
      { key: "nav.locationMap", href: "#location-map", cdu: "D15 by location (inferred, not in the deck)" },
      { key: "nav.labels", href: "#labels", cdu: "D03 / L18 (location labels), L14–L17 (other labels)" }
    ] },
    // Tools group trimmed to Tool registration for now (Nick, 10 Dec). Removed, to come back: L01 identification, L02 numbering, L20 activate/deactivate, D04/D05 tool holders.
    { key: "nav.setupTools", icon: "wrench", href: "#tools", children: [
      { key: "nav.toolRegistration", href: "#tool-registration", cdu: "D02 / L05a, D06 / L06a" },
      { key: "nav.toolHolders", href: "#tool-holders", cdu: "D04", env: "machining" },
      { key: "nav.holderReprint", href: "#holder-reprint", cdu: "D05", env: "machining" }
    ] },
    // One Kits item (Nick, 21 Dec): accordion list of kits, with Register new kit and open/edit inside the flow.
    { key: "nav.kits", icon: "blocks", href: "#kits", cdu: "L04, L10" },
    { key: "nav.requestMgmt", icon: "user-neutral-sync", href: "#requests", children: [
      { key: "nav.loans", href: "#loans", cdu: "L07a, L08a, D08–D11, D12 (tab on tool page), U01 queue (to confirm)" },
      { key: "nav.resharpening", href: "#resharpening", cdu: "D19, D20", env: "machining" }
    ] },
    // Own item (Nick, 22 Dec): suppliers for resharpening requests, CDU-D21 (not tent-scoped).
    { key: "nav.suppliers", icon: "handshake-business", href: "#suppliers", cdu: "D21" },
    { key: "nav.stockConsult", icon: "shipment-box", href: "#stock", children: [
      { key: "nav.stockBalance", href: "#stock-balance", cdu: "D15, D16" },
      // D07 Saída de Ferramenta no Estoque: on hold until Embraer confirms the stock-removal workflow (README)
      { key: "nav.movements", href: "#movements", cdu: "D18 / L09" },
      { key: "nav.transfers", href: "#transfers", cdu: "L13" },
      { key: "nav.toolsByPn", href: "#tools-by-pn", cdu: "D14", env: "machining" },
      { key: "nav.replenishment", href: "#replenishment", cdu: "D17", env: "machining" }
    ] }
  ];
  var HOME = { key: "nav.home", icon: "home", href: "index.html", built: true };

  /* Mark the menu items a persona already has screens for. map: nav key → href (relative to personas/pX/). */
  function live(nav, map) {
    return nav.map(function (i) {
      var c = {}; Object.keys(i).forEach(function (k) { c[k] = i[k]; });
      if (map[c.key]) { c.href = map[c.key]; c.built = true; }
      if (c.children) c.children = live(c.children, map);
      return c;
    });
  }
  var P2_LIVE = {
    "nav.locations": "locations.html", "nav.locationMap": "map.html", "nav.labels": "labels.html",
    "nav.toolRegistration": "stock-entry.html", "nav.toolHolders": "holders.html", "nav.holderReprint": "holder-reprint.html", "nav.kits": "kits.html", "nav.suppliers": "suppliers.html",
    "nav.loans": "requests.html", "nav.resharpening": "requests.html?tab=sharp", "nav.stockBalance": "stock.html", "nav.transfers": "transfers.html", "nav.movements": "movements.html", "nav.toolsByPn": "tools-by-pn.html"
  };

  // P1 acts as P2 (and P3): same screens, reached through personas/p2/. "@" hrefs are relative to the prototype root. The shell keeps the P1 menu on those pages (see gff-shell "actAs").
  var P1_LIVE = { "nav.tentAssign": "@personas/p1/index.html", "nav.changeReasons": "@personas/p1/reasons.html", "nav.routes": "@personas/p1/routes.html", "nav.opGroups": "@personas/p1/groups.html" };
  Object.keys(P2_LIVE).forEach(function (k) { P1_LIVE[k] = "@personas/p2/" + P2_LIVE[k]; });

  window.GFF_PERSONAS = [
    {
      id: "p0",
      code: "P0",
      status: "placeholder",             // not in the RFP or the Embraer deck: comes from in-person conversations (Nick, 14 Dec 2026)
      layout: "sidebar",
      accent: "#2f2c3a",
      noTent: true,                      // lite admin: sees every tent, so no tent chip / picker in the shell
      rfpProfile: "Not in the RFP · REQ_FUN_91 (site list)",
      user: { name: "Helena Duarte", badge: "140512", tent: "—", tentName: "Todas as tendas", site: "—" },
      nav: [
        { key: "nav.tents", icon: "map-location-pin", href: "index.html", built: true },
        { key: "nav.p0Monitors", icon: "user-pair", href: "monitors.html", built: true },
        { key: "nav.changeReasons", icon: "alert-circle", href: "reasons.html", built: true }
      ],
      pending: [],
      flows: []
    },
    {
      id: "p1",
      code: "P1",
      status: "confirmed",
      layout: "sidebar",                 // Atlas_Default (sidebar + topbar)
      accent: "#0540a1",
      rfpProfile: "P2 + P3 (D13) + L05b, L06b, L07b, L21, L12, L19, U04",
      user: { name: "Mariana Costa", badge: "148203", tent: "F107/1", tentName: "Usinagem – Prédio F107", site: "Eugênio de Melo" },
      nav: live([{ key: "nav.tentAssign", icon: "user-pair", href: "#users", cdu: "L12 (P1 only)" }].concat(TENT_OPERATION, [
        { key: "nav.assembly", icon: "wrench", href: "#assembly", cdu: "D13 (P3, P1 acts as P3)" },
        { key: "nav.opGroups", icon: "user-pair", href: "#opGroups", cdu: "L06, L07 (L05 group registry not in this story)" },
        { key: "nav.routes", icon: "map-location-pin", href: "#routes", cdu: "L19" },
        { key: "nav.changeReasons", icon: "alert-circle", href: "#changeReasons", cdu: "U04 (Usinagem only)" },
        { key: "nav.reports", icon: "dashboard", href: "#reports", cdu: "REQ_FUN_07–23 (not in the Embraer deck, to confirm)" }
      ]), P1_LIVE),
      pending: [
        { key: "home.pending.released", value: 18, tone: "info" },
        { key: "home.pending.urgent", value: 3, tone: "alert" },
        { key: "home.pending.overdueLoans", value: 4, tone: "warning" },
        { key: "home.pending.belowMin", value: 12, tone: "warning" },
        { key: "home.pending.resharpening", value: 5, tone: "info" }
      ],
      flows: []
    },
    {
      id: "p2",
      code: "P2",
      status: "confirmed",
      layout: "sidebar",
      accent: "#345cb8",
      rfpProfile: "L01–L04, L05a–L08a/b, L09–L11, L13–L18, L20 · D01–D03, D06, D07, D15, D16, D18, D21 · Usinagem: D04, D05, D08–D12, D14, D17, D19, D20",
      user: { name: "Rafael Oliveira", badge: "152877", tent: "F107/1", tentName: "Usinagem – Prédio F107", site: "Eugênio de Melo" },
      nav: live([HOME].concat(TENT_OPERATION), P2_LIVE),
      pending: [
        { key: "home.pending.released", value: 18, tone: "info" },
        { key: "home.pending.urgent", value: 3, tone: "alert" },
        { key: "home.pending.toDeliver", value: 4, tone: "info" },
        { key: "home.pending.overdueLoans", value: 4, tone: "warning" }
      ],
      flows: []
    },
    {
      id: "p3",
      code: "P3",
      status: "confirmed",
      layout: "topbar",                  // presetter workstation in the Machining Tent: one job, no sidebar
      accent: "#3c743d",
      rfpProfile: "D13 (Preset / Balluff)",
      user: { name: "Thiago Martins", badge: "153410", tent: "F107/1", tentName: "Usinagem – Prédio F107 · Presetter 2", site: "Eugênio de Melo" },
      nav: [
        HOME,
        { key: "nav.assembly", icon: "wrench", href: "#assembly", cdu: "D13" }
      ],
      pending: [
        { key: "home.pending.toAssemble", value: 7, tone: "info" },
        { key: "home.pending.urgent", value: 2, tone: "alert" }
      ],
      flows: []
    },
    {
      id: "p4",
      code: "P4",
      status: "confirmed",
      layout: "topbar",                  // shop-floor terminal at the machine: topbar + touch density
      touch: true,
      accent: "#051b35",
      rfpProfile: "U01, U02, U03",
      user: { name: "Carlos Souza", badge: "267623", tent: "F107/1", tentName: "Usinagem – Prédio F107", site: "Eugênio de Melo",
              workCenter: "0025", machine: "CÉLULA CCT 0025" },
      nav: [
        HOME,
        { key: "nav.newRequest", icon: "add-circle", href: "#new-request", cdu: "U01" },
        { key: "nav.myRequests", icon: "notes-checklist", href: "#my-requests", cdu: "U03" },
        { key: "nav.toolChange", icon: "swap", href: "#tool-change", cdu: "U02" }
      ],
      pending: [
        { key: "home.pending.myOpen", value: 2, tone: "info" },
        { key: "home.pending.toDeliver", value: 1, tone: "info" },
        { key: "home.pending.changes", value: 1, tone: "info" }
      ],
      flows: []
    },
    {
      id: "p5",
      code: "P5",
      status: "confirmed",
      layout: "sidebar",
      accent: "#6b3fa0",
      rfpProfile: "T01–T07",
      user: { name: "Fernanda Alves", badge: "141987", tent: "—", tentName: "Sem tenda · Engenharia de Manufatura", site: "Eugênio de Melo" },
      nav: [
        HOME,
        { key: "nav.technical", icon: "cog", href: "#technical", children: [
          { key: "nav.workCenters", href: "#work-centers", cdu: "T01" },
          { key: "nav.series", href: "#series", cdu: "T02" },
          { key: "nav.machines", href: "#machines", cdu: "T03" },
          { key: "nav.fcn", href: "#fcn", cdu: "T04" }
        ] },
        { key: "nav.cncGroup", icon: "cube", href: "#cnc", children: [
          { key: "nav.cncTools", href: "#cnc-tools", cdu: "T05" },
          { key: "nav.cncTestTools", href: "#cnc-test-tools", cdu: "T06" },
          { key: "nav.drawings", href: "#drawings", cdu: "T07" }
        ] }
      ],
      pending: [
        { key: "home.pending.cncNoDrawing", value: 6, tone: "warning" },
        { key: "home.pending.testTools", value: 3, tone: "info" }
      ],
      flows: []
    },
    {
      id: "p6",
      code: "P6",
      status: "confirmed",
      layout: "kiosk",                   // shared touch kiosk in the FOE Tent: no menu, big targets, auto sign-out
      touch: true,
      accent: "#345cb8",
      // Embraer deck gives P6 L08a + L10 (view). The kiosk's self-service check-out / return /
      // change owner (L07a, L13) comes from the onsite whiteboard (Batch 1) — to confirm.
      rfpProfile: "L08a, L10 (deck) · kiosk: L07a, L13 (whiteboard, to confirm)",
      kiosk: { tent: "L210/1", tentName: "Tenda FOE – Hangar F55", labelKey: "kiosk.label", loginHref: "index.html", homeHref: "requests.html", idleSeconds: 90 },
      // Default user shown when no one is signed in through the kiosk flow (store overrides it)
      user: { name: "Juliana Pereira", badge: "149230", tent: "L210/1", tentName: "Tenda FOE – Hangar F55", site: "Gavião Peixoto" },
      nav: [ HOME ],
      pending: [],
      flows: [
        { key: "flow.p6.kiosk", href: "index.html" }
      ]
    }
  ];
})();

window.GFF_PERSONA = function (id) {
  return (window.GFF_PERSONAS || []).filter(function (p) { return p.id === id; })[0];
};

/* Tent catalog shared by every persona (tent switching, P2 data). type: "machining" (Usinagem) or "foe" (Logística / Tenda FOE).
   Codes other than F107/x and L210/1 are INFERRED sample tents (RFP lists no codes). */
window.GFF_TENTS = [
  { code: "F107/1", name: "Usinagem – Prédio F107", type: "machining" },
  { code: "F055/1", name: "Usinagem – Prédio F55", type: "machining" },
  { code: "L210/1", name: "Tenda FOE – Hangar F55", type: "foe" },
  { code: "K330/1", name: "Kits do setor – Montagem estrutural", type: "foe" },
  // Sample tents so the switcher can be tried with a long list (INFERRED, not from the RFP)
  { code: "F107/2", name: "Usinagem – Prédio F107 (célula 2)", type: "machining" },
  { code: "F107/3", name: "Usinagem – Prédio F107 (célula 3)", type: "machining" },
  { code: "F055/2", name: "Usinagem – Prédio F55 (célula 2)", type: "machining" },
  { code: "F060/1", name: "Usinagem – Prédio F60", type: "machining" },
  { code: "F070/1", name: "Usinagem – Prédio F70", type: "machining" },
  { code: "F081/1", name: "Usinagem – Prédio F81 (peças de trem de pouso)", type: "machining" },
  { code: "F090/1", name: "Usinagem – Prédio F90", type: "machining" },
  { code: "F101/1", name: "Usinagem – Prédio F101", type: "machining" },
  { code: "L210/2", name: "Tenda FOE – Hangar F55 (expedição)", type: "foe" },
  { code: "L215/1", name: "Tenda FOE – Hangar F60", type: "foe" },
  { code: "L220/1", name: "Tenda FOE – Hangar F70", type: "foe" },
  { code: "L231/1", name: "Tenda FOE – Linha de montagem E2", type: "foe" },
  { code: "K331/1", name: "Kits do setor – Montagem de asas", type: "foe" },
  { code: "K340/1", name: "Kits do setor – Interiores", type: "foe" }
];
/* Demo tent scope per persona. P1 holds one tent of each kind; P2–P5 get machining tents; P6 (kiosk) FOE tents; P2 follows the prototype Profile switch. */
window.GFF_TENT_SCOPE = {
  p1: ["F107/1", "L210/1", "F107/2", "F055/1", "L215/1"], p3: ["F107/1", "F055/1"], p4: ["F107/1", "F055/1"], p5: ["F107/1", "F055/1"],
  p6: ["L210/1", "K330/1", "L210/2", "L215/1", "L220/1", "L231/1", "K331/1", "K340/1"],
  profiles: {
    machining: ["F107/1", "F055/1", "F107/2", "F107/3", "F055/2", "F060/1", "F070/1", "F081/1", "F090/1", "F101/1"],
    foe: ["L210/1", "K330/1", "L210/2", "L215/1", "L220/1", "L231/1", "K331/1", "K340/1"]
  }
};
