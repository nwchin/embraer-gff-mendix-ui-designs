# CDU-D10 — Retirar Ferramenta Montada na Tenda
**EN:** Check Out Assembled Tool at the Tool Crib  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 68–70 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.68](img/p066-1a9bb2b104.png)  
*p.68*
![p.69](img/p069-194346aaaa.png)  
*p.69*

## Português (original)

```text
<!-- p.68 -->
Figure 19: Saída de Ferramenta não numerada da Tenda

   •  CDU-D10 - Retirar Ferramenta Montada na Tenda
Nome do CDU:D10    Retirar Ferramenta Montada na Tenda
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Retirar a Ferramenta
                      Montada na Tenda.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                                   Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Retirada de Ferramenta Montada
Retirar Ferramenta          [P02] O Sistema informa a Tenda do Operador
                            [P03] O Gestor entra o Código de Barra da Ferramenta.
                            [P04] O Sistema informa o Código Embraer da Ferramenta.
                            [P05] O Sistema informa o PN da Ferramenta
                            [P06] O Sistema informa o UnderSize.
                            [P07] O Gestor aciona o Botão “Salvar”.
                            [P08] O Sistema valida os dados
                            [P09] O Sistema o status na base de solicitação de ferramentas (CDU01)
                            [P10] O Caso de uso se encerra.
Fluxo Alternativo[A01]:    [P01] O Sistema exibe somente a ferramentas da Solicitação com Status “M-
No Passo [P03] do Fluxo   Montado”
básico, O Gestor entra o    [P02] O Sistema informa os campos [P03],[P04],[P05],[P06]

<!-- p.69 -->
Código de Barra da
Ferramenta
Fluxo Alternativo[A02]:    [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo    [P02] O Sistema atualiza o status da Solicitação para “A-Atendido”
básico, o Gestor aciona     Obs.: Só atualiza o status para atendido se todas as ferramentas da Solicitação forem
botão “Salvar”                retiradas.
                            [P03] O Sistema atualiza o status de cada Ferramenta escolhida para “E-Entregue”
                             Obs.: Salvar data por Status
                            [P05] O Caso de uso se encerra.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                  exibidos
No passo [P07] do Fluxo    Tenda                    Sim                         Lista de Tenda
básico, O Gestor aciona o   Código de Barra da         Sim          9      Número
Botão “Salvar”             Ferramenta
                        Código Embraer           Sim                 Somente Informativo
                   PN da Ferramenta          Sim                 Somente Informativo
                         UnderSize                Sim                 Somente Informativo
                          Usuário                  Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro

                           Figure 20: Movimentação de Ferramentas - Tenda x Área

<!-- p.70 -->
•  CDU-D11 - Devolver Ferramenta Montada na Tenda
Nome do CDU:D11     Devolver Ferramenta Montada na Tenda
CDU Geral
Ator:                       Gestor
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor Devolver a
                           Ferramenta Montada na Tenda.
Pré-Condições:        O Gestor deve efetuar o login no sistema.
                           Permissão de Acesso
                                     Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de Retirada de Ferramenta Montada da Tenda
Devolver Ferramenta         [P02] O Sistema informa a Tenda do Operador
                              [P03] O Gestor entra o Número da Solicitação da ferramenta
                              [P04] O Sistema exibe a lista de ferramentas da solicitação
                              [P05] O Gestor escolhe a ferramenta a ser retirada.
                           Obs: perguntar se tem condições de uso ou não na devolução, pois após a
                           devolução evitar dar baixa do material danificado para os itens que retornam por
                         empréstimo avulso (itens de consumo)

                              [P06] O Gestor entra com a Observação da Ferramenta (Opcional)
                              [P07] O Gestor aciona o Botão “Salvar”.
                              [P08] O Sistema valida os dados
                              [P09] O Sistema o status na base de solicitação de ferramentas (CDU01)
                              [P10] O Caso de uso se encerra.
Fluxo Alternativo[A01]:     [P01] O Sistema exibe somente a lista de ferramentas da Solicitação com Status “E-
No Passo [P04] do Fluxo      Entregue” ou “T-Troca”
básico, o Sistema exibe a
lista de ferramentas da
solicitação
Fluxo Alternativo[A02]:     [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo      [P02] O Sistema atualiza o status da Solicitação para “F-Finalizado”
básico, o Gestor aciona       Obs.: Só atualiza para o status finalizado se todas as ferramentas da Solicitação
botão “Salvar”              forem devolvidas.
                              [P03] O Sistema atualiza o status de cada Ferramenta escolhida para “D-Devolvido”
                              Obs.: Salvar data por Status

                              [P05] O Caso de uso se encerra.
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN01]:                    exibidos
No passo [P07] do Fluxo     Tenda                  Sim                         Lista de Tenda
básico, O Gestor aciona o    Número da Solicitação     Sim          9      Número
Botão “Salvar”              Quantidade              Sim          5      Número
                         Código Embraer          Sim                 Somente Informativo
                    PN da Ferramenta        Sim                 Somente Informativo
                           UnderSize               Sim                 Somente Informativo
                          Observação da           Sim               Campo texto
                           Ferramenta
```

## English (translation)

```text
<!-- p.68 -->
Figure 19: Issue of non-numbered Tool from the Tool Crib

  •  CDU-D10 - Check Out Assembled Tool at the Tool Crib
Use Case (CDU) Name: D10 Check Out Assembled Tool at the Tool Crib

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Check Out an Assembled Tool at
                            the Tool Crib.

Preconditions:             The Manager must log in to the system.
                            Access Permission
                      A Tool Request exists
Postconditions:
Basic Flow:                   [P01] The System displays the Assembled Tool Checkout screen
Check Out Tool               [P02] The System displays the Operator's Tool Crib
                                     [P03] The Manager enters the Tool Barcode.
                                    [P04] The System displays the Tool's Embraer Code.
                             [P05] The System displays the Tool PN
                             [P06] The System displays the UnderSize.
                             [P07] The Manager clicks the "Save" Buon.
                             [P08] The System validates the data
                             [P09] The System [updates] the status in the tool request database (CDU01)
                             [P10] The Use case ends.
Alternative Flow [A01]:       [P01] The System displays only the tools from the Request with Status "M- Assembled"
In Step [P03] of the Basic
Flow, the Manager enters the       [P02] The System fills in fields [P03],[P04],[P05],[P06]

<!-- p.69 -->
Tool Barcode

Alternative Flow [A02]:       [P01] The Operator clicks the "Save" Buon
In Step [P01] of the Basic   [P02] The System updates the Request status to "A-Fulfilled"
Flow,  the Manager  clicks                            Note: The status is only updated to fulfilled if all tools in the Request are checked out.
the "Save" buon

                             [P03] The System updates the status of each chosen Tool to "E-Delivered" Note: Save date
                            per Status

                             [P05] The Use case ends.
Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                             displayed
In step [P07] of the Basic   Tool Crib                       Yes                        Tool Crib List
Flow,  the Manager  clicks
                           Barcode of the                 Yes           9       Numberthe "Save" Buon
                              Tool
                         Embraer Code                  Yes                        Display Only
                              Tool PN                        Yes                        Display Only
                         UnderSize                     Yes                        Display Only
                           User                          Yes            40       User login
                           Creation Date                  Yes                      Record Creation Date Record
                                                                           Update Date                         Update Date                   Yes

                                     Figure 20: Tool Movement - Tool Crib x Area

<!-- p.70 -->
•  CDU-D11 - Return Assembled Tool to the Tool Crib
Use Case (CDU) Name: D11   Return Assembled Tool to the Tool Crib

General CDU
Actor:                     Manager
Summary:                      This Use Case describes the steps required for a Manager to Return an Assembled Tool to
                              the Tool Crib.

Preconditions:               The Manager must log in to the system.
                              Access Permission
                       A Tool Request exists
Postconditions:
Basic Flow:                     [P01] The System displays the Assembled Tool Checkout screen for the Tool Crib [P02] The
                            System displays the Operator's Tool CribReturn Tool
                                [P03] The Manager enters the tool Request Number
                                [P04] The System displays the list of tools in the request
                                  [P05] The Manager chooses the tool to check out.
                              Note: ask on return whether the tool is in usable condi tion or not, so that a[er return we
                               avoid writing off damaged material for items returned from loose loans (consumable
                                items)

                                [P06] The Manager enters a Tool Note (Optional)
                                [P07] The Manager clicks the "Save" Buon.
                                [P08] The System validates the data
                                [P09] The System [updates] the status in the tool request database (CDU01)
                                [P10] The Use case ends.
Alternative Flow [A01]:         [P01] The System displays only the list of tools from the Request with Status "E- Delivered"
                               or "T-Change"In Step [P04] of the Basic
Flow, the System displays the
list of tools in the
request
Alternative Flow [A02]:         [P01] The Operator clicks the "Save" Buon
In Step [P01] of the Basic        [P02] The System updates the Request status to "F-Finalized"
Flow, the Manager clicks        Note: Only updated to finalized status if all tools in the Request are returned.
"Save" buon
                                [P03] The System updates the status of each chosen Tool to "D-Returned" Note: Save date
                              per Status

                                [P05] The Use case ends.
Business Rules                Aributes to be             Required?       Limit    Note
[RN01]:                       displayed
In step [P07] of the Basic        Tool Crib                     Yes                        Tool Crib List
Flow, the Manager clicks the    Request Number             Yes           9       Number
"Save" Buon              Quantity                     Yes           5       Number
                           Embraer Code                Yes                        Display Only
                                Tool PN                      Yes                        Display Only
                           UnderSize                   Yes                        Display Only
                           Note on the                  Yes                         Text field
                                Tool
```
