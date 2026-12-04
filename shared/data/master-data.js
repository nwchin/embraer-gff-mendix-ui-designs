/* ============================================================================
   GFF prototype — mock master data
   ----------------------------------------------------------------------------
   FICTIONAL sample data shaped like the RFP's business-rule tables and the
   current-GFF screen captures (formats, lengths, code patterns). Not real
   Embraer data. Field names follow the RFP (pt-BR) so they line up with the
   future Mendix domain model; comments give the RFP source.
   Use window.GFF_DATA in flow pages; extend per flow rather than editing
   shared records a flow doesn't own.
   ========================================================================== */
window.GFF_DATA = {
  // REQ_FUN_91 · §3.01 — sites
  sites: [
    { code: "EDM", name: "Eugênio de Melo", country: "BR" },
    { code: "SJK", name: "Ozires Silva (São José dos Campos)", country: "BR" },
    { code: "BOT", name: "Botucatu", country: "BR" },
    { code: "GPX", name: "Gavião Peixoto", country: "BR" },
    { code: "EDE", name: "EDE (São José dos Campos)", country: "BR" },
    { code: "MLB", name: "Melbourne", country: "US" }
  ],

  // Tendas (tool cribs). Code pattern from the current GFF report header ("Tenda: F107/1").
  // tipo: usinagem (machining: assembly + preset), prontaEntrega (ready delivery), kitSetor (sector kit control)
  tents: [
    { code: "F107/1", name: "Usinagem – Prédio F107", site: "EDM", tipo: "usinagem", presetters: 2 },
    { code: "F107/2", name: "Usinagem – Prédio F107 (2º turno)", site: "EDM", tipo: "usinagem", presetters: 1 },
    { code: "F055/1", name: "Usinagem – Prédio F55", site: "SJK", tipo: "usinagem", presetters: 2 },
    { code: "L210/1", name: "Logística – Pronta entrega", site: "EDM", tipo: "prontaEntrega", presetters: 0 },
    { code: "K330/1", name: "Kits do setor – Montagem estrutural", site: "GPX", tipo: "kitSetor", presetters: 0 }
  ],

  // T01 — Centros de Trabalho (CT) with their Centros de Custo (CR). A07: validacaoCodigoT on/off.
  workCenters: [
    { ct: "0025", name: "Célula CCT 0025", cr: ["4410", "4412"], validacaoCodigoT: true, tent: "F107/1" },
    { ct: "0031", name: "Gantry 5 eixos 0031", cr: ["4415"], validacaoCodigoT: true, tent: "F107/1" },
    { ct: "0108", name: "Torno CNC 0108", cr: ["4420"], validacaoCodigoT: false, tent: "F107/2" }
  ],

  // T03 — Máquinas (with magazine size: 120 or 60 pots, D13 rules)
  machines: [
    { code: "CELULA CCT 0025", ct: "0025", magazine: 120, vtf: false },
    { code: "MAKINO A81-02", ct: "0025", magazine: 60, vtf: false },
    { code: "GANTRY G5-0031", ct: "0031", magazine: 120, vtf: true },
    { code: "MAZAK QT-0108", ct: "0108", magazine: 60, vtf: false }
  ],

  // U04 — Motivos de troca (change reasons). Options are placeholders until Embraer confirms the list.
  changeReasons: [
    { code: "QUEBRA", pt: "Quebra da ferramenta (ANDON)", en: "Tool breakage (ANDON)" },
    { code: "DESGASTE", pt: "Desgaste / fim de vida útil", en: "Wear / end of tool life" },
    { code: "ERRADA", pt: "Ferramenta errada", en: "Wrong tool" },
    { code: "TRANSF", pt: "Transferência para outra máquina", en: "Moved to another machine" },
    { code: "OUTRO", pt: "Outro", en: "Other" }
  ],

  // Glossary enumerations (RFP pp.3–4)
  enums: {
    toolSize: { 1: "Pequena (até 100 mm)", 2: "Média (150 mm)", 3: "Grande (até 200 mm)", 4: "Extra grande (até 300 mm)" },
    toolSymbol: { 0: "No symbol", 1: "Drill", 2: "Ball End Mill", 3: "End Mill", 4: "Boring Bar", 5: "Spring Tool", 6: "Spring Tool", 7: "Tap", 8: "Ream", 9: "Face Mill" },
    toolType: { F: "First Use Tool", C: "Operator Call Tool", A: "Alarm Tool", N: "Not Available Tool", T: "TL Alarm Valid", D: "CCD Camera Tool" },
    toolLifeType: { 0: "Tempo (minutos)", 1: "Distância (especial)", 2: "Contagem", 3: "Tempo 1 seg. (especial)" },
    undersize: ["A", "B", "C", "D", "F"],
    unit: { 0: "Métrica", 1: "Polegada" },
    requestStatus: ["E", "L", "R", "T", "M", "A", "F", "C"],
    priority: ["NORMAL", "URGENTE"]
  },

  // Cutting tools / CNC tool records (T05 + U01 RN03 columns).
  // Current GFF (RFP p.33): Cód. Embraer = 7-digit number; PN Ferramenta = F-code with UnderSize suffix.
  tools: [
    { tcode: "00012", pot: 1,  embraerCode: "9100412", pn: "F6401-094-00,5", desc: "Fresa topo inteiriça Ø9,5 mm",     undersize: "A B", fcn: "401", cm: 110, overhang: 30.0, size: 2, symbol: 3, holder: "10544", saldoTenda: 6,  saldoSap: 14, status: "L" },
    { tcode: "00019", pot: 4,  embraerCode: "7040398", pn: "F6401-122-03,0", desc: "Fresa topo raio 3,0 Ø12 mm",       undersize: "A B", fcn: "401", cm: 115, overhang: 32.0, size: 2, symbol: 3, holder: "11682", saldoTenda: 2,  saldoSap: 9,  status: "L" },
    { tcode: "00086", pot: 10, embraerCode: "8600157", pn: "F1133-003", desc: "Broca metal duro Ø5,1 mm",         undersize: "",    fcn: "412", cm: 180, overhang: 30.0, size: 3, symbol: 1, holder: "13953", saldoTenda: 11, saldoSap: 40, status: "L" },
    { tcode: "00090", pot: 8,  embraerCode: "9230884", pn: "F6457-004-01,0", desc: "Fresa esférica R1,0",              undersize: "A F", fcn: "439", cm: 139, overhang: 24.0, size: 2, symbol: 2, holder: "02390", saldoTenda: 0,  saldoSap: 3,  status: "L" },
    { tcode: "00151", pot: 2,  embraerCode: "7821305", pn: "F6497-032-03,0", desc: "Fresa topo Ø32 R3,0 insertos",     undersize: "A F", fcn: "401", cm: 120, overhang: 40.0, size: 2, symbol: 3, holder: "03664", saldoTenda: 3,  saldoSap: 5,  status: "R" },
    { tcode: "00166", pot: 3,  embraerCode: "8050946", pn: "F6497-046-03,0", desc: "Fresa topo Ø46 R3,0 insertos",     undersize: "A F", fcn: "401", cm: 144, overhang: 45.0, size: 2, symbol: 3, holder: "12737", saldoTenda: 1,  saldoSap: 2,  status: "L" },
    { tcode: "00201", pot: 12, embraerCode: "7820471", pn: "F2210-016", desc: "Alargador Ø16 H7",                 undersize: "",    fcn: "420", cm: 160, overhang: 50.0, size: 3, symbol: 8, holder: "14410", saldoTenda: 4,  saldoSap: 8,  status: "L" },
    { tcode: "00233", pot: 15, embraerCode: "8213358", pn: "F3105-M08", desc: "Macho máquina M8x1,25",            undersize: "",    fcn: "430", cm: 95,  overhang: 20.0, size: 1, symbol: 7, holder: "09812", saldoTenda: 9,  saldoSap: 22, status: "L" }
  ],

  // SAP order data resolved from the confirmation number (U01 A05)
  // Whiteboard (Batch 2): OP = 7 digits, operation = 4 digits.
  confirmations: [
    { confirmacao: "10458872", op: "6480613", partPn: "SG170-67451-001-000", operation: "0030", revision: "05", ct: "0025",
      toolList: ["00012", "00019", "00086", "00090", "00151", "00166"] },
    { confirmacao: "10459120", op: "6481190", partPn: "SG170-67452-003-000", operation: "0040", revision: "02", ct: "0025",
      toolList: ["00012", "00201", "00233"] }
  ],

  // Requests (U01/U03). Status letters per RFP.
  requests: [
    { no: "6480613", tent: "F107/1", ct: "0025", cr: "4410", machine: "CELULA CCT 0025", op: "6480613", partPn: "SG170-67451-001-000", operation: "0030", revision: "05",
      priority: "URGENTE", neededAt: "2026-12-04T15:24:00", requester: "267623", status: "A", tools: 6, delivered: 6, type: "cnc", createdAt: "2026-12-04T09:55:00" },
    { no: "6480640", tent: "F107/1", ct: "0025", cr: "4410", machine: "CELULA CCT 0025", op: "6481190", partPn: "SG170-67452-003-000", operation: "0040", revision: "02",
      priority: "NORMAL", neededAt: "2026-12-05T07:00:00", requester: "267623", status: "M", tools: 3, delivered: 0, type: "cnc", createdAt: "2026-12-04T10:20:00" },
    { no: "6480652", tent: "F107/1", ct: "0031", cr: "4415", machine: "GANTRY G5-0031", op: "6481302", partPn: "SG190-11208-010-000", operation: "0010", revision: "01",
      priority: "NORMAL", neededAt: "2026-12-05T13:30:00", requester: "271044", status: "L", tools: 9, delivered: 0, type: "cnc", createdAt: "2026-12-04T11:02:00" },
    { no: "6480655", tent: "F107/1", ct: "0025", cr: "4412", machine: "MAKINO A81-02", op: "6481315", partPn: "SG170-67460-002-000", operation: "0020", revision: "03",
      priority: "URGENTE", neededAt: "2026-12-04T13:00:00", requester: "259310", status: "R", tools: 2, delivered: 0, type: "loose", createdAt: "2026-12-04T11:40:00" },
    { no: "6480601", tent: "F107/1", ct: "0108", cr: "4420", machine: "MAZAK QT-0108", op: "6480577", partPn: "SG110-20031-001-000", operation: "0050", revision: "01",
      priority: "NORMAL", neededAt: "2026-12-03T16:00:00", requester: "248876", status: "F", tools: 4, delivered: 4, type: "cnc", createdAt: "2026-12-03T08:12:00" }
  ],

  // Status → badge tone for .gff-status
  statusTone: { E: "neutral", L: "info", R: "brand", T: "warning", M: "brand", A: "success", F: "neutral", C: "danger" }
};
