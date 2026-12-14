/* P0 · Admin (lite) — flow strings. Format: key: [pt-BR, en]. */
(function () {
  var S = {
    "p0.scope": ["Todas as tendas", "All tents"],
    "proto.p0.reset": ["Reiniciar dados", "Reset data"],
    "proto.p0.dup": ["Falha: código duplicado", "Failure: duplicate code"],
    "proto.p0.dup.on": ["Falha: código duplicado (ligada)", "Failure: duplicate code (on)"],

    "p0.title": ["Gestão de tendas", "Tent management"],
    "p0.sub": ["Cadastre tendas e selecione uma para ajustar atributos, atribuir Monitores (P1) ou desativar. Toda alteração é registrada na trilha de auditoria.", "Register tents and select one to adjust its attributes, assign Monitors (P1) or deactivate it. Every change is recorded in the audit trail."],
    "p0.new": ["Nova tenda", "New tent"],
    "p0.list": ["Tendas", "Tents"], "p0.back": ["Todas as tendas", "All tents"], "p0.sec.attrs": ["Atributos da tenda", "Tent attributes"],

    "p0.col.code": ["Código", "Code"], "p0.col.name": ["Nome", "Name"], "p0.col.site": ["Site", "Site"], "p0.col.type": ["Tipo", "Type"],
    "p0.col.status": ["Situação", "Status"], "p0.col.location": ["Localização", "Location"], "p0.col.presetters": ["Presetters", "Presetters"],
    "p0.col.monitors": ["Monitores", "Monitors"],
    "p0.f.search": ["Código ou nome", "Code or name"],
    "p0.empty": ["Nenhuma tenda encontrada.", "No tents found."],
    "p0.status.active": ["Ativa", "Active"], "p0.status.inactive": ["Inativa", "Inactive"],
    "p0.type.foe": ["FOE", "FOE"], "p0.type.cutting": ["Ferramenta de corte", "Cutting tools"],

    "p0.pick.title": ["Selecione uma tenda", "Select a tent"],
    "p0.pick.body": ["Escolha uma tenda na lista para ver e editar os atributos, os Monitores e a atividade.", "Choose a tent in the list to see and edit its attributes, Monitors and activity."],

    "p0.tab.data": ["Dados da tenda", "Tent details"], "p0.tab.monitors": ["Monitores", "Monitors"], "p0.tab.audit": ["Atividade", "Activity"],
    "p0.act.deactivate": ["Desativar tenda", "Deactivate tent"], "p0.act.reactivate": ["Reativar tenda", "Reactivate tent"],
    "p0.inactive.note": ["Tenda inativa: os dados ficam somente para consulta. Reative a tenda para editar ou atribuir Monitores.", "Inactive tent: details are read-only. Reactivate the tent to edit or assign Monitors."],

    "p0.f.code": ["Código", "Code"], "p0.f.codeLocked": ["Único e somente leitura após a criação.", "Unique and read-only after creation."],
    "p0.f.codeNew": ["Único. Não poderá ser alterado depois de criada a tenda.", "Unique. It cannot be changed after the tent is created."],
    "p0.f.name": ["Nome", "Name"], "p0.f.location": ["Localização", "Location"],
    "p0.f.site": ["Site", "Site"], "p0.f.siteHint": ["Código de 3 caracteres, lista de sites do REQ_FUN_91.", "3-character code, site list from REQ_FUN_91."],
    "p0.f.type": ["Tipo", "Type"], "p0.f.presetters": ["Presetters", "Presetters"],
    "p0.f.presetHint": ["Somente tendas de Ferramenta de corte (usinagem). Definição pendente (TBD).", "Cutting-tool (machining) tents only. Definition pending (TBD)."],
    "p0.f.pick": ["Selecione…", "Select…"],
    "p0.f.save": ["Salvar alterações", "Save changes"], "p0.f.discard": ["Descartar", "Discard"],

    "p0.mon.title": ["Monitores (P1) desta tenda", "Monitors (P1) of this tent"],
    "p0.mon.note": ["Monitores vêm do IGA com o perfil P1. Aqui você só os atribui à tenda ou remove a atribuição.", "Monitors come from IGA with the P1 role. Here you only assign them to the tent or remove the assignment."],
    "p0.mon.assign": ["Atribuir Monitor", "Assign Monitor"], "p0.mon.remove": ["Remover", "Remove"],
    "p0.mon.badge": ["Chapa", "Badge"], "p0.mon.name": ["Nome", "Name"], "p0.mon.login": ["Login", "Login"], "p0.mon.other": ["Outras tendas", "Other tents"],
    "p0.mon.empty": ["Nenhum Monitor atribuído a esta tenda.", "No Monitor assigned to this tent."],
    "p0.mon.f.search": ["Chapa, nome ou login", "Badge, name or login"],
    "p0.mon.dlgTitle": ["Atribuir Monitores", "Assign Monitors"],
    "p0.mon.dlgHint": ["Selecione um ou mais Monitores (P1).", "Select one or more Monitors (P1)."],
    "p0.cb.placeholder": ["Selecione os Monitores…", "Select Monitors…"], "p0.cb.remove": ["Remover", "Remove"], "p0.cb.none": ["Todos os Monitores já estão nesta tenda.", "All Monitors are already in this tent."],
    "p0.none": ["Nenhuma", "None"],

    "p0.new.title": ["Nova tenda", "New tent"], "p0.new.save": ["Criar tenda", "Create tent"],
    "p0.new.dup": ["Já existe uma tenda com este código. Use outro código.", "A tent with this code already exists. Use another code."],
    "p0.new.mon": ["Monitores (P1)", "Monitors (P1)"], "p0.new.monHint": ["Opcional. Também é possível atribuir depois.", "Optional. You can also assign later."],

    "p0.deact.title": ["Desativar tenda", "Deactivate tent"],
    "p0.deact.body": ["A tenda {t} deixa de aparecer para seleção nos fluxos. Dados, estoque e histórico são mantidos e ela pode ser reativada.", "Tent {t} stops being selectable in the flows. Data, stock and history are kept and it can be reactivated."],
    "p0.deact.reason": ["Motivo (opcional)", "Reason (optional)"], "p0.deact.confirm": ["Desativar", "Deactivate"],
    "p0.react.title": ["Reativar tenda", "Reactivate tent"],
    "p0.react.body": ["A tenda {t} volta a ficar disponível para seleção.", "Tent {t} becomes selectable again."],
    "p0.react.confirm": ["Reativar", "Reactivate"],

    "p0.audit.note": ["Registro de quem alterou, quando e o quê, no modelo do módulo Audit Trail do Mendix: uma linha por atributo alterado.", "Record of who changed what and when, modeled on the Mendix Audit Trail module: one line per changed attribute."],
    "p0.audit.when": ["Data e hora", "Date and time"], "p0.audit.who": ["Usuário", "User"], "p0.audit.event": ["Evento", "Event"],
    "p0.audit.member": ["Atributo", "Attribute"], "p0.audit.old": ["Valor anterior", "Old value"], "p0.audit.new": ["Novo valor", "New value"],
    "p0.audit.f.search": ["Usuário, atributo ou valor", "User, attribute or value"],
    "p0.audit.empty": ["Nenhuma atividade registrada.", "No activity recorded."],
    "p0.ev.create": ["Criada", "Created"], "p0.ev.change": ["Alterada", "Changed"], "p0.ev.assign": ["Atribuição", "Assigned"],
    "p0.ev.unassign": ["Remoção", "Removed"], "p0.ev.deactivate": ["Desativada", "Deactivated"], "p0.ev.reactivate": ["Reativada", "Reactivated"],
    "p0.mem.name": ["Nome", "Name"], "p0.mem.location": ["Localização", "Location"], "p0.mem.site": ["Site", "Site"], "p0.mem.type": ["Tipo", "Type"],
    "p0.mem.presetters": ["Presetters", "Presetters"], "p0.mem.monitors": ["Monitores", "Monitors"], "p0.mem.active": ["Situação", "Status"],

    "p0.toast.created": ["Tenda {code} criada.", "Tent {code} created."],
    "p0.toast.saved": ["Alterações da tenda {code} salvas.", "Changes to tent {code} saved."],
    "p0.toast.nochange": ["Nenhuma alteração para salvar.", "No changes to save."],
    "p0.toast.monitors": ["Monitores da tenda {code} atualizados.", "Monitors of tent {code} updated."],
    "p0.toast.deactivated": ["Tenda {code} desativada.", "Tent {code} deactivated."],
    "p0.toast.reactivated": ["Tenda {code} reativada.", "Tent {code} reactivated."]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
