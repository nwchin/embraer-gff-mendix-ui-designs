# CDU-D16 — Consultar Saldo em Estoque
**EN:** View Stock Balance  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 86–88 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.87](img/p087-0ce6481a9d.png)  
*p.87*
![p.88](img/p088-e48b96a1c3.png)  
*p.88*

## Português (original)

```text
<!-- p.86 -->
•  CDU-D16 – Consultar Saldo em Estoque

Nome do CDU:D16    Consultar Saldo Estoque
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Consultar o Saldo
                  em Estoque (Ativo)
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de consulta de Consulta Saldo em Estoque.
Consultar Saldo em         [P02] O Sistema informa a Tenda do Operador
Estoque                    [P03] O Gestor entra com o Código de Barras da Ferramenta
                            [P04] O Gestor entra com o Tipo de Local
                            [P05] O Sistema exibe uma lista de PN´s de Ferramentas com Saldo em Estoque
                            [P06] O Caso de uso se encerra
Fluxo Alternativo[A01]:    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo    [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Básico, o Gestor aciona o   [P03] O Caso de uso se encerra
botão “Exportar”
Fluxo Alternativo[A02]:    [P01] O Sistema imprime o relatório.
No Passo [P01] do Fluxo    [P03] O Caso de uso se encerra.
Básico, o Gestor aciona o
botão “Imprimir”
Regras de Negócio        Atributos a serem         Observação
[RN01]:                 pesquisados
No [P01] do Fluxo Básico,   Código de Barra (Tool      Campo Texto
O Gestor aciona o Botão    Holder)
“Pesquisar”                Tipo do Local                   Lista de Local
                         UnderSize                       Lista de UnderSize
                          Saldo                    Numérico
Regras de Negócio        Atributos a serem         Observação
[RN02]:                  exibidos
No [P01] do Fluxo Básico,   Código de Barra (Tool       Somente Informativo
O Gestor aciona o Botão    Holder)
“Pesquisar”            PN da Ferramenta          Somente Informativo
                          Tipo de Local             Somente Informativo
                         UnderSize                Somente Informativo
                          Saldo                   Somente Informativo
                          Usuário                  Somente Informativo
                         Data Atualização           Somente Informativo
Observação                Possibilidade de Incluir os campos para pesquisa:
                   PN da Ferramenta
                        Código Embraer
                            Ativo

<!-- p.87 -->
Posição de Armazenagem

   Figure 34: Consulta de Estoque em sistema atual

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
```

## English (translation)

```text
<!-- p.86 -->
•  CDU-D16 – View Stock Balance
Use Case (CDU) Name: D16 View Stock Balance

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to View the Stock Balance
                                (Asset)

Preconditions:             The Manager must log in to the system.
                            Access Permission
Postconditions:
Basic Flow:                   [P01] The System displays the Stock Balance Query screen.
View Balance in               [P02] The System displays the Operator's Tool Crib
Stock                        [P03] The Manager enters the Tool Barcode
                              [P04] The Manager enters the Location Type
                              [P05] The System displays a list of Tool PNs with Stock Balance [P06] The Use case ends

Alternative Flow [A01]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [P01] of the Basic      [P02] The System opens Microso[ Excel with the search data.
Basic Flow, the Manager clicks the [P03] The Use case ends
"Export" buon
Alternative Flow [A02]:       [P01] The System prints the report.
In Step [P01] of the Basic      [P03] The Use case ends.
Basic Flow, the Manager clicks the
"Print" buon
Business Rules              Aributes to be              Note
[RN01]:                    searched
In [P01] of the Basic Flow,     Barcode (Tool                   Text Field
The Manager clicks the Buon Holder)
"Search"                    Location Type                 Location List UnderSize
                                                                             List Numeric Note                         UnderSize
                            Balance
Business Rules              Aributes to be
[RN02]:                     displayed
In [P01] of the Basic Flow,     Barcode (Tool                   Display Only
The Manager clicks the Buon Holder)
"Search"                      Tool PN                         Display Only
                            Location Type                   Display Only
                         UnderSize                      Display Only
                            Balance                         Display Only
                           User                            Display Only
                          Update Date                    Display Only
Note                           Option to add search fields:
                              Tool PN
                          Embraer Code
                             Asset

<!-- p.87 -->
Storage Position

         Figure 34: Stock Query in Current System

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
```
