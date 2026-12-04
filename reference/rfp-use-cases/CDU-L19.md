# CDU-L19 — Cadastrar Rotas
**EN:** Register Routes  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 154–155 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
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

<!-- p.155 -->
No Passo [P01] do Fluxo     [P02] O Sistema exibe a Mensagem “Código de Série Inválido”
Básico o Gestor entra com   [P03] O cursor continua no campo.
Código da Rota inválido.
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Código da Rota          Sim          5
Incluir Nova Rota            Descrição da Rota        Sim          100
                          Pontos de Atendimento    Sim                       Lista de Pontos
                             Latitude/Longitude       Não               Campo Texto
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a serem       Observação
[RN02]:                  pesquisados
No Fluxo Alternativo[A01],   Código da Rota
Pesquisar                  Descrição da Rota
                    Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio         Atributos a serem       Observação
[RN03]:                   exibidos
No Fluxo Alternativo [A02],   Código da Rota
Alterar                     Descrição da Rota
                    Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio         Atributos a ser          Observação
[RN04]:                   excluído
No Fluxo Alternativo [A03],   Código da Rota
Excluir

   •  CDU-L20 – Reativar/Desativar Ferramentas.
Nome do CDU: L20    Reativar/Desativar Ferramentas

CDU Geral
Ator:                   Operador Logística
Resumo:                 Este Caso de Uso descreve os passos necessários para um Operador Reativar ou
                           Desativar as ferramentas.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                        Ferramentas Cadastradas
Pós-Condições:
Fluxo Básico:             [P01] O Sistema informa a Tela de Reativação e Desativação da Ferramenta
Desativar Ferramenta      [P02] O Sistema informa a Tenda Padrão do Usuário. (Opção de Escolher a Tenda).
                           [P03] O Operador entra com a Classe da Ferramenta “F-Instrumento, E-
                         Equipamento”.
                           [P04] O Operador escolhe a o Ativo (Lista de Ativos)
                           [P05] O Sistema informa uma a Ferramenta pesquisada (Grid lado Esquerdo).
                              Lista (Ativo, Código Embraer, PN, Descrição da Ferramenta)
                          Mostrar somente ferramentas cujo seus ativos não estão em uso (Kit ou Empréstimo)

                           [P06] O Operador seleciona a ferramenta que deseja desativar.
```

## English (translation)

```text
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

<!-- p.155 -->
In Step [P01] of the Basic     [P02] The System displays the Message "Invalid Series Code"
Basic Flow, the Manager enters [P03] The cursor remains in the field.
an invalid Route Code.
Business Rules             Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In Basic Flow [P01],         Route Code             Yes          5
Add New Route            Route Description         Yes          100
                            Service Points           Yes                     Point List
                             Latitude/Longitude       No                      Text Field
                          User Name              Yes          40      User login
                             Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

Business Rules             Attributes to be         Note
[RN02]:                  searched
In Alternative Flow [A01],    Route Code
Search                   Route Description
                          User Name
                             Creation Date
                         Update Date
Business Rules             Attributes to be         Note
[RN03]:                   displayed
In Alternative Flow [A02],    Route Code
Edit                      Route Description
                          User Name
                             Creation Date
                         Update Date
Business Rules             Attributes to be         Note
[RN04]:                    deleted
In Alternative Flow [A03],    Route Code
Delete

   •   CDU-L20 – Reac tivate/Deactivate Tools.
Use Case (CDU) Name: L20 Reactivate/Deactivate Tools
General CDU
Actor:                      Logistics Operator
Summary:                This Use Case describes the steps required  for an Operator  to Reactivate or
                           Deactivate tools.
Preconditions:           Operator must log in to the system.
                        Access Permission
                          Registered Tools
Postconditions:
Basic Flow:               [P01] The System displays the Tool Reactivation and Deactivation Screen [P02] The
Deactivate Tool          System displays the User's Default Tool Crib. (Option to Choose the Tool Crib). [P03]
                      The Operator enters the Tool Class "F-Instrument, E- Equipment".

                            [P04] The Operator chooses the Asset (Asset List)
                           [P05] The System displays the searched Tool (Left-side Grid). List (Asset, Embraer
                        Code, PN, Tool Description)
                    Show only tools whose assets are not in use (Kit or Loan)

                           [P06] The Operator selects the tool to deactivate.
```
