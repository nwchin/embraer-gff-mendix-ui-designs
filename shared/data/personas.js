/* ============================================================================
   GFF prototype — persona configuration (P1–P6)
   ----------------------------------------------------------------------------
   Single source of truth for the persona hub, the in-prototype persona
   switcher, each persona's navigation and its home page.

   STATUS
     confirmed   → named during the Dec 2026 onsite
     placeholder → numbering kept; name/description to be supplied by Nick
   To fill in P3/P5/P6: edit the i18n keys persona.pX.name / persona.pX.summary
   in shared/i18n/strings.js, set status:"confirmed", and add nav + pending.

   nav[].href is relative to the persona folder (personas/pX/). Items with
   built:false render in the menu but show a "flow in progress" note.
   Icons are Atlas icon names (mx-icon-lined / mx-icon-filled + mx-icon-<name>);
   see reference/atlas-widgets.md for the full list.

   Mendix mapping: each persona = one user role (+ module roles). The nav lists
   become the role-filtered Navigation profile ("Responsive").
   ========================================================================== */
window.GFF_PERSONAS = [
  {
    id: "p1",
    code: "P1",
    status: "confirmed",
    layout: "sidebar",                 // Atlas_Default (sidebar + topbar)
    accent: "#100590",
    rfpProfile: "Gestor de Tenda / Tool Crib Manager (closest RFP profile)",
    user: { name: "Mariana Costa", badge: "148203", tent: "F107/1", tentName: "Usinagem – Prédio F107", site: "Eugênio de Melo" },
    nav: [
      { key: "nav.home", icon: "home", href: "index.html", built: true },
      { key: "nav.requests", icon: "notes-checklist", href: "#requests" },
      { key: "nav.assembly", icon: "wrench", href: "#assembly" },
      { key: "nav.stock", icon: "shipment-box", href: "#stock", children: [
        { key: "nav.stockBalance", href: "#stock-balance" },
        { key: "nav.replenishment", href: "#replenishment" },
        { key: "nav.movements", href: "#movements" }
      ] },
      { key: "nav.locations", icon: "location-pin", href: "#locations" },
      { key: "nav.toolHolders", icon: "barcode", href: "#holders" },
      { key: "nav.resharpening", icon: "refresh", href: "#resharpening" },
      { key: "nav.reports", icon: "dashboard", href: "#reports" },
      { key: "nav.users", icon: "user-neutral-group", href: "#users" }
    ],
    pending: [
      { key: "home.pending.released", value: 18, tone: "info" },
      { key: "home.pending.urgent", value: 3, tone: "alert" },
      { key: "home.pending.toAssemble", value: 7, tone: "info" },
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
    accent: "#005baf",
    rfpProfile: "Tendista / Tool Crib Attendant (closest RFP profile)",
    user: { name: "Rafael Oliveira", badge: "152877", tent: "F107/1", tentName: "Usinagem – Prédio F107", site: "Eugênio de Melo" },
    nav: [
      { key: "nav.home", icon: "home", href: "index.html", built: true },
      { key: "nav.requests", icon: "notes-checklist", href: "#requests" },
      { key: "nav.checkout", icon: "upload-bottom", href: "#checkout" },
      { key: "nav.return", icon: "download-bottom", href: "#return" },
      { key: "nav.assembly", icon: "wrench", href: "#assembly" },
      { key: "nav.stock", icon: "shipment-box", href: "#stock" },
      { key: "nav.labels", icon: "print", href: "#labels" }
    ],
    pending: [
      { key: "home.pending.released", value: 18, tone: "info" },
      { key: "home.pending.urgent", value: 3, tone: "alert" },
      { key: "home.pending.toAssemble", value: 7, tone: "info" },
      { key: "home.pending.toDeliver", value: 4, tone: "info" }
    ],
    flows: []
  },
  {
    id: "p3",
    code: "P3",
    status: "placeholder",
    layout: "sidebar",
    accent: "#5c6c74",
    rfpProfile: "",
    user: { name: "Usuário P3", badge: "000003", tent: "—", tentName: "—", site: "—" },
    nav: [ { key: "nav.home", icon: "home", href: "index.html", built: true } ],
    pending: [],
    flows: []
  },
  {
    id: "p4",
    code: "P4",
    status: "confirmed",
    layout: "topbar",                  // shop-floor terminal at the machine: topbar + touch density
    touch: true,
    accent: "#0a1a5c",
    rfpProfile: "Produção – Operador da Usinagem / Production – Machining Operator (U01–U04)",
    user: { name: "Carlos Souza", badge: "267623", tent: "F107/1", tentName: "Usinagem – Prédio F107", site: "Eugênio de Melo",
            workCenter: "0025", machine: "CÉLULA CCT 0025" },
    nav: [
      { key: "nav.home", icon: "home", href: "index.html", built: true },
      { key: "nav.newRequest", icon: "add-circle", href: "#new-request" },
      { key: "nav.myRequests", icon: "notes-checklist", href: "#my-requests" },
      { key: "nav.toolChange", icon: "swap", href: "#tool-change" },
      { key: "nav.loans", icon: "user-neutral-sync", href: "#loans" }
    ],
    pending: [
      { key: "home.pending.myOpen", value: 2, tone: "info" },
      { key: "home.pending.toDeliver", value: 1, tone: "info" },
      { key: "home.pending.myLoans", value: 3, tone: "info" },
      { key: "home.pending.toReturn", value: 1, tone: "warning" }
    ],
    flows: []
  },
  {
    id: "p5",
    code: "P5",
    status: "placeholder",
    layout: "sidebar",
    accent: "#5c6c74",
    rfpProfile: "",
    user: { name: "Usuário P5", badge: "000005", tent: "—", tentName: "—", site: "—" },
    nav: [ { key: "nav.home", icon: "home", href: "index.html", built: true } ],
    pending: [],
    flows: []
  },
  {
    id: "p6",
    code: "P6",
    status: "confirmed",
    layout: "kiosk",                   // shared touch kiosk in the Logistics Tent: no menu, big targets, auto sign-out
    touch: true,
    accent: "#005baf",
    rfpProfile: "Logística – empréstimo de ferramentas e kits / Logistics – tool & kit loans (L07, L08, L10, L13)",
    kiosk: { tent: "L210/1", tentName: "Tenda de Logística – Hangar F55", labelKey: "kiosk.label", loginHref: "index.html", homeHref: "requests.html", idleSeconds: 90 },
    // Default user shown when no one is signed in through the kiosk flow (store overrides it)
    user: { name: "Juliana Pereira", badge: "149230", tent: "L210/1", tentName: "Tenda de Logística – Hangar F55", site: "Gavião Peixoto" },
    nav: [ { key: "nav.home", icon: "home", href: "index.html", built: true } ],
    pending: [],
    flows: [
      { key: "flow.p6.kiosk", href: "index.html" }
    ]
  }
];

window.GFF_PERSONA = function (id) {
  return (window.GFF_PERSONAS || []).filter(function (p) { return p.id === id; })[0];
};
