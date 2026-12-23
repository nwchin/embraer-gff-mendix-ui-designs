# Embraer GFF — UI prototypes

Clickable HTML prototypes for the new GFF (Gestão de Ferramentas e FOE), designed as a **Mendix 11.12 app on Atlas UI** with Embraer branding. Brazilian Portuguese is the primary language; every screen can switch to English.

Open `index.html` in Chrome or Edge (double-click works, no server needed). It's the persona hub: pick P1–P6 to open that persona's prototype.

## What's here

```
Prototypes/
├── index.html                      Persona hub (prototype navigation only, not part of GFF)
├── personas/
│   ├── _template/screen.html       Copy this to start a new screen
│   └── p1 … p6/index.html          Persona home pages (REQ_FUN_02–06); flows go next to them
├── shared/
│   ├── i18n/strings.js             All UI text, pt-BR + en, by key
│   ├── js/gff-i18n.js              Language runtime (data-i18n, toggle, date/number formats)
│   ├── js/gff-shell.js             Atlas layout + navigation per persona + prototype bar
│   ├── js/gff-home.js              Generic persona home page
│   ├── data/personas.js            P1–P6: names, layout, menu, sample user, pending tiles
│   ├── data/master-data.js         Fictional sample data shaped like the RFP tables
│   ├── css/gff-shell.css           Layout that replaces Mendix runtime behaviour + prototype chrome
│   └── img/                        Embraer logo (blue, white)
├── themesource/embraer_ui/web/     ★ Our Mendix UI SCSS starter module, re-tokenized for Embraer
├── themesource/atlas_core/web/     Prototype-only stub of Atlas_Core SCSS variables (not for Mendix)
├── theme/web/custom-variables.scss Prototype-only stub (Mendix app-level file)
├── theme/dist/embraer-ui.css       Compiled output of the module (committed, so pages open without a build)
├── vendor/atlas/                   Atlas Core + pluggable-widget CSS and icon fonts (Mendix 11), from the Atlas Design System site
└── reference/
    ├── component-gallery.html      Atlas widgets with the Embraer theme, bilingual
    ├── atlas-widgets.md            Widget catalog, Mendix 11 DOM, icon names
    ├── embraer-brand-tokens.md     Where every colour/font came from; what to update from the VDI design system
    └── rfp-use-cases/              One .md per RFP use case (PT + EN text) + img/ screenshots;
                                    browsable HTML pages: ../Resources Provided by Embraer/RFP use cases (HTML)/
```

## Personas

Defined by Embraer in **Personas_e_Locais_GFF 2.pptx** (Dec 2026; EN copy and notes in `../Resources Provided by Embraer/Personas Defined by Team/`). Each persona's menu lists the RFP use cases (CDU) the deck gives it; the `cdu` field on each menu item in `shared/data/personas.js` records which.

| ID | Persona (pt-BR) | EN | Where | Use cases (deck) | Layout |
|---|---|---|---|---|---|
| P1 | Monitor | Monitor | Both tents | Everything in P2 + L05b, L06b, L07b, L21 (loan groups/limits), L12 (users), L19 (routes), U04 (change reasons) | Atlas Default (sidebar) |
| P2 | Operador de Tenda | Tent Operator | FOE Tent and Machining Tent | Common: L01–L04, L05a, L06a, L07a, L08a/b, L09–L11, L13–L18, L20, D01–D03, D06, D07, D15, D16, D18, D21 · Machining Tent only: D04, D05, D08–D12, D14, D17, D19, D20 | Atlas Default (sidebar) |
| P3 | Montagem | Assembly | Presetters in the Machining Tent | D13 | Atlas Topbar |
| P4 | Produção – Usinagem | Production – Machining | At the machine | U01, U02, U03 | Atlas Topbar, touch density |
| P5 | Engenharia de Manufatura | Manufacturing Engineering | Between assembly and the machine | T01–T07 | Atlas Default (sidebar) |
| P6 | Produção | Production | Point of use at the aircraft; kiosk in the FOE Tent | L08a, L10 (deck) · kiosk check-out/return/change owner from whiteboard Batch 1 (to confirm) | Kiosk (shared touch screen) |

The deck calls the Logistics-context tent the **Tenda FOE** (FOE Tent); the P6 kiosk now uses that name.

**Open with Embraer** (full list in the personas notes): P6 self-service at the kiosk vs. the deck giving P6 view-only and L07 to P2 · who works the U01 machining request queue (menu item "Solicitações de usinagem" under P2's Machining Tent group is our assumption) · reports/home (REQ_FUN_07–23) not in the deck, kept on P1 for now · CDU-M01 not assigned to anyone. · L13 Transferir Ferramentas: actor is Operador but step P08 says the Gestor presses Transferir, so who performs it? · L13 credits the destination at "SEM ESTOQUE" while D01 calls the default location "Sem Local": same location? · Should stock above the D16 maximum suggest reallocating the excess to another tent (removed from the prototype, not in the RFP)? · CDU-D07 Saída de Ferramenta no Estoque (Stock issue) is on hold: the menu item was removed until Nick confirms the stock-removal workflow with the team · Request history on the tool/kit page was asked for verbally. The RFP covers it only as query screens (CDU-D12 Rastrear Ferramentas Utilizadas, Gestor, Machining Tent; CDU-L08 Consultar Empréstimo). The prototype shows it as a D12/L08 view prefiltered to one Embraer code or kit, so confirm it is wanted there, and for which tents. Quantity-tracked tools can only show history per Embraer code (the physical unit is not recorded). Kits need their contents recorded at checkout. Return condition is shown only if the return flow captures it. Is legacy history migrated?

To change a persona, edit `persona.pX.name` / `persona.pX.summary` in `shared/i18n/strings.js` (both languages) and its entry in `shared/data/personas.js` (status, menu, sample user, pending tiles). The hub, the persona switcher and the menus update from those two files.

## Flows

### P2 · Tent scope (Nick, 9 Dec 2026)
P2 screens no longer have a tent dropdown. On the first P2 screen of each sign-in session a full-screen **"Which tent are you working in?"** picker (profile-style tiles) sets the tent scope; every page then works inside it. The header shows the current tent with a **Trocar de tenda / Switch tent** button that reopens the picker (no sign-out; switching lands on the dashboard). A user is assigned **only** machining tents or **only** FOE tents, so the picker lists one type. The prototype bar has a *Profile* switch (Machining / FOE) and *Simulate new sign-in*. P1 acting as P2 uses the same picker. Inferred: sample FOE tents L210/1 and K330/1 with sample stock; the transfer "From" field is read-only (current tent) and the destination stays a form field.

### Tent switching for all personas P1–P6 (Nick, 10 Dec 2026)
The tent picker and the header **"Trocar de tenda"** chip now live in the shell (`GFF_TENT` in `shared/js/gff-shell.js`, catalog `GFF_TENTS` + `GFF_TENT_SCOPE` in `shared/data/personas.js`), so every persona gets them, including the P6 kiosk. The picker opens on the first screen after sign-in (kiosk: after badge login, cleared again on "Sair") and the chip switches without signing out. Sample scope (INFERRED): P1 F107/1 + L210/1 (picking one sets the P2 profile it acts as), P2 by prototype Profile, P3–P5 F107/1 + F055/1, P6 L210/1 + K330/1. Only the chip, picker and user-block tent code follow the choice; other persona screens are not yet filtered by tent. Prototype bar: "Simular novo login" on every persona.

### P2 / P1 · Requests desk (`personas/p2/requests.html`, refactored 23 Dec 2026)
The P6 request screens served from the tent desk (`personas/p6/kiosk.js` in coordinator mode, same data store as P6, P2 sidebar kept). In tents where a P2 coordinates loans centrally instead of a self-managed kiosk. **List** = every outstanding request of the tent (the P6 "whole tent" view, Open/Closed, search by request, OP/OM, badge or name). **New request** (L07): requester entered by badge (chapa) which shows name and cost center, request type, document + SAP lookup, operation, one or more kits and/or tools by code or reader; loan checks E01/E03/E04/E05 stay mocked behind the prototype bar; on machining tents a check-out of a tool that exists in the tent stock still writes the D14 "tools x PN" record. **Return** (D09/D11): tick the items coming back; unticked items stay out on loan under the same request (no missing-item stop at the desk), or use *Conferir todos* for a full return. **Change owner**: select requests on the list and hand them to another employee (original push-style flow from 7 Dec, with the mandatory Motivo, e.g. TR01 end of shift). Open: no tent filter on requests yet (one shared mock store), the tool-page request history (D12) still uses its own sample data, group/limit enforcement waits on the P1 stories. **Resharpening** (D19/D20, machining tents) is no longer a menu item: request it from the tool page (button + Reafiação tab). The request modal has a required **Supplier** dropdown (Active suppliers only, CDU-D21). **Suppliers** screen: no Delete; status is an Active/Inactive toggle in the edit dialog. Rule (assumed, one function `P2.suppliers.activeTools` in `p2-data.js`): a supplier with open resharpening requests (its "active tools") cannot be deactivated; once all are done it can.

**New request (L07a, 22 Dec 2026):** form now follows the RFP: request type Kit / Maintenance / Internal service / External service, employee badge with name and cost center (CR) shown (mock lookup), document type + number, Activity (required for External, E06), one tool line. Saves as Requested (RFP says "E-Emprestado": to confirm). Loan checks E01/E03/E04/E05 are mocked via the prototype-bar "Loan check" control; real group/limit rules depend on the P1 loan group and limit stories. Multiple tool lines not built. P1 gets it through its P2 access. Mock rows still use the old "Common" type. REQ_FUN_71 is not in the RFP extracts we have.

### P2 · Locations (Nick, 9 Dec 2026)
Hierarchy is now Tent › Cabinet › Shelf › **Division**. "Add cabinet" sits next to the tent name; "Add shelf" stays on the cabinet view (the combined "New location" button is gone). A shelf starts with no divisions; P2 adds divisions (code, description, type) from the shelf view, which groups the shelf's contents in an accordion by division ("Sem divisão" holds the rest) with no extra pages. Each division can print a label and items can be moved between divisions. INFERRED (not in the RFP): division code is 3 digits appended to the shelf's 6-digit code (9-digit label barcode). To confirm with Embraer.

### P2 · Tool and kit registration (Nick, 10 Dec 2026)
Tool registration (`stock-entry.html`) is tool-only: identify by the unique Embraer code OR the SAP code (stacked with an "ou" divider; a SAP lookup fills description and quantity automatically). Min/max inputs moved out (set on the tool page, stock management). Kit registration is its own screen (`kit-registration.html`) following Thais' CDU-L04 prototype and the RFP's legacy kit screens: kit code, kit type (work / storage), description, PN/application, tent (from scope), status, owners, kit tools, and a storage location for storage kits. Inferred: the type/status values come from the two legacy tabs (kits de trabalho / armazenamento).

### P2 · Stock balance (Nick, 10 Dec 2026)
Min/max start empty (new tools, plus a few sample tools). Empty rows show a **Definir** call to action (pop-up with min and max) and a "Definir mín./máx." status and filter chip. A **quick edit** toggle turns the Min and Max columns into inline number inputs (saved on leave). Mendix approach: Data Grid 2 columns with "Content: Custom", a Text or Number input shown by a boolean attribute (QuickEdit) on a non-persistent page object; the CTA is an Action button opening a pop-up page; the input's On-leave action commits the row. Stock widgets only, no custom code. Tool page: "Where it is stored" card removed, Assets and quantities moved up. Deactivate pop-up now needs quantity, FO number and a Motivo (placeholder codes DS01–DS05, to replace with Nick's list); Save stays disabled until all three are filled.

### P0 · Admin (lite) (`personas/p0/`)

**Not in the RFP or the Embraer deck.** P0 comes from in-person conversations (Nick, 14 Dec 2026): a lite admin who creates and registers the Tents in GFF and manages them. Split in two pages (Nick, 14 Dec 2026, after the first master-detail version showed text overflow): an **overview** (`index.html`, Gestão de tendas) and a **details page** (`tent.html?tent=CODE`) (`p0-tents.js`, `p0-data.js`, `strings-p0.js`, `_gff-p0.scss`). P0 is not tent-scoped, so the shell shows "Todas as tendas" and no tent picker (`noTent: true` in `personas.js`). Permissions: P0 is separate from P1-P6; nothing here is shared with P1 (P1 still only assigns users to tents).

- **Overview:** full-width Data Grid 2 of all tents (Código, Nome, Localização, Site, Tipo, Monitores, Situação; Presetters is a hidden column), search plus Tipo, Site and Situação filters. Clicking a row opens its details page. **Nova tenda** opens a pop-up page and lands on the new tent's details.
- **Details page:** breadcrumb back to the overview, header with code, name, status/type/site and **Desativar / Reativar tenda**. Atlas tab container with 2 tabs:
  - *Dados da tenda* (main tab): Data view with Code (unique, read-only after creation), Name, Location, Site (drop-down of the REQ_FUN_91 list, stored as the 3-char code), Type (FOE or Ferramenta de corte), Presetters (only for Ferramenta de corte, TBD); everything except Code is editable. Below it, the **Monitores (P1)** section: Data Grid 2 of the assigned Monitors (with their other tents), **Remover** per row and an **Atribuir Monitor** pop-up with a Combo box (multi selection, same pattern as P1's tent combo box). An inactive tent is read-only until reactivated.
  - *Atividade* (secondary place for the audit trail): Data Grid 2 with date/time, user (name + badge), event, attribute, old value, new value. One line per changed attribute, as the Mendix **Audit Trail** module records it. Tracks create, attribute changes and deactivate/reactivate (not Monitor assignment, see below).
- **User ↔ Tent assignment, many-to-many (Nick, 16 Dec 2026):** a Monitor (P1) can be in many tents and a tent can have many Monitors. Two entry points edit the same association: the *Monitores (P1)* section on the tent details page (tent side) and the **Monitores (P1)** menu page `monitors.html` (user side: Data Grid 2 of P1 accounts with their tents, **Atribuir tendas** pop-up with a Combo box, multi selection; filter by tent). **These assignments are not written to the tent audit log**: the *Atividade* tab only lists changes to the Tent itself (create, attribute changes, deactivate/reactivate). Mendix: model the link as its own association/entity that the Audit Trail configuration does not track (track only `Tent` members), so no custom exclusion code is needed.
- **Demo P1 accounts:** no real P1 accounts exist without SSO/IGA, so the pool is **2 demo/test accounts** (`Monitor Demo 1` chapa 900001 `p1.demo1`, `Monitor Demo 2` chapa 900002 `p1.demo2`, tagged "Demo", fictional), seeded with sample tent assignments. In Mendix: create them once with an after-startup microflow as local accounts with the P1 module role (to be replaced by IGA/SSO users later). These are separate from the P1 persona's own sample user (Mariana Costa).
- **Prototype bar:** *Reiniciar dados* and *Falha: código duplicado* (makes the create pop-up fail the unique-Code check, so the failure state lives behind the bar; there is no hard validation).
- Mendix: `Tent` entity (Code unique via validation rule/index), association `Tent_Monitor` (reference set to the P1 user), `Tent.Active` boolean, Site from the REQ_FUN_91 list; audit = Audit Trail module with `Tent` and its members tracked, so no custom audit code.
- **Inferred / to confirm (PO):** sample tent F107/2 (inactive), locations, the P1 Monitor pool and the P0 sample user (Helena Duarte, fictional); presetters definition (TBD); what deactivation does downstream (assumed: tent stops appearing in tent pickers, data and history kept, reactivation allowed; the optional reason is shown in the audit line); whether a tent can have zero Monitors; whether P0 can also edit stock/users (assumed no); Type values vs master-data `tipo` (usinagem / prontaEntrega / kitSetor): the story names only FOE and Ferramenta de corte; how P1 Monitors reach IGA with the P1 role.

**P1 · Grupos de operação** (`personas/p1/groups.html`, `p1-groups.js`, 18 Dec 2026). Nick's story, CDU-L06 (operators in the loan group) + L07 (tools per operator). Tent pre-filled, group Drop-down (group must already exist; L05 registry not built), add operators by **chapa** (name shown by the system) or by **employee area**, "Incluir", Data Grid 2 list, "Salvar operadores"; then pick an operator, enter Embraer code or PN (description shown), "Incluir", "Salvar ferramentas". Open with Embraer (the story's TBDs), built as guesses: add by area includes every employee of the area not yet in the group; operators and tools can be removed (applied on Save); duplicates are blocked with an inline message; no tool quantity (RFP L07 has none); tool not found shows an inline message. Excel export (A04) not built. **21 Dec:** the group registry (CDU-L05) is on the same page: "Novo grupo" pop-up (tent read-only, sequential 9-digit code generated on save, description max 50), "Alterar grupo" and "Excluir grupo" (confirmation per A03). Inferred: deleting a group that still has operators is blocked; the new group is selected after saving. Group search/Excel export (A01/A04) not built. Added "Grupos de operação" to the P1 menu.

**P2 · Fornecedores** (`personas/p2/suppliers.html`, `p2-suppliers.js`, 22 Dec 2026). Nick's story, CDU-D21 (register supplier), own top-level menu item "Fornecedores" (P1 reaches it as P2), used later by resharpening requests (D19/D20). Data Grid 2 with search (code/description) and Status filter, "Novo fornecedor" pop-up (code numeric max 5, description max 100, Status 0 Ativo / 1 Inativo), **Alterar** and **Excluir** per row (confirmation "Deseja excluir o registro selecionado?" Sim/Não), Exportar toast. E01 shown under the code field, cursor stays. Open with Embraer: E01 text (RFP copy says "Código de Série Inválido", pasted from another case; built "Código do Fornecedor Inválido"); CNPJ, contact and e-mail are in Nick's sample form but not in the RFP (not built); RFP actor is Gestor, story gives it to P2; duplicate-code message; whether a supplier already used in a resharpening request can be deleted.

**P2 · Porta-ferramentas** (`personas/p2/holders.html`, `holder-reprint.html`, `p2-holders.js`, 22 Dec 2026). Nick's story, CDU-D04 (register tool holder) + D05 (reprint holder label), machining tents only (menu items under Ferramentas tagged `env: machining`; P1 reaches them as P2). **D04:** Data Grid 2 with search by barcode/Embraer code/description and a Status filter, "Novo porta-ferramenta" pop-up (tent read-only, Barcode max 6 numeric, Embraer code Drop-down, description shown by the system, Status 0 Ativo / 1 Inativo, Note max 255 only when Inativo), **Alterar** per row, Exportar toast like the other grids; **E01** "Código de Barras Inválido" under the field for a non-numeric barcode, cursor stays. "Saldo ativo" column is a light version of P09 (active holders per Embraer code). **D05:** tent read-only, barcode + Consultar, read-only Machine / WC / T-Code / PN / UnderSize / Length / DREAL / actual length, "Reimprimir etiqueta" opens the label preview and sends to the printer; E01 "Código de Barra Inválido". Prototype bar: "Consulta do porta-ferramenta" (with / without open request). Open with Embraer: the RFP precondition says A/L/M but flow A01 says only A/M (Nick chose to accept A, L and M on 22 Dec; confirm); where Machine, WC, UnderSize and the actual dimensions come from (mocked); which Embraer codes count as holders (built: any tool of the tent); no-open-request and duplicate-barcode texts (not in the RFP); label layout (reuses the RFP p.56 template with the holder barcode). Future scope: A04 write electronic tag with the Balluff head (+E02, the RFP notes the Balluff/GFF link is still to be checked), full P09 balance recalculation, REQ_FUN_40/41 are not in the repo RFP extracts.

**P2 · Ferramentas x PN fabricado** (`personas/p2/tools-by-pn.html`, 23 Dec 2026). Nick's story, CDU-D14, machining tents only. Own item in the Stock menu after Transfers (P1 reaches it as P2), plus a "Peças fabricadas" button on the tool page that opens it prefiltered to that tool. Search form (Search type Drop-down, default "PN Ferramenta") above a Data Grid 2 with the RN03 columns (part PN, operation, revision, WC, CR, Embraer code, tool PN, UnderSize, T-code, FCN, assembly length/diameter, user, update date; CR, T-code, FCN and user hidden by default via the column selector), Exportar/Imprimir toasts. Both RFP directions are built: **PN Ferramenta** (basic flow, Embraer code or tool PN, partial match) and **PN Fabricado** (A01: part PN plus optional Operação and Revisão). **Open with Embraer (the story's TBD):** the use case title/summary read part → tools, the basic flow searches by tool PN and A01 by part PN; confirm which is the main direction (only the default changes). Part PNs, operations, work centers and assembly dimensions are invented sample data. REQ_FUN_50 is not in the repo RFP extracts. **Data source (23 Dec):** the RFP does not say where D14's rows come from; its only precondition is that a tool request exists, and D13 (assembly) is the only flow that records part, operation, revision, work center and the tool's actual dimensions together, so we infer D14 reads the request/assembly history. Alternative: a separate part-to-tools planning list. The prototype rows are generated sample data (`P2.toolUsage`) **plus live records**: on "Nova solicitação" (machining tents) the OP/OM number runs a mock SAP routing lookup that fills Part PN, Operação (drop-down), Revisão and CT; **Retirar** (D08/D10) then saves a history record (tool, part, operation, revision, CT, CR, user, date) that D14 lists first. Inferred: the RFP does not say when the record is created. Assembled length/diameter, T-code and FCN stay blank until D13 (assembly, P3) is built. Prototype shortcut: a new machining request that carries a part can be checked out straight from "Solicitada" (the release step is not built). Part PNs and operations are invented. Confirm with Embraer.

**P2 · Prioridade de reposição** (CDU-D17, 23 Dec 2026). Nick's story, machining tents only, no separate screen. Built into the existing views: on Stock balance a **Replenishment priority** column (rank + High/Medium pill) and, with the "Below minimum" chip on, rows come in priority order; Export and Print are the existing buttons (A01/A02). The dashboard "Stock alerts" card lists below-minimum tools in the same order with the same column. P1 gets it through P2. FOE tents hide the column. **Open with Embraer (the story's TBD):** the RFP gives no priority rule (only "all tools below the Minimum Balance"; "check the possibility of inserting in the Dashboard"). **Assumption, to propose to the team:** rank by available balance ÷ minimum, lowest first (0 first); tie-break by larger shortfall (min − balance), then Embraer code; **High** below 50% of the minimum, **Medium** otherwise; tools already requested stay on the list in their normal place. Not used: usage rate and lead time (not in the data). The D17 extra columns (UnderSize, holder barcode, user, update date) are not all on the grid yet.

**P1 · Rotas** (`personas/p1/routes.html`, `p1-routes.js`, 17 Dec 2026). Nick's Jira story, CDU-L19 *Cadastrar Rotas* (common to FOE and Usinagem). Data Grid 2 with search (code, description, user, points), "Nova rota" pop-up with Route code (max 5, numeric), Supply points (Combo box, multi selection, required), optional Latitude/Longitude text, Description (max 100); **E01** shows under the code field when it is not numeric and the cursor stays there; **Alterar** and **Excluir** per row (delete asks "Deseja excluir o registro selecionado?", Sim/Não per A03). Open with Embraer (from the story): E01 text (RFP says "Código de Série Inválido", copy-paste from another use case, reworded) and whether the description is typed or generated: built as **system-suggested from code + points, editable** (RFP P03 says the system informs it). Inferred: box codes CX-A01..D06, sample routes, code read-only after save. Excel export (A04) not built. Added "Rotas" to the P1 menu.

**P0 · Motivos da troca** (`personas/p0/reasons.html`, `p0-reasons.js`, 17 Dec 2026). Nick's Jira story (screen "New reason"). It is CDU-U04 *Cadastrar Motivos da Troca* (the RFP has no "loan reason"; the reasons feed the P4 operator's Exchange tool flow, U01/U02). Data Grid 2 with search, "Novo motivo" and edit pop-ups; code (max 5, numeric) and description (max 100); **E01** shows when the code is not numeric; **no delete**: a reason is marked **Obsoleto** (status column, row action, checkbox in the edit pop-up) so it can't be picked any more but stays on existing exchanges. Machining only (FOE hiding is not simulated; P0 is not tent-scoped). Persona: the Jira header says "P1 - Monitor" and the persona map lists U04 as available to P1 in Usinagem, Nick first put it under P0 Admin, then asked for it in P1 Monitor as well (17 Dec): both menus open the same page (`personas/p1/reasons.html` reuses the P0 script) and edit the same list. Inferred: Obsolete flag (not in U04), "Trocas registradas" count (explains why delete is impossible), sample codes 01-06 (master-data still uses text codes like QUEBRA for the P4 flow), read-only code after save, the RFP's E01 text says "Código de Série Inválido" (copy-paste from another use case) so the message was reworded, and the delete/export flows of U04 (A03/A04) were dropped per the story.

### P1 · Monitor (`personas/p1/`)

P1 = everything in P2 (menu items open the P2 screens and keep the P1 sidebar) plus **Atribuição de tendas** (CDU-L12), which is now **P1's home page** (`index.html`; `users.html` redirects there; Nick, 10 Dec 2026: assigning users to tents is P1's main job). Three KPI tiles on top (users without a tent, users per tent). Nick's corrections (9 Dec 2026): users are registered **and approved in IGA with their role**, so GFF has no approval step. P1 only assigns users to tents inside P1's own permissions.

- **Sem tenda** tab: users synced from IGA that have no tent yet (count badge, also a tile on P1's home). **Todos os usuários** tab: search/filter by level and tent.
- Row opens "Atribuir tendas": IGA data read-only (chapa, name, login, level, creation date) and a **Combo box with multi selection** for tents (chips). Gestor (P1) is single-tent. Tents outside P1's permission scope stay as they are and are shown greyed.
- Source: RFP **CDU-L12** (p.147–148, actor Gestor) for the user attributes, search, edit and Excel export. Multi-tent, IGA-as-source-of-truth and the permission scope are Nick's direction; the RFP only has one "tenda padrão". **Inferred:** P1's permitted tents (F107/1, F055/1), the tent list, status Ativo/Inativo is **read-only** in GFF (grid column, filter, and shown in the pop-up): deactivation is presumed to happen in IGA, with the status shown in Mendix. **Pending team validation** (Nick, 9 Dec).
- Mendix: tab container → 2× Data Grid 2 on `User`; pop-up page with a data view; tents = reference-set association `User_Tent`, edited with the Combo box widget (Multi selection); permission scope = constraint on the Tent selectable objects (XPath on the P1's own tents).
- **Persona rule:** P1 acts as P2 and P3 (menu has P2's items plus Montagem/D13, not built yet); permissions flow downward only, so P2/P3 never get Usuários. Source: `reference/persona-use-cases.md`.
- **P1 loan limit (CDU-L21):** "Limite de empréstimo" tab on the tool page (P1 and P2, tools not kits; P3 has no tool page yet, so it will follow when one is built): tent, tool and description pre-filled, quantity allowed for loan per tent, Save. Open: the RFP title says "per operator" but the fields are per tent (to confirm). A dedicated L21 list screen with search/Exportar is future scope.
- **Future P1 scope (not built):** the Administração group was removed from the P1 menu. The deck's other P1 use cases (L05b/L06b loan groups, L07b tool assignment, L19 routes, U04 change reasons) will be added later; checked against Thais' persona HTML (`reference/persona-use-cases.md`): P1's own cases are L05, L06, L07, L12, L19, L21 and U04 (Usinagem only), which matches. Not all are in scope for the 6-week prototype.
- Open with Embraer: is Gestor = P1 Monitor? Is deactivation done in IGA (assumed, pending team validation) or GFF? Can a Gestor hold more than one tent?

### P2 · Operador de Tenda (`personas/p2/`)

Desktop SaaS dashboard (collapsible Deep Blue sidebar). Sources: deck P2 use cases, RFP CDU-D01/D02/D06/D15/D16/L04/L13/L14/L18/L20, whiteboard (dashboard cards, Estoque D15 columns, "ferramenta" drill-in).

| Screen | File | What it shows |
|---|---|---|
| Dashboard | `index.html` | KPI cards (Este mês, Shopfloor/Manut., Alertas, FOE), stock alerts, cabinet occupancy, daily movements, recent movements |
| Saldo em estoque | `stock.html` | D15/D16 grid: CEMB/PN, descrição, locais, saldo vs mín/máx, empr., manut., último empréstimo, flag |
| Ferramenta | `tool.html?cemb=` (`&tab=history&req=`) | Tab container: **Ativos e quantidades** (per-asset rows: status, current open request, data últ. mov.) and **Histórico de solicitações** (Data Grid 2: request, loan type, OP/OM, user chapa · nome · área, ativo for numbered tools, qty for quantity tools, checkout, return, E/D status, days late, return condition; filters: text, status, loan type, usage period, default last 90 days). The request number on an on-loan asset opens the history tab filtered to it. Plus min/max −/+ steppers, locations, shortcut to Transferências, request, deactivate/reactivate (L20) |
| Mapa da tenda | `map.html` | Tent → cabinet → shelf → slot seat map with stock per slot (inferred, not in the deck) |
| Entrada no estoque | `stock-entry.html` | D06/L06a tool or L04 kit entry, CEMB + SAP lookup, cabinet/shelf, live tool + shelf label preview |
| Locais de estoque | `locations.html` | D01 location tree, add/edit/delete, move items between shelves, shelf label (L18) |
| Etiquetas | `labels.html` | Tool, kit and location labels (L14/L18) |
| Transferências | `transfers.html` | L13: origin tent + type (Ferramenta/Kit), Data Grid 2 multi-select of available items, destination tent, required Observação, Transferir. Items arrive at the destination in SEM ESTOQUE; history grid = Tabela de Transferência |
| Movimentação de estoque | `movements.html` (`?cemb=`) | D18 / L09: Data Grid 2 log of entries and exits for the tent (~75 days of mock data plus this session's actions). Columns: date/time, Transação (ENTRADA / SAÍDA / INTERNA for moves between locations), origin (loan, return, entry, transfer, reorganisation), Código Embraer + description, PN, UnderSize (hidden by default), local + tipo do local, local destino, qty, user. Filters: code/PN/description, transaction, origin, period (default last 30 days). Export / Print. Linked from the dashboard (Recent movements, This month KPI) and the tool page (prefiltered) |

Data and in-memory state: `p2-data.js` (sessionStorage; prototype bar "Reiniciar dados"). Failure state "SAP não encontrado" is a prototype-bar control on the entry screen.

### P6 · FOE Tent kiosk (`personas/p6/`)

Shared touch kiosk in the FOE Tent (Logistics context) where P6 (Produção) checks work kits and tools out and back in. Sources: RFP CDU-L07 (loan request), L08 (loan list fields), L10 (kit items), L13 (transfer); whiteboard Batch 1.

| Screen | File | What it shows |
|---|---|---|
| Login | `index.html` | Badge scan (primary) or Embraer account (Azure AD) |
| Requests | `requests.html` | Open / Closed and Mine / Whole tent filters; search by OP / request no.; multi-select own open requests → **Return**, or colleagues' open requests → **Take over** (pull model: the incoming P6 claims, the outgoing P6 never pushes); empty state with a big **New request** |
| Request detail | `request.html?no=` | Request data, kit composition item by item (Nº ferramenta, Cód. Embraer, PN, descrição, qtd, classe, status), history |
| Return | `return.html?nos=` | RFID read or tap per item; unchecked items → confirmation → **FOE stop-work order**; ends with a prompt to sign out |
| Take over | `transfer.html?nos=` | Confirmation "colleague(s) → me" with optional note; no recipient picker |
| New request | `new-request.html` | Simplified L07: type, document, activity, loan period, RFID reads |

**Demo script:** open P6 → tap the badge area (signs in as Juliana) → select both requests → Return → tap the reader a few times → Finish → Log missing items (FOE). Reset data, sign in again → switch to Whole tent → select Marcos's request → Take over → confirm. For the empty state, pick **Patrícia Lima** in "Crachá de" on the login screen.

**Prototype controls (P6):** "Crachá de" + "Simular leitura" simulate the badge and RFID readers, "Reiniciar dados" restores the sample data, "Saída automática" turns on the 90-second idle sign-out. State is kept per browser tab (sessionStorage).

**Decisions made in the prototype (to confirm):**
- "Quantidade 1/4" on the whiteboard = items returned / items in the request.
- Returning with unchecked items marks them **F-Faltante** and opens a stop-work order. There's no "keep for later" option yet.
- New check-outs are blocked only when the user has an **overdue** loan or an **open FOE** (RFP L07: "bloqueio automático … ferramentas pendentes").
- A user can't hand requests to someone who is blocked.
- The whiteboard's typed **chapa** login was replaced by Azure AD for typed sign-in, since a badge number alone isn't authentication.

## Switching persona and language

- **Persona:** the hub (`index.html`), or the dashed **Protótipo** bar at the bottom-left of every prototype page. That bar is prototype chrome, not app UI. **Alt+P** focuses it, **Alt+H** hides it for a clean screen when presenting.
- **Language:** the **PT | EN** toggle in the app's top bar, or **Alt+L**. The choice is remembered across pages; `?lang=en` in the URL forces English. Dates and numbers follow the language (04/12/2026 vs 12/04/2026, 9,848 vs 9.848).

The language toggle is designed as a real feature, since GFF must run in Brazil and in Melbourne (REQ_FUN_91). In Mendix: app languages **Portuguese (Brazil)** (default) and **English (United States)**, with the user's `System.Language` switched from the top-bar selector. The string keys in `strings.js` are meant to become the app's translatable texts.

### Standing rule: every data table is a Mendix Data Grid 2

Any tabular list (stock, assets, alerts, shelf contents...) is built with `GFF_GRID.mount(host, cfg)` from `shared/js/gff-datagrid.js`, which renders the Data Grid 2 DOM exactly as in the Atlas page https://atlasdesignsystem.mendixcloud.com/p/datagrid-2 (`.widget-datagrid` > top bar, `header-filters`, `.widget-datagrid-grid` with head/body, footer with the "n of total" status). Do not hand-build `<table>` or custom grids. Columns map to Data Grid 2 columns (sortable, resizable, hideable via the column selector), search and drop-down filters map to Text/Drop-down filter widgets, `selectable: "multi"` stands in for row selection and `clickable` for the on-click action. Style tweaks go in `_gff-p2.scss` / `_data-grid-2.scss` using tokens. Not in the pasted reference HTML, so approximated: sort-direction icons, filter-type menu, column-selector menu.

### Min/max balance bar (P2) in Mendix

The stock balance bar (`U.meter` in `personas/p2/p2-ui.js`, styles `.p2-meter*` in `_gff-p2.scss`) is plain divs so it can be built with the Marketplace **HTML Element** widget plus Atlas SCSS, with no custom pluggable widget. Scale ceiling = Max × 1.25, so the Max tick is fixed at 80% in SCSS. Per row, Mendix supplies three values: class `p2-meter--{below|within|above}` (enum), fill `style="width:{BalancePct}%"` with BalancePct = min(100, Balance / (Max × 1.25) × 100), and min tick `style="left:{MinPct}%"` with MinPct = Min / (Max × 1.25) × 100. The full markup is in the code comment above `U.meter`.

## Building a new screen

1. Copy `personas/_template/screen.html` to `personas/pX/<flow>-<step>.html`.
2. Set `data-persona`, and `data-nav` to the menu item to highlight.
3. Build the content with Atlas widget markup (tables must be Data Grid 2, see the standing rule above) from `reference/component-gallery.html` / `atlas-widgets.md`, so each element maps to a Studio Pro widget.
4. Put every visible string in `strings.js` (or a flow file using `GFF_I18N.extend`) and reference it with `data-i18n="key"`.
5. Take field names, list columns, statuses and messages from the matching page in `reference/rfp-use-cases/` (e.g. U01 for the P4 request flow).
6. In `personas.js`, set `built: true` and the real `href` on the menu item, and add the flow to `flows` so it appears on the hub.

## Theme (SCSS)

`themesource/embraer_ui/web/` mirrors the module folder in a Mendix project. To use it in Mendix, copy that folder into the app's `themesource/<module>/web/`. Don't copy `themesource/atlas_core` or `theme/web/custom-variables.scss` from here; they're stubs so the module compiles outside Studio Pro.

To rebuild the CSS the prototypes use:

```bash
npm install
npm run build:css      # or: npm run watch:css
```

Token sources and the changes made to the starter are in `reference/embraer-brand-tokens.md`.

## Notes

- **Brand values are provisional.** They come from embraer.com. Update them from the internal design system screenshots when we get them.
- **Fonts:** Roboto and Roboto Mono load from Google Fonts. Offline, pages fall back to Helvetica/Arial.
- **Sample data is fictional** (names, badge numbers, codes). Formats follow the RFP and the current GFF screens.
- `vendor/atlas/` is Mendix's Atlas CSS (from the Atlas Design System site, Poppins font-face removed) so widgets render like a Mendix 11 app. It's there for prototyping only.
- Sources: RFP GFF Rev B.1 (PT and EN), onsite whiteboards Batches 1–3 (3 Dec 2026), Embraer deck Personas_e_Locais_GFF 2 (Dec 2026), GFF Personas.html.

### P1 access requests: Reject (14 Dec 2026)
Until the integration with Embraer's AD is ready, P1 manages access requests in GFF. Each row of the "Solicitações de acesso" list has **Atribuir** (assign tents) and **Recusar** (confirmation dialog, then the request leaves the queue; modelled on RFP CDU-L12 A03 "Excluir"). This partly reverses the earlier assumption that users arrive from IGA already approved; the approve/reject step now lives in GFF for the interim. Assumptions: reject needs no reason text, and a rejected request is simply removed (no "rejected" status or history).

### P1 governance: all users, pull into my tents (15 Dec 2026)
Real scenario (Nick): P2–P6 users report to different tents over time, and a tent can have several P1s. Instead of users requesting access to tents, each P1 sees **all users** on "Todos os usuários" and pulls them into their own tents. Assignments to other P1s' tents are shown (grey chips, "Outras tendas") but never changed.
- Columns: **Minhas tendas** (this P1's tents, editable) and **Outras tendas** (read-only, tooltip names the other Monitor). Filters: vínculo with the current tent (in / not in), tent (all tents), level, status.
- **One primary action per row:** **Atribuir** for anyone not in the current tent (opens the dialog with the shell's current tent already added, still unsaved), **Alterar** for anyone already in it. Inactive users outside the current tent get no action ("Inativo no IGA"). The combo box only lists this P1's tents, and saving never touches the other tents.
- Assumptions to confirm: a P1 may add any user to their tents without that user's request or another P1's approval; removing a user from "my" tent is allowed in the combo box; a Gestor-level user stays single-tent; the P1's tents are F107/1 and L210/1 (sample other-P1 tents F055/1, K330/1). Mendix: Data Grid 2 on `User` with `User_Tent` reference set; "Other tents" = same association filtered by XPath to tents not in the P1's own tent set; the add button is a microflow that adds one Tent to the association.

### P1 update (15 Dec 2026, later): no IGA wording, system-wide All users
- The prototype UI no longer mentions IGA or the AD integration; how accounts are registered/approved is still being discussed with Embraer. CLAUDE.md records this. Earlier README notes about IGA in this section are history and may be inaccurate.
- **Todos os usuários** = every user with a GFF account that already has at least one tent (users with no tent live only in "Solicitações de acesso"). It is the **one list that ignores the tent switcher**; the switcher only decides which tent the **Atribuir** button pulls the user into.
- Read-only vs editable is explicit: identity, level and status are read-only; "Outras tendas (somente leitura)" are other Monitors' tents (grey, locked block in the dialog, untouched on save); only the combo box with this P1's tents is editable.
