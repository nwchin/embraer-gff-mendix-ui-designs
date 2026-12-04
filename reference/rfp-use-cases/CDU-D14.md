# CDU-D14 — Consultar Lista de Ferramentas x PN Fabricado
**EN:** View Tool List x Manufactured PN  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 80–83 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.80](img/p080-c02a158cfc.png)  
*p.80*
![p.80](img/p080-b56e630583.png)  
*p.80*
![p.82](img/p082-a34a4a7b2a.png)  
*p.82*
![p.83](img/p083-f40c18f3b5.png)  
*p.83*

## Português (original)

```text
<!-- p.80 -->
Figure 28: Magazine Virtual das máquinas em sistema atual

          Figure 29: Batimento – Consulta realizada para validar diâmetro: Montagem da Ferramenta

   •  CDU-D14 - Consultar Lista de Ferramentas x PN Fabricado
Nome do CDU:D14    Consulta Lista de Ferramentas x PN Fabricado

<!-- p.81 -->
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Consultar Lista de
                          Ferramentas x PN Fabricado.
                 O Gestor lista as ferramentas que foram usadas para uma determinada peça
                             fabricada.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                                   Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de consulta de Lista de Ferramentas x PN Fabricado.
Consultar Lista de           [P02] O Sistema informa a Tenda do Operador
Ferramentas                [P03] O Gestor entra com Tipo de pesquisa “PN Ferramenta”
                            [P04] O Gestor entra com o campo código Embraer e PN para pesquisa
                            [P05] O Gestor entra com o Código Embraer ou PN da Ferramenta.
                            [P06] O Sistema exibe uma lista de PN´s de Ferramentas Fabricados.
                            [P07] O Caso de uso se encerra
Fluxo Alternativo[A01]:    [P01] O Gestor entra com Tipo de pesquisa “PN Fabricado”
No passo [P01] do Fluxo    [P02] O Sistema exibe o campo PN da Peça para pesquisa.
básico, O Gestor entra      [P03] O Gestor entra com o PN da Peça.
com o Tipo de Pesquisa     [P04] O Sistema exibe uma lista de PN´s de Ferramentas Fabricados.
“PN Fabricado”             [P05] O Caso de uso se encerra
Fluxo Alternativo[A02]:    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo    [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Básico, o Gestor aciona o   [P03] O Caso de uso se encerra
botão “Exportar”
Fluxo Alternativo[A03]:    [P01] O Sistema imprime o relatório.
No Passo [P01] do Fluxo    [P03] O Caso de uso se encerra.
Básico, o Gestor aciona o
botão “Imprimir”
Regras de Negócio        Atributos a serem         Observação
[RN01]:                 pesquisados
No [P01] do Fluxo Básico,   Código Embraer                Lista de Código Embraer
O Gestor entra com o     PN da Ferramenta              Lista de PNs
Tipo de Pesquisa “PN
Ferramenta”
Regras de Negócio        Atributos a serem         Observação
[RN02]:                 pesquisados
No [A01] do Fluxo       PN da Peça                     Lista de PNs Peça
Alternativo, O Gestor      Operação                       Lista de Operação
entra com o Tipo de        Revisão                         Lista de Revisão da Operação
Pesquisa “PN Fabricado”
Regras de Negócio        Atributos a serem         Observação
[RN03]:                  exibidos
No [P01] do Fluxo Básico,  PN da Peça Fabricada       Somente Informativo
O Gestor aciona o Botão   Operação                Somente Informativo
“Pesquisar”                Revisão                  Somente Informativo
                      CT – Centro de Trabalho     Somente Informativo
                     CR – Centro de Custo       Somente Informativo

<!-- p.82 -->
Código Embraer           Somente Informativo
PN da Ferramenta          Somente Informativo
UnderSize                Somente Informativo
Código T da Ferramenta     Somente Informativo
FCN                     Somente Informativo
Comprimento Montagem    Somente Informativo
Diâmetro Montagem       Somente Informativo
Usuário                  Somente Informativo
Data Atualização           Somente Informativo

 Figure 30: Consulta de Ferramentas em sistema atual

<!-- p.83 -->
Figure 31: Relatório de Lista de Ferramentas por PN Fabricado

   •  CDU-D15 - Consultar Estoque
Nome do CDU:D15   Consultar Estoque
CDU Geral
Ator:                    Gestor
Resumo:                 Este Caso de Uso descreve os passos necessários para um Gestor Consultar o Estoque
                     de Ferramentas
Pré-Condições:      O Gestor deve efetuar o login no sistema.
                        Permissão de Acesso
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de consulta de Consulta Estoque.
Consultar Ferramentas    [P02] O Sistema informa a Tenda do Operador
em Estoque               [P03] O Sistema exibe o campo código Embraer e PN para pesquisa
                          [P04] O Gestor entra com o Código Embraer ou PN da Ferramenta.
                          [P05] O Sistema exibe uma lista de PN´s de Ferramentas /Local e Quantidade em
                       Estoque
                          [P06] O Caso de uso se encerra
Fluxo                     [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
Alternativo[A01]:        [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
No Passo [P01] do        [P03] O Caso de uso se encerra
Fluxo Básico, o Gestor
aciona o botão
“Exportar”
Fluxo                     [P01] O Sistema imprime o relatório.
Alternativo[A02]:        [P03] O Caso de uso se encerra.
```

## English (translation)

```text
<!-- p.80 -->
Figure 28: Virtual Machine Magazine in the current system

                       Figure 29: Runout – Query performed to validate diameter: Tool Assembly

  •  CDU-D14 - View Tool List x Manufactured PN
Use Case (CDU) Name: D14       View Tool List x Manufactured PN

<!-- p.81 -->
General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to View the Tool  List x
                          Manufactured PN.

                         The Manager lists the tools that were used for a given manufactured part.

Preconditions:             The Manager must log in to the system.
                            Access Permission
                      A Tool Request exists
Postconditions:
Basic Flow:                   [P01] The System displays the Tool List x Manufactured PN query screen. [P02] The System
                                displays the Operator's Tool CribView Tool List
                             [P03] The Manager enters Search Type "Tool PN"
                             [P04] The Manager enters the Embraer code and PN field for the search
                             [P05] The Manager enters the Embraer Code or Tool PN.
                             [P06] The System displays a list of Manufactured Tool PNs.
                             [P07] The Use case ends
Alternative Flow [A01]:          [P01] The Manager enters Search Type "Manufactured PN"
In step [P01] of the Basic      [P02] The System displays the Part PN field for the search.
Flow, the Manager enters                             [P03] The Manager enters the Part PN.
the      Search      Type
                             [P04] The System displays a list of Manufactured Tool PNs."Manufactured PN"
                             [P05] The Use case ends
Alternative Flow [A02]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [P01] of the Basic   [P02] The System opens Microso[ Excel with the search data.
Flow,  the Manager  clicks                             [P03] The Use case ends
the "Export" buon

Alternative Flow [A03]:       [P01] The System prints the report.
In Step [P01] of the Basic   [P03] The Use case ends.
Flow,  the Manager  clicks
the "Print" buon Business
Rules [RN01]:
                           Aributes to be              Note
                           searched
In [P01] of the Basic Flow,   Embraer Code               Embraer Code List PN List
the  Manager  enters  the                              Tool PNSearch Type "Tool PN"

Business Rules [RN02]:       Aributes to be              Note
                           searched
In [A01] of the Alternative   Part PN                         Part PN List
Flow, the Manager enters                         Operation                   Operation List
the      Search      Type
"Manufactured       PN"   Revision                    Operation Revision List
Business Rules [RN03]:
                           Aributes to be              Note
                             displayed
In [P01] of the Basic Flow,   Manufactured Part PN          Display Only
the  Manager   clicks  the                         Operation                      Display Only
"Search" Buon
                              Revision                        Display Only
                  WC – Work Center              Display Only
                       CR – Cost Center                Display Only

<!-- p.82 -->
Embraer Code                  Display Only
Tool PN                         Display Only
UnderSize                      Display Only
Tool T-Code                     Display Only
FCN                            Display Only
Assembly Length                Display Only
Assembly Diameter             Display Only
User                            Display Only
Update Date                    Display Only

          Figure 30: Tool Query in Current System

<!-- p.83 -->
Figure 31: Tool List by Manufactured PN Report

  •  CDU-D15 - View Stock
Use Case (CDU) Name: D15 View Stock

General CDU
Actor:                  Manager
Summary:                   This Use Case describes the steps required for a Manager to View Tool Stock

Preconditions:            The Manager must log in to the system.
                          Access Permission
Postconditions:
Basic Flow:                         [P01] The System displays the Stock Query screen.
View Tools                  [P02] The System displays the Operator's Tool Crib
in Stock                    [P03] The System displays the Embraer code and PN field for the search
                            [P04] The Manager enters the Embraer Code or Tool PN.
                            [P05] The System displays a list of Tool PNs / Location and Quantity in Stock

                            [P06] The Use case ends
Flow                       [P01] The System exports the data to the Microso[ Excel Application
Alternati ve [A01]:          [P02] The System opens Microso[ Excel with the search data.
In Step [P01] of the         [P03] The Use case ends
Basic Flow, the Manager
clicks the buon
"Export"
Flow                       [P01] The System prints the report.
Alternati ve [A02]:          [P03] The Use case ends.
```
