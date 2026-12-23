/* ============================================================================
   P2 · Operador de Tenda — sample data + in-memory store (prototype only)
   ----------------------------------------------------------------------------
   FICTIONAL data shaped like the RFP tables:
     D01  Local do estoque ........ Código do local (6 dígitos), Descrição (50), Tipo (B/C/O/K/M/N)
     D02  Ferramenta no local ..... Código Embraer / PN, UnderSize, Saldo atual, Estoque mín./máx.
     D06  Entrada no estoque ...... Tenda, Código Embraer (≤9), Local, Quantidade (≤5), Usuário, datas
     D15  Consultar estoque ....... Código Embraer, PN, Tipo/Descrição do local, Nº solicitação, UnderSize, Saldo, mín., máx.
     D16  Saldo em estoque ........ Saldo por tipo de local e UnderSize
     L04  Kits .................... Código do kit, Descrição, Local físico (F107/1), Localização no estoque, Responsáveis
   Whiteboard (P2 · D15): CEMB, PN, Desc, Local(is), Qtd/Mín/Máx, Data do último empréstimo,
   Qtd máx., Qtd OK, Qtd emprestada; drill-in "ferramenta": CEMB, Ativo, Qtd, Status, Request, Data últ. mov.

   GUESSED (not in the RFP/deck): Tent → Cabinet → Shelf → Slot hierarchy (the RFP only has a flat
   "Local do estoque"); 6-digit code = cabinet(3) + shelf(3); the Código SAP field on entry.
   State lives in sessionStorage so edits survive between pages; "Reiniciar dados" clears it.
   ========================================================================== */
(function () {
  var D = window.GFF_DATA || (window.GFF_DATA = {});
  var P2 = window.P2 = {};
  var KEY = "gff.p2.state.v1";
  var TODAY = new Date("2026-12-08T10:30:00");
  P2.today = TODAY;

  /* --- Tents the operator is responsible for ----------------------------- */
  // Tent catalog and scope live in shared/data/personas.js + the shell (GFF_TENT), so every persona switches tents the same way.
  P2.catalog = window.GFF_TENTS;
  P2.profiles = window.GFF_TENT_SCOPE.profiles;
  P2.profile = function () { return window.GFF_TENT.profile(); };
  P2.setProfile = function (v) { window.GFF_TENT.setProfile(v); };
  /** Tents the signed-in user may work in. */
  P2.myTents = function () { return window.GFF_TENT.mine(); };
  P2.tents = P2.myTents();
  P2.locTypes = { B: "BOA", C: "CEGA", O: "OBSOLETO", K: "KIT DE ARMAZENAMENTO", M: "MONTADO", N: "NUMERADO" };
  P2.SLOTS = 6;     // positions per shelf (seat-map columns)
  P2.NO_LOC = "SEM"; // RFP D01: every tent must have a "Sem Local" location

  /* --- Cabinets (armários) ----------------------------------------------- */
  P2.baseCabinets = [
    { id: "A01", tent: "F107/1", pt: "Fresas de topo", en: "End mills", shelves: 5, type: "B" },
    { id: "A02", tent: "F107/1", pt: "Brocas", en: "Drills", shelves: 4, type: "B" },
    { id: "A03", tent: "F107/1", pt: "Alargadores e machos", en: "Reamers and taps", shelves: 4, type: "B" },
    { id: "A04", tent: "F107/1", pt: "Kits de ferramentas", en: "Tool kits", shelves: 3, type: "K" },
    { id: "A05", tent: "F107/1", pt: "Insertos e porta-ferramentas", en: "Inserts and holders", shelves: 4, type: "B" },
    { id: "B01", tent: "F055/1", pt: "Fresas e brocas", en: "Mills and drills", shelves: 4, type: "B" },
    { id: "B02", tent: "F055/1", pt: "Porta-ferramentas", en: "Tool holders", shelves: 3, type: "B" },
    { id: "L01", tent: "L210/1", pt: "Ferramentas de linha", en: "Line tools", shelves: 3, type: "B" },
    { id: "M01", tent: "K330/1", pt: "Ferramentas gerais", en: "General tools", shelves: 2, type: "B" }
  ];

  /* --- Tools & kits (tent F107/1 unless noted) --------------------------- */
  // places: [location address, slot 1..6, qty]
  var T = [
    ["9100412", "F6401-094-00,5", "Fresa topo inteiriça Ø9,5 mm", "A B", "1000456123", 8, 20, 4, 1, 0, "2026-12-08", [["A01-P01", 1, 4], ["A01-P01", 2, 2]], 4, 1, 0, 0],
    ["7040398", "F6401-122-03,0", "Fresa topo raio 3,0 Ø12 mm", "A B", "1000456140", 3, 10, 3, 0, 0, "2026-12-08", [["A01-P02", 1, 2]], 2, 0, 0, 0],
    ["8600157", "F1133-003", "Broca metal duro Ø5,1 mm", "", "1000398812", 6, 14, 5, 2, 0, "2026-12-07", [["A02-P01", 1, 6], ["A02-P01", 2, 5]], 11, 0, 0, 0],
    ["9230884", "F6457-004-01,0", "Fresa esférica R1,0", "A F", "1000512207", 2, 6, 2, 1, 0, "2026-12-05", [], 0, 0, 0, 0],
    ["7821305", "F6497-032-03,0", "Fresa topo Ø32 R3,0 insertos", "A F", "1000478831", 2, 5, 1, 1, 0, "2026-12-07", [["A01-P03", 1, 3]], 3, 1, 1, 0],
    ["8050946", "F6497-046-03,0", "Fresa topo Ø46 R3,0 insertos", "A F", "1000478844", 1, 4, 1, 0, 0, "2026-12-04", [["A01-P03", 2, 1]], 1, 1, 0, 0],
    ["7820471", "F2210-016", "Alargador Ø16 H7", "", "1000401175", 2, 6, 2, 0, 0, "2026-12-06", [["A03-P01", 1, 4]], 4, 0, 0, 0],
    ["8213358", "F3105-M08", "Macho máquina M8x1,25", "", "1000401990", 4, 12, 6, 0, 0, "2026-12-08", [["A03-P02", 1, 5], ["A03-P02", 2, 4]], 9, 0, 0, 0],
    ["8120550", "F1133-006", "Broca metal duro Ø6,0 mm", "", "1000398820", 5, 12, 2, 0, 0, "2026-11-28", [["A02-P02", 1, 8], ["A02-P02", 2, 7]], 15, 0, 0, 0],
    ["8120551", "F1133-008", "Broca metal duro Ø8,0 mm", "", "1000398833", 4, 10, 1, 0, 1, "2026-11-30", [["A02-P03", 1, 14]], 14, 0, 0, 0],
    ["7701234", "F2210-010", "Alargador Ø10 H7", "", "1000401102", 2, 5, 0, 0, 0, "2026-11-21", [["A03-P01", 2, 5], ["A03-P03", 1, 2]], 7, 0, 0, 0],
    ["9340021", "F6401-080-00,5", "Fresa topo inteiriça Ø8,0 mm", "A B", "1000456101", 6, 16, 3, 1, 0, "2026-12-08", [["A01-P02", 2, 10]], 10, 0, 0, 0],
    ["9340077", "F6420-012", "Fresa tórica Ø12 R2,0", "A", "1000456190", 3, 8, 2, 1, 0, "2026-12-07", [["A01-P04", 1, 2]], 2, 0, 0, 0],
    ["6600311", "F3105-M06", "Macho máquina M6x1,0", "", "1000401955", 4, 10, 0, 0, 0, "2026-11-25", [["A03-P02", 3, 4]], 4, 0, 0, 0],
    ["6600405", "F9010-063", "Inserto CNMG 120408 (caixa c/ 10)", "", "1000622018", 10, 40, 0, 0, 0, "2026-11-19", [["A05-P01", 1, 30], ["A05-P01", 2, 22]], 52, 0, 0, 0],
    ["6600412", "F9010-064", "Inserto WNMG 080408 (caixa c/ 10)", "", "1000622031", 10, 40, 4, 0, 0, "2026-12-03", [["A05-P02", 1, 18]], 18, 0, 0, 0],
    ["5500170", "F8201-040", "Porta-ferramenta HSK63A", "", "1000733400", 3, 8, 4, 0, 0, "2026-12-08", [["A05-P03", 1, 5]], 5, 1, 0, 0],
    ["5500188", "F8201-041", "Porta-ferramenta ER32 L100", "", "1000733417", 4, 8, 3, 2, 0, "2026-12-06", [["A05-P03", 2, 3]], 3, 1, 0, 0],
    ["9400010", "F6401-160-03,0", "Fresa topo Ø16 R3,0", "A B", "1000456222", 2, 5, 1, 0, 0, "2026-12-02", [[P2.NO_LOC, 1, 3]], 3, 0, 0, 0],
    ["8800120", "F1133-012", "Broca metal duro Ø12,0 mm", "", "1000398870", 2, 6, 0, 0, 0, "2026-11-27", [[P2.NO_LOC, 2, 2]], 2, 0, 0, 0]
  ];
  // columns: cemb, pn, desc, und, sap, min, max, loan, maint, deact, last, places, (ok, numbered unused)
  // numbered (individually tracked "Ativo") — flagged by the trailing field below
  var NUMBERED = { "7821305": 1, "8050946": 1, "5500170": 1, "5500188": 1 };

  var KITS = [
    ["KT0231", "Kit furação estrutural — painel SG170", "SG170-67451", "148203|J. Alves", "A04-P01", 1, "2026-12-08", 1, 0],
    ["KT0232", "Kit fresamento — nervura SG190", "SG190-11208", "152100|M. Costa", "A04-P01", 2, "2026-12-07", 0, 1],
    ["KT0240", "Kit acabamento — fitting SG110", "SG110-20031", "153901|R. Lima", "A04-P02", 1, "2026-11-30", 0, 0]
  ];

  /* Kit contents (CDU-L04 P09): tool CEMB → quantity in the kit. Base kits only; new kits keep theirs in state.kitTools. */
  var KIT_TOOLS = {
    "KT0231": [["8600157", 2], ["8120550", 1], ["7820471", 1]],
    "KT0232": [["9100412", 1], ["9340021", 2], ["7040398", 1], ["7821305", 1]],
    "KT0240": [["9230884", 1], ["8213358", 1], ["9340077", 1]]
  };

  /* Kit cost-centre fields, RFP Fig. 54 (CT Resp. / CR Resp.) and CDU-L04 RN01 (Centro de Trabalho, Centro de Custo, both lists). Sample values; real lists come from the cost-centre master data. */
  P2.workCenters = ["0646", "0806", "1260", "5405"];
  P2.costCenters = ["146", "154", "170", "212"];
  var KIT_CC = { "KT0231": ["1260", "146"], "KT0232": ["0806", "146"], "KT0240": ["0646", "154"] };

  function baseItems() {
    var out = T.map(function (r) {
      var places = r[11].map(function (p) { return { loc: p[0], slot: p[1], qty: p[2] }; });
      return { kind: "tool", tent: "F107/1", cemb: r[0], pn: r[1], desc: r[2], under: r[3], sap: r[4], min: r[5], max: r[6],
        loaned: r[7], maint: r[8], deact: r[9], last: r[10], places: places, numbered: !!NUMBERED[r[0]] };
    });
    KITS.forEach(function (k) {
      out.push({ kind: "kit", tent: "F107/1", cemb: k[0], pn: k[2], desc: k[1], under: "", sap: "", min: 1, max: 2, loaned: k[7], maint: k[8], deact: 0,
        last: k[6], owner: k[3].split("|")[0], ownerName: k[3].split("|")[1], ctResp: KIT_CC[k[0]][0], crResp: KIT_CC[k[0]][1], places: k[4] ? [{ loc: k[4], slot: 1, qty: k[5] }] : [], numbered: false });
    });
    // second tent (small sample)
    [["9100412", "F6401-094-00,5", "Fresa topo inteiriça Ø9,5 mm", "A B", "1000456123", 4, 12, 3, 0, 0, "2026-12-05", [["B01-P01", 1, 6]]],
     ["8600157", "F1133-003", "Broca metal duro Ø5,1 mm", "", "1000398812", 4, 10, 2, 0, 0, "2026-12-04", [["B01-P02", 1, 14]]],
     ["5500170", "F8201-040", "Porta-ferramenta HSK63A", "", "1000733400", 2, 6, 1, 0, 0, "2026-12-02", [["B02-P01", 1, 1]]]
    ].forEach(function (r) {
      out.push({ kind: "tool", tent: "F055/1", cemb: r[0], pn: r[1], desc: r[2], under: r[3], sap: r[4], min: r[5], max: r[6], loaned: r[7], maint: r[8], deact: r[9],
        last: r[10], places: r[11].map(function (p) { return { loc: p[0], slot: p[1], qty: p[2] }; }), numbered: false });
    });
    // FOE (Logística) sample tents
    [["L210/1", [["9100412", "F6401-094-00,5", "Fresa topo inteiriça Ø9,5 mm", "A B", "1000456123", 2, 8, 1, 0, 0, "2026-12-05", [["L01-P01", 1, 4]]],
                 ["5500170", "F8201-040", "Porta-ferramenta HSK63A", "", "1000733400", 1, 4, 0, 0, 0, "2026-12-03", [["L01-P02", 1, 2]]],
                 ["8600157", "F1133-003", "Broca metal duro Ø5,1 mm", "", "1000398812", 3, 9, 2, 0, 0, "2026-12-04", [["L01-P02", 2, 1]]]]],
     ["K330/1", [["8600157", "F1133-003", "Broca metal duro Ø5,1 mm", "", "1000398812", 2, 6, 0, 0, 0, "2026-12-02", [["M01-P01", 1, 5]]],
                 ["9100412", "F6401-094-00,5", "Fresa topo inteiriça Ø9,5 mm", "A B", "1000456123", 2, 6, 1, 0, 0, "2026-12-01", [["M01-P01", 2, 3]]]]]
    ].forEach(function (g) {
      g[1].forEach(function (r) {
        out.push({ kind: "tool", tent: g[0], cemb: r[0], pn: r[1], desc: r[2], under: r[3], sap: r[4], min: r[5], max: r[6], loaned: r[7], maint: r[8], deact: r[9],
          last: r[10], places: r[11].map(function (p) { return { loc: p[0], slot: p[1], qty: p[2] }; }), numbered: false });
      });
    });
    out.forEach(function (it, i) { if (it.kind === "tool" && (i % 6 === 4 || (it.tent === "L210/1" && it.cemb === "5500170"))) { it.min = null; it.max = null; } });
    return out;
  }

  /* --- Store ------------------------------------------------------------- */
  var state;
  function load() {
    try { state = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { state = null; }
    state = state || { places: {}, minmax: {}, loanLimit: {}, added: [], cabs: [], shelves: [], locEdit: {}, locDel: [], log: [], deactAdj: {}, requested: {} };
  }
  function ensure() { state.transfers = state.transfers || []; }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  load(); ensure();
  P2.reset = function () { sessionStorage.removeItem(KEY); load(); ensure(); };
  P2.state = function () { return state; };
  P2.save = save;

  function sum(a) { return a.reduce(function (s, x) { return s + x.qty; }, 0); }

  P2.PRIO_HIGH = 0.5;   // High when balance is below 50% of the minimum, Medium otherwise
  P2.prioCmp = function (a, b) { return (a.ok / a.min - b.ok / b.min) || ((b.min - b.ok) - (a.min - a.ok)) || (a.cemb < b.cemb ? -1 : 1); };
  /** All items with store overrides applied and derived fields (ok, total, flag). */
  P2.items = function (tent) {
    var list = baseItems().concat(state.added);
    list.forEach(function (it) {
      var k = it.tent + "|" + it.cemb;
      if (state.places[k]) it.places = state.places[k];
      if (it.kind === "kit") {       // kit edits (kit page) and contents
        var ke = (state.kitEdit || {})[k]; if (ke) Object.keys(ke).forEach(function (f) { it[f] = ke[f]; });
        it.kitType = it.kitType || "work";
        var kt = (state.kitTools || {})[k] || (it.tent === "F107/1" && KIT_TOOLS[it.cemb] ? KIT_TOOLS[it.cemb] : []);
        it.tools = kt.map(function (x) { return Array.isArray(x) ? { cemb: x[0], qty: x[1] } : x; });
      }
      if (state.minmax[k]) { it.min = state.minmax[k][0]; it.max = state.minmax[k][1]; }
      if (state.deactAdj[k]) it.deact += state.deactAdj[k];
      it.key = k;
      it.ok = sum(it.places);
      it.total = it.ok + it.loaned + it.maint + it.deact;
      it.unset = it.min == null || it.max == null;
      it.flag = it.unset ? "unset" : it.ok < it.min ? "low" : it.ok > it.max ? "over" : "ok";
      it.requested = !!state.requested[k];
    });
    // CDU-D17 replenishment priority (assumption, rule TBD in the RFP): lowest balance/min first, then larger shortfall, then code
    var seen = {};
    list.forEach(function (it) { it.rank = 0; it.prio = ""; seen[it.tent] = 1; });
    Object.keys(seen).forEach(function (tn) {   // ranked per tent
      list.filter(function (i) { return i.tent === tn && i.flag === "low"; }).sort(P2.prioCmp).forEach(function (it, ix) {
        it.rank = ix + 1; it.prio = it.ok / it.min < P2.PRIO_HIGH ? "high" : "medium";
      });
    });
    return tent ? list.filter(function (i) { return i.tent === tent; }) : list;
  };
  P2.item = function (cemb, tent) {
    return P2.items(tent).filter(function (i) { return i.cemb === cemb; })[0];
  };
  P2.setPlaces = function (it, places) {
    state.places[it.tent + "|" + it.cemb] = places.filter(function (p) { return p.qty > 0; }); save();
  };
  P2.setMinMax = function (it, min, max) { state.minmax[it.tent + "|" + it.cemb] = [min, max]; save(); };
  /* CDU-L21: loan limit per tool per tent (null = not registered yet) */
  P2.getLoanLimit = function (it) { state.loanLimit = state.loanLimit || {}; var v = state.loanLimit[it.tent + "|" + it.cemb]; return v == null ? null : v; };
  P2.setLoanLimit = function (it, n) { state.loanLimit = state.loanLimit || {}; state.loanLimit[it.tent + "|" + it.cemb] = n; save(); };
  P2.addItem = function (it) { state.added.push(it); save(); };
  /* Kits: edit header fields / contents (tools: [{cemb, qty}]) */
  P2.setKit = function (it, fields) { state.kitEdit = state.kitEdit || {}; state.kitEdit[it.tent + "|" + it.cemb] = Object.assign(state.kitEdit[it.tent + "|" + it.cemb] || {}, fields); save(); };
  P2.setKitTools = function (it, tools) { state.kitTools = state.kitTools || {}; state.kitTools[it.tent + "|" + it.cemb] = tools; save(); };
  /** Kit (other than `except`) that already holds this tool, or undefined. A tool can belong to one kit only (L04 P09). */
  P2.kitOf = function (cemb, tent, except) {
    return P2.items(tent).filter(function (i) { return i.kind === "kit" && i.cemb !== except && i.tools.some(function (x) { return x.cemb === cemb; }); })[0];
  };
  P2.markRequested = function (it) { state.requested[it.tent + "|" + it.cemb] = true; save(); };
  P2.adjustDeact = function (it, delta) { var k = it.tent + "|" + it.cemb; state.deactAdj[k] = (state.deactAdj[k] || 0) + delta; save(); };

  /** First free slot in a shelf (wraps if the shelf is full). */
  P2.freeSlot = function (tent, loc, ignoreCemb) {
    var used = {};
    P2.items(tent).forEach(function (i) { i.places.forEach(function (p) { if (p.loc === loc) used[p.slot] = 1; }); });
    for (var s = 1; s <= P2.SLOTS; s++) if (!used[s]) return s;
    return P2.SLOTS;
  };
  /** Add qty of an item at a location (merges with an existing placement). */
  P2.putAt = function (it, loc, qty, slot) {
    var places = it.places.map(function (p) { return { loc: p.loc, slot: p.slot, qty: p.qty }; });
    var ex = places.filter(function (p) { return p.loc === loc; })[0];
    if (ex) ex.qty += qty; else places.push({ loc: loc, slot: slot || P2.freeSlot(it.tent, loc), qty: qty });
    P2.setPlaces(it, places);
  };
  /** Remove qty of an item from a location. */
  P2.takeFrom = function (it, loc, qty) {
    var places = it.places.map(function (p) { return { loc: p.loc, slot: p.slot, qty: p.qty }; });
    var left = qty;
    places.forEach(function (p) { if (p.loc === loc && left > 0) { var d = Math.min(p.qty, left); p.qty -= d; left -= d; } });
    P2.setPlaces(it, places);
  };

  /* --- Locations --------------------------------------------------------- */
  P2.cabinets = function (tent) {
    return P2.baseCabinets.concat(state.cabs).filter(function (c) { return (!tent || c.tent === tent) && (state.cabDel || []).indexOf(c.tent + "|" + c.id) < 0; }).map(function (c) {
      var e = (state.cabEdit || {})[c.tent + "|" + c.id]; return e ? Object.assign({}, c, { pt: e.desc, en: e.desc, type: e.type }) : c;
    });
  };
  P2.cabinet = function (id, tent) { return P2.cabinets(tent).filter(function (c) { return c.id === id; })[0]; };
  P2.shelvesOf = function (cab) {
    var list = [];
    for (var i = 1; i <= cab.shelves; i++) list.push("P" + String(i).padStart(2, "0"));
    state.shelves.forEach(function (s) { if (s.tent === cab.tent && s.cab === cab.id && list.indexOf(s.shelf) < 0) list.push(s.shelf); });
    return list.filter(function (s) { return state.locDel.indexOf(cab.tent + "|" + cab.id + "-" + s) < 0; });
  };
  P2.addr = function (cab, shelf) { return cab + "-" + shelf; };
  /** RFP D01: Código do local, 6 digits. Cabinet(3) + shelf(3). */
  P2.code = function (addr) {
    if (addr === P2.NO_LOC) return "000000";
    var m = /^([A-Z])(\d+)-P(\d+)$/.exec(addr);
    if (!m) return "000000";
    return String(parseInt(m[2], 10)).padStart(3, "0") + String(parseInt(m[3], 10)).padStart(3, "0");
  };
  P2.locInfo = function (tent, addr) {
    var ed = state.locEdit[tent + "|" + addr] || {};
    if (addr === P2.NO_LOC) return { addr: addr, code: "000000", desc: ed.desc || "Sem Local", type: ed.type || "B", cab: null, shelf: null };
    var cab = addr.split("-")[0], shelf = addr.split("-")[1], c = P2.cabinet(cab, tent);
    var added = state.shelves.filter(function (s) { return s.tent === tent && s.cab === cab && s.shelf === shelf; })[0] || {};
    return { addr: addr, code: P2.code(addr), cab: cab, shelf: shelf, tent: tent,
      desc: ed.desc || added.desc || ((c ? (window.GFF_I18N.lang === "en" ? c.en : c.pt) : cab) + " · " + shelf),
      type: ed.type || added.type || (c ? c.type : "B") };
  };
  P2.editLoc = function (tent, addr, desc, type) { state.locEdit[tent + "|" + addr] = { desc: desc, type: type }; save(); };
  P2.editCabinet = function (tent, id, desc, type) { state.cabEdit = state.cabEdit || {}; state.cabEdit[tent + "|" + id] = { desc: desc, type: type }; save(); };
  P2.delCabinet = function (tent, id) { state.cabDel = state.cabDel || []; state.cabDel.push(tent + "|" + id); save(); };
  P2.addCabinet = function (c) { state.cabs.push(c); save(); };
  P2.addShelf = function (tent, cab, shelf, desc, type) { state.shelves.push({ tent: tent, cab: cab, shelf: shelf, desc: desc, type: type }); save(); };
  P2.delLoc = function (tent, addr) { state.locDel.push(tent + "|" + addr); save(); };
  /* Divisions: third location level inside a shelf (Nick, 9 Dec 2026). A shelf starts with none; a division has code, description and type,
     and groups the shelf's contents. INFERRED (not in the RFP): code = 3 digits appended to the shelf's 6-digit code. */
  P2.divisions = function (tent, addr) { return (state.divs || []).filter(function (d) { return d.tent === tent && d.addr === addr; }); };
  P2.divCode = function (addr, d) { return P2.code(addr) + d.code; };
  P2.addDivision = function (d) { state.divs = state.divs || []; state.divs.push(d); save(); };
  P2.editDivision = function (tent, addr, code, desc, type) { (state.divs || []).forEach(function (d) { if (d.tent === tent && d.addr === addr && d.code === code) { d.desc = desc; d.type = type; } }); save(); };
  P2.delDivision = function (tent, addr, code) {
    state.divs = (state.divs || []).filter(function (d) { return !(d.tent === tent && d.addr === addr && d.code === code); });
    Object.keys(state.divMap || {}).forEach(function (k) { if (state.divMap[k] === code && k.indexOf(tent + "|" + addr + "|") === 0) delete state.divMap[k]; });
    save();
  };
  P2.divOf = function (tent, addr, p) { return (state.divMap || {})[tent + "|" + addr + "|" + p.item.cemb + "|" + p.slot] || ""; };
  P2.setDiv = function (tent, addr, list, code) {
    state.divMap = state.divMap || {};
    list.forEach(function (p) { var k = tent + "|" + addr + "|" + p.item.cemb + "|" + p.slot; if (code) state.divMap[k] = code; else delete state.divMap[k]; });
    save();
  };
  P2.placementsAt = function (tent, addr) {
    var out = [];
    P2.items(tent).forEach(function (it) { it.places.forEach(function (p) { if (p.loc === addr) out.push({ item: it, slot: p.slot, qty: p.qty }); }); });
    return out;
  };

  /* --- Assets (whiteboard "ferramenta" drill-in) ------------------------- */
  P2.requestNos = ["6480613", "6480640", "6480652", "6480655", "6480601"];
  P2.assets = function (it) {
    var rows = [], seed = parseInt(it.cemb.slice(-3), 10) || 7, n = 0;
    function day(o) { var d = new Date(P2.today.getTime() - ((seed + o * 3) % 20) * 86400000); return d.toISOString().slice(0, 10); }
    function id(i) { return "AT-" + it.cemb.slice(-4) + "-" + String(i).padStart(2, "0"); }
    if (it.numbered) {
      var i = 0;
      for (var a = 0; a < it.loaned; a++) rows.push({ asset: id(++i), qty: 1, status: "loan", req: P2.requestNos[(seed + a) % 5], date: day(a), loc: "" });
      for (a = 0; a < it.maint; a++) rows.push({ asset: id(++i), qty: 1, status: "maint", req: "", date: day(a + 4), loc: "" });
      for (a = 0; a < it.deact; a++) rows.push({ asset: id(++i), qty: 1, status: "deact", req: "", date: day(a + 9), loc: "" });
      it.places.forEach(function (p) { for (var q = 0; q < p.qty; q++) rows.push({ asset: id(++i), qty: 1, status: "avail", req: "", date: day(q + 2), loc: p.loc }); });
    } else {
      it.places.forEach(function (p, ix) { rows.push({ asset: "—", qty: p.qty, status: "avail", req: "", date: day(ix + 1), loc: p.loc }); });
      if (it.loaned) rows.push({ asset: "—", qty: it.loaned, status: "loan", req: P2.requestNos[seed % 5], date: day(0), loc: "" });
      if (it.maint) rows.push({ asset: "—", qty: it.maint, status: "maint", req: "", date: day(5), loc: "" });
      if (it.deact) rows.push({ asset: "—", qty: it.deact, status: "deact", req: "", date: day(11), loc: "" });
    }
    return rows;
  };

  /* --- Transfers (CDU-L13) ---------------------------------------------- */
  // L13 P09–P10: items leave the origin tent and are credited at the destination in "SEM ESTOQUE"
  // (RFP L13 wording; D01 calls the same location "Sem Local", modelled here as P2.NO_LOC).
  P2.transfers = function () {
    var base = [{ id: "TR-0412", at: "2026-12-08T08:31:00", from: "F107/1", to: "F055/1", type: "tool", note: "Excedente de insertos para a usinagem do F55.", user: "152877",
      lines: [{ cemb: "6600405", asset: "—", loc: "A05-P01", qty: 6 }] }];
    return state.transfers.concat(base);
  };
  P2.transfer = function (from, to, type, lines, note) {
    var id = "TR-" + String(413 + state.transfers.length).padStart(4, "0");
    lines.forEach(function (l) {
      var it = P2.item(l.cemb, from); if (!it) return;
      P2.takeFrom(it, l.loc, l.qty);
      if (P2.catalog.some(function (x) { return x.code === to; })) {           // one of this operator's tents: show it arriving
        var dst = P2.item(l.cemb, to);
        if (!dst) { var c = JSON.parse(JSON.stringify(it)); c.tent = to; c.places = []; c.loaned = 0; c.maint = 0; c.deact = 0; P2.addItem(c); dst = P2.item(l.cemb, to); }
        P2.putAt(dst, P2.NO_LOC, l.qty);
      }
      P2.log("transfer", l.cemb, l.qty, l.loc);
    });
    state.transfers.unshift({ id: id, at: new Date().toISOString().slice(0, 19), from: from, to: to, type: type, note: note, user: "152877", lines: lines });
    save();
    return id;
  };

  /* --- Request history per tool / kit (D12 Rastrear Ferramentas Utilizadas · L08 Consultar Empréstimo) ---
     Quantity-tracked tools: history per Embraer code (which physical unit went out is unknown).
     Numbered tools (Ativo): per asset. Kits: per kit. Open loans reuse the request numbers shown in P2.assets. */
  P2.operators = [["267623", "J. Alves", "Usinagem CNC"], ["271044", "M. Costa", "Usinagem CNC"], ["259310", "R. Lima", "Montagem estrutural"],
    ["248876", "A. Souza", "Usinagem convencional"], ["152100", "C. Pereira", "Ferramentaria"], ["153901", "L. Martins", "Montagem estrutural"]];
  P2.history = function (it) {
    var seed = parseInt(String(it.cemb).replace(/\D/g, "").slice(-3), 10) || 7, rows = [], ops = P2.operators;
    var types = ["common", "common", "common", "internal", "external", "maint"];
    var assets = P2.assets(it);
    function iso(daysAgo, h) { var d = new Date(P2.today.getTime() - daysAgo * 86400000); d.setHours(h, (seed * 7 + daysAgo) % 60, 0, 0); var z = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + "T" + z(d.getHours()) + ":" + z(d.getMinutes()); }
    // open loans (status E-Entregue), matching the asset rows on loan
    assets.filter(function (a) { return a.status === "loan"; }).forEach(function (a, i) {
      var o = ops[(seed + i) % ops.length], out = (seed + i) % 3;
      rows.push({ req: a.req, kind: types[(seed + i) % 3], doc: "OP/OM", docNo: "10" + String(40000000 + seed * 913 + i * 37).slice(0, 8), op: o, asset: a.asset, qty: a.qty,
        out: iso(out, 7 + i % 8), back: "", status: "E", late: Math.max(0, out - 1), cond: "" });
    });
    // returned loans (status D-Devolvido), last ~120 days
    var n = 9 + seed % 6;
    for (var k = 0; k < n; k++) {
      var o2 = ops[(seed + k * 5) % ops.length], ago = 3 + k * (6 + seed % 5) + (k * seed) % 4, dur = (k + seed) % 4 === 0 ? 3 : (k % 2 ? 0 : 1);
      var numbered = it.numbered && assets.length ? assets[(k + seed) % assets.length].asset : "—";
      rows.push({ req: String(6480600 - k * 17 - seed), kind: types[(seed + k) % types.length], doc: "OP/OM", docNo: "10" + String(40000000 + seed * 401 + k * 1291).slice(0, 8), op: o2,
        asset: it.kind === "kit" ? "—" : numbered, qty: it.kind === "kit" || it.numbered ? 1 : 1 + (seed + k) % 3,
        out: iso(ago, 6 + k % 10), back: iso(ago - dur, 15 + k % 3), status: "D", late: dur > 1 ? dur - 1 : 0, cond: (seed + k) % 7 === 0 ? "damaged" : "ok" });
    }
    return rows;
  };


  /* --- Movements (D18 / L09) --------------------------------------------- */
  P2.movements = function () {
    var base = [
      ["2026-12-08T10:12:00", "loan", "9100412", 1, "A01-P01", "267623"],
      ["2026-12-08T09:48:00", "entry", "8213358", 4, "A03-P02", "152877"],
      ["2026-12-08T09:20:00", "return", "7040398", 1, "A01-P02", "152877"],
      ["2026-12-08T08:55:00", "loan", "9340021", 2, "A01-P02", "271044"],
      ["2026-12-08T08:31:00", "transfer", "6600405", 6, "A05-P01", "152877"],
      ["2026-12-07T16:40:00", "issue", "8120550", 2, "A02-P02", "152877"],
      ["2026-12-07T15:05:00", "return", "8600157", 3, "A02-P01", "259310"],
      ["2026-12-07T13:22:00", "loan", "5500188", 1, "A05-P03", "248876"]
    ].map(function (r) { return { at: r[0], type: r[1], cemb: r[2], qty: r[3], loc: r[4], user: r[5] }; });
    return state.log.concat(base);
  };
  /* D18 Consultar Movimentação de Estoque: full log for one tent (~75 days, deterministic) + this session's actions.
     Transação per D18 RN03 is ENTRADA / SAIDA; "move" (reorganização between locations) is shown as its own value. */
  P2.MV_DIR = { entry: "in", return: "in", loan: "out", issue: "out", transfer: "out", move: "move" };
  P2.stockMovements = function (tent) {
    var others = P2.catalog.filter(function (x) { return x.code !== tent; }), items = P2.items(tent), cabs = P2.cabinets(tent), seed = tent === "F107/1" ? 11 : 29, rows = [];
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var users = ["152877"].concat((P2.operators || []).map(function (o) { return o[0]; }));
    var pickLoc = function () { var c = cabs[Math.floor(rnd() * cabs.length)]; return c ? c.id + "-P0" + (1 + Math.floor(rnd() * c.shelves)) : P2.NO_LOC; };
    var z = function (n) { return (n < 10 ? "0" : "") + n; };
    var types = ["loan", "loan", "loan", "return", "return", "return", "entry", "entry", "move", "move", "issue", "transfer"];
    for (var day = 1; day <= 75; day++) {
      var d = new Date(P2.today.getTime() - day * 86400000), wk = d.getDay();
      var n = wk === 0 || wk === 6 ? 1 : 3 + Math.floor(rnd() * 3);
      for (var k = 0; k < n; k++) {
        var it = items[Math.floor(rnd() * items.length)], ty = types[Math.floor(rnd() * types.length)];
        if (!it) continue;
        var loc = it.places[0] ? it.places[0].loc : pickLoc(), h = 6 + Math.floor(rnd() * 11), m = Math.floor(rnd() * 60);
        rows.push({ at: d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + "T" + z(h) + ":" + z(m), type: ty, cemb: it.cemb, item: it,
          qty: it.numbered || it.kind === "kit" ? 1 : 1 + Math.floor(rnd() * (ty === "entry" ? 8 : 3)), loc: loc,
          dest: ty === "move" ? pickLoc() : ty === "transfer" ? others[Math.floor(rnd() * others.length)].code : "",
          user: ty === "loan" || ty === "return" ? users[Math.floor(rnd() * users.length)] : "152877" });
      }
    }
    var recent = P2.movements().filter(function () { return tent === "F107/1"; }).map(function (r) {
      var it = P2.item(r.cemb, tent) || P2.item(r.cemb);
      return { at: String(r.at).slice(0, 16), type: r.type, cemb: r.cemb, item: it, qty: r.qty, loc: r.loc, dest: r.dest || (r.type === "transfer" ? others[0].code : ""), user: r.user };
    });
    return recent.concat(rows).filter(function (r) { return r.item; });
  };
  /* --- Requests worklist (L07 solicitar · L08 consultar · D08/D10 retirar · D09/D11 devolver) ----------------
     INFERRED statuses (RFP shows only "E-Emprestado" and a truncated "L-…"): S Solicitada, L Liberada (ready to withdraw),
     E Entregue (on loan), D Devolvida. Sample data is generated from the tent's own tools and kits. */
  P2.requests = function (tent) {
    var items = P2.items(tent), tools = items.filter(function (i) { return i.kind === "tool"; }), kits = items.filter(function (i) { return i.kind === "kit"; });
    var seed = tent === "F107/1" ? 5 : tent === "F055/1" ? 9 : 13, ops = P2.operators, base = [];
    var sts = ["S", "L", "L", "E", "E", "E", "D", "D", "D", "D", "E", "L"], kinds = ["common", "internal", "common", "external", "common", "maint", "common", "internal", "common", "common", "kit", "common"];
    var z = function (n) { return (n < 10 ? "0" : "") + n; };
    for (var i = 0; i < Math.min(12, Math.max(4, items.length * 2)); i++) {
      var o = ops[(seed + i) % ops.length], st = sts[i % sts.length], kind = kinds[i % kinds.length];
      var lines = [];
      if (kind === "kit" && kits.length) { var k = kits[i % kits.length]; lines.push({ cemb: k.cemb, desc: k.desc, qty: 1, asset: "—" }); }
      else {
        for (var j = 0; j < 1 + (i + seed) % 2 && tools.length; j++) { var t0 = tools[(i + j * 3) % tools.length]; lines.push({ cemb: t0.cemb, desc: t0.desc, qty: 1 + (i + j) % 3, asset: "—" }); }
      }
      if (!lines.length) continue;
      var d = new Date(P2.today.getTime() - (st === "D" ? 4 + i * 3 : st === "E" ? i % 4 : 0) * 86400000);
      base.push({ id: String(6480700 - i * 11 - seed), kind: kind === "kit" ? "common" : kind, tent: tent, op: o, doc: "OP", docNo: "10" + String(41000000 + seed * 733 + i * 1291).slice(0, 8),
        status: st, at: d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()), lines: lines, assembled: (i + seed) % 5 === 0 });
    }
    (state.reqAdded || []).filter(function (r) { return r.tent === tent; }).forEach(function (r) { base.unshift(r); });
    base.forEach(function (r) { if ((state.reqEdit || {})[r.id]) r.status = state.reqEdit[r.id]; r.late = r.status === "E" && (P2.today - new Date(r.at)) / 86400000 >= 2 ? Math.floor((P2.today - new Date(r.at)) / 86400000) - 1 : 0; });
    return base;
  };
  P2.setRequestStatus = function (id, st) { state.reqEdit = state.reqEdit || {}; state.reqEdit[id] = st; save(); };
  P2.addRequest = function (r) {
    state.reqAdded = state.reqAdded || [];
    r.id = String(6480800 + state.reqAdded.length + 1); r.status = "S"; r.at = P2.today.toISOString().slice(0, 10); r.late = 0; state.reqAdded.push(r); save(); return r.id;
  };
  /* D14 Tool list x manufactured PN: which tools were used on which part/operation (machining tents only).
     Deterministic mock: a small set of invented part PNs, each tool linked to 1-3 of them. Columns per D14 RN03. */
  P2.partsMade = [
    { pn: "2570-120-03", ops: [["0010", "A", "CT 5120", "CR 4210"], ["0030", "B", "CT 5120", "CR 4210"]] },
    { pn: "2570-120-07", ops: [["0020", "A", "CT 5130", "CR 4210"]] },
    { pn: "4110-088-12", ops: [["0010", "C", "CT 5210", "CR 4215"], ["0040", "C", "CT 5210", "CR 4215"]] },
    { pn: "4110-091-02", ops: [["0010", "A", "CT 5210", "CR 4215"]] },
    { pn: "6203-455-21", ops: [["0050", "B", "CT 5340", "CR 4230"], ["0060", "B", "CT 5340", "CR 4230"]] },
    { pn: "6203-460-05", ops: [["0020", "D", "CT 5340", "CR 4230"]] },
    { pn: "7305-019-44", ops: [["0010", "A", "CT 5410", "CR 4240"]] },
    { pn: "7305-022-18", ops: [["0030", "A", "CT 5410", "CR 4240"], ["0070", "B", "CT 5410", "CR 4240"]] }
  ];
  /* Mock SAP routing lookup for an OP/OM number (same guess as the P6 kiosk lookup: invented, any number "verifies").
     Returns the part and its operations [op, revision, work center, cost center]; null when the number has no digits. */
  P2.partFromDoc = function (docNo) {
    var d = String(docNo || "").replace(/\D/g, "");
    if (d.length < 4) return null;
    return P2.partsMade[parseInt(d.slice(-4), 10) % P2.partsMade.length];
  };
  /* D14 history record, saved when a tool is checked out for a request that carries part/operation/revision (D08/D10).
     Assembled length, diameter, T-code and FCN stay blank until the D13 assembly screen exists. */
  P2.addUsage = function (r) { state.usage = state.usage || []; state.usage.push(r); save(); };
  P2.toolUsage = function (tent) {
    var z = function (n) { return (n < 10 ? "0" : "") + n; }, rows = [], users = ["152877"].concat((P2.operators || []).map(function (o) { return o[0]; }));
    P2.items(tent).filter(function (i) { return i.kind === "tool"; }).forEach(function (it, i) {
      for (var j = 0; j < 1 + (i * 7 + 3) % 3; j++) {
        var part = P2.partsMade[(i * 3 + j * 5) % P2.partsMade.length];
        part.ops.forEach(function (o, k) {
          var d = new Date(P2.today.getTime() - ((i * 11 + j * 17 + k * 5) % 160 + 3) * 86400000), n = i * 13 + j * 7 + k;
          rows.push({ item: it, cemb: it.cemb, pn: it.pn, under: it.under || "", part: part.pn, op: o[0], rev: o[1], wc: o[2], cr: o[3],
            tcode: "T" + z(1 + (n * 3) % 40), fcn: "FCN-" + (21000 + (n * 37) % 900), len: (60 + (n * 9) % 90) + ",0", dia: (6 + (n * 5) % 24) + ",00",
            user: users[n % users.length], at: d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) });
        });
      }
    });
    (state.usage || []).filter(function (u) { return u.tent === tent; }).reverse().forEach(function (u) {
      var it = P2.item(u.cemb, tent); if (!it) return;
      rows.unshift({ item: it, cemb: it.cemb, pn: it.pn, under: it.under || "", part: u.part, op: u.op, rev: u.rev, wc: u.wc, cr: u.cr, tcode: "", fcn: "", len: "", dia: "", user: u.user, at: u.at, fresh: true });
    });
    return rows;
  };
  /* Resharpening (D19 solicitar · D20 itens de reafiação): machining tents only */
  P2.sharpItems = ["Reafiação de gume", "Recobrimento", "Troca de inserto", "Retífica de haste"];
  P2.sharpening = function (tent) {
    var items = P2.items(tent).filter(function (i) { return i.kind === "tool"; }), out = [], sup = ["10231", "10244", "20517"];
    items.slice(0, 3).forEach(function (it, i) {
      out.push({ id: "RF-" + String(230 + i), tent: tent, cemb: it.cemb, desc: it.desc, qty: 1 + i, what: P2.sharpItems[i % 4], supplier: sup[i % 3], at: "2026-12-0" + (2 + i), status: i === 2 ? "D" : "P" });
    });
    return (state.sharp || []).filter(function (r) { return r.tent === tent; }).concat(out);
  };
  P2.addSharpening = function (r) { state.sharp = state.sharp || []; r.id = "RF-" + (240 + state.sharp.length); r.at = P2.today.toISOString().slice(0, 10); r.status = "P"; state.sharp.unshift(r); save(); return r.id; };
  /* Suppliers (CDU-D21), shared by the Suppliers screen and the resharpening request (D19). Not tent-scoped.
     status 0 = Active, 1 = Inactive (RFP D21 RN01). Kept in sessionStorage under its own key. */
  var SUP_KEY = "gff.p2.suppliers.v1";
  P2.suppliers = {
    seed: function () {
      var d = [["10231", "Afiação Precisão Ltda.", 0], ["10244", "Reafiar Ferramentas de Corte S.A.", 0], ["20517", "Cutting Tools Service do Brasil", 0], ["30102", "Metal Duro Reafiações", 1], ["30188", "TecAfia Indústria e Comércio", 0]];
      return d.map(function (x, i) { return { code: x[0], desc: x[1], status: x[2], user: "mcosta", created: "2026-10-" + (10 + i * 4), updated: "2026-12-" + ("0" + (2 + i * 3)).slice(-2) }; });
    },
    load: function () { var r = null; try { r = JSON.parse(sessionStorage.getItem(SUP_KEY) || "null"); } catch (e) { r = null; } if (!r) { r = P2.suppliers.seed(); P2.suppliers.save(r); } return r; },
    save: function (rows) { try { sessionStorage.setItem(SUP_KEY, JSON.stringify(rows)); } catch (e) { /* ignore */ } },
    reset: function () { try { sessionStorage.removeItem(SUP_KEY); } catch (e) { /* ignore */ } },
    active: function () { return P2.suppliers.load().filter(function (s) { return s.status === 0; }); },
    byCode: function (c) { return P2.suppliers.load().filter(function (s) { return s.code === c; })[0]; },
    /* RULE (to confirm with Nick): a supplier's "active tools" = tools with a resharpening request to that supplier that is still open (status P).
       Nothing else links a tool to a supplier today. Change this one function when the rule is confirmed. */
    activeTools: function (code) {
      var seen = {};
      (window.GFF_TENTS || []).forEach(function (x) { P2.sharpening(x.code).forEach(function (r) { if (r.supplier === code && r.status !== "D") seen[r.tent + "|" + r.cemb] = 1; }); });
      return Object.keys(seen).length;
    }
  };
  /* Mock employee lookup for new loan requests (L07a P04/P05): name, area and cost center. Unknown badges still resolve (prototype: any plausible input moves on). */
  P2.employee = function (chapa) {
    if (!/^\d{4,7}$/.test(chapa || "")) return null;
    var o = (P2.operators || []).filter(function (x) { return x[0] === chapa; })[0];
    return { name: o ? o[1] : "Funcionário " + chapa, area: o ? o[2] : "", cr: "CR " + String(4000 + parseInt(chapa.slice(-3), 10)) };
  };
  P2.userName = function (chapa) {
    if (chapa === "152877") return "Rafael Oliveira";
    var o = (P2.operators || []).filter(function (x) { return x[0] === chapa; })[0];
    return o ? o[1] : "";
  };
  P2.log = function (type, cemb, qty, loc) {
    state.log.unshift({ at: new Date().toISOString().slice(0, 19), type: type, cemb: cemb, qty: qty, loc: loc, user: "152877" }); save();
  };
  // Daily movements, 1–8 Dec (sums to the 3.000 on the whiteboard card)
  P2.daily = [412, 388, 365, 401, 352, 120, 90, 872];

  /* --- Fake Code-128-ish barcode (visual only) ---------------------------- */
  P2.barcode = function (text, h) {
    var bars = "", x = 6, bits = "11010010000";
    String(text).split("").forEach(function (ch) {
      var c = ch.charCodeAt(0);
      for (var i = 0; i < 6; i++) bits += ((c >> i) & 1) ? "110" : "10";
      bits += "1";
    });
    bits += "1100011101011";
    bits.split("").forEach(function (b) { if (b === "1") bars += '<rect x="' + x + '" y="0" width="1.6" height="' + h + '"/>'; x += 1.6; });
    return '<svg class="p2-barcode" viewBox="0 0 ' + (x + 6) + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' + bars + "</svg>";
  };
})();
