/* First sign-in · pending access (P2–P6, no tent yet). Format: key: [pt-BR, en]. Message text is the team's story text. */
(function () {
  var S = {
    "pending.title": ["Acesso pendente", "Access pending"],
    "pending.msg": ["Você ainda não tem acesso. Entre em contato com o monitor da sua tenda.", "You do not have access yet. Contact the monitor of your tent."],
    "pending.hint": ["Assim que sua conta for aprovada, volte ao login para entrar.", "Once your account is approved, return to sign in to continue."],
    "pending.back": ["Voltar ao login", "Return to Sign In"],
    "pending.proto.user": ["Quem entrou", "Signed-in user"],
    "pending.proto.created": ["Solicitação criada para {name} (chapa {badge})", "Request created for {name} (badge {badge})"],
    "pending.proto.assigned": ["O Monitor já atribuiu uma tenda a {name}: em um acesso real o usuário entraria no GFF.", "The Monitor has already assigned a tent to {name}: in the real app the user would now get in."],
    "pending.proto.openP1": ["Abrir solicitações (P1)", "Open requests (P1)"],
    "pending.proto.reset": ["Reiniciar dados", "Reset data"]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
