# CDU-L09 — Consultar Movimentação de Estoque
**EN:** View Stock Movements  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 144–144 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.144](img/p144-2523d380d2.png)  
*p.144*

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
```
