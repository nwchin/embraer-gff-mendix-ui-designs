# CDU-L08b — Consultar Número da Ferramenta
**EN:** View Tool Number  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 143–144 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.144](img/p144-2523d380d2.png)  
*p.144*

## Português (original)

```text
<!-- p.143 -->
Código Embraer da           Alterar
                        Ferramenta
                  PN da Ferramenta            Lista de Pns
                          Descrição da Ferramenta    Somente Informativo
                   Nome do Usuário           Login do usuário
                        Data de Criação            Data de Criação do Registro
                        Data de Atualização        Data de Atualização do Registro
Regras de Negócio       Atributos a ser excluído   Observação
[RN04]:
No Fluxo Alternativo
[A03], Excluir
                        Código da Ferramenta

   •  CDU-L08 - Consultar Número da Ferramenta
Nome do CDU:L08   Consultar Número da Ferramenta

CDU Geral
Ator:                   Gestor
Resumo:               Este Caso de Uso descreve os passos necessários para um Gestor Consultar o
                    Número da Ferramenta
Pré-Condições:      O Gestor deve efetuar o login no sistema.
                      Permissão de Acesso
                       Ferramenta Numerada
Pós-Condições:
Fluxo Básico:           [P01] O Sistema exibe a tela de Consulta Ferramenta Numerada.
Consultar Ferramenta    [P02] O Sistema informa a Tenda do Operador
Numerada               [P03] O Gestor entra com o campo número da Ferramenta para Pesquisa
                         [P04] O Sistema informa o Local atual do Kit
                         [P05] O Sistema informa o Nome do Responsável
                         [P06] O Sistema informa a Chapa do Responsável
                         [P07] O Sistema informa o Status da Ferramenta
                         [P08] O Sistema informa a Última Solicitação da Ferramenta
                         [P09] O Sistema informa o Kit da Ferramenta
                         [P10] O Caso de uso se encerra
Fluxo                    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
Alternativo[A01]:        [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
No Passo [P01] do       [P03] O Caso de uso se encerra
Fluxo Básico, o Gestor
aciona o botão
“Exportar”
Fluxo                    [P01] O Sistema imprime o relatório.
Alternativo[A02]:        [P03] O Caso de uso se encerra.
No Passo [P01] do
Fluxo Básico, o Gestor
aciona o botão
“Imprimir”
Regras de Negócio      Atributos a serem exibidos  Observação
[RN01]:               Tenda do Operador             Lista de Operadores
No [P01] do Fluxo      Número da Ferramenta      Campo Texto
Básico, O Gestor         Local atual do Kit           Somente Informativo
aciona o Botão                  Nome do Responsável       Somente Informativo
“Pesquisar”
                    Chapa do Responsável       Somente Informativo
                         Status da Ferramenta        Somente Informativo
                         Última Solicitação da        Somente Informativo
                       Ferramenta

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
```

## English (translation)

```text
<!-- p.143 -->
Embraer Code of the          Edit
                            Tool
                            Tool PN              PN List
                            Tool Description             Display Only
                        User Name                User login
                           Creation Date             Record  Creation Date Record
                        Update Date              Update Date Note
Business Rules           Attributes to be deleted
[RN04]:
In Alternative Flow
[A03], Delete
                            Tool Code

   •   CDU-L08 - View Tool Number
Use Case (CDU) Name: L08 View Tool Number
General CDU
Actor:                Manager
Summary:               This Use Case describes the steps required for a Manager to View the Tool
                    Number
Preconditions:        The Manager must log in to the system.
                      Access Permission
                    Numbered Tool
Postconditions:
Basic Flow:             [P01] The System displays the Numbered Tool Query screen.
View Numbered          [P02] The System displays the Operator's Tool Crib
Tool                     [P03] The Manager enters the Tool number field for the Search [P04] The
                     System displays the Kit's current Location
                          [P05] The System displays the Owner's Name
                            [P06] The System displays the Owner's Badge
                          [P07] The System displays the Tool Status
                              [P08] The System displays the Tool's Last Request
                          [P09] The System displays the Tool's Kit
                          [P10] The Use case ends
Flow                    [P01] The System exports the data to the Microsoft Excel Application
Alternative [A01]:        [P02] The System opens Microsoft Excel with the search data.
In Step [P01] of the       [P03] The Use case ends
Basic Flow, the Manager
clicks the button
"Export"
Flow                    [P01] The System prints the report.
Alternative [A02]:        [P03] The Use case ends.
In Step [P01] of the
Basic Flow, the Manager
clicks the button
"Print"
Business Rules         Attributes to be displayed   Note
[RN01]:                  Operator's Tool Crib           Operator List
In [P01] of the Basic      Tool Number                   Text Field
Flow, the Manager          Kit's current Location          Display Only
clicks the Button                       Owner's Name                Display Only
"Search"
                       Owner's Badge                Display Only
                          Tool Status                    Display Only
                         Last Request of the            Display Only
                          Tool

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
```
