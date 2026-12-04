# CDU-U01 — Solicitar Ferramentas de Corte
**EN:** Request Cutting Tools  
**Módulo / Module:** Usinagem / Machining  
**RFP pages:** 32–38 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.32](img/p032-a2b274ea12.png)  
*p.32*
![p.37](img/p037-4e575acff4.png)  
*p.37*
![p.37](img/p037-01aab9e2cf.png)  
*p.37*

## Português (original)

```text
<!-- p.32 -->
Figure 3: Esquematização de Módulo Usinagem

        •  CDU-U01 - Solicitar Ferramentas de Corte
  Nome do CDU: U01                           Solicitar Ferramentas de Corte
CDU Geral
Ator:                      Operador da Usinagem
Resumo:                      Este Caso de Uso descreve os passos necessários para um Operador
                                    Solicitar uma Ferramenta de Corte para a Fabricação.
Pré-Condições:             Operador deve efetuar o login no sistema.
                            Permissão de Acesso
                                       Existir uma Tenda Padrão para o Operador
Pós-Condições:
Fluxo Básico:                  [P01] O Sistema exibe a tela de Incluir Nova Solicitação
Solicitar Ferramenta            [P02] O Sistema informa a Tenda do Operador pré-cadastrado.
                                [P03] O Operador entra com o Centro de Trabalho (CT) pré-cadastrado.
                                [P04] O Sistema informa o Centro de Custo (CR) pré-cadastrado.
                           (O Sistema informa somente os Centros de Custo do Centro de Trabalho
                              selecionado pelo Operador)
                                [P05] O Operador entra com a Prioridade da Solicitação.
                                [P06] O Operador entra com a Data e Hora da Necessidade.
                                [P07] O Operador entra com a Máquina pré-cadastrado que receberá a
                                   solicitação.
                           (O Sistema informa somente as Máquinas do Centro de Trabalho
                              selecionado pelo Operador)
                                [P08] O Operador entra com o Número da Confirmação.
                                [P09] O Sistema informa a OP.
                                [P10] O Sistema informa o PN da Peça.
                                [P11] O Sistema informa o Código de Operação.
                                [P12] O Sistema informa a Revisão da Lista de Ferramentas.
                                [P13] O Operador entra com o Tipo de Solicitação.

<!-- p.33 -->
[P14] O Sistema valida os dados de ferramenta vindos do BDM com os
                          dados de ferramenta do GFF.
                                [P15] O Sistema exibe os registros de ferramenta de corte.
                                [P16] O Operador entra com a Quantidade de Ferramentas na Solicitação.
                                [P17] O Operador pressiona o botão “Salvar” a Solicitação.
                                [P18] O Sistema valida os dados [E01], [E02]
                                [P19] O Sistema Gera o número da Solicitação.
                                [P20] O Sistema salva as informações na base de dados com o L-Status
                               Liberado.
                                [P21] O Caso de uso se encerra.
Fluxo Alternativo [A01]:      [P01] O sistema deve preencher e selecionar o código da tenda na caixa de
No passo [P02] do Fluxo       listagem quando somente houver uma opção
Básico o Sistema informa a
TENDA do Operador

Fluxo Alternativo [A02]:      [P01] O sistema deve preencher e selecionar o centro de trabalho na caixa
No passo [P03] do Fluxo      de listagem quando somente houver uma opção.
Básico o Sistema informa o
Centro de Trabalho

Fluxo Alternativo [A03]:      [P01] Ao Selecionar o Centro de trabalho no Fluxo Alternativo [A02], o
No passo [P04] do Fluxo       Sistema deve preencher um label mostrando o centro de custo.
Básico o Sistema informa o
Centro de Custo

Fluxo Alternativo [A04]:      [P01] exibir em uma Caixa de Listagem as Prioridades abaixo.
No passo [P05] do Fluxo           •  NORMAL
básico o Operador entra com      •  URGENTE
a Prioridade da Solicitação:     [P02] O Sistema deve preencher e selecionar o valor da prioridade
                       “NORMAL” na caixa de Listagem.
Fluxo Alternativo [A05]:      [P01] O Sistema informa a OP, PN da Peça, Operação e Revisão.
No passo [P08] do Fluxo
básico o Operador entra com
o Número da Confirmação
Fluxo Alternativo [A06]:      [P01] O Sistema exibe uma lista de Ferramentas CNC/Avulsas
No passo [P13] do Fluxo        [P02] Caso não exista a lista de ferramentas
Básico o Operador entra com   [P03] O Sistema busca a lista de ferramentas pelo PN, Operação e Revisão
o Tipo de Solicitação         da Peça da última Solicitação.

Fluxo Alternativo [A07]:      [P01] O Sistema valida se as ferramentas vindas do BDM estão iguais aos
No Passo [P14] do Fluxo      do GFF para CT’s com o campo Validação do Código T Ativada na tela
Básico O Sistema valida os     configurações de CT.

<!-- p.34 -->
dados de ferramenta vindos    [P02] O Sistema exibe e marca a diferença entre as ferramentas do BDM e
do BDM com os dados de      GFF, caso existir.
ferramenta do GFF             [P03] O Sistema impede a solicitação, caso exista a diferença.
Fluxo Alternativo [A08]:      [P01] - O Sistema exibe a Mensagem com o Número da Solicitação
No Passo [P17] do Fluxo        [P02] - O Sistema salva as informações de Solicitação na base de Dados
Básico o Operador Salva a
Solicitação

Fluxo Alternativo [A09]:      [P01] O Operador entra com Código Embraer e PN
No passo [P01] do Fluxo        [P02] O Operador Descrição da Ferramenta
Básico o Operador aciona o    [P03] O Operador entra com Lista de UnderSize
Botão “Incluir” Ferramenta      [P04] O Operador entra com Observação
                                [P05] O Operador entra o Código Embraer ou PN
                                [P06] O Sistema informa a Descrição da Ferramenta
                                [P07] O Operador aciona o Botão “Incluir” Ferramenta na Lista
                            Obs. Verificar se é possível padronizar o PN da Ferramenta T
                                [P08] O Sistema valida os dados.
                                [P09] O Sistema exibe a ferramenta na Lista.
                                [P10] O Caso de uso se encerra.
Fluxo Alternativo [A10]:      [P01] O Operador seleciona uma ferramenta na lista
No passo [P01] do Fluxo        [P02] O Operador aciona o Botão “Excluir”
Básico o Operador aciona o    [P03] O Sistema remove a ferramenta da lista
Botão “Excluir” Ferramenta     [P04] O Caso de uso se encerra.
Exceções [E01]:                [P01] O Sistema exibe a Mensagem “Data e Hora não deve ser menor que a
No Passo [P06] do Fluxo       data atual do sistema”
Básico O Campo Data e Hora   [P02] O cursor continua no campo.
não deve ser menor que a
data atual do sistema.
Exceções [E02]:                [P01] O Operador entra com o Número da Confirmação.
No Passo [P08] do Fluxo        [P02] O Sistema exibe a Mensagem “Número da Confirmação Inválido”.
Básico o Operador Informou    [P03] O cursor continua no campo.
um Número da Confirmação
inválido
Exceções [E02]:                [P01] O Sistema identifica que existe a mesma solicitação atendida.
No Passo [P17] do Fluxo        [P02] O Sistema exibe a mensagem “Solicitação já existe! Deseja continuar?
Básico o Operador aciona o
Botão “Salvar”
Regras de Negócio [RN01]:   Atributos a serem      Obrigatório?   Limite  Observação
No Fluxo Básico [P01], Incluir   incluídos
Nova Solicitação             Tenda                Sim                         Lista de Tendas
                            Centro de Trabalho     Sim                         Lista de Centro de
                                     (CT)                                        Trabalho

<!-- p.35 -->
Centro de Custo (CR)    Sim                         Lista de Centro de
                                             Custo
Prioridade             Sim                         Lista de Prioridades:
                                                     •  NORMAL
                                                     •  URGENTE
Data e hora da         Sim                   Data e Hora Atual do
Necessidade                                   Sistema
Andon              Não               Campo texto
Maquina              Sim                         Lista de Máquinas
Número da           Não                   Opcional
    Confirmação
Número da OP        Não                 Somente Informativo
PN da Peça          Não          40     Somente Informativo
Código de Operação    Não                 Somente Informativo
Revisão da Lista de     Não          2      Somente Informativo
Ferramentas
Quantidade de         Sim           2
Ferramentas
Status da Solicitação    Sim                     L – Liberado
Código Embraer da     Sim                         Lista de Código
Ferramenta                                  Embraer
                                                Pré-cadastrada
                                                 (Preencher conforme o
                                                 centro de trabalho e o
                                                    tipo de solicitação)
PN da Embraer da      Não                        Lista de PN´s Embraer
Ferramenta                                      Pré-cadastrada
                                                 (Preencher conforme o
                                                 centro de trabalho e o
                                                    tipo de solicitação)
Status da Ferramenta    Sim                     L-Liberado
UnderSize                                               Lista de UnderSize
Comprimento (CM)                           Numérico
Observação                                    Texto
Código T
Nome do Usuário       Sim           40      Login do usuário
Data de Criação        Sim                   Data de Criação do
                                                      Registro
Data de Atualização     Sim                   Data de Atualização do
                                                  Registro

<!-- p.36 -->
Regras de Negócio [RN02]:   Atributos a serem      Obrigatório?   Limite  Observação
No Fluxo Básico [P01], Alterar  exibidos
Status da Ferramenta           Status da Ferramenta    Sim                    R-Reaproveitado (Link
                                                           Na Linha da
                                                                             Ferramenta)
Regras de Negócio [RN03]:   Atributos a serem      Observação
No Fluxo Alternativo [A05], o   exibidos na Lista
Operador entra com o Tipo    Código Embraer
de Solicitação            PN da Ferramenta        •  Opção de Visualizar o Arquivo de Desenho
                                                  da Ferramenta
                                                       •  Chamar a Tela do GRF 119(Logística)
                              Descrição da
                                Ferramenta
                            Diâmetro (UnderSize)
                       FCN – Padrão de       Opção de Visualizar o Arquivo de Desenho do
                       Montagem              FCN
                         Comprimento de
                          Montagem
                             Saldo do em Estoque
                          na Tenda
                             Saldo no SAP
                               Status da Ferramenta
                           Observação
Regras de Negócio [RN04]:   Atributos a serem      Observação
No Fluxo Alternativo [A07], o   exibidos na Lista
Sistema exibe a diferença      Código T
entre as ferramentas do BDM  PN da Ferramenta
e GFF                       Diâmetro (UnderSize)
                       FCN – Padrão de
                       Montagem
                         Comprimento de
                          Montagem

<!-- p.37 -->
Figure 4: Nova Requisição

Figure 5: Relatório de Requisição de Ferramentas

<!-- p.38 -->
MELHORIAS: Na tela de Solicitação de Ferramentas o Número da Confirmação deve ser atribuído
pelo Gestor e os demais campos como: OP, PN, Operação e Revisão devem ser preenchidas.

    •  CDU-U02 - Trocar Ferramenta
 Nome do CDU: U02                            Trocar Ferramenta
 CDU Geral
 Ator:                   Operador da Usinagem
 Resumo:                  Este Caso de Uso descreve os passos necessários para um operador trocar uma
                          Ferramenta de Corte para a fabricação da Peça.
 Pré-Condições:              Existir uma Solicitação Atendida
 Pós-Condições:
 Fluxo Básico:              [P01] O Sistema exibe a tela para a Troca de Ferramenta
 Trocar Ferramenta         [P02] O Sistema informa a Tenda do Operador pré-cadastrado
                             [P03] O Operador entra com a Data e Hora da Necessidade.
                             [P04] O Operador entra com o a Opção de Código ANDON.
                             [P05] O Operador entra com o motivo da troca.
                             [P06] O Operador entra com o Tipo de Solicitação.
                             [P07] O Sistema exibe os registros na lista
                             [P08] O Sistema informa a Máquina (Pré-cadastrado) da Solicitação da Ferramenta
                    como Padrão
                        (O Operador tem a opção de escolher uma outra máquina onde a ferramenta vai ser
                               substituída).
                             [P09] O Operador entra com Status da Operação (Produção parada ou não?).
                             [P10] O Operador Executa a Troca da Ferramenta.
                             [P11] O Sistema validas os dados.
                             [P12] O Sistema salva as informações na base de dados.
                             [P13] O Caso de uso se encerra.
 Fluxo Alternativo         [P01] O sistema deve preencher e selecionar o código da tenda na caixa de listagem
 [A01]:                 quando somente houver uma opção
 No passo [P01] do Fluxo
 Básico o Sistema
 informa a Tenda do
 Operador
 Fluxo Alternativo         [P01] O Operador entra com o Tipo de Solicitação “Kit Montado”
 [A02]:                     [P02] O Sistema exibe o campo Código de barra da Ferramenta de Corte
 No passo [P06] do Fluxo   [P03] O Operador entra com o Código de Barra da Ferramenta de Corte [E01].
 Básico o Operador entra   [P04] O Sistema exibe os registros da solicitação.
 com o Tipo de
 Solicitação “Kit
 Montado”
 Fluxo Alternativo         [P01] O Operador entra com o Tipo de Solicitação “Kit Não Montado”
 [A03]:                     [P02] O Sistema exibe o campo Número da Solicitação.
 No passo [P06] do Fluxo   [P03] O Operador entra com o Número da Solicitação/Data/Chapa/CT/PN da Peça
 Básico o Operador entra   [E02].
 com o Tipo de             [P04] O Sistema informa a lista de Ferramentas de Corte.
 Solicitação “Kit Não        [P05] O Operador escolhe a (s) ferramenta (s) de corte que deseja trocar.
 Montado”                 [P06] O Sistema exibe os registros da solicitação.
```

## English (translation)

```text
<!-- p.32 -->
Figure 3: Diagram of the Machining Module

        •  CDU-U01 - Request Cu tti ng Tools
    Use Case (CDU) Name: U01                        Request Cutting Tools
General CDU
Actor:                        Machining Operator
Summary:                        This Use Case describes the steps required for an Operator to Request a
                           Cutting Tool for Manufacturing.

Preconditions:                      Operator must log in to the system.
                               Access Permission
                          A Default Tool Crib exists for the Operator
Postconditions:
Basic Flow:                      [P01] The System displays the Add New Request screen
Request Tool                     [P02] The System displays the Operator's pre-registered Tool Crib.
                                 [P03] The Operator enters the pre-registered Work Center (WC). [P04] The
                             System displays the pre-registered Cost Center (CR).

                               (The System shows only the Cost Centers of the Work Center selected by the
                                Operator)

                                 [P05] The Operator enters the Request Priority.
                                 [P06] The Operator enters the Need Date and Time.
                                 [P07] The Operator enters the pre-registered Machine that will receive the
                                  request.

                               (The System shows only the Machines of the Work Center selected by the
                                Operator)

                                 [P08] The Operator enters the Confirmation Number.
                                 [P09] The System displays the Production Order (OP).
                                   [P10] The System displays the Part PN.
                                 [P11] The System displays the Operati on Code.
                                 [P12] The System displays the Tool List Revision.
                                 [P13] The Operator enters the Request Type.

<!-- p.33 -->
[P14] The System validates the tool data coming from BDM against the GFF tool
                                  data.

                                 [P15] The System displays the cutting tool records.
                                 [P16] The Operator enters the Quantity of Tools in the Request. [P17] The
                               Operator presses the "Save" buon for the Request.

                                 [P18] The System validates the data [E01], [E02]
                                 [P19] The System Generates the Request number.
                                 [P20] The System saves the information to the database with L-Status Released.

                                 [P21] The Use case ends.
Alternative Flow [A01]:          [P01] The system must fill in and select the tool crib code in the list box when
                                there is only one optionIn step [P02] of the Basic Flow,
the   System    displays   the
Operator's TOOL CRIB

Alternative Flow [A02]:          [P01] The system must fill in and select the work center in the list box when there
                                             is only one option.In step [P03] of the Basic Flow,
the System displays the Work
Center

Alternative Flow [A03]:          [P01] When the Work Center is selected in Alternative Flow [A02], the System
                            must fill in a label showing the cost center.In step [P04] of the Basic Flow,
the System  displays the Cost
Center

Alternative Flow [A04]:          [P01] Display the Priori ties below in a List Box.
In step [P05] of the Basic Flow,      •  NORMAL
the   Operator   enters   the                                  •  URGENT
Request Priority:
                                 [P02] The System must fill in and select the priority value "NORMAL" in the List
                                Box.

Alternative Flow [A05]:          [P01] The System displays the OP, Part PN, Operati on and Revision.
In step [P08] of the Basic Flow,
the   Operator   enters   the
Confirmation        Number
Alternative Flow [A06]:
                                 [P01] The System displays a list of CNC/Loose Tools
In step [P13] of the Basic Flow,         [P02] If the tool list does not exist
the   Operator   enters   the                                 [P03] The System retrieves the tool list by Part PN, Operation and Revision from
Request Type                               the last Request.

Alternative Flow [A07]:          [P01] The System validates whether the tools coming from BDM match those in
                                 GFF, for WCs with the T-Code Validation field Enabled on the WC settings screen.In Step [P14] of the Basic Flow,
the System validates the

<!-- p.34 -->
tool data coming from BDM   [P02] The System displays and highlights the difference between the BDM and
against the GFF tool data        GFF tools, if any.

                                 [P03] The System blocks the request if there is a difference.
Alternative Flow [A08]:          [P01] - The System displays the Message with the Request Number
In Step [P17] of the Basic Flow,   [P02] - The System saves the Request information to the Database
the Operator Saves the Request

Alternative Flow [A09]:          [P01] The Operator enters the Embraer Code and PN
In step [P01] of the Basic Flow,   [P02] The Operator enters the Tool Description
the Operator clicks the "Add"                                 [P03] The Operator enters the UnderSize List
Tool Buon
                                      [P04] The Operator enters a Note
                                 [P05] The Operator enters the Embraer Code or PN
                                 [P06] The System displays the Tool Description
                                 [P07] The Operator clicks the "Add" Tool to List Buon
                               Note: Check whether it is possible to standardize the T Tool PN
                                 [P08] The System validates the data.
                                  [P09] The System displays the tool in the List.
                                 [P10] The Use case ends.
Alternative Flow [A10]:          [P01] The Operator selects a tool in the list
In step [P01] of the Basic Flow,   [P02] The Operator clicks the "Delete" Buon
the   Operator    clicks   the                                 [P03] The System removes the tool from the list
"Delete"      Tool     Buon
                                 [P04] The Use case ends.Exceptions [E01]:
                                 [P01] The System displays the Message "Date and Time must not be earlier than
                               the current system date"In Step [P06] of the Basic Flow,
the Date and Time Field must                                 [P02] The cursor remains in the field.
not be earlier than the current
system date. Exceptions [E02]:

                                 [P01] The Operator enters the Confirmation Number.
In Step [P08] of the Basic Flow,   [P02] The System displays the Message "Invalid Confirmation Number". [P03] The
the Operator entered an invalid   cursor remains in the field.
Confirmation Number

Exceptions [E02]:                [P01] The System identifies that the same request has already been fulfilled.
In Step [P17] of the Basic Flow,   [P02] The System displays the message "Request already exists! Do you want to continue?
the Operator clicks the "Save"
Buon

Business Rules [RN01]:          Aributes to be          Required?        Limit    Note
In Basic Flow [P01], Add New  added
Request                                 Tool Crib                  Yes                        Tool Crib List Work
                                                                                 Center List                          Work Center              Yes
                                (WC)

<!-- p.35 -->
Cost Center (CR)           Yes                       Cost Center List

Priority                   Yes                           Priority List:
                                     NORMAL•        URGENT
                                                    Current System Date and                                                     •
                                             Time
Need Date and            Yes
Time
Andon               No                         Text field
Machine                  Yes                    Machine List Optional
Confirmation          No
    Number
OP Number           No                         Display Only
Part PN              No           40       Display Only
Operation Code        No                         Display Only
Tool List              No           2         Display Only
Revision
Quantity of                Yes           2
Revision
Request Status            Yes                        L – Released
Embraer Code of the       Yes                         Pre-registered  Embraer
                                            Code      List      (FilledTool
                                                    according  to  the work
                                                     center and request type)
                                                        Pre-registered  Embraer
                                       PN List (Filled according
                                                      to the work center and
                                                    request type) L-Released
Embraer PN of the       No
Tool

Tool Status                Yes
UnderSize                                        UnderSize List Numeric
Length (CM)
Note                                                  Text
T-Code
User Name                Yes           40      User login Creation Date
                                                       of theCreation Date             Yes
                                                     Record
Update Date              Yes                     Record Update Date

<!-- p.36 -->
Business Rules [RN02]:          Aributes to be          Required?        Limit    Note
In Basic Flow [P01], Change Tool  displayed
Status                                 Tool Status                Yes                     R-Reused (Link on the
                                                                                        Tool Row)

Business Rules [RN03]:          Aributes to be          Note
In Alternati ve Flow [A05], the  displayed in the List
Operator  enters  the  Request                            Embraer Code
Type
                                 Tool PN                  •  Option to View the Tool Drawing File

                                                       •  Open GRF 119 Screen (Logistics)
                                Description of the
                                      Tool
                              Diameter (UnderSize)
                          FCN – Standard         Option to View the Drawing File of the
                             Assembly               FCN
                               Length of
                                 Assembly
                                Stock Balance
                                   at the Tool Crib
                           SAP Balance
                                 Tool Status
                            Note
Business Rules [RN04]:          Aributes to be          Note
In Alternative Flow [A07], the  displayed in the List
System displays the difference                              T-Code
between  the BDM and GFF
                                 Tool PNtools
                              Diameter (UnderSize)
                          FCN – Standard
                             Assembly
                               Length of
                                 Assembly

<!-- p.37 -->
Figure 4: New Requisiࢡon

    Figure 5: Tool Requisiࢡon Report

<!-- p.38 -->
IMPROVEMENTS: On the Tool Request screen, the Confirmation Number must be assigned by the
Manager and the other fields such as OP, PN, Operation and Revision must be filled in.

   •  CDU-U02 - Change Tool
 Use Case (CDU) Name: U02                     Change Tool

 General CDU
 Actor:                    Machining Operator
 Summary:                    This Use Case describes the steps required for an operator to change a Cutting Tool for Part
                             manufacturing.

 Preconditions:           A Fulfilled Request exists
 Postconditions:
 Basic Flow:                       [P01] The System displays the Tool Change screen
 Change Tool                 [P02] The System displays the Operator's pre-registered Tool Crib
                                    [P03] The Operator enters the Need Date and Time.
                                    [P04] The Operator enters the ANDON Code Option.
                              [P05] The Operator enters the reason for the change.
                                   [P06] The Operator enters the Request Type.
                              [P07] The System displays the records in the list
                              [P08] The System displays the (Pre-registered) Machine from the Tool Request as the Default

                            (The Operator can choose another machine where the tool will be replaced).

                              [P09] The Operator enters the Operation Status (Production stopped or not?).
                                  [P10] The Operator Performs the Tool Change.
                              [P11] The System validates the data.
                                [P12] The System saves the information to the database.
                              [P13] The Use case ends.
 Alternative Flow             [P01] The system must fill in and select the tool crib code in the list box when there is only one
                        option [A01]:
  In step [P01] of the
 Basic Flow, the System
  displays the Tool Crib of the
 Operator
 Alternative Flow             [P01] The Operator enters the Request Type "Assembled Kit"
 [A02]:                      [P02] The System displays the Cutting Tool barcode field
  In step [P06] of the          [P03] The Operator enters the Cutting Tool Barcode [E01].
  Basic Flow, the Operator enters [P04] The System displays the request records.
 the Request
 Type "Assembled
  Kit"
 Alternative Flow             [P01] The Operator enters the Request Type "Unassembled Kit"
 [A03]:                          [P02] The System displays the Request Number field.
  In step [P06] of the          [P03] The Operator enters the Request Number/Date/Badge/WC/Part PN [E02].
  Basic Flow, the Operator enters
 the Request                       [P04] The System displays the list of Cutting Tools.
 Type "Unassembled          [P05] The Operator chooses the cutting tool(s) to change.
  Kit"                         [P06] The System displays the request records.
```
