# CDU-D15 — Consultar Estoque
**EN:** View Stock  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 83–86 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.83](img/p083-f40c18f3b5.png)  
*p.83*
![p.85](img/p085-038a772eeb.png)  
*p.85*
![p.85](img/p085-aede866b4e.png)  
*p.85*

## Português (original)

```text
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

<!-- p.84 -->
No Passo [P01] do
Fluxo Básico, o Gestor
aciona o botão
“Imprimir”
Regras de Negócio      Atributos a serem           Observação
[RN01]:                pesquisados
No [P01] do Fluxo       Código Embraer                  Lista de Código Embraer
Básico, O Gestor aciona  PN da Ferramenta                Lista de PN
o Botão “Pesquisar”
Regras de Negócio      Atributos a serem exibidos   Observação
[RN02]:               Código Embraer             Somente Informativo
No [P01] do Fluxo      PN da Ferramenta           Somente Informativo
Básico, O Gestor aciona   Tipo de Local               Somente Informativo
o Botão “Pesquisar”                    Número da Solicitação       Somente Informativo (Abrir a Tela de Consulta
                                                              Solicitação)
                         Descrição do Local           Somente Informativo
                        UnderSize                 Somente Informativo
                        Saldo                     Somente Informativo
                        Saldo Mínimo              Somente Informativo
                        Saldo Máximo              Somente Informativo
                         Usuário                   Somente Informativo
                       Data Atualização            Somente Informativo

<!-- p.85 -->
Figure 32: Consulta de Ferramenta em sistema atual

Figure 33: Relatório de Status de Ferramenta por PN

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
```

## English (translation)

```text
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

<!-- p.84 -->
In Step [P01] of the Basic
Flow, the Manager clicks
the "Print" buon

Business Rules [RN01]:     Aributes to be searched       Note

In [P01] of the Basic Flow,   Embraer Code                 Embraer Code List
the Manager  clicks the                            Tool PN                   PN List
"Search" Buon Business
Rules [RN02]:
                          Aributes  to  be  displayed   Note
                       Embraer Code                                                               Display Only
In [P01] of the Basic Flow,   Tool PN                           Display Only
the Manager  clicks the
                          Location Type                     Display Only"Search" Buon
                         Request Number                  Display Only (Open the Request Query Screen)

                          Location          Description    Display Only
                          UnderSize                                                               Display Only
                          Balance                           Display Only
                     Minimum Balance                Display Only
                    Maximum Balance                Display Only
                         User                              Display Only
                        Update Date                      Display Only

<!-- p.85 -->
Figure 32: Tool Query in Current System

   Figure 33: Tool Status by PN Report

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
```
