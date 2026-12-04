# CDU-D12 — Rastrear Ferramentas Utilizadas
**EN:** Track Used Tools  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 71–74 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.71](img/p069-194346aaaa.png)  
*p.71*
![p.73](img/p073-8cb79b40b3.png)  
*p.73*
![p.73](img/p069-194346aaaa.png)  
*p.73*
![p.74](img/p074-ef881dca30.png)  
*p.74*

## Português (original)

```text
<!-- p.71 -->
Usuário                 Sim           40      Login do usuário
                          Data de Criação          Sim                   Data de Criação do Registro
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro

                          Figure 21: Movimentação de Ferramentas - Tenda x Área II

   •  CDU-D12 – Rastrear Ferramentas Utilizadas
Nome do CDU:D12    Rastrear Ferramentas Utilizadas
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Rastrear as
                          Ferramentas Utilizadas.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                                   Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Rastreamento da Utilização da Ferramenta
Rastrear Ferramenta        [P03] O Gestor entra com os dados a serem pesquisados.
                            [P04] O Sistema busca as informações da Solicitação com status “E-Entregue” e “D-
                          Devolvido”
                            [P05] O Sistema exibe a lista de ferramentas

<!-- p.72 -->
[P06] O Caso de uso se encerra.
Regras de Negócio        Atributos a serem         Observação
[RN01]:                 Pesquisados
No passo [P07] do Fluxo    Código de Barra da        Número
básico, O Gestor aciona o   Ferramenta
Botão “Pesquisar”          Tipo de Documento            Lista de Tipos
                     Número do Documento     Número
                        Código Embraer da        Número
                         Ferramenta
                   PN da Ferramenta         Campo Texto
                       Tenda                           Lista de Tendas
                           Descrição da Ferramenta    Campo texto
                         Data Início da Utilização     Data
                         Data Final da Utilização      Data
                          Usuário                    Login do usuário
Regras de Negócio        Atributos a serem         Observação
[RN02]:                  Exibidos
No passo [P07] do Fluxo    Código de Barra da
básico, O Gestor aciona o   Ferramenta
Botão “Pesquisar”          Transação                   Entrada/Saída
                          Tipo de Documento            Lista de Tipos
                     Número do Documento     Número
                        Código Embraer da
                         Ferramenta
                   PN da Ferramenta
                       Tenda
                           Descrição da Ferramenta
                         Data Início da Utilização
                         Data Final da Utilização
                     Número da Solicitação
                          Usuário

<!-- p.73 -->
Figure 22: Rastreamento da Utilização de Ferramenta em sistema atual

Figure 23: Movimentação de Ferramentas - Tenda x Área em sistema atual

<!-- p.74 -->
Figure 24: Relatório de Rastreamento da Utilização de Ferramenta

   •  CDU-D13 – Montar Ferramentas Preset e Balluf

Nome do CDU:D13   Montar Ferramentas Preset e Balluf
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Montar a
                         Ferramenta CNC.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                                   Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Montagem de Ferramentas.
Montar Ferramenta         [P02] O Sistema exibe Número da Solicitação
                            [P03] O Sistema exibe o Status da Solicitação
                            [P04] O Sistema exibe a Prioridade da Solicitação
                            [P05] O Sistema exibe a Data e Hora da Necessidade da Solicitação
                            [P06] O Sistema exibe Número da Confirmação da Solicitação
                            [P07] O Sistema exibe Número da OP Solicitação
                            [P08] O Sistema exibe O PN da Peça da Solicitação
                            [P09] O Sistema exibe a Operação da Solicitação
                            [P10] O Sistema exibe a Revisão da Solicitação
                            [P11] O Sistema exibe o Centro de Trabalho da Solicitação
                            [P12] O Sistema exibe a Máquina da Solicitação
                            [P13] O Sistema exibe a Lista de Ferramentas.
                            [P14] O Operador escolha a ferramenta a ser montada.
```

## English (translation)

```text
<!-- p.71 -->
User                         Yes           40       User login
                             Creation Date                Yes                      Record Creation Date Record
                                                                           Update Date                           Update Date                 Yes

                                    Figure 21: Tool Movement - Tool Crib x Area II

  •  CDU-D12 – Track Used Tools
Use Case (CDU) Name: D12 Track Used Tools

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Track Used Tools.

Preconditions:             The Manager must log in to the system.
                            Access Permission
                      A Tool Request exists
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Usage Tracking screen [P03] The Manager enters the
                            data to be searched.Track Tool
                             [P04] The System retrieves the Request information with status "E-Delivered" and "D-
                           Returned"

                             [P05] The System displays the list of tools

<!-- p.72 -->
[P06] The Use case ends.
Business Rules [RN01]:       Aributes to be              Note
                           Searched
In step [P07] of the Basic   Barcode of the             Number
Flow,  the Manager  clicks                              Tool
the "Search" Buon
                        Document Type               Type List Number
                                               Number                        Document Number
                         Embraer Code of the
                              Tool
                              Tool PN                         Text   Field   Tool
                                                                Crib List Text field                              Tool Crib
                                                       Date
                              Tool Description
                          Usage Start Date
                          Usage End Date               Date
                           User                        User login Note
Business Rules [RN02]:       Aributes to be
                            Displayed
In step [P07] of the Basic   Barcode of the
Flow,  the Manager  clicks                              Tool
the "Search" Buon
                             Transaction                     Entry/Issue  Type
                                                                            List Number                        Document Type
                        Document Number
                         Embraer Code of the
                              Tool
                              Tool PN
                              Tool Crib
                              Tool Description
                          Usage Start Date
                          Usage End Date
                           Request Number
                           User

<!-- p.73 -->
Figure 22: Tool Usage Tracking in Current System

Figure 23: Tool Movement - Tool Crib x Area in Current System

<!-- p.74 -->
Figure 24: Tool Usage Tracking Report

  •  CDU-D13 – Assemble Tools (Preset and Balluf)
Use Case (CDU) Name: D13 Assemble Tools (Preset and Balluf)

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Assemble a CNC
                                 Tool.

Preconditions:             The Manager must log in to the system.
                            Access Permission
                      A Tool Request exists
Postconditions:
Basic Flow:                         [P01] The System displays the Tool Assembly screen.
Assemble Tool                [P02] The System displays the Request Number
                             [P03] The System displays the Request Status
                                 [P04] The System displays the Request Priority
                             [P05] The System displays the Request Need Date and Time [P06] The System
                                displays the Request Confirmation Number

                               [P07] The System displays the Request OP Number
                                  [P08] The System displays the Request Part PN
                               [P09] The System displays the Request Operation
                             [P10] The System displays the Request Revision
                                   [P11] The System displays the Request Work Center
                                [P12] The System displays the Request Machine
                             [P13] The System displays the Tool List.
                                [P14] The Operator chooses the tool to be assembled.
```
