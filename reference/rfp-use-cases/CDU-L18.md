# CDU-L18 — Imprimir Etiqueta Local
**EN:** Print Location Label  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 153–154 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
<!-- p.153 -->
Fluxo Alternativo:         [P04] O Sistema informa a ferramentas.
[A01]                      [P05] O Operador seleciona a Ferramenta para impressão.
No passo [P01] do Fluxo   Para Ferramenta com Ativo imprimir uma vez
Básico, o Operador entra   Para Ferramenta Sem Ativo imprimir pela quantidade de ferramenta
com Código Embraer       [P06] O Operador aciona o botão “Imprimir Etiqueta”.
                           [P07] O Sistema envia os dados para impressão.
                           [P08] O Caso de uso se encerra
Fluxo Alternativo:         [P04] O Sistema informa as ferramentas.
[A01]                      [P05] O Operador seleciona as Ferramentas para impressão.
No passo [P01] do Fluxo    [P06] O Operador aciona o botão “Imprimir Etiqueta”.
Básico, o Operador entra   [P07] O Sistema envia os dados para impressão.
com Posição em Estoque   [P08] O Caso de uso se encerra
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01]     Tenda                  Sim                       Lista de Tenda
Imprimir Etiqueta do Kit    Ativo(Número da          Não               Campo texto
de Ferramenta            Ferramenta)
                        Código Embraer da        Não                       Lista de Código Embraer
                        Ferramenta
                          Local do Estoque         Não                       Lista de Posições
                           (Posição)
                                                                        Lista
                        Código Embraer da        Não                 Somente Informativo
                        Ferramenta
                  PN da Ferramenta        Não                 Somente Informativo
                          Descrição da Ferramenta   Não                 Somente Informativo

   •  CDU-L18 – Imprimir Etiqueta Local
Nome do CDU: L18    Imprimir Etiqueta do Local
CDU Geral
Ator:                   Operador
Resumo:                 Este Caso de Uso descreve os passos necessários para um Operador Imprimir a
                           Etiqueta do Local
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                          Local de Estoque Cadastrado
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Impressão de Etiqueta
Imprimir Etiqueta do        [P02] O Sistema informa a Tenda do Operador.
Local                      [P03] O Operador entra com o Local do Estoque.
                           [P04] O Operador aciona o botão “Imprimir Etiqueta”.
                           [P07] O Sistema envia os dados para impressão.

                           [P08] O Caso de uso se encerra
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                  exibidos
                      Tenda                  Sim                       Lista de Tenda

<!-- p.154 -->
No Fluxo Básico [P01]      Local do Estoque         Não                       Lista de Posições
Imprimir Etiqueta do        (Posição)
Local

   •  CDU-L19 - Cadastrar Rotas
Nome do CDU: L19     Cadastrar Rotas
CDU Geral
Ator:                      Gestor
Resumo:                  Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                                 alterar e pesquisar Rotas.
Pré-Condições:            Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Incluir Nova Rotas.
Incluir Rotas                 [P02] O Gestor entra com o Código de Rota.
                             [P03] O Sistema informa a Descrição da Rota.
                             [P04] O Gestor entra com os Pontos de abastecimento caixas atendidos pela Rota
                             [P05] O Gestor aciona o botão “Salvar”.
                             [P06] O Sistema valida o dado [E01]
                             [P07] O Sistema salva as informações na base de dados.
                             [P08] O Caso de uso se encerra
Fluxo Alternativo[A01]:     [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo     [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o    [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar Rotas”      [P04] O Gestor aciona o botão “Pesquisar”
                             [P05] O Sistema exibe os registros encontrados.
                             [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:     [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo     [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o    [P03] O Gestor seleciona o registro desejado
botão “Alterar”               [P04] O Gestor altera os dados necessários
                             [P05] O Gestor aciona o botão “Alterar”
                             [P06] O Sistema valida os dados [E01].
                             [P07] O Sistema salva as informações na base de dados.
                             [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:     [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo     [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o    [P03] O Gestor seleciona o registro desejado
botão “Excluir”               [P04] O Gestor aciona o botão “Excluir”
                             [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                             [P06] O Gestor aciona a tecla “Sim”
                             [P07] O Sistema exclui o registro selecionado na base de dados
                             [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do      [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o Gestor   [P03] O Caso de uso se encerra
aciona o botão “Exportar”
SubFluxo [SF01]:           [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do      [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o Gestor
acionou o Botão “Não”

Exceções [E01]:            [P01] O Gestor entra com Código da Série não numérico
```

## English (translation)

```text
<!-- p.153 -->
Alternative Flow:          [P04] The System displays the tools.
[A01]                            [P05] The Operator selects the Tool for printing.
In step [P01] of the        For Tools with an Asset, print once
Basic Flow, the Operator enters For Tools without an Asset, print by tool quantity
the Embraer Code           [P06] The Operator clicks the "Print Label" button.
                             [P07] The System sends the data for printing.
                           [P08] The Use case ends
Alternative Flow:          [P04] The System displays the tools.
[A01]                      [P05] The Operator selects the Tools for printing.
In step [P01] of the           [P06] The Operator clicks the "Print Label" button.
Basic Flow, the Operator enters   [P07] The System sends the data for printing.
the Stock Position          [P08] The Use case ends
Business Rules           Attributes to be           Required?     Limit   Note
[RN01]:                  displayed
In Basic Flow [P01]         Tool Crib                 Yes                     Tool Crib List
Print Kit Label             Asset (Number of the      No                      Text field
for Tool                      (Tool Size)
                       Embraer Code of the      No                   Embraer Code List
                            Tool
                         Stock Location           No                       Position List
                              (Position)
                                                                               List
                       Embraer Code of the      No                      Display Only
                            Tool
                            Tool PN               No                      Display Only
                            Tool Description          No                      Display Only

   •   CDU-L18 – Print Location Label
Use Case (CDU) Name: L18 Print Location Label
General CDU
Actor:                    Operator
Summary:                This Use Case describes the steps required for an Operator to Print the Location
                          Label
Preconditions:           Operator must log in to the system.
                        Access Permission
                          Registered Stock Location
Postconditions:
Basic Flow:                 [P01] The System displays the Label Printing screen
Print Label for               [P02] The System displays the Operator's Tool Crib.
Location                     [P03] The Operator enters the Stock Location.
                             [P04] The Operator clicks the "Print Label" button.
                             [P07] The System sends the data for printing.

                           [P08] The Use case ends
Business Rules           Attributes to be           Required?     Limit   Note
[RN01]:                  displayed
                            Tool Crib                 Yes                     Tool Crib List

<!-- p.154 -->
In Basic Flow [P01]        Stock Location           No                       Position List
Print Label for               (Position)
Location

  •   CDU-L19 - Register Routes
Use Case (CDU) Name: L19 Register Routes
General CDU
Actor:                   Manager
Summary:                  This Use Case describes the steps required for a Manager to add, delete, edit and
                           search Routes.
Preconditions:           Manager must log in to the system.
                         Access Permission
Postconditions:
Basic Flow:                  [P01] The System displays the Add New Route screen.
Add Routes                  [P02] The Manager enters the Route Code.
                               [P03] The System displays the Route Description.
                             [P04] The Manager enters the box supply points served by the Route [P05] The
                        Manager clicks the "Save" button.
                             [P06] The System validates the data [E01]
                             [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternative Flow [A01]:     [P01] The System displays the search screen
In Step [P01] of the Basic     [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the   [P03] The Manager enters the search data
"Search Routes" button      [P04] The Manager clicks the "Search" button
                              [P05] The System displays the records found.
                             [P06] The Use case ends
Alternative Flow [A02]:     [P01] The Manager starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Flow, the Manager clicks the  [P03] The Manager selects the desired record
"Edit" button                 [P04] The Manager edits the necessary data
                             [P05] The Manager clicks the "Edit" button
                             [P06] The System validates the data [E01].
                             [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternative Flow [A03]:     [P01] The Manager starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Flow, the Manager clicks the  [P03] The Manager selects the desired record
"Delete" button              [P04] The Manager clicks the "Delete" button
                             [P05] The System displays the message "Do you want to delete the selected
                             record?" [P06] The Manager presses "Yes"
                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternative Flow [A04]:     [P01] The System exports the data to the Microsoft Excel Application
In Step [A01][P05] of the     [P02] The System opens Microsoft Excel with the search data.
Alternative Flow, the Manager [P03] The Use case ends
clicks the "Export" button
SubFlow [SF01]:            [P01] The System does not change the record in the database.
In Step [A03][P05] of the      [P02] The System returns to the registration screen.
Alternative flow, the Manager
clicked the "No" Button

Exceptions [E01]:           [P01] The Manager enters a non-numeric Series Code
```
