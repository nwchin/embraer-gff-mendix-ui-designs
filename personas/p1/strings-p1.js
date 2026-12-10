/* P1 · Monitor — flow strings. Format: key: [pt-BR, en]. Level names follow RFP CDU-L12 RN01. */
(function () {
  var S = {
    "proto.p1.reset": ["Reiniciar dados", "Reset data"],
    "home.pending.newUsers": ["Usuários sem tenda", "Users without a tent"],

    "p1.home.title": ["Atribuição de tendas", "Tent assignment"],
    "p1.kpi.none": ["Sem tenda", "No tent"], "p1.kpi.total": ["Usuários ativos", "Active users"], "p1.kpi.inTent": ["Usuários em {t}", "Users in {t}"],
    "p1.users.title": ["Usuários", "Users"],
    "p1.users.sub": ["Usuários chegam do IGA já aprovados e com o nível definido. Atribua cada um a uma ou mais tendas.", "Users arrive from IGA already approved, with their level set. Assign each one to one or more tents."],
    "p1.tab.new": ["Sem tenda", "No tent"], "p1.tab.all": ["Todos os usuários", "All users"],
    "p1.note.new": ["Usuários novos vindos do IGA que ainda não estão em nenhuma tenda. Selecione um usuário para atribuir.", "New users from IGA that are not in any tent yet. Select a user to assign."],
    "p1.note.all": ["Pesquise por chapa, nome ou login. Selecione um usuário para alterar as tendas.", "Search by badge, name or login. Select a user to change their tents."],

    "p1.col.badge": ["Chapa", "Badge"], "p1.col.name": ["Nome do usuário", "User name"], "p1.col.login": ["Login", "Login"],
    "p1.col.level": ["Nível (IGA)", "Level (IGA)"], "p1.col.tents": ["Tendas", "Tents"],
    "p1.col.status": ["Situação (IGA)", "Status (IGA)"], "p1.status.active": ["Ativo", "Active"], "p1.status.inactive": ["Inativo", "Inactive"], "p1.col.created": ["Criação", "Created"], "p1.col.updated": ["Atualização", "Updated"],
    "p1.noTent": ["Sem tenda", "No tent"], "p1.tents.na": ["N/D", "N/A"], "p1.status.pending": ["Aguardando tenda", "Awaiting tent"],
    "p1.f.search": ["Chapa, nome ou login", "Badge, name or login"],
    "p1.empty.new": ["Todos os usuários já têm tenda.", "All users already have a tent."],
    "p1.empty.all": ["Nenhum usuário encontrado.", "No users found."],
    "p1.act.assign": ["Atribuir", "Assign"], "p1.act.edit": ["Alterar", "Edit"],

    "p1.level.logistics": ["Operador Logístico", "Logistics Operator"], "p1.level.manager": ["Gestor", "Manager"],
    "p1.level.machining": ["Operador Usinagem", "Machining Operator"], "p1.level.process": ["Processo", "Process"],
    "p1.level.management": ["Gerência", "Management"], "p1.level.focal": ["Focal Point", "Focal Point"],

    "p1.assign.title": ["Atribuir tendas", "Assign tents"], "p1.assign.iga": ["Dados do IGA (somente leitura)", "Data from IGA (read-only)"],
    "p1.assign.access": ["Tendas do usuário", "User's tents"],
    "p1.assign.hint": ["Você pode atribuir apenas às tendas sob sua permissão. Selecione uma ou mais.", "You can only assign tents within your permissions. Select one or more."],
    "p1.assign.hintOne": ["Este nível pertence a uma única tenda.", "This level belongs to a single tent."],
    "p1.assign.other": ["Fora da sua permissão (mantida): {t}", "Outside your permissions (kept): {t}"],
    "p1.cb.placeholder": ["Selecione as tendas…", "Select tents…"], "p1.cb.remove": ["Remover", "Remove"],

    "p1.toast.saved": ["Tendas de {name} atualizadas.", "{name}'s tents updated."]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
