/* P2 · Operador de Tenda — flow strings. Format: key: [pt-BR, en]. Terms follow the RFP glossary. */
(function () {
  var S = {
    "nav.locationMap": ["Mapa da tenda", "Tent map"],
    "proto.p2.reset": ["Reiniciar dados", "Reset data"],
    "proto.p2.sap": ["Resposta do SAP", "SAP response"],
    "proto.p2.sapFound": ["Código encontrado", "Code found"],
    "proto.p2.sapMiss": ["Código não encontrado", "Code not found"],

    "p2.tent": ["Tenda", "Tent"], "p2.tool": ["Ferramenta", "Tool"], "p2.asset": ["Ativo", "Asset"], "p2.units": ["un.", "pcs"],
    "p2.qty": ["Quantidade", "Quantity"], "p2.total": ["Total", "Total"], "p2.pick": ["Selecione…", "Select…"], "p2.optional": ["Opcional", "Optional"],
    "p2.inferred": ["a confirmar", "to confirm"], "p2.noLoc": ["Sem Local", "No Location"], "p2.cabinet": ["Armário", "Cabinet"], "p2.cabinets": ["Armários", "Cabinets"],
    "p2.shelf": ["Prateleira", "Shelf"], "p2.slot": ["Posição", "Slot"], "p2.slot.n": ["Posição {n}", "Slot {n}"], "p2.slot.empty": ["Posição livre", "Free slot"],
    "p2.locCode": ["Código do local", "Location code"], "p2.locType": ["Tipo do local", "Location type"],
    "p2.seeAll": ["Ver todos", "See all"], "p2.openMap": ["Abrir mapa", "Open map"], "p2.requested": ["Reposição solicitada", "Replenishment requested"],
    "p2.count": ["{n} de {total} itens", "{n} of {total} items"], "p2.asOf": ["atualizado em {d}", "as of {d}"],
    "p2.greet.morning": ["Bom dia, {name}", "Good morning, {name}"], "p2.greet.afternoon": ["Boa tarde, {name}", "Good afternoon, {name}"],

    "p2.flag.low": ["Abaixo do mínimo", "Below minimum"], "p2.flag.over": ["Acima do máximo", "Above maximum"], "p2.flag.ok": ["Dentro da faixa", "Within range"],
    "p2.f.all": ["Todos", "All"], "p2.f.alert": ["Com alerta", "With alerts"], "p2.f.none": ["Sem local", "No location"],
    "p2.st.avail": ["Disponível", "Available"], "p2.st.loan": ["Emprestado", "On loan"], "p2.st.maint": ["Manutenção", "Maintenance"], "p2.st.deact": ["Desativado", "Deactivated"],
    "p2.kind.all": ["Ferramentas e kits", "Tools and kits"], "p2.kind.tool": ["Ferramenta", "Tool"], "p2.kind.kit": ["Kit", "Kit"], "p2.kind.kitTag": ["KIT", "KIT"],

    "p2.col.cemb": ["Código Embraer", "Embraer code"], "p2.col.cembPn": ["CEMB / PN", "CEMB / PN"], "p2.col.desc": ["Descrição", "Description"],
    "p2.col.locs": ["Local(is)", "Location(s)"], "p2.col.balance": ["Saldo", "Balance"], "p2.col.min": ["Mín.", "Min."], "p2.col.max": ["Máx.", "Max."],
    "p2.label.min": ["Mín.", "Min."], "p2.label.max": ["Máx.", "Max."], "p2.col.loaned": ["Empr.", "Loaned"], "p2.col.maint": ["Manut.", "Maint."], "p2.col.lastLoan": ["Último empréstimo", "Last loan"], "p2.col.status": ["Situação", "Status"],
    "p2.col.qty": ["Qtd", "Qty"], "p2.col.request": ["Solicitação", "Request"], "p2.col.lastMove": ["Últ. mov.", "Last mov."], "p2.col.loc": ["Local", "Location"],

    "p2.act.entry": ["Entrada no estoque", "Stock entry"], "p2.act.print": ["Imprimir", "Print"], "p2.act.printLabel": ["Imprimir etiqueta", "Print label"],
    "p2.act.printLoc": ["Etiqueta do local", "Location label"], "p2.act.entryHere": ["Entrada aqui", "Entry here"], "p2.act.reorg": ["Reorganizar", "Reorganise"],
    "p2.act.move": ["Mover", "Move"], "p2.act.transfer": ["Transferir para outra tenda", "Transfer to another tent"],
    "p2.act.request": ["Solicitar", "Request"], "p2.act.deactivate": ["Desativar", "Deactivate"], "p2.act.reactivate": ["Reativar", "Reactivate"],

    "p2.kpi.month": ["Este mês", "This month"], "p2.kpi.vsLast": ["vs. mês anterior", "vs. last month"], "p2.kpi.floor": ["Shopfloor / Manutenção", "Shopfloor / Maintenance"],
    "p2.kpi.shopfloor": ["no shopfloor", "on the shopfloor"], "p2.kpi.maint": ["em manutenção", "in maintenance"], "p2.kpi.alerts": ["Alertas", "Alerts"],
    "p2.kpi.low": ["abaixo do mín.", "below min."], "p2.kpi.over": ["acima do máx.", "above max."], "p2.kpi.foe": ["ordens FOE abertas", "open FOE orders"],
    "p2.alerts.title": ["Alertas de estoque", "Stock alerts"], "p2.occ.title": ["Ocupação por armário", "Occupancy by cabinet"], "p2.occupancy": ["{pct}% ocupado", "{pct}% full"],
    "p2.daily.title": ["Movimentações por dia", "Movements per day"], "p2.daily.sub": ["1–8 dez", "1–8 Dec"], "p2.recent.title": ["Movimentações recentes", "Recent movements"],
    "p2.mv.loan": ["Empréstimo", "Loan"], "p2.mv.return": ["Devolução", "Return"], "p2.mv.entry": ["Entrada", "Entry"], "p2.mv.issue": ["Saída", "Issue"],
    "p2.mv.transfer": ["Transferência", "Transfer"], "p2.mv.move": ["Reorganização", "Reorganisation"],

    "p2.stock.sub": ["Saldo por ferramenta na tenda, com faixa mínimo/máximo. Clique em uma linha para ver os ativos.", "Balance per tool in the tent against its min/max band. Click a row to see its assets."],
    "p2.stock.search": ["Buscar por CEMB, PN, SAP ou descrição", "Search by CEMB, PN, SAP or description"],

    "p2.assets.title": ["Ativos e quantidades", "Assets and quantities"], "p2.minmax.title": ["Saldo mínimo / máximo", "Min / max balance"],
    "p2.minmax.sub": ["Faixa preferida para esta tenda (CDU-D16).", "Preferred band for this tent (CDU-D16)."], "p2.minmax.now": ["Saldo atual: {ok}", "Current balance: {ok}"],
    "p2.where.title": ["Onde está guardada", "Where it is stored"], "p2.where.none": ["Sem saldo em nenhum local.", "No balance at any location."],
    "p2.banner.low": ["Saldo {ok} abaixo do mínimo ({min}). Solicite novas ferramentas ou peça transferência de outra tenda.", "Balance {ok} is below the minimum ({min}). Request new tools or ask another tent for a transfer."],
    "p2.deact.title": ["Desativar ferramenta", "Deactivate tool"], "p2.deact.body": ["A ferramenta {cemb} deixa de estar disponível para empréstimo (CDU-L20). Você pode reativá-la depois.", "Tool {cemb} stops being available for loans (CDU-L20). You can reactivate it later."],

    "p2.move.title": ["Mover dentro da tenda", "Move within the tent"], "p2.move.from": ["De", "From"], "p2.move.max": ["Disponível neste local: {n}", "Available at this location: {n}"], "p2.move.confirm": ["Mover", "Move"],
    "p2.tr.sub": ["Transfira ferramentas ou kits para outra tenda. Na tenda de destino eles entram no local SEM ESTOQUE.", "Transfer tools or kits to another tent. At the destination they are credited to the SEM ESTOQUE location."],
    "p2.tr.new": ["Nova transferência", "New transfer"], "p2.tr.from": ["Tenda de origem", "Origin tent"], "p2.tr.type": ["Tipo de transferência", "Transfer type"],
    "p2.tr.typeTool": ["Ferramenta", "Tool"], "p2.tr.typeKit": ["Kit", "Kit"], "p2.tr.pick": ["Selecione as ferramentas ou kits", "Select the tools or kits"],
    "p2.tr.notePh": ["Motivo da transferência", "Reason for the transfer"], "p2.tr.selected": ["{n} linha(s) selecionada(s) · {u} un.", "{n} row(s) selected · {u} pcs"],
    "p2.tr.none": ["Selecione ao menos uma ferramenta ou kit.", "Select at least one tool or kit."], "p2.tr.empty": ["Nenhum item disponível nesta tenda.", "No items available in this tent."],
    "p2.tr.done": ["Transferência {id}: {n} item(ns) enviado(s) para {tent}.", "Transfer {id}: {n} item(s) sent to {tent}."],
    "p2.tr.history": ["Transferências realizadas", "Completed transfers"], "p2.tr.historySub": ["Tabela de Transferência (L13 P09)", "Transfer table (L13 P09)"],
    "p2.tr.histEmpty": ["Nenhuma transferência.", "No transfers."], "p2.tr.no": ["Nº", "No."], "p2.tr.date": ["Data", "Date"], "p2.tr.route": ["Origem → destino", "Origin → destination"],
    "p2.tr.items": ["Itens", "Items"], "p2.tr.destLoc": ["Local no destino", "Destination location"], "p2.tr.semEstoque": ["SEM ESTOQUE", "SEM ESTOQUE"], "p2.tr.user": ["Usuário", "User"],
    "p2.transfer.dest": ["Tenda de destino", "Destination tent"], "p2.transfer.note": ["Observação", "Note"], "p2.transfer.confirm": ["Transferir", "Transfer"],
    "p2.req.title": ["Solicitar reposição", "Request replenishment"], "p2.req.have": ["Saldo {ok} · mínimo {min}", "Balance {ok} · minimum {min}"], "p2.req.qty": ["Quantidade a solicitar", "Quantity to request"],
    "p2.req.hint": ["Sugestão: levar o saldo ao ponto médio da faixa ({n}).", "Suggestion: bring the balance to the middle of the band ({n})."], "p2.req.confirm": ["Enviar solicitação", "Send request"],

    "p2.map.sub": ["Tenda → armário → prateleira → posição, com o saldo de cada local (visão inferida; não está no deck).", "Tent → cabinet → shelf → slot, with the stock at each location (inferred view; not in the deck)."],
    "p2.map.stats": ["{used}/{cap} posições · {units} un.", "{used}/{cap} slots · {units} pcs"],
    "p2.insp.shelf": ["Prateleira selecionada", "Selected shelf"], "p2.insp.empty": ["Nenhuma ferramenta neste local.", "No tools at this location."], "p2.insp.bal": ["saldo {ok} (mín. {min} · máx. {max})", "balance {ok} (min {min} · max {max})"],

    "p2.entry.sub": ["Registre ferramentas ou kits que chegam à tenda, defina o local de armazenamento e imprima as etiquetas.", "Register tools or kits arriving at the tent, assign a storage location and print the labels."],
    "p2.entry.type": ["Tipo de entrada", "Entry type"], "p2.entry.s1": ["1 · Identificação", "1 · Identification"], "p2.entry.s2": ["2 · Armazenamento", "2 · Storage"],
    "p2.entry.cemb": ["Código Embraer ou PN", "Embraer code or PN"], "p2.entry.cembHint": ["Até 9 dígitos. Pressione Enter para buscar.", "Up to 9 digits. Press Enter to look up."],
    "p2.entry.sap": ["Código SAP (material)", "SAP code (material)"], "p2.entry.sapOk": ["Dados da ferramenta carregados do SAP.", "Tool data loaded from SAP."],
    "p2.entry.sapMiss": ["Código não localizado no SAP. Preencha os dados manualmente para continuar.", "Code not found in SAP. Fill in the data manually to continue."],
    "p2.entry.sapDesc": ["Ferramenta (descrição do SAP)", "Tool (description from SAP)"],
    "p2.entry.qtyHint": ["Somente números positivos.", "Positive numbers only."], "p2.entry.assets": ["Ativos (Nº de ferramenta)", "Assets (tool number)"], "p2.entry.assetsHint": ["Opcional. Ferramenta com ativo imprime uma etiqueta por ativo.", "Optional. A tool with assets prints one label per asset."],
    "p2.entry.balNow": ["Saldo atual no local", "Current balance here"], "p2.entry.slotsUsed": ["Posições ocupadas", "Slots in use"],
    "p2.entry.kitCode": ["Código do Kit", "Kit code"], "p2.entry.plantLoc": ["Local físico (fábrica)", "Physical location (plant)"], "p2.entry.kitDescPh": ["Ex.: Kit furação — painel SG170", "E.g. Drilling kit — SG170 panel"],
    "p2.entry.owners": ["Responsáveis (chapa)", "Responsible (badge)"], "p2.entry.ownersHint": ["O sistema mostra o centro de custo do responsável.", "The system shows the owner's cost centre."],
    "p2.entry.kitTools": ["Ferramentas do kit", "Kit tools"], "p2.entry.kitToolsHint": ["Somente ferramentas que não estão em outro kit.", "Only tools that are not in another kit."],
    "p2.entry.preview": ["Pré-visualização das etiquetas", "Label preview"], "p2.entry.saveOnly": ["Salvar", "Save"], "p2.entry.savePrint": ["Salvar e imprimir etiquetas", "Save and print labels"],
    "p2.entry.saved": ["{n} un. de {cemb} registrada(s) em {loc}", "{n} pcs of {cemb} registered at {loc}"], "p2.entry.savedSub": ["Saldo atualizado. Os campos foram limpos para a próxima entrada.", "Balance updated. Fields were cleared for the next entry."],
    "p2.entry.reprint": ["Reimprimir etiquetas", "Reprint labels"], "p2.entry.viewTool": ["Ver ferramenta", "View tool"], "p2.entry.viewMap": ["Ver no mapa", "View on map"],

    "p2.loc.sub": ["Cadastre e reorganize armários e prateleiras. Todo local tem código (6 dígitos), descrição e tipo.", "Register and reorganise cabinets and shelves. Every location has a code (6 digits), description and type."],
    "p2.loc.add": ["Novo local", "New location"], "p2.loc.addShelf": ["Nova prateleira", "New shelf"], "p2.loc.addT": ["Novo local de estoque", "New stock location"],
    "p2.loc.id": ["Identificador", "Identifier"], "p2.loc.codeHint": ["Gerado pelo sistema.", "Generated by the system."], "p2.loc.codeAuto": ["O código de 6 dígitos é gerado.", "The 6-digit code is generated."],
    "p2.loc.descPh": ["Até 50 caracteres", "Up to 50 characters"], "p2.loc.contents": ["Conteúdo do local", "Location contents"], "p2.loc.moveSel": ["Mover selecionados", "Move selected"],
    "p2.loc.moveN": ["Mover {n} item(ns) de {from} para:", "Move {n} item(s) from {from} to:"],
    "p2.loc.delT": ["Excluir local", "Delete location"], "p2.loc.del": ["Deseja excluir o registro selecionado?", "Delete the selected record?"],
    "p2.loc.delBlockedT": ["Não é possível excluir", "Cannot delete"], "p2.loc.delBlocked": ["Este local ainda tem {n} unidade(s) em saldo. Mova os itens para outro local antes de excluir.", "This location still holds {n} unit(s). Move the items elsewhere before deleting."],
    "p2.loc.audit": ["Criado por {u} em {c} · atualizado em {m}", "Created by {u} on {c} · updated on {m}"],

    "p2.labels.sub": ["Etiqueta da ferramenta, do kit e do local de armazenamento.", "Tool, kit and storage-location labels."],
    "p2.label.tool": ["Ferramenta", "Tool"], "p2.label.kit": ["Kit", "Kit"], "p2.label.loc": ["Local", "Location"], "p2.label.location": ["Local", "Location"],
    "p2.labels.pick": ["Selecione o item", "Select the item"], "p2.labels.copies": ["Cópias", "Copies"],
    "p2.labels.ruleTool": ["Ferramenta com ativo imprime uma vez; sem ativo, uma etiqueta por unidade (CDU-L14).", "A tool with an asset prints once; without one, one label per unit (CDU-L14)."],
    "p2.labels.ruleLoc": ["Uma etiqueta por local (CDU-L18).", "One label per location (CDU-L18)."],
    "p2.print.title": ["Etiquetas para impressão", "Labels to print"], "p2.print.send": ["Enviar para impressora", "Send to printer"], "p2.print.hint": ["{n} etiqueta(s) serão enviadas à impressora da tenda.", "{n} label(s) will be sent to the tent printer."],

    "p2.toast.saved": ["Registro salvo.", "Record saved."], "p2.toast.deleted": ["Local excluído.", "Location deleted."], "p2.toast.moved": ["{n} movido(s) para {loc}.", "{n} moved to {loc}."],
    "p2.toast.transferred": ["{n} un. transferida(s) para {tent}.", "{n} pcs transferred to {tent}."], "p2.toast.requested": ["Reposição de {cemb} solicitada.", "Replenishment of {cemb} requested."],
    "p2.toast.printed": ["{n} etiqueta(s) enviada(s) à impressora.", "{n} label(s) sent to the printer."], "p2.toast.exported": ["Exportação para Excel iniciada.", "Excel export started."],
    "p2.toast.deactivated": ["{n} un. desativada(s).", "{n} pcs deactivated."], "p2.toast.reactivated": ["Ferramenta reativada e enviada para Sem Local.", "Tool reactivated and placed at No Location."]
  };
  var out = { "pt-BR": {}, "en": {} };
  Object.keys(S).forEach(function (k) { out["pt-BR"][k] = S[k][0]; out.en[k] = S[k][1]; });
  window.GFF_I18N.extend(out);
})();
