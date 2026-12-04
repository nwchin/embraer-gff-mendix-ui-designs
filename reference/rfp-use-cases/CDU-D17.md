# CDU-D17 — Consultar Priorização de Reposição
**EN:** View Replenishment Prioritization  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 88–90 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.88](img/p088-e48b96a1c3.png)  
*p.88*
![p.89](img/p089-27c087acb9.png)  
*p.89*
![p.90](img/p090-8b096c59a4.png)  
*p.90*

## Português (original)

```text
<!-- p.88 -->
Figure 35: Relatório de Saldo de Estoque de Ferramenta

   •  CDU-D17 – Consultar Priorização de Reposição
Nome do CDU:D17   Consultar Priorização de Reposição
CDU Geral
Ator:                    Gestor
Resumo:                 Este Caso de Uso descreve os passos necessários para um Gestor Consultar Priorização
                     de Reposição
                O Sistema traz todas as ferramentas que estão abaixo do Saldo Mínimo.
                              (Verificar a possibilidade de inserir no DashBoard)
Pré-Condições:      O Gestor deve efetuar o login no sistema.
                        Permissão de Acesso
                        Ferramentas Cadastradas nas Tendas
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de consulta de Consulta Priorização de Reposição.
Consultar Priorização      [P02] O Sistema informa a Tenda do Operador
de Reposição             [P03] O Sistema exibe uma lista de PN´s de Ferramentas com Priorização de Reposição
                          [P04] O Caso de uso se encerra
Fluxo                     [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
Alternativo[A01]:        [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
No Passo [P01] do        [P03] O Caso de uso se encerra
Fluxo Básico, o Gestor
aciona o botão
“Exportar”
Fluxo                     [P01] O Sistema imprime o relatório.
Alternativo[A02]:        [P03] O Caso de uso se encerra.
No Passo [P01] do
Fluxo Básico, o Gestor

<!-- p.89 -->
aciona o botão
“Imprimir”
Regras de Negócio      Atributos a serem exibidos   Observação
[RN02]:               Código de Barra (Tool        Somente Informativo
No [P01] do Fluxo        Holder)
Básico, O Gestor aciona   Código Embraer             Somente Informativo
o Botão “Pesquisar”      Tipo de Local               Somente Informativo
                         Descrição do Local           Somente Informativo
                        UnderSize                 Somente Informativo
                        Saldo                     Somente Informativo
                        Saldo Mínimo              Somente Informativo
                        Saldo Máximo              Somente Informativo
                         Usuário                   Somente Informativo
                       Data Atualização            Somente Informativo

                        Figure 36: Visibilidade de Consulta de Estoque em sistema Atual

<!-- p.90 -->
Figure 37: Relatório de Reposição de Ferramentas

   •  CDU-D18 – Consultar Movimentação de Estoque

Nome do CDU:D18   Consultar Movimentação de Estoque
CDU Geral
Ator:                    Gestor
Resumo:                 Este Caso de Uso descreve os passos necessários para um Gestor Consultar
                      Movimentação de Estoque.
Pré-Condições:      O Gestor deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir Ferramentas Cadastradas
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de consulta de Movimentação de Estoque.
Consultar                 [P02] O Sistema informa a Tenda do Operador
Movimentação de         [P03] O Gestor entra com o campo código Embraer e PN para pesquisa
Estoque                   [P04] O Gestor entra com o Código Embraer ou PN da Ferramenta.
                          [P05] O Gesto entra com o Período (Data Inicial e Fim)
                          [P06] O Sistema exibe uma lista de PN´s de Ferramentas no Estoque.
                          [P07] O Caso de uso se encerra
Fluxo                     [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
Alternativo[A02]:        [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
No Passo [P01] do        [P03] O Caso de uso se encerra
Fluxo Básico, o Gestor
aciona o botão
“Exportar”
Fluxo                     [P01] O Sistema imprime o relatório.
Alternativo[A03]:        [P03] O Caso de uso se encerra.
```

## English (translation)

```text
<!-- p.88 -->
Figure 35: Tool Stock Balance Report

  •  CDU-D17 – View Replenishment Prioritizati on
Use Case (CDU) Name: D17 View Replenishment Prioritization

General CDU
Actor:                  Manager
Summary:                   This Use Case describes the steps required for a Manager to View Replenishment Priori tization

                        The System retrieves all tools that are below the Minimum Balance.
                          (Check whether this can be added to the Dashboard)
Preconditions:            The Manager must log in to the system.
                          Access Permission
                             Tools Registered in the Tool Cribs
Postconditions:
Basic Flow:                 [P01] The System displays the Replenishment Prioritization Query screen. [P02] The System
                              displays the Operator's Tool CribView Replenishment
Priori tization               [P03] The System displays a list of Tool PNs with Replenishment Priori tization [P04] The Use
                           case ends

Flow                       [P01] The System exports the data to the Microso[ Excel Application
Alternati ve [A01]:          [P02] The System opens Microso[ Excel with the search data.
In Step [P01] of the         [P03] The Use case ends
Basic Flow, the Manager
clicks the buon
"Export"
Flow                       [P01] The System prints the report.
Alternati ve [A02]:          [P03] The Use case ends.
In Step [P01] of the
Basic Flow, the Manager

<!-- p.89 -->
clicks the "Print" buon

Business Rules [RN02]:     Aributes to be displayed       Note
                         Barcode (Tool                     Display Only
In [P01] of the Basic Flow,   Holder)
the Manager  clicks the                        Embraer Code                    Display Only
"Search" Buon
                          Location Type                     Display Only
                          Location Description              Display Only
                        UnderSize                        Display Only
                          Balance                           Display Only
                     Minimum Balance                Display Only
                    Maximum Balance                Display Only
                         User                              Display Only
                        Update Date                      Display Only

                                    Figure 36: Stock Query View in Current System

<!-- p.90 -->
Figure 37: Tool Replenishment Report

  •  CDU-D18 – View Stock Movements
Use Case (CDU) Name: D18 View Stock Movements

General CDU
Actor:                  Manager
Summary:                   This Use Case describes the steps required  for a Manager to View Stock
                       Movements.

Preconditions:            The Manager must log in to the system.
                          Access Permission
                            Registered Tools exist
Postconditions:
Basic Flow:                 [P01] The System displays the Stock Movement query screen. [P02] The System
                              displays the Operator's Tool CribView
Movements of              [P03] The Manager enters the Embraer code and PN field for the search [P04] The
                       Manager enters the Embraer Code or Tool PN.Stock
                            [P05] The Manager enters the Period (Start and End Date)
                            [P06] The System displays a list of Tool PNs in Stock. [P07] The Use case ends

Flow                       [P01] The System exports the data to the Microso[ Excel Application [P02] The
                         System opens Microso[ Excel with the search data.Alternati ve [A02]:
In Step [P01] of the         [P03] The Use case ends
Basic Flow, the Manager
clicks the buon
"Export"
Flow                       [P01] The System prints the report.
Alternati ve [A03]:          [P03] The Use case ends.
```
