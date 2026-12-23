/* P2 / P1 · Requests desk (the P6 request screens served from the tent desk). Format: key: [pt-BR, en].
   Only the strings that differ from the P6 kiosk (strings-kiosk.js); everything else is reused as is. */
(function () {
  var S = {
    "co.title": ["Solicitações", "Requests"],
    "co.subtitle": ["Solicitações em aberto da tenda. Selecione para devolver ou trocar o responsável, ou crie uma nova.", "Outstanding requests of the tent. Select to return or change the owner, or create a new one."],
    "co.searchPh": ["Buscar por solicitação, OP/OM, chapa ou nome", "Search by request, OP/OM, badge or name"],
    "co.changeOwner": ["Trocar responsável", "Change owner"],
    "co.selectAll": ["Selecionar todas", "Select all"],
    "co.backToRequests": ["Voltar às solicitações", "Back to requests"],

    "co.ret.subtitle": ["Marque o que está voltando. Os itens que ficarem sem marca continuam emprestados na mesma solicitação.", "Check what is coming back. Items left unchecked stay out on loan under the same request."],
    "co.returnSelected": ["Devolver marcados", "Return checked"],
    "co.ret.partialBody": ["{n} item(ns) devolvido(s). {left} item(ns) continuam emprestados.", "{n} item(s) returned. {left} item(s) are still out on loan."],

    "co.tr.selected": ["Solicitações selecionadas", "Selected requests"],
    "co.tr.subtitle": ["Passe a responsabilidade pelos kits e ferramentas para outro funcionário, por exemplo na troca de turno.", "Hand responsibility for the kits and tools to another employee, for example at shift change."],
    "co.tr.who": ["Quem vai assumir?", "Who's taking over?"],
    "co.tr.search": ["Procure por nome ou digite a chapa", "Search by name or type the badge no."],
    "co.tr.searchPh": ["Nome ou chapa", "Name or badge no."],
    "co.tr.useBadge": ["Usar a chapa {badge}", "Use badge {badge}"],
    "co.tr.to": ["Novo responsável", "New owner"],
    "co.tr.notice": ["Depois da troca, {name} responde pela devolução destes itens e o responsável anterior deixa de responder por eles.", "After the change, {name} is responsible for returning these items and the previous owner no longer is."],
    "co.tr.changeRecipient": ["Escolher outra pessoa", "Choose someone else"],
    "co.tr.same": ["Estas solicitações já estão com essa pessoa.", "These requests already belong to that person."],
    "co.tr.blocked": ["{name} tem pendências de devolução e não pode assumir novas ferramentas.", "{name} has overdue returns and cannot take over more tools."],
    "co.tr.done": ["{n} solicitação(ões) agora com {name}.", "{n} request(s) now with {name}."],

    "co.new.subtitle": ["Informe a chapa de quem vai retirar, verifique o documento no SAP e inclua os kits ou ferramentas.", "Enter the badge of the employee borrowing, verify the document in SAP and add the kits or tools."],
    "co.new.chapa": ["Chapa do solicitante", "Requester badge no."],
    "co.new.chapaPh": ["Ex.: 149230", "E.g. 149230"],
    "co.new.chapaOk": ["Verificar", "Verify"],
    "co.new.chapaHint": ["O solicitante é sempre informado pela chapa. O sistema mostra o nome e o centro de custo.", "The requester is always entered by badge. The system shows the name and cost center."],
    "co.new.chapaReq": ["Informe a chapa do solicitante.", "Enter the requester's badge no."],
    "co.new.verified": ["Chapa verificada", "Badge verified"],
    "co.new.chapaChange": ["Trocar solicitante", "Change requester"],
    "co.new.kitCode": ["Código do Kit ou da Ferramenta", "Kit or Tool Code"],
    "co.new.kitCodeHint": ["Digite o código do kit ou da ferramenta, ou aproxime do leitor. Adicione quantos precisar.", "Type the kit or tool code, or hold it to the reader. Add as many as needed."]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
