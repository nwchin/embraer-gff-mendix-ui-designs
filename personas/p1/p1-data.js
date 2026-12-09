/* ============================================================================
   P1 · Monitor — user-management sample data + in-memory store (prototype only)
   ----------------------------------------------------------------------------
   STATED in the RFP (CDU-L12 Cadastrar Usuários, p.147–148, actor Gestor):
     Chapa (5, numeric) · Nome do usuário (100) · Nível (6 values) · Indicador de Ativo ·
     Nome do usuário/login (40) · Data de criação · Data de atualização · "Tenda padrão" (basic flow P06).
   STATED by Nick (not in the RFP): users register through IGA, which defines and requests the role.
   INFERRED (flagged "a confirmar" in the UI): IGA request number, e-mail, requested-on date,
     the approve/reject step, and the exact IGA fields GFF receives.
   Fictional data. State lives in sessionStorage; "Reiniciar dados" clears it.
   ========================================================================== */
(function () {
  var P1 = window.P1 = {};
  var KEY = "gff.p1.state.v1";
  P1.today = "2026-12-09";

  // RFP CDU-L12 RN01 · Lista de Níveis
  P1.levels = ["logistics", "manager", "machining", "process", "management", "focal"];
  // Tents (F107/1 and F107/2 are in the P2 prototype; FOE tent per Embraer deck). Guess: tent list is master data.
  P1.tents = [
    { code: "F107/1", name: "Usinagem – Prédio F107" },
    { code: "F107/2", name: "Usinagem – Prédio F107 (2º turno)" },
    { code: "FOE", name: "Tenda FOE" }
  ];

  function seed() {
    return {
      pending: [
        { iga: "IGA-48213", badge: "158340", name: "Bruno Almeida Ferreira", login: "bruno.ferreira", email: "bruno.ferreira@embraer.net", level: "logistics", at: "2026-12-09T08:12" },
        { iga: "IGA-48207", badge: "159102", name: "Camila Ribeiro Santos", login: "camila.santos", email: "camila.santos@embraer.net", level: "machining", at: "2026-12-08T16:40" },
        { iga: "IGA-48190", badge: "157764", name: "Diego Nascimento Lopes", login: "diego.lopes", email: "diego.lopes@embraer.net", level: "process", at: "2026-12-08T11:05" },
        { iga: "IGA-48155", badge: "156021", name: "Fernanda Teixeira Moraes", login: "fernanda.moraes", email: "fernanda.moraes@embraer.net", level: "logistics", at: "2026-12-05T14:22" }
      ],
      users: [
        { badge: "148203", name: "Mariana Costa", login: "mariana.costa", level: "manager", tent: "F107/1", active: true, created: "2024-03-11", updated: "2026-11-02" },
        { badge: "152877", name: "Rafael Oliveira", login: "rafael.oliveira", level: "logistics", tent: "F107/1", active: true, created: "2024-05-20", updated: "2026-10-14" },
        { badge: "153410", name: "Thiago Martins", login: "thiago.martins", level: "machining", tent: "F107/1", active: true, created: "2024-06-03", updated: "2026-09-30" },
        { badge: "267623", name: "Carlos Souza", login: "carlos.souza", level: "machining", tent: "F107/1", active: true, created: "2024-06-03", updated: "2026-08-19" },
        { badge: "154996", name: "Patrícia Gomes", login: "patricia.gomes", level: "logistics", tent: "F107/2", active: true, created: "2025-01-15", updated: "2026-11-21" },
        { badge: "155318", name: "Eduardo Barros", login: "eduardo.barros", level: "logistics", tent: "FOE", active: true, created: "2025-02-24", updated: "2026-07-08" },
        { badge: "149775", name: "Luciana Prado", login: "luciana.prado", level: "process", tent: "F107/1", active: true, created: "2024-04-09", updated: "2026-06-12" },
        { badge: "146550", name: "Ricardo Menezes", login: "ricardo.menezes", level: "management", tent: "F107/1", active: true, created: "2024-03-11", updated: "2026-03-30" },
        { badge: "150488", name: "Aline Duarte", login: "aline.duarte", level: "focal", tent: "FOE", active: true, created: "2024-09-02", updated: "2026-10-27" },
        { badge: "151092", name: "Marcos Vieira", login: "marcos.vieira", level: "logistics", tent: "F107/2", active: false, created: "2024-08-12", updated: "2026-11-30" },
        { badge: "147310", name: "Sandra Pereira", login: "sandra.pereira", level: "machining", tent: "F107/2", active: false, created: "2024-03-18", updated: "2026-05-04" }
      ]
    };
  }
  var state;
  function load() { try { state = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { state = null; } if (!state) state = seed(); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  load();
  P1.reset = function () { sessionStorage.removeItem(KEY); load(); };
  P1.pending = function () { return state.pending.slice(); };
  P1.users = function () { return state.users.slice(); };
  P1.tentName = function (c) { var x = P1.tents.filter(function (t) { return t.code === c; })[0]; return x ? x.name : ""; };
  // A5 CDU-L12 A02: edit an existing user (level, tent, active)
  P1.saveUser = function (badge, patch) {
    state.users.forEach(function (u) { if (u.badge === badge) { Object.keys(patch).forEach(function (k) { u[k] = patch[k]; }); u.updated = P1.today; } });
    save();
  };
  // Approve a registration coming from IGA: becomes a GFF user with level + default tent (+ active flag)
  P1.approve = function (iga, patch) {
    var p = state.pending.filter(function (x) { return x.iga === iga; })[0]; if (!p) return;
    state.pending = state.pending.filter(function (x) { return x !== p; });
    state.users.unshift({ badge: p.badge, name: p.name, login: p.login, level: patch.level, tent: patch.tent, active: patch.active, created: P1.today, updated: P1.today });
    save();
  };
  // CDU-L12 A03 "Excluir" applied to a pending registration (inferred)
  P1.reject = function (iga) { state.pending = state.pending.filter(function (x) { return x.iga !== iga; }); save(); };
})();
