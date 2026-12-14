/* ============================================================================
   P1 · Monitor — tent-assignment sample data + in-memory store (prototype only)
   ----------------------------------------------------------------------------
   Decided with Nick (9 Dec 2026): users are registered AND approved in IGA, with their role (nível).
   GFF only receives them. P1 assigns each user to the tents inside P1's own permission scope.
   P2–P6 users can belong to one or more tents (multi-select combo box); a Gestor (P1) keeps one.
   STATED in the RFP (CDU-L12, p.147–148): chapa, name, login, level list, default tent, dates, search/edit/export.
   INFERRED: tents are a list per user (RFP has one "tenda padrão"), P1's permitted tents, the tent list,
   the "no tent yet" state for users just synced from IGA, and status (Ativo/Inativo) is READ-ONLY: deactivation is assumed to happen in IGA (Nick, 9 Dec, pending team validation).
   Fictional data. State lives in sessionStorage; "Reiniciar dados" clears it.
   ========================================================================== */
(function () {
  var P1 = window.P1 = {};
  var KEY = "gff.p1.state.v2";
  P1.today = "2026-12-09";

  // RFP CDU-L12 RN01 · Lista de Níveis (set in IGA, read-only in GFF)
  P1.levels = ["logistics", "manager", "machining", "process", "management", "focal"];
  P1.tents = [
    { code: "F107/1", name: "Usinagem – Prédio F107" },
    { code: "L210/1", name: "Tenda FOE – Hangar F55" }
  ];
  // Tents this P1 may assign users to (guess: scope comes from the P1's own tent assignment)
  P1.permitted = ["F107/1", "L210/1"];
  P1.singleTent = function (level) { return level === "manager"; };

  function U(badge, name, login, level, tents, created, updated, active) { return { badge: badge, name: name, login: login, level: level, tents: tents, created: created, updated: updated, active: active !== false }; }
  function seed() {
    return { users: [
      U("158340", "Bruno Almeida Ferreira", "bruno.ferreira", "logistics", [], "2026-12-09", "2026-12-09"),
      U("159102", "Camila Ribeiro Santos", "camila.santos", "machining", [], "2026-12-08", "2026-12-08"),
      U("157764", "Diego Nascimento Lopes", "diego.lopes", "process", [], "2026-12-08", "2026-12-08"),
      U("156021", "Fernanda Teixeira Moraes", "fernanda.moraes", "logistics", [], "2026-12-05", "2026-12-05"),
      U("148203", "Mariana Costa", "mariana.costa", "manager", ["F107/1"], "2024-03-11", "2026-11-02"),
      U("152877", "Rafael Oliveira", "rafael.oliveira", "logistics", ["F107/1"], "2024-05-20", "2026-10-14"),
      U("153410", "Thiago Martins", "thiago.martins", "machining", ["F107/1"], "2024-06-03", "2026-09-30"),
      U("267623", "Carlos Souza", "carlos.souza", "machining", ["F107/1"], "2024-06-03", "2026-08-19"),
      U("154996", "Patrícia Gomes", "patricia.gomes", "logistics", ["F107/1"], "2025-01-15", "2026-11-21"),
      U("155318", "Eduardo Barros", "eduardo.barros", "logistics", ["L210/1"], "2025-02-24", "2026-07-08"),
      U("149775", "Luciana Prado", "luciana.prado", "process", ["F107/1"], "2024-04-09", "2026-06-12"),
      U("146550", "Ricardo Menezes", "ricardo.menezes", "management", ["F107/1"], "2024-03-11", "2026-03-30"),
      U("150488", "Aline Duarte", "aline.duarte", "focal", ["L210/1"], "2024-09-02", "2026-10-27"),
      U("151092", "Marcos Vieira", "marcos.vieira", "logistics", ["L210/1"], "2024-08-12", "2026-11-30", false),
      U("147310", "Sandra Pereira", "sandra.pereira", "machining", ["F107/1"], "2024-03-18", "2026-05-04", false)
    ] };
  }
  var state;
  function load() { try { state = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { state = null; } if (!state) state = seed(); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  load();
  P1.reset = function () { sessionStorage.removeItem(KEY); load(); };
  // Users in P1's scope: no tent yet, or at least one permitted tent
  P1.users = function () {
    return state.users.filter(function (u) { return !u.tents.length || u.tents.some(function (c) { return P1.permitted.indexOf(c) >= 0; }); });
  };
  P1.tentName = function (c) { var x = P1.tents.filter(function (t) { return t.code === c; })[0]; return x ? x.name : ""; };
  // Reject an access request: removes it from the queue (RFP CDU-L12 A03 "Excluir" applied to a request; confirmation dialog in the UI)
  P1.reject = function (badge) { state.users = state.users.filter(function (u) { return !(u.badge === badge && !u.tents.length); }); save(); };
  // Save the tents chosen in the combo box; tents outside P1's permissions stay as they were
  P1.assign = function (badge, chosen) {
    state.users.forEach(function (u) {
      if (u.badge !== badge) return;
      var kept = u.tents.filter(function (c) { return P1.permitted.indexOf(c) < 0; });
      u.tents = kept.concat(chosen); u.updated = P1.today;
    });
    save();
  };
})();
