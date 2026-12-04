# CDU-L10 — Consultar Kits
**EN:** View Kits  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 144–146 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.144](img/p144-2523d380d2.png)  
*p.144*
![p.145](img/p145-af3ac8227f.png)  
*p.145*
![p.145](img/p145-1b154d817b.png)  
*p.145*
![p.146](img/p146-5f485ceab0.png)  
*p.146*

## Português (original)

```text
<!-- p.144 -->
Kit da Ferramenta           Somente Informativo
                     Número da Ferramenta       Somente Informativo
                          Local atual do Kit           Somente Informativo

                               Figure 58: Consulta de Ferramentas em sistema atual

    •  CDU-L09 - Consultar Movimentação de Estoque
Vide o Caso de Uso CDU-D18

    •  CDU-L10 - Consultar Kits
 Nome do CDU:L10        Consultar Kits

 CDU Geral
 Ator:                         Gestor
 Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor Consultar
                                     Kits
 Pré-Condições:          O Gestor deve efetuar o login no sistema.
                              Permissão de Acesso
                              Ferramenta Cadastrada
                                        Kit Montado
 Pós-Condições:
 Fluxo Básico:                  [P01] O Sistema exibe a tela de Consulta Consultar Kits.
 Consultar Kits                   [P02] O Sistema informa a Tenda do Operador
                                 [P03] O Gestor entra com o Código do Kit (Sigla FOE)
                             Obs. Lembrando que Um Kit pode conter outro Kit (Visualizar as ferramentas do
                                 SubKit)
                                 [P04] O Gestor aciona o Botão “Pesquisar”
                                 [P05] O Sistema exibe uma lista de ferramentas do Kit.
                                 [P06] O Caso de uso se encerra.
 Fluxo Alternativo[A01]:        [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
 No Passo [P01] do Fluxo        [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
 Básico, o Gestor aciona o       [P03] O Caso de uso se encerra
 botão “Exportar”
 Fluxo Alternativo[A02]:        [P01] O Sistema imprime o relatório.

<!-- p.145 -->
No Passo [P01] do Fluxo        [P03] O Caso de uso se encerra.
Básico, o Gestor aciona o
botão “Imprimir”
Regras de Negócio [RN01]:    Atributos a serem    Observação
No [P01] do Fluxo Básico, O    Pesquisados
Gestor aciona o Botão         Tenda do Operador     Lista de Operadores
“Pesquisar”                   Código do Kit        Campo Texto
Regras de Negócio [RN02]:    Atributos a serem    Observação
No [P01] do Fluxo Básico, O    Exibidos
Gestor aciona o Botão         Tenda do Operador    Somente Informativo
“Pesquisar”                   Código do Kit         Somente Informativo
                         Número da           Somente Informativo
                                 Ferramenta
                            Código Embraer da    Somente Informativo
                             Ferramenta
                      PN da Ferramenta     Somente Informativo
                              Descrição da         Somente Informativo
                                 Ferramenta
                               Local Físico          Somente Informativo
                             Quantidade          Somente Informativo
                            Responsável pelo Kit   Somente Informativo

                                 Figure 59: Consulta de Kits de Armazenamento

                                 Figure 60: Consulta de Itens do Kit de Trabalho

<!-- p.146 -->
Figure 61: Relatório conforme consulta de Requisitos

   •  CDU-L11 - Consultar Inventário
Nome do CDU: L11   Consultar Inventário
CDU Geral
Ator:                   Operador da Logística
Resumo:                 Este Caso de Uso descreve os passos necessários para um operador Consultar
                              Inventário.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir uma Tenda Padrão para o Operador
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Consulta de Consulta Inventário.
Pesquisar Inventário       [P02] O Operador escolhe por qual campo deseja pesquisar
                           [P03] O Operador informa os dados da pesquisa
                           [P04] O Operador aciona o botão “Pesquisar”
                           [P05] O Sistema exibe os registros encontrados.
                           [P06] O Caso de uso se encerra
Fluxo Alternativo [A01]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo
básico, o Operador
aciona o botão “Exportar”
Regras de Negócio       Atributos a serem           Observação
[RN01]                 pesquisados
No Fluxo Básico [P01],    Tenda                            Lista de Tendas
Pesquisar Solicitação de   Local do Estoque                 Lista de Locais de Estoque da Tenda Selecionada
Ferramentas
Regras de Negócio       Atributos a serem exibidos   Observação
[RN02]                Tenda                     Somente Informativo
No Fluxo Básico [P05],    Número da Ferramenta        Somente Informativo
Exibe os registros          Status da Ferramenta         Somente Informativo
Encontrados                          Local da Ferramenta          Somente Informativo
```

## English (translation)

```text
<!-- p.144 -->
Tool's Kit                      Display Only
                           Tool Number                  Display Only
                                 Kit's current Location          Display Only

                                        Figure 58: Tool Query in Current System

CDU-L09•      - View Stock Movements. See Use Case CDU-D18

   •   CDU-L10 - View Kits
 Use Case (CDU) Name: L10   View Kits
 General CDU
 Actor:                     Manager
 Summary:                     This Use Case describes the steps required for a Manager to View Kits

 Preconditions:               The Manager must log in to the system.
                             Access Permission
                                Registered Tool
                            Assembled Kit
 Postconditions:
 Basic Flow:                    [P01] The System displays the View Kits Query screen.
 View Kits                         [P02] The System displays the Operator's Tool Crib
                                 [P03] The Manager enters the Kit Code (FOE Abbreviation)
                                 Note: Keep in mind that a Kit can contain another Kit (View the SubKit's tools)

                                   [P04] The Manager clicks the "Search" Button
                                 [P05] The System displays a list of the Kit's tools.
                                 [P06] The Use case ends.
 Alternative Flow [A01]:         [P01] The System exports the data to the Microsoft Excel Application
 In Step [P01] of the Basic        [P02] The System opens Microsoft Excel with the search data.
 Basic Flow, the Manager clicks the [P03] The Use case ends
 "Export" button
 Alternative Flow [A02]:          [P01] The System prints the report.

<!-- p.145 -->
In Step [P01]  of the Basic    [P03] The Use case ends.
Flow, the Manager clicks the
"Print" button

Business Rules [RN01]:        Attributes to be       Note
In [P01] of the Basic Flow,   Searched
the  Manager   clicks   the    Operator's Tool Crib    Operator   List  Text
"Search" Button                                       Kit Code                 Field Note
Business Rules [RN02]:        Attributes to be
In [P01] of the Basic Flow,    Displayed
the  Manager   clicks   the    Operator's Tool Crib     Display Only
"Search" Button                                       Kit Code               Display Only
                                Confirmation           Display Only
                                     Tool
                           Embraer Code of the    Display Only
                                 Tool
                                 Tool PN                Display Only
                                 Description of the       Display Only
                                     Tool
                                Physical Location       Display Only
                                Quantity                Display Only
                                       Kit Owner              Display Only

                                             Figure 59: Storage Kit Query

                                           Figure 60: Work Kit Item Query

<!-- p.146 -->
Figure 61: Report based on Requirements query

   •   CDU-L11 - View Inventory
Use Case (CDU) Name: L11 View Inventory
General CDU
Actor:                      Logistics Operator
Summary:                This Use Case describes the steps required for an operator to View Inventory.

Preconditions:           Operator must log in to the system.
                        Access Permission
                   A Default Tool Crib exists for the Operator
Postconditions:
Basic Flow:               [P01] The System displays the Inventory Query screen.
Search Inventory           [P02] The Operator chooses which field to search by
                              [P03] The Operator enters the search data
                           [P04] The Operator clicks the "Search" button
                             [P05] The System displays the records found.
                           [P06] The Use case ends
Alternative Flow [A01]:    [P01] The System exports the data to the Microsoft Excel Application
In Step [P01] of the Basic
Basic Flow, the Operator
clicks the "Export" button
Business Rules           Attributes to be             Note
[RN01]                 searched
In Basic Flow [P01],        Tool Crib                        Tool Crib List
Search Request of         Stock Location                 Stock Location List for the Selected Tool Crib
Revision
Business Rules           Attributes to be displayed     Note
[RN02]                     Tool Crib                       Display Only
In Basic Flow [P05],        Tool Number                    Display Only
Displays the records        Tool Status                     Display Only
Found                            Tool Location                   Display Only
```
