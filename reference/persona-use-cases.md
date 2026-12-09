# Persona use cases (Thais' persona HTML) — summary

Source of truth for **which RFP use case (CDU) belongs to which persona**. Full file (3.7 MB, images embedded, **don't open it**):
`reference/personas-use-cases/GFF_Personas_CASES_DE_USO.html`. Open it in a browser for the simple per-case UI views ("Protótipo da tela"), the RFP data tab and the RFP screenshots. Shared by Nick on 9 Dec 2026, built by Thais' AI agent from the RFP + Embraer's persona deck. Names and codes come from the RFP; equivalent cases are merged.

Not everything here is in scope for the 6-week prototype phase. Build what Nick asks for; treat the rest as future scope.

## Rules the HTML states
- Two environments: **FOE** and **Usinagem (Machining)**. Cases marked "Delta Usinagem" only exist in the Usinagem environment (P1/P2 toggle FOE | Usinagem).
- P1 inherits P2's access in the same environment; the P1 list in the HTML only shows P1's *additional* cases. Per its access map, P1 inherits P2 only. **Nick says P1 also acts as P3**, so P1 gets P3's D13 too (Nick's word wins).
- P2 = 34 cases (23 common + 11 Delta Usinagem). P3 has 1, P4 has 3, P5 has 7, P6 has 2.
- U04 is available to P1 only when acting in the Usinagem context.
- P6: the RFP keeps loan requests with the tent operator; P6 only consults fulfilment (L08, L10).
- Access-map blocks: P1 administration and parametrisation · P2 stock/tent operation · P3 Preset & Balluff assembly · P4 request and use in machining · P5 CNC technical registers · P6 consultation in the aircraft context.
- The HTML does not mention IGA. The IGA flow comes from Nick.
- Code quirks: L07 is "Associar Ferramentas ao Operador" under P1 but "Solicitar Empréstimo de Ferramenta" under P2; L08 appears twice under P2 (Empréstimos / Número da ferramenta); D01 is merged with L03; D02 with an L05 alias.

## Cases by persona

### P1 · Monitor (7)
- **CDU-L05** Cadastrar Grupos de Operadores Para Empréstimo — Comum
- **CDU-L06** Associar Funcionários Produção ao Grupo Para Empréstimo — Comum
- **CDU-L07** Associar Ferramentas ao Operador Para Empréstimo — Comum
- **CDU-L12** Cadastrar Usuários — Comum
- **CDU-L19** Cadastrar Rotas — Comum
- **CDU-L21** Cadastrar Limite de Empréstimo da Ferramenta para o Operador — Comum
- **CDU-U04** Cadastrar Motivos da Troca — Delta Usinagem — _Disponível ao P1 quando atua no contexto de Usinagem._

### P2 · Operador de tenda (34)
- **CDU-L01** Consultar Identificação da Ferramenta — Comum
- **CDU-L02** Numerar Ferramenta — Comum
- **CDU-D01 (+ CDU-L03)** Cadastrar Local do Estoque — Comum
- **CDU-L04** CADASTRAR KITS DE FERRAMENTAS — Comum
- **CDU-D02 (+ CDU-L05)** Cadastrar Ferramenta no Local — Comum
- **CDU-D06 (+ CDU-L06)** Entrada de Ferramenta no Estoque — Comum
- **CDU-D07** Saída de Ferramenta no Estoque — Comum
- **CDU-L07** Solicitar Empréstimo de Ferramenta — Comum
- **CDU-L08** Consultar Empréstimo de Ferramentas — Comum
- **CDU-L08** Consultar Número da Ferramenta — Comum
- **CDU-D18 (+ CDU-L09)** Consultar Movimentação de Estoque — Comum
- **CDU-L10** Consultar Kits — Comum
- **CDU-L11** Consultar Inventário — Comum
- **CDU-L13** Transferir Ferramentas — Comum
- **CDU-L14** Imprimir Etiqueta de Kit Ferramenta — Comum
- **CDU-L15** Imprimir Etiqueta de Kit Furação — Comum
- **CDU-L16** Imprimir Etiqueta de Bin e Material — Comum
- **CDU-L17** Imprimir Etiqueta de Equipamento — Comum
- **CDU-D03 (+ CDU-L18)** Gerar Etiqueta Local — Comum
- **CDU-L20** Reativar/Desativar Ferramentas — Comum
- **CDU-D15** Consultar Estoque — Comum
- **CDU-D16** Consultar Saldo em Estoque — Comum
- **CDU-D21** Cadastrar Fornecedor — Comum
- **CDU-D04** Cadastrar Porta Ferramenta — Delta Usinagem
- **CDU-D05** Reimprimir Etiqueta Porta-Ferramenta — Delta Usinagem
- **CDU-D08** Retirar Ferramenta Avulsa na Tenda — Delta Usinagem
- **CDU-D09** Devolver Ferramenta Avulsa na Tenda — Delta Usinagem
- **CDU-D10** Retirar Ferramenta Montada na Tenda — Delta Usinagem
- **CDU-D11** Devolver Ferramenta Montada na Tenda — Delta Usinagem
- **CDU-D12** Rastrear Ferramentas Utilizadas — Delta Usinagem
- **CDU-D14** Consultar Lista de Ferramentas x PN Fabricado — Delta Usinagem
- **CDU-D17** Consultar Priorização de Reposição — Delta Usinagem
- **CDU-D19** Solicitar Reafiação de Ferramenta — Delta Usinagem
- **CDU-D20** Cadastrar Itens de Reafiação — Delta Usinagem

### P3 · Montagem (1)
- **CDU-D13** Montar Ferramentas Preset e Balluf — Específico

### P4 · Produção – Usinagem (3)
- **CDU-U01** Solicitar Ferramentas de Corte — Específico
- **CDU-U02** Trocar Ferramenta — Específico
- **CDU-U03** Consultar Solicitação de Ferramentas — Específico

### P5 · Engenharia de Manufatura (7)
- **CDU-T01** Cadastrar CT — Específico
- **CDU-T02** Cadastrar Séries — Específico
- **CDU-T03** Cadastrar Máquinas — Específico
- **CDU-T04** Cadastrar FCN – Ferramenta de Comando Numérico — Específico
- **CDU-T05** Cadastrar Ferramentas CNC — Específico
- **CDU-T06** Cadastrar Ferramentas CNC para Testes — Específico
- **CDU-T07** Associar Arquivos de Desenho à Ferramentas de Corte — Específico

### P6 · Produção (2)
- **CDU-L08** Consultar Empréstimo de Ferramentas — Específico — _A RFP mantém a solicitação de empréstimo com o operador da tenda; P6 consulta o atendimento._
- **CDU-L10** Consultar Kits — Específico
