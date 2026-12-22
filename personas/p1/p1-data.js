/* ============================================================================
   P1 · Monitor — tent-assignment sample data + in-memory store (prototype only)
   ----------------------------------------------------------------------------
   Users are registered accounts with a level (nível). How accounts are registered/approved upstream is still under
   discussion with Embraer, so the UI shows no source system. P1 assigns users to the tents inside P1's own scope.
   P2–P6 users can belong to one or more tents (multi-select combo box); a Gestor (P1) keeps one.
   STATED in the RFP (CDU-L12, p.147–148): chapa, name, login, level list, default tent, dates, search/edit/export.
   INFERRED: tents are a list per user (RFP has one "tenda padrão"), P1's permitted tents, the tent list,
   the "no tent yet" state for new users, and status (Ativo/Inativo) is READ-ONLY here (where deactivation happens is pending team validation).
   Fictional data. State lives in sessionStorage; "Reiniciar dados" clears it.
   ========================================================================== */
(function () {
  var P1 = window.P1 = {};
  var KEY = "gff.p1.state.v4";
  P1.today = "2026-12-09";

  // RFP CDU-L12 RN01 · Lista de Níveis (read-only here)
  P1.levels = ["logistics", "manager", "machining", "process", "management", "focal"];
  // All tents in the system. "monitor" = another P1 that governs that tent (only P1's own tents are editable by this P1).
  P1.tents = [
    { code: "F107/1", name: "Usinagem – Prédio F107" },
    { code: "L210/1", name: "Tenda FOE – Hangar F55" },
    { code: "F055/1", name: "Usinagem – Prédio F55", monitor: "Paulo Andrade" },
    { code: "K330/1", name: "Kits do setor – Montagem estrutural", monitor: "" }
  ];
  // Tents this P1 governs and may assign users to (guess: scope comes from the P1's own tent assignment).
  // Governance model (Nick, 15 Dec): a user works in several tents, and a tent can have several P1s. Each P1 sees ALL users and pulls them
  // into their own tents; assignments to other P1s' tents are visible but never changed.
  P1.permitted = ["F107/1", "L210/1"];
  P1.singleTent = function (level) { return level === "manager"; };

  function U(badge, name, login, level, tents, created, updated, active) { return { badge: badge, name: name, login: login, level: level, tents: tents, created: created, updated: updated, active: active !== false }; }
  function seed() {
    return { users: [
      // Governed by another Monitor first, so the "Outras tendas" column is filled at the top of the list
      U("160618", "Mônica Freitas Souza", "monica.souza", "logistics", ["F055/1", "L210/1"], "2025-07-01", "2026-12-01"),
      U("154996", "Patrícia Gomes", "patricia.gomes", "logistics", ["F107/1", "F055/1"], "2025-01-15", "2026-11-21"),
      U("160211", "Helena Martins Rocha", "helena.rocha", "logistics", ["F055/1"], "2025-03-10", "2026-10-05"),
      U("160377", "Igor Pacheco Silva", "igor.silva", "machining", ["F055/1"], "2025-04-22", "2026-09-18"),
      U("160455", "Juliana Azevedo Lima", "juliana.lima", "process", ["F055/1", "K330/1"], "2025-05-06", "2026-11-12"),
      U("160502", "Leandro Cardoso Dias", "leandro.dias", "machining", ["K330/1"], "2025-06-17", "2026-08-03"),
      U("160744", "Nelson Barbosa Reis", "nelson.reis", "focal", ["K330/1"], "2025-08-19", "2026-10-30"),
      U("151092", "Marcos Vieira", "marcos.vieira", "logistics", ["L210/1"], "2024-08-12", "2026-11-30", false),
      U("155318", "Eduardo Barros", "eduardo.barros", "logistics", ["L210/1"], "2025-02-24", "2026-07-08"),
      U("150488", "Aline Duarte", "aline.duarte", "focal", ["L210/1"], "2024-09-02", "2026-10-27"),
      U("148203", "Mariana Costa", "mariana.costa", "manager", ["F107/1"], "2024-03-11", "2026-11-02"),
      U("152877", "Rafael Oliveira", "rafael.oliveira", "logistics", ["F107/1"], "2024-05-20", "2026-10-14"),
      U("153410", "Thiago Martins", "thiago.martins", "machining", ["F107/1"], "2024-06-03", "2026-09-30"),
      U("267623", "Carlos Souza", "carlos.souza", "machining", ["F107/1"], "2024-06-03", "2026-08-19"),
      U("149775", "Luciana Prado", "luciana.prado", "process", ["F107/1"], "2024-04-09", "2026-06-12"),
      U("146550", "Ricardo Menezes", "ricardo.menezes", "management", ["F107/1"], "2024-03-11", "2026-03-30"),
      U("147310", "Sandra Pereira", "sandra.pereira", "machining", ["F107/1"], "2024-03-18", "2026-05-04", false),
      // New users with no tent yet (the "Solicitações de acesso" list)
      U("158340", "Bruno Almeida Ferreira", "bruno.ferreira", "logistics", [], "2026-12-09", "2026-12-09"),
      U("159102", "Camila Ribeiro Santos", "camila.santos", "machining", [], "2026-12-08", "2026-12-08"),
      U("157764", "Diego Nascimento Lopes", "diego.lopes", "process", [], "2026-12-08", "2026-12-08"),
      U("156021", "Fernanda Teixeira Moraes", "fernanda.moraes", "logistics", [], "2026-12-05", "2026-12-05")
    ] };
  }
  var state;
  function load() { try { state = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { state = null; } if (!state) state = seed(); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  load();
  P1.reset = function () { sessionStorage.removeItem(KEY); load(); };
  // ALL users in the system (P1 sees everyone, not only their own tents)
  P1.users = function () { return state.users.slice(); };
  P1.mine = function (u) { return u.tents.filter(function (c) { return P1.permitted.indexOf(c) >= 0; }); };
  P1.others = function (u) { return u.tents.filter(function (c) { return P1.permitted.indexOf(c) < 0; }); };
  P1.tentName = function (c) { var x = P1.tents.filter(function (t) { return t.code === c; })[0]; return x ? x.name : ""; };
  P1.find = function (badge) { return state.users.filter(function (u) { return u.badge === badge; })[0]; };
  // First sign-in of a P2–P6 user who has no tent yet: a login request (an account with no tent) appears in P1's "Solicitações de acesso"
  P1.request = function (badge, name, login, level) {
    var u = P1.find(badge);
    if (u && u.tents.length) return;
    if (u) u.level = level; else state.users.push(U(badge, name, login, level, [], P1.today, P1.today));
    save();
  };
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
