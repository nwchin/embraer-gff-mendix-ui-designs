/* P1 · Monitor — flow strings. Format: key: [pt-BR, en]. Level names follow RFP CDU-L12 RN01. */
(function () {
  var S = {
    "proto.p1.reset": ["Reiniciar dados", "Reset data"],
    "home.pending.newUsers": ["Solicitações de acesso", "Access requests"],

    "p1.home.title": ["Atribuição de tendas", "Tent assignment"],
    "p1.kpi.none": ["Sem tenda", "No tent"], "p1.kpi.total": ["Usuários ativos", "Active users"], "p1.kpi.inTent": ["Usuários em {t}", "Users in {t}"],
    "p1.users.title": ["Usuários", "Users"],
    "p1.users.sub": ["As solicitações chegam do IGA com o nível já definido. Atribua cada usuário a uma ou mais tendas ou recuse a solicitação.", "Requests arrive from IGA with the level already set. Assign each user to one or more tents, or reject the request."],
    "p1.tab.new": ["Solicitações de acesso", "Access requests"], "p1.tab.all": ["Todos os usuários", "All users"],
    "p1.note.new": ["Solicitações de usuários novos que ainda não estão em nenhuma tenda. Atribua tendas para liberar o acesso ou recuse a solicitação. Por enquanto a gestão é feita no GFF, até a integração com o AD da Embraer ficar pronta.", "Requests from new users who are not in any tent yet. Assign tents to grant access, or reject the request. For now this is managed in GFF until the Embraer AD integration is ready."],
    "p1.note.all": ["Todos os usuários do sistema. Puxe usuários para as suas tendas sem alterar as atribuições de outros Monitores: as outras tendas aparecem em cinza e não são afetadas.", "All users in the system. Pull users into your tents without changing other Monitors' assignments: other tents are shown in grey and stay untouched."],
    "p1.col.mine": ["Minhas tendas", "My tents"], "p1.col.others": ["Outras tendas", "Other tents"], "p1.act.addTo": ["Adicionar a {t}", "Add to {t}"],
    "p1.act.inactive": ["Inativo no IGA", "Inactive in IGA"], "p1.f.link": ["Vínculo com {t}", "Link to {t}"], "p1.f.in": ["Já está em {t}", "Already in {t}"], "p1.f.out": ["Fora de {t}", "Not in {t}"],
    "p1.toast.added": ["{name} adicionado(a) a {tent}. As outras tendas não foram alteradas.", "{name} added to {tent}. Other tents were not changed."],
    "p1.other.tip": ["Monitor: {m}", "Monitor: {m}"],

    "p1.col.badge": ["Chapa", "Badge"], "p1.col.name": ["Nome do usuário", "User name"], "p1.col.login": ["Login", "Login"],
    "p1.col.level": ["Nível (IGA)", "Level (IGA)"], "p1.col.tents": ["Tendas", "Tents"],
    "p1.col.status": ["Situação (IGA)", "Status (IGA)"], "p1.status.active": ["Ativo", "Active"], "p1.status.inactive": ["Inativo", "Inactive"], "p1.col.created": ["Criação", "Created"], "p1.col.updated": ["Atualização", "Updated"],
    "p1.noTent": ["Sem tenda", "No tent"], "p1.tents.na": ["N/D", "N/A"], "p1.status.pending": ["Aguardando tenda", "Awaiting tent"],
    "p1.f.search": ["Chapa, nome ou login", "Badge, name or login"],
    "p1.empty.new": ["Todos os usuários já têm tenda.", "All users already have a tent."],
    "p1.empty.all": ["Nenhum usuário encontrado.", "No users found."],
    "p1.act.reject": ["Recusar", "Reject"], "p1.act.assign": ["Atribuir", "Assign"], "p1.act.edit": ["Alterar", "Edit"],

    "p1.level.logistics": ["Operador Logístico", "Logistics Operator"], "p1.level.manager": ["Gestor", "Manager"],
    "p1.level.machining": ["Operador Usinagem", "Machining Operator"], "p1.level.process": ["Processo", "Process"],
    "p1.level.management": ["Gerência", "Management"], "p1.level.focal": ["Focal Point", "Focal Point"],

    "p1.assign.title": ["Atribuir tendas", "Assign tents"], "p1.assign.iga": ["Dados do IGA (somente leitura)", "Data from IGA (read-only)"],
    "p1.assign.access": ["Tendas do usuário", "User's tents"],
    "p1.assign.hint": ["Você pode atribuir apenas às tendas sob sua permissão. Selecione uma ou mais.", "You can only assign tents within your permissions. Select one or more."],
    "p1.assign.hintOne": ["Este nível pertence a uma única tenda.", "This level belongs to a single tent."],
    "p1.assign.other": ["Outras tendas (de outros Monitores, não serão alteradas): {t}", "Other tents (other Monitors' tents, will not be changed): {t}"],
    "p1.cb.placeholder": ["Selecione as tendas…", "Select tents…"], "p1.cb.remove": ["Remover", "Remove"],

    "p1.reject.title": ["Recusar solicitação", "Reject request"], "p1.reject.q": ["Deseja recusar a solicitação de acesso de {name} (chapa {badge})? A solicitação sai da fila.", "Do you want to reject the access request from {name} (badge {badge})? The request leaves the queue."],
    "p1.toast.rejected": ["Solicitação de {name} recusada.", "{name}'s request rejected."],
    "p1.toast.saved": ["Tendas de {name} atualizadas.", "{name}'s tents updated."]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
