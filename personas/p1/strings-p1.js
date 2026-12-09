/* P1 · Monitor — flow strings. Format: key: [pt-BR, en]. Level names follow RFP CDU-L12 RN01. */
(function () {
  var S = {
    "proto.p1.reset": ["Reiniciar dados", "Reset data"],
    "home.pending.newUsers": ["Novos cadastros (IGA)", "New registrations (IGA)"],

    "p1.users.title": ["Usuários", "Users"], "p1.users.sub": ["Cadastros chegam do IGA. Defina nível e tenda padrão e ative o acesso.", "Registrations arrive from IGA. Set the level and default tent, then activate access."],
    "p1.tab.new": ["Novos cadastros", "New registrations"], "p1.tab.all": ["Todos os usuários", "All users"],
    "p1.note.new": ["Usuários que se registraram no IGA e ainda não têm tenda no GFF. O nível solicitado vem do IGA e pode ser ajustado.", "Users who registered in IGA and have no tent in GFF yet. The requested level comes from IGA and can be adjusted."],
    "p1.note.all": ["Pesquise por chapa, nome ou login. Selecione um usuário para alterar nível, tenda padrão ou situação.", "Search by badge, name or login. Select a user to change the level, default tent or status."],

    "p1.col.badge": ["Chapa", "Badge"], "p1.col.name": ["Nome do usuário", "User name"], "p1.col.login": ["Login", "Login"],
    "p1.col.level": ["Nível", "Level"], "p1.col.reqLevel": ["Nível solicitado", "Requested level"], "p1.col.tent": ["Tenda padrão", "Default tent"],
    "p1.col.status": ["Situação", "Status"], "p1.col.created": ["Criação", "Created"], "p1.col.updated": ["Atualização", "Updated"],
    "p1.col.requestedAt": ["Solicitado em", "Requested on"], "p1.col.iga": ["Protocolo IGA", "IGA request"], "p1.col.email": ["E-mail", "E-mail"],
    "p1.status.active": ["Ativo", "Active"], "p1.status.inactive": ["Inativo", "Inactive"], "p1.status.pending": ["Aguardando tenda", "Awaiting tent"],
    "p1.f.search": ["Chapa, nome ou login", "Badge, name or login"], "p1.f.allTents": ["Todas as tendas", "All tents"],
    "p1.empty.new": ["Nenhum cadastro novo aguardando revisão.", "No new registrations waiting for review."],
    "p1.empty.all": ["Nenhum usuário encontrado.", "No users found."],

    "p1.level.logistics": ["Operador Logístico", "Logistics Operator"], "p1.level.manager": ["Gestor", "Manager"],
    "p1.level.machining": ["Operador Usinagem", "Machining Operator"], "p1.level.process": ["Processo", "Process"],
    "p1.level.management": ["Gerência", "Management"], "p1.level.focal": ["Focal Point", "Focal Point"],

    "p1.review.title": ["Revisar novo cadastro", "Review new registration"], "p1.edit.title": ["Alterar usuário", "Edit user"],
    "p1.review.iga": ["Dados recebidos do IGA", "Data received from IGA"], "p1.review.assign": ["Acesso no GFF", "GFF access"],
    "p1.review.active": ["Usuário ativo", "Active user"], "p1.review.activeHint": ["Usuários inativos não conseguem entrar no GFF.", "Inactive users cannot sign in to GFF."],
    "p1.review.approve": ["Aprovar e atribuir", "Approve and assign"], "p1.review.reject": ["Recusar cadastro", "Reject registration"],
    "p1.review.levelHint": ["Pré-selecionado com o nível pedido no IGA.", "Pre-selected with the level requested in IGA."],
    "p1.act.review": ["Revisar", "Review"], "p1.inferred": ["a confirmar", "to confirm"],

    "p1.toast.approved": ["{name} agora é usuário do GFF na tenda {tent}.", "{name} is now a GFF user in tent {tent}."],
    "p1.toast.rejected": ["Cadastro de {name} recusado.", "Registration of {name} rejected."],
    "p1.toast.saved": ["Usuário {name} atualizado.", "User {name} updated."]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
