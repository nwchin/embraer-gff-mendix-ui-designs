# CDU-D18 — Consultar Movimentação de Estoque
**EN:** View Stock Movements  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 90–92 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.90](img/p090-8b096c59a4.png)  
*p.90*
![p.91](img/p091-d947211593.png)  
*p.91*
![p.92](img/p092-635ca6aafd.png)  
*p.92*

## Português (original)

```text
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

<!-- p.91 -->
No Passo [P01] do
Fluxo Básico, o Gestor
aciona o botão
“Imprimir”
Regras de Negócio      Atributos a serem exibidos   Observação
[RN03]:               Código Embraer                  Lista de Código Embraer
No [P01] do Fluxo      PN da Ferramenta                Lista de PN
Básico, O Gestor aciona   Período                     Data Início e Data Fim
o Botão “Pesquisar”
Regras de Negócio      Atributos a serem exibidos   Observação
[RN03]:               Código Embraer             Somente Informativo
No [P01] do Fluxo      PN da Ferramenta           Somente Informativo
Básico, O Gestor aciona   UnderSize                 Somente Informativo
o Botão “Pesquisar”                        Tipo do Local               Somente Informativo
                         Descrição do Local           Somente Informativo
                          Local Destino               Somente Informativo
                       Data e Hora da Transação     Somente Informativo
                        Transação                 Somente Informativo (ENTRADA/SAIDA)
                       Quantidade                Somente Informativo
                         Usuário                   Somente Informativo
                       Data Atualização            Somente Informativo

                               Figure 38: Consulta de Estoque em sistema atual

<!-- p.92 -->
Figure 39: Relatório de Movimentaçãao de Estoque por Ferramenta

   •  CDU-D19 – Solicitar Reafiação de Ferramenta
Nome do CDU: D19      Solicitar Reafiação de Ferramentas
CDU Geral
Ator:                       Gestor da Usinagem
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor Solicitar uma
                           Ferramenta de Corte para a Reafiação ou Fabricação.
Pré-Condições:            Operador deve efetuar o login no sistema.
                           Permissão de Acesso
                                     Existir uma Tenda Padrão para o Gestor
                                     Existir uma Ferramenta de Corte
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de Incluir Nova Solicitação de Ferramenta de Corte
Solicitar Ferramenta para     para Reafiação
Reafiação                    [P02] O Sistema informa a Tenda do Gestor pré-cadastrado.
                              [P04] O Gestor entra com a Prioridade.
                              [P05] O Gestor entra com a data e hora da necessidade.
                              [P06] O Gestor entra com o Centro de Custo do Solicitante
                              [P07] O Gestor entra com a Solicitante (Login)
                              [P08] O Sistema informa o Nome do Solicitante
                              [P09] O Gestor aciona o Botão “Incluir”
                              [P10] O Sistema Gera o Número da Solicitação
                              [P11] O Sistema valida os dados [E01]
                              [P12] O Sistema Gera o número da Solicitação.
```

## English (translation)

```text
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

<!-- p.91 -->
In Step [P01] of the Basic
Flow, the Manager clicks
the "Print" buon

Business Rules [RN03]:     Aributes to be displayed       Note
                        Embraer Code                 Embraer Code List
In [P01] of the Basic Flow,   Tool PN                   PN List
the Manager  clicks the
                           Period                              Start Date and End Date"Search" Buon Business
Rules [RN03]:
                          Aributes to be displayed       Note
                        Embraer Code                    Display Only
In [P01] of the Basic Flow,   Tool PN                           Display Only
the Manager  clicks the
                        UnderSize                        Display Only"Search" Buon
                          Location Type                     Display Only
                          Location Description              Display Only
                        Destination Location              Display Only
                           Transaction Date and Time        Display Only
                           Transaction                       Display Only (ENTRY/ISSUE)
                     Quantity                          Display Only
                         User                              Display Only
                        Update Date                      Display Only

                                      Figure 38: Stock Query in Current System

<!-- p.92 -->
Figure 39: Stock Movement by Tool Report

  •  CDU-D19 – Request Tool Resharpening
Use Case (CDU) Name: D19 Request Tool Resharpening

General CDU
Actor:                       Machining Manager
Summary:                      This Use Case describes the steps required for a Manager to Request a Cutting Tool for
                             Resharpening or Manufacturing.

Preconditions:                Operator must log in to the system.
                              Access Permission
                       A Default Tool Crib exists for the Manager
                       A Cutting Tool exists
Postconditions:
Basic Flow:                     [P01] The System displays the Add New Cutting Tool Resharpening Request screen
Request Tool for
Resharpening                  [P02] The System displays the Manager's pre-registered Tool Crib.
                               [P04] The Manager enters the Priority.
                                    [P05] The Manager enters the need date and time.
                               [P06] The Manager enters the Requester's Cost Center
                                [P07] The Manager enters the Requester (Login)
                                 [P08] The System displays the Requester's Name
                               [P09] The Manager clicks the "Add" Buon
                                [P10] The System Generates the Request Number
                               [P11] The System validates the data [E01]
                                [P12] The System Generates the Request number.
```
