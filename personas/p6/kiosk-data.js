/* ============================================================================
   P6 · Produção · FOE Tent kiosk — mock data + prototype state store
   ----------------------------------------------------------------------------
   FICTIONAL data. Shapes follow the RFP:
     • Loan request  → CDU-L07 RN01 / L08 RN02 (Nº solicitação, chapa/responsável,
       área, tipo de solicitação, tipo/nº documento, atividade, data do empréstimo,
       dias em atraso, kit de trabalho)
     • Kit items     → CDU-L10 RN02 + current GFF "Consulta – Itens do Kit de
       Trabalho" (Nº Ferr., Qtd., Cód. Embraer, PN, Descrição)
     • Tool class    → L21 (C-Consumo, F-Instrumento, E-Equipamento, X-Instrumento consumo)
     • Item status   → E-Emprestado (RFP L07 P15), D-Devolvido, F-Faltante (FOE, ours)
   State lives in sessionStorage so check-outs, returns and transfers carry
   across pages; "Reiniciar dados" in the prototype bar restores the seed.
   ========================================================================== */
(function () {
  var HOUR = 3600e3;

  var operators = [
    { badge: "149230", name: "Juliana Pereira",  area: "Montagem Estrutural · Linha E2", cr: "5120" },
    { badge: "151874", name: "Marcos Ribeiro",   area: "Inspeção de Qualidade · Hangar F55", cr: "5135" },
    { badge: "152018", name: "Rodrigo Almeida",  area: "Montagem Estrutural · Linha E2", cr: "5120" },
    { badge: "153390", name: "Diego Fernandes",  area: "Inspeção Estrutural · Hangar F55", cr: "5131" },
    { badge: "148102", name: "Ana Luiza Santos", area: "Montagem Final · Posto 3", cr: "5142" },
    { badge: "147655", name: "Patrícia Lima",    area: "Elétrica · Posto 5", cr: "5150" },
    { badge: "150441", name: "Bruno Carvalho",   area: "Montagem Final · Posto 4", cr: "5142" }
  ];

  // Kits de trabalho (L04 / L10). Item: [toolNo, embraerCode, pn, desc, qty, class]
  var kits = {
    "117927": { desc: "Instrumentos de medição", descEn: "Measuring instruments", items: [
      ["F180211", "9861102", "500-196-30", "Paquímetro digital 150 mm 0,01", 1, "F"],
      ["F184022", "9851290", "293-240-30", "Micrômetro externo 0–25 mm", 1, "F"],
      ["F185377", "8402291", "DIN-100KG", "Dinamômetro 100 kg", 1, "F"],
      ["F197410", "9850876", "INT-7-10", "Intramess 7–10 mm", 1, "F"],
      ["F239118", "9790412", "MOHM-10E", "Milliohmímetro digital", 1, "E"],
      ["F273301", "9863307", "2046S", "Relógio comparador 0,01 mm", 1, "F"]
    ] },
    "118310": { desc: "Torque – fixação estrutural", descEn: "Torque – structural fastening", items: [
      ["F201554", "9870231", "QD2R25", "Torquímetro 5–25 N·m", 1, "F"],
      ["F201560", "9870244", "QD3R100", "Torquímetro 20–100 in·lb", 1, "F"],
      ["F211007", "7296307", "SK-3/8-12", "Jogo de soquetes 3/8\" (12 pç)", 1, "E"],
      ["F211020", "7296318", "EXT-3/8-150", "Extensão 3/8\" 150 mm", 1, "E"]
    ] },
    "118422": { desc: "Inspeção visual", descEn: "Visual inspection", items: [
      ["F220871", "9811604", "LED-INSP-3W", "Lanterna LED de inspeção", 1, "E"],
      ["F220880", "9811611", "ESP-TEL-50", "Espelho telescópico Ø50 mm", 1, "E"],
      ["F220893", "9811620", "LUPA-10X", "Lupa 10x com iluminação", 1, "F"],
      ["F221004", "9811702", "VS-6MM-1M", "Boroscópio Ø6 mm 1 m", 1, "E"],
      ["F221015", "9811715", "GAP-0.05", "Calibrador de folga 0,05–1 mm", 1, "F"]
    ] },
    "118045": { desc: "Rebitagem", descEn: "Riveting", items: [
      ["F230112", "8206901", "RB-3X", "Rebitadeira pneumática 3X", 1, "E"],
      ["F230125", "8206347", "CE-1/8", "Contra-estampo 1/8\"", 1, "E"],
      ["F230131", "8206352", "BR-3,3", "Broca 3,3 mm (x5)", 5, "C"],
      ["F230140", "8206360", "GAB-RB-12", "Gabarito de rebitagem 12 furos", 1, "E"],
      ["F230154", "8206371", "CLECO-1/8", "Grampo cleco 1/8\" (x10)", 10, "C"],
      ["F230167", "8206380", "MED-CAB-RB", "Medidor de cabeça de rebite", 1, "F"]
    ] },
    "118507": { desc: "Elétrica – chicotes", descEn: "Electrical – harnesses", items: [
      ["F240330", "8811205", "M22520/1-01", "Alicate crimpador M22520", 1, "E"],
      ["F240341", "8811219", "DESC-26-12", "Alicate decapador 26–12 AWG", 1, "E"],
      ["F240355", "8811227", "MULT-87V", "Multímetro digital", 1, "F"],
      ["F240368", "8811233", "INS-EXT-20", "Ferramenta de inserção/extração", 1, "E"]
    ] },
    "118650": { desc: "Furação – revestimento", descEn: "Drilling – skin", items: [
      ["F260104", "8301311", "FUR-ANG-90", "Furadeira angular 90°", 1, "E"],
      ["F260117", "8206355", "BR-4,1", "Broca 4,1 mm (x5)", 5, "C"],
      ["F260125", "8206412", "ESC-100-4", "Escareador 100° Ø4 mm", 1, "E"],
      ["F260133", "8206420", "BATT-4", "Batente de profundidade Ø4 mm", 1, "E"],
      ["F260140", "9851305", "GP-4,1", "Calibrador passa/não passa Ø4,1", 1, "F"]
    ] },
    "118733": { desc: "Vedação e selante", descEn: "Sealing and sealant", items: [
      ["F270051", "8402510", "PIST-SEMCO", "Pistola de selante pneumática", 1, "E"],
      ["F270066", "8402524", "ESP-NYL-3", "Espátula de nylon (x3)", 3, "C"],
      ["F270072", "9811733", "CRON-DIG", "Cronômetro digital", 1, "F"]
    ] }
  };

  // Loose tools (Ativo) that can be read on their own
  var looseTools = {
    "F250077": ["F250077", "8205517", "CH-COMB-7", "Chave combinada 7,0 mm", 1, "E"],
    "F250190": ["F250190", "8301142", "FUR-PN-3000", "Furadeira pneumática 3.000 rpm", 1, "E"],
    "F250233": ["F250233", "8301207", "LIXA-ORB-5", "Lixadeira orbital 5\"", 1, "E"]
  };

  // --- Mock SAP (CDU-L07a E02: "O Sistema verifica se o Documento é válido no SAP") ---
  // PROTOTYPE GUESS: number formats, part numbers and operation lists below are
  // invented. Only OP/OM, TASK and NS have sample documents; any other number is "not found".
  // Each document returns the routing operations the operator picks from.
  var sapDocs = {
    "OP/OM|1000458201": { pn: "190-12345-401", descPt: "Painel de asa esquerda 12", descEn: "Left wing panel 12", ops: [
      ["0010", "Preparação e limpeza da superfície", "Surface prep and cleaning"],
      ["0020", "Furação de fixadores – painel 12", "Fastener drilling – panel 12"],
      ["0030", "Inspeção de fixação – painel 12", "Fastening inspection – panel 12"],
      ["0040", "Torque final dos fixadores", "Final fastener torque"],
      ["0050", "Inspeção dimensional", "Dimensional inspection"],
      ["0060", "Liberação da qualidade", "Quality release"] ] },
    "OP/OM|1000458215": { pn: "190-22871-003", descPt: "Compartimento do trem principal", descEn: "Main landing gear bay", ops: [
      ["0010", "Inspeção visual – compartimento do trem", "Visual inspection – gear bay"],
      ["0020", "Instalação de suportes de chicote", "Harness bracket installation"],
      ["0030", "Rebitagem – revestimento intradorso", "Riveting – lower skin"],
      ["0040", "Inspeção de rebites", "Rivet inspection"] ] },
    "OP/OM|1000461002": { pn: "170-40112-201", descPt: "Chicote elétrico – posto 3", descEn: "Electrical harness – station 3", ops: [
      ["0010", "Montagem de chicote", "Harness assembly"],
      ["0020", "Crimpagem de terminais", "Terminal crimping"],
      ["0030", "Teste de continuidade", "Continuity test"] ] },
    "TASK|TSK-22041": { pn: "190-55410-001", descPt: "Caverna 18", descEn: "Frame 18", ops: [
      ["0010", "Reaperto de fixadores – caverna 18", "Fastener re-torque – frame 18"],
      ["0020", "Inspeção pós-reaperto", "Post re-torque inspection"] ] },
    "NS|NS-0550-00066": { pn: "—", descPt: "Calibração de instrumentos", descEn: "Instrument calibration", ops: [
      ["0010", "Calibração de instrumentos", "Instrument calibration"] ] }
  };
  // PROTOTYPE: no hard validation. Any document number "verifies"; known samples
  // above return their own data, anything else gets a plausible generic order.
  // The failure states are reached only through the prototype bar ("Resposta do SAP").
  // result: { ok:true, doc } | { ok:false, reason:"notFound"|"offline" }
  function genericDoc(docNo) {
    var digits = String(docNo).replace(/\D/g, "") || "1000";
    var n = parseInt(digits.slice(-4), 10) || 0;
    var parts = [["Painel de fuselagem central", "Center fuselage panel"], ["Porta de carga traseira", "Rear cargo door"], ["Carenagem asa-fuselagem", "Wing-to-body fairing"], ["Estabilizador horizontal", "Horizontal stabilizer"]];
    var part = parts[n % parts.length];
    return { pn: "190-" + String(10000 + n % 90000).slice(-5) + "-" + String(100 + n % 900), descPt: part[0], descEn: part[1], generic: true, ops: [
      ["0010", "Preparação e limpeza da superfície", "Surface prep and cleaning"],
      ["0020", "Furação e escareamento", "Drilling and countersinking"],
      ["0030", "Rebitagem e fixação", "Riveting and fastening"],
      ["0040", "Torque final dos fixadores", "Final fastener torque"],
      ["0050", "Inspeção de qualidade", "Quality inspection"] ] };
  }
  function sapLookup(docType, docNo, cb) {
    var key = docType + "|" + String(docNo).trim().toUpperCase();
    setTimeout(function () {
      var mode = state.sapMode || "ok";
      if (mode !== "ok") { cb({ ok: false, reason: mode }); return; }
      cb({ ok: true, doc: sapDocs[key] || genericDoc(docNo) });
    }, 1100);
  }

  // Unknown badges and kit codes are accepted too (prototype): they become a
  // plausible guest operator / generic kit, kept in session state.
  var guestNames = ["Carlos Souza", "Fernanda Rocha", "Lucas Martins", "Beatriz Gomes", "Thiago Barbosa", "Camila Araújo"];
  var guestAreas = ["Montagem Final · Posto 2", "Montagem Estrutural · Linha E1", "Inspeção de Qualidade · Hangar F55"];
  function addGuest(badge) {
    if (op(badge)) return op(badge);
    var n = parseInt(String(badge).replace(/\D/g, "").slice(-3), 10) || 0;
    var g = { badge: String(badge), name: guestNames[n % guestNames.length], area: guestAreas[n % guestAreas.length], cr: "51" + String(20 + n % 40) };
    (state.guests || (state.guests = {}))[g.badge] = g; save();
    return g;
  }
  var genericTools = [["Chave de boca combinada 10 mm", "E"], ["Torquímetro 5–25 N·m", "F"], ["Alicate de bico", "E"], ["Paquímetro digital 150 mm", "F"]];
  function addKit(code) {
    code = String(code).toUpperCase();
    if (kits[code]) return kits[code];
    var base = parseInt(code.replace(/\D/g, "").slice(-3), 10) || 0;
    var k = { desc: "Kit de ferramentas", descEn: "Tool kit", generic: true, items: genericTools.map(function (g, i) {
      var no = String(base * 10 + i).padStart(4, "0");
      return ["FK" + no, "97" + no + "0", "GEN-" + no, g[0], 1, g[1]];
    }) };
    kits[code] = k;
    (state.extraKits || (state.extraKits = {}))[code] = k; save();
    return k;
  }

  function items(kitCode) {
    return kits[kitCode].items.map(function (r) {
      return { toolNo: r[0], embraerCode: r[1], pn: r[2], desc: r[3], qty: r[4], cls: r[5], kit: kitCode, st: "E", at: null, how: null };
    });
  }
  function loose(no) {
    var r = looseTools[no];
    return { toolNo: r[0], embraerCode: r[1], pn: r[2], desc: r[3], qty: r[4], cls: r[5], kit: null, st: "E", at: null, how: null };
  }
  function mark(list, n, st, when) {
    for (var i = 0; i < n && i < list.length; i++) { list[i].st = st; list[i].at = when; list[i].how = "rfid"; }
    return list;
  }

  function seed() {
    var now = Date.now();
    var iso = function (ms) { return new Date(ms).toISOString(); };
    var reqs = [
      { no: "6489121", owner: "149230", type: "kit", docType: "OP/OM", docNo: "4500812-0030", activity: "Inspeção de fixação – painel 12, asa esquerda",
        loanAt: iso(now - 2.2 * HOUR), dueAt: iso(now + 5.8 * HOUR),
        items: items("117927").concat([loose("F250077")]), createdBy: "149230",
        history: [{ k: "created", at: iso(now - 2.2 * HOUR), by: "149230" }] },
      { no: "6489108", owner: "149230", type: "kit", docType: "TASK", docNo: "TSK-22041", activity: "Reaperto de fixadores – caverna 18",
        loanAt: iso(now - 6 * HOUR), dueAt: iso(now + 2 * HOUR),
        items: mark(items("118310"), 1, "D", iso(now - 1.5 * HOUR)), createdBy: "149230",
        history: [{ k: "created", at: iso(now - 6 * HOUR), by: "149230" }, { k: "partial", at: iso(now - 1.5 * HOUR), n: 1 }] },
      { no: "6489087", owner: "149230", type: "maint", docType: "NS", docNo: "NS-0550-00066", activity: "Calibração de instrumentos",
        loanAt: iso(now - 50 * HOUR), dueAt: iso(now - 42 * HOUR), closedAt: iso(now - 43 * HOUR),
        items: mark(items("118422"), 5, "D", iso(now - 43 * HOUR)), createdBy: "149230",
        history: [{ k: "created", at: iso(now - 50 * HOUR), by: "149230" }, { k: "closed", at: iso(now - 43 * HOUR) }] },
      { no: "6489130", owner: "151874", type: "kit", docType: "OP/OM", docNo: "4500815-0010", activity: "Inspeção visual – compartimento do trem",
        loanAt: iso(now - 1.1 * HOUR), dueAt: iso(now + 6.9 * HOUR),
        items: items("118422"), createdBy: "151874",
        history: [{ k: "created", at: iso(now - 1.1 * HOUR), by: "151874" }] },
      { no: "6489115", owner: "152018", type: "kit", docType: "OP/OM", docNo: "4500812-0040", activity: "Rebitagem – revestimento intradorso",
        loanAt: iso(now - 13 * HOUR), dueAt: iso(now - 5 * HOUR),
        items: mark(items("118045"), 2, "D", iso(now - 7 * HOUR)), createdBy: "153390",
        history: [{ k: "created", at: iso(now - 13 * HOUR), by: "153390" }, { k: "transferred", at: iso(now - 12 * HOUR), from: "153390", to: "152018" }, { k: "partial", at: iso(now - 7 * HOUR), n: 2 }] },
      { no: "6489002", owner: "153390", type: "kit", docType: "CIL", docNo: "CIL-7781", activity: "Inspeção estrutural – longarina 3",
        loanAt: iso(now - 30 * HOUR), dueAt: iso(now - 22 * HOUR), foe: "FOE-2026-0142",
        items: (function () { var l = mark(items("117927").slice(0, 5), 4, "D", iso(now - 21 * HOUR)); l[4].st = "F"; l[4].at = iso(now - 21 * HOUR); return l; })(),
        createdBy: "153390",
        history: [{ k: "created", at: iso(now - 30 * HOUR), by: "153390" }, { k: "foe", at: iso(now - 21 * HOUR), no: "FOE-2026-0142", n: 1 }] },
      { no: "6488990", owner: "148102", type: "internal", docType: "FICSA", docNo: "FIC-30118", activity: "Montagem de chicote – posto 3",
        loanAt: iso(now - 74 * HOUR), dueAt: iso(now - 66 * HOUR), closedAt: iso(now - 67 * HOUR),
        items: mark(items("118507"), 4, "D", iso(now - 67 * HOUR)), createdBy: "148102",
        history: [{ k: "created", at: iso(now - 74 * HOUR), by: "148102" }, { k: "closed", at: iso(now - 67 * HOUR) }] },
      { no: "6489126", owner: "150441", type: "external", docType: "N-AV", docNo: "NAV-0912", activity: "Serviço externo – oficina de pintura",
        loanAt: iso(now - 0.5 * HOUR), dueAt: iso(now + 7.5 * HOUR),
        items: [loose("F250190"), loose("F250233")], createdBy: "150441",
        history: [{ k: "created", at: iso(now - 0.5 * HOUR), by: "150441" }] }
    ];
    return { user: null, requests: reqs, reqSeq: 6489140, foeSeq: 143, autoLogout: false, flash: null };
  }

  var KEY = "gff.p6.kiosk.v1";
  var state;
  function load() {
    try { state = JSON.parse(window.sessionStorage.getItem(KEY)); } catch (e) { state = null; }
    if (!state || !state.requests) state = seed();
    return state;
  }
  function save() { try { window.sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* in-memory only */ } }
  load();
  Object.keys(state.extraKits || {}).forEach(function (c) { if (!kits[c]) kits[c] = state.extraKits[c]; });

  // --- Derived values ------------------------------------------------------
  function op(badge) { return operators.filter(function (o) { return o.badge === badge; })[0] || (state.guests || {})[badge]; }
  function counts(r) {
    var total = r.items.length, d = 0, f = 0;
    r.items.forEach(function (i) { if (i.st === "D") d++; if (i.st === "F") f++; });
    return { total: total, returned: d, missing: f, out: total - d - f };
  }
  function status(r) {
    var c = counts(r);
    if (r.foe && c.missing) return "foe";
    if (c.out === 0) return "closed";
    if (new Date(r.dueAt).getTime() < Date.now()) return "overdue";
    if (c.returned > 0) return "partial";
    return "open";
  }
  function isOpen(r) { return status(r) !== "closed"; }
  function kitCodes(r) {
    var seen = {}; var out = [];
    r.items.forEach(function (i) { if (i.kit && !seen[i.kit]) { seen[i.kit] = 1; out.push(i.kit); } });
    return out;
  }
  function userBlock(badge) {
    var mine = state.requests.filter(function (r) { return r.owner === badge; });
    if (mine.some(function (r) { return status(r) === "foe"; })) return "foe";
    if (mine.some(function (r) { return status(r) === "overdue"; })) return "overdue";
    return null;
  }

  // --- Mutations ------------------------------------------------------------
  function find(no) { return state.requests.filter(function (r) { return r.no === no; })[0]; }
  function login(badge) { state.user = badge; save(); }
  function logout() { state.user = null; save(); }
  function returnItems(nos, checked, keepOpen) {
    // checked: { "<reqNo>|<toolNo>": "rfid"|"manual" }
    // keepOpen (tent desk, P2/P1): items not checked stay out on loan instead of being reported missing (FOE)
    var now = new Date().toISOString(), missingTotal = 0, returnedTotal = 0, foeNo = null;
    nos.forEach(function (no) {
      var r = find(no); if (!r) return;
      var ret = 0, miss = 0;
      r.items.forEach(function (i) {
        if (i.st !== "E") return;
        var how = checked[no + "|" + i.toolNo];
        if (how) { i.st = "D"; i.at = now; i.how = how; ret++; }
        else if (!keepOpen) { i.st = "F"; i.at = now; miss++; }
      });
      returnedTotal += ret; missingTotal += miss;
      if (miss) {
        foeNo = foeNo || ("FOE-2026-" + String(state.foeSeq++).padStart(4, "0"));
        r.foe = foeNo;
        if (ret) r.history.push({ k: "partial", at: now, n: ret });
        r.history.push({ k: "foe", at: now, no: foeNo, n: miss });
      } else if (r.items.some(function (i) { return i.st === "E"; })) {
        if (ret) r.history.push({ k: "partial", at: now, n: ret });   // desk return of part of the request: the rest stays open
      } else {
        r.closedAt = now;
        r.history.push({ k: "closed", at: now });
      }
    });
    save();
    return { returned: returnedTotal, missing: missingTotal, foe: foeNo };
  }
  // MOCK transfer reasons (Motivo). Real list/codes not defined yet: replace with the Embraer catalog
  // (Mendix: Enumeration or reference data entity with Code + Description). Labels: strings-kiosk.js tr.reason.<code>.
  var transferReasons = ["TR01", "TR02", "TR03", "TR04", "TR05"];
  function transfer(nos, toBadge, note) {
    var now = new Date().toISOString();
    nos.forEach(function (no) {
      var r = find(no); if (!r) return;
      r.history.push({ k: "transferred", at: now, from: r.owner, to: toBadge, note: note || "" });
      r.owner = toBadge;
    });
    save();
  }
  function create(data) {
    var owner = data.owner || state.user;
    var now = Date.now();
    var no = String(state.reqSeq++);
    var list = [];
    data.reads.forEach(function (code) {
      if (kits[code]) list = list.concat(items(code));
      else if (looseTools[code]) list.push(loose(code));
    });
    var due = data.dueAt ? new Date(data.dueAt).getTime() : now + 8 * HOUR;
    var r = { no: no, owner: owner, type: data.type, docType: data.docType, docNo: data.docNo, activity: data.activity || "",
      operation: data.operation || "", revision: data.revision || "", partPn: data.partPn || "",
      loanAt: new Date(now).toISOString(), dueAt: new Date(due).toISOString(), items: list, createdBy: data.createdBy || owner,
      history: [{ k: "created", at: new Date(now).toISOString(), by: data.createdBy || owner }] };
    state.requests.unshift(r);
    save();
    return r;
  }

  window.P6 = {
    get state() { return state; },
    operators: operators, kits: kits, looseTools: looseTools,
    op: op, counts: counts, status: status, isOpen: isOpen, kitCodes: kitCodes, userBlock: userBlock,
    sapDocs: sapDocs, sapLookup: sapLookup, addGuest: addGuest, addKit: addKit,
    find: find, login: login, logout: logout, returnItems: returnItems, transfer: transfer, transferReasons: transferReasons, create: create,
    save: save,
    reset: function () { var keepUser = state.user, guests = state.guests; state = seed(); state.user = keepUser; state.guests = guests; save(); },
    flash: function (msg) { if (msg === undefined) { var m = state.flash; state.flash = null; save(); return m; } state.flash = msg; save(); },
    statusTone: { open: "info", partial: "brand", overdue: "warning", foe: "danger", closed: "neutral" },
    docTypes: ["OP/OM", "FICSA", "CD", "NS", "TASK", "N-AV", "CIL"],
    types: ["kit", "maint", "internal", "external"]
  };

  // Signed-in operator drives the shell's user block
  if (state.user) {
    var u = op(state.user);
    if (u) window.GFF_CURRENT_USER = { name: u.name, badge: u.badge, tent: "L210/1", tentName: "Tenda FOE – Hangar F55" };
  }
})();
