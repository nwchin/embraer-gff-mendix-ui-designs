/* P1 · Monitor — flow strings. Format: key: [pt-BR, en]. Level names follow RFP CDU-L12 RN01. */
(function () {
  var S = {
    "proto.p1.reset": ["Reiniciar dados", "Reset data"],
    "home.pending.newUsers": ["Solicitações de acesso", "Access requests"],

    "p1.home.title": ["Atribuição de tendas", "Tent assignment"],
    "p1.kpi.none": ["Sem tenda", "No tent"], "p1.kpi.total": ["Usuários ativos", "Active users"], "p1.kpi.inTent": ["Usuários em {t}", "Users in {t}"],
    "p1.users.title": ["Usuários", "Users"],
    "p1.users.sub": ["Gerencie as tendas dos usuários do GFF: atenda às solicitações de acesso e puxe usuários para as suas tendas.", "Manage which tents GFF users belong to: handle access requests and pull users into your tents."],
    "p1.tab.new": ["Solicitações de acesso", "Access requests"], "p1.tab.all": ["Todos os usuários", "All users"],
    "p1.note.new": ["Usuários novos que ainda não estão em nenhuma tenda. Atribua uma ou mais tendas para liberar o acesso ou recuse a solicitação.", "New users who are not in any tent yet. Assign one or more tents to grant access, or reject the request."],
    "p1.note.all": ["Todos os usuários com conta no GFF, independente da tenda selecionada no topo (a única lista que não segue o seletor de tenda). Você só altera as suas tendas; as demais são somente leitura.", "Every user with a GFF account, regardless of the tent selected at the top (the one list that does not follow the tent switcher). You can only change your own tents; all others are read-only."],
    "p1.col.mine": ["Minhas tendas", "My tents"], "p1.col.others": ["Outras tendas (somente leitura)", "Other tents (read-only)"], "p1.act.addTo": ["Adicionar a {t}", "Add to {t}"],
    "p1.act.inactive": ["Inativo", "Inactive"], "p1.f.link": ["Vínculo com {t}", "Link to {t}"], "p1.f.in": ["Já está em {t}", "Already in {t}"], "p1.f.out": ["Fora de {t}", "Not in {t}"],
    "p1.toast.added": ["{name} adicionado(a) a {tent}. As outras tendas não foram alteradas.", "{name} added to {tent}. Other tents were not changed."],
    "p1.other.tip": ["Monitor: {m}", "Monitor: {m}"],

    "p1.col.badge": ["Chapa", "Badge"], "p1.col.name": ["Nome do usuário", "User name"], "p1.col.login": ["Login", "Login"],
    "p1.col.level": ["Nível", "Level"], "p1.col.tents": ["Tendas", "Tents"],
    "p1.col.status": ["Situação", "Status"], "p1.status.active": ["Ativo", "Active"], "p1.status.inactive": ["Inativo", "Inactive"], "p1.col.created": ["Criação", "Created"], "p1.col.updated": ["Atualização", "Updated"],
    "p1.noTent": ["Sem tenda", "No tent"], "p1.tents.na": ["N/D", "N/A"], "p1.status.pending": ["Aguardando tenda", "Awaiting tent"],
    "p1.f.search": ["Chapa, nome ou login", "Badge, name or login"],
    "p1.empty.new": ["Todos os usuários já têm tenda.", "All users already have a tent."],
    "p1.empty.all": ["Nenhum usuário encontrado.", "No users found."],
    "p1.act.reject": ["Recusar", "Reject"], "p1.act.assign": ["Atribuir", "Assign"], "p1.act.edit": ["Alterar", "Edit"],

    "p1.level.logistics": ["Operador Logístico", "Logistics Operator"], "p1.level.manager": ["Gestor", "Manager"],
    "p1.level.machining": ["Operador Usinagem", "Machining Operator"], "p1.level.process": ["Processo", "Process"],
    "p1.level.management": ["Gerência", "Management"], "p1.level.focal": ["Focal Point", "Focal Point"],

    "p1.assign.title": ["Atribuir tendas", "Assign tents"], "p1.assign.iga": ["Dados do usuário (somente leitura)", "User data (read-only)"],
    "p1.assign.access": ["Atribuição de tendas", "Tent assignment"],
    "p1.assign.hint": ["Suas tendas: você pode adicionar ou remover apenas tendas que gerencia. Selecione uma ou mais.", "Your tents: you can add or remove only the tents you manage. Select one or more."],
    "p1.assign.otherHint": ["Atribuídas por outros Monitores. Você não pode alterá-las e elas não mudam ao salvar.", "Assigned by other Monitors. You cannot change them, and saving leaves them untouched."], "p1.assign.hintOne": ["Este nível pertence a uma única tenda.", "This level belongs to a single tent."],
    "p1.assign.other": ["Outras tendas (somente leitura)", "Other tents (read-only)"],
    "p1.cb.placeholder": ["Selecione as tendas…", "Select tents…"], "p1.cb.remove": ["Remover", "Remove"],

    "p1.reject.title": ["Recusar solicitação", "Reject request"], "p1.reject.q": ["Deseja recusar a solicitação de acesso de {name} (chapa {badge})? A solicitação sai da fila.", "Do you want to reject the access request from {name} (badge {badge})? The request leaves the queue."],
    "p1.toast.rejected": ["Solicitação de {name} recusada.", "{name}'s request rejected."],
    "p1.rs.title": ["Motivos da troca", "Exchange reasons"],
    "p1.rs.sub": ["Motivos que o operador de máquina escolhe no fluxo Trocar ferramenta (P4). Inclua, altere, pesquise e marque como obsoleto.", "Reasons the machine operator picks in the Exchange tool flow (P4). Add, edit, search and mark obsolete."],
    "p1.rs.note": ["Somente ambiente Usinagem (não aparece em FOE). Um motivo obsoleto não pode mais ser escolhido, mas continua aparecendo nas trocas existentes. Motivos não podem ser excluídos. Baseado no CDU-U04; a marcação de obsoleto vem da história do Jira.", "Machining environment only (not shown in FOE). An obsolete reason can no longer be picked but still shows on existing exchanges. Reasons cannot be deleted. Based on CDU-U04; the Obsolete flag comes from the Jira story."],
    "p1.rs.new": ["Novo motivo", "New reason"], "p1.rs.save": ["Salvar", "Save"],
    "p1.rs.code": ["Código do motivo", "Reason code"], "p1.rs.desc": ["Descrição do motivo", "Reason description"],
    "p1.rs.status": ["Situação", "Status"], "p1.rs.active": ["Ativo", "Active"], "p1.rs.obsolete": ["Obsoleto", "Obsolete"],
    "p1.rs.uses": ["Trocas registradas", "Recorded exchanges"],
    "p1.rs.user": ["Nome do usuário", "User name"], "p1.rs.created": ["Data de criação", "Created on"], "p1.rs.updated": ["Data de atualização", "Updated on"],
    "p1.rs.codeHint": ["Até 5 dígitos, somente números. Único.", "Up to 5 digits, numbers only. Unique."],
    "p1.rs.codeLocked": ["O código não pode ser alterado depois de salvo.", "The code cannot be changed once saved."],
    "p1.rs.descHint": ["Até 100 caracteres.", "Up to 100 characters."],
    "p1.rs.e01": ["Código do motivo inválido: informe apenas números.", "Invalid reason code: enter numbers only."],
    "p1.rs.dup": ["Já existe um motivo com este código.", "A reason with this code already exists."],
    "p1.rs.obsCheck": ["Obsoleto", "Obsolete"],
    "p1.rs.obsHint": ["Operadores não poderão mais escolher este motivo, mas ele continua nas trocas já registradas.", "Operators can no longer pick this reason, but it stays on exchanges already recorded."],
    "p1.rs.markObs": ["Marcar como obsoleto", "Mark obsolete"], "p1.rs.reactivate": ["Reativar", "Reactivate"],
    "p1.rs.search": ["Código, descrição ou usuário", "Code, description or user"],
    "p1.rs.empty": ["Nenhum motivo encontrado.", "No reasons found."],
    "p1.rs.dlgNew": ["Novo motivo", "New reason"], "p1.rs.dlgEdit": ["Alterar motivo", "Edit reason"],
    "p1.rs.tCreated": ["Motivo {code} criado.", "Reason {code} created."], "p1.rs.tSaved": ["Motivo {code} alterado.", "Reason {code} updated."],
    "p1.rs.tObs": ["Motivo {code} marcado como obsoleto.", "Reason {code} marked obsolete."], "p1.rs.tAct": ["Motivo {code} reativado.", "Reason {code} reactivated."],
    "p1.toast.saved": ["Tendas de {name} atualizadas.", "{name}'s tents updated."]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
