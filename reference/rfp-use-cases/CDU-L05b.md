# CDU-L05b — Cadastrar Grupos de Operadores Para Empréstimo
**EN:** Register Operator Groups for Loans  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 139–140 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
<!-- p.139 -->
•  CDU-L05 - Cadastrar Grupos de Operadores Para Empréstimo
Nome do CDU: L05     Cadastrar Grupo de Usuários para Empréstimo
CDU Geral
Ator:                     Operador
Resumo:                  Este Caso de Uso descreve os passos necessários para um Gestor Cadastrar
                        Grupos de Operadores para Empréstimo
Pré-Condições:            Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                                  Existir uma Tenda Padrão para o Gestor
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Cadastro de Grupo de Operadores para
Solicitar Empréstimo de     Empréstimo
Ferramenta Avulsa           [P02] O Sistema informa a Tenda do Gestor pré-cadastrado.
                             [P03] O Gestor entra com a Descrição Grupo
                             [P04] O Gestor aciona o Botão “Salvar” Grupo.
                             [P05] O Sistema valida os dados.
                             [P23] O Caso de uso se encerra.
Fluxo Alternativo[A01]:     [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo     [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o    [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar Grupos”    [P04] O Gestor aciona o botão “Pesquisar”
                             [P05] O Sistema exibe os registros encontrados.
                             [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:     [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo     [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o    [P03] O Gestor seleciona o registro desejado
botão “Alterar”               [P04] O Gestor altera os dados necessários
                             [P05] O Gestor aciona o botão “Alterar”
                             [P06] O Sistema valida os dados.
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
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Tenda                 Sim                       Lista de Tenda
Incluir Grupo              Código do Grupo         Sim          9       Sequencial
                        Grupo Descrição         Sim          50     Campo texto
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro

<!-- p.140 -->
Regras de Negócio         Atributos a serem       Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Tenda                 Somente Informativo
Alterar Grupo              Código do Grupo         Somente Informativo
                    Nome do Grupo (Alterar)    Alterar
                    Nome do Usuário           Alterar
                         Data de Criação             Alterar
                         Data de Atualização         Alterar
Regras de Negócio         Atributos a ser          Observação
[RN04]:                   excluído
No Fluxo Alternativo [A03],   Código do Grupo
Excluir

   •  CDU-L06 - Associar Funcionários Produção ao Grupo Para Empréstimo
Nome do CDU: L06     Associar Funcionários Produção ao Grupo Para Empréstimo
CDU Geral
Ator:                       Supervisor
Resumo:                  Este Caso de Uso descreve os passos necessários para um Gestor Associar
                         Operadores ao Grupo para Empréstimo
Pré-Condições:            Supervisor deve efetuar o login no sistema.
                         Permissão de Acesso
                                  Existir uma Tenda Padrão para o Supervisor
                                  Existir um Grupo Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Cadastro de Grupo de Associar Operadores ao
Solicitar Empréstimo de     Grupo para Empréstimo
Ferramenta Avulsa           [P02] O Sistema informa a Tenda do Supervisor pré-cadastrado.
                             [P03] O Supervisor entra com o Grupo
                             [P04] O Supervisor entra com os Operadores do Grupo. (Chapa) ou a Área do
                            Funcionário
                             [P05] O Sistema informa o nome dos Operadores.
                             [P06] O Supervisor pressiona o botão “Incluir” a Operador.
                             [P07] O Sistema exibe o Operador na lista
                             [P08] O Supervisor aciona o Botão “Salvar” Operadores.
                             [P09] O Sistema valida os dados.
                             [P10] O Caso de uso se encerra.
Fluxo Alternativo[A01]:     [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo     [P02] O Supervisor escolhe por qual campo deseja pesquisar.
básico, o Supervisor         [P03] O Supervisor informa os dados da pesquisa
aciona o botão “Pesquisar    [P04] O Supervisor aciona o botão “Pesquisar”
Operadores do Grupo”       [P05] O Sistema exibe os registros encontrados.
                             [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:     [P01] O Supervisor inicia uma Pesquisa.
No Passo [P01] do Fluxo     [P02] O Sistema exibe os registros encontrados.
básico, o Supervisor         [P03] O Supervisor seleciona o registro desejado
aciona o botão “Alterar”      [P04] O Supervisor altera os dados necessários
                             [P05] O Supervisor aciona o botão “Alterar”
                             [P06] O Sistema valida os dados.
                             [P07] O Sistema salva as informações na base de dados.
                             [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:     [P01] O Supervisor inicia uma Pesquisa.
No Passo [P01] do Fluxo     [P02] O Sistema exibe os registros encontrados.
básico, o Supervisor         [P03] O Supervisor seleciona o registro desejado
aciona o botão “Excluir”      [P04] O Supervisor aciona o botão “Excluir”
```

## English (translation)

```text
<!-- p.139 -->
•   CDU-L05 - Register Operator Groups for Loans
Use Case (CDU) Name: L05 Register User Group for Loans
General CDU
Actor:                     Operator
Summary:                  This Use Case describes the steps required for a Manager to Register Operator
                         Groups for Loans
Preconditions:           Manager must log in to the system.
                         Access Permission
                    A Default Tool Crib exists for the Manager
Postconditions:
Basic Flow:                 [P01] The System displays the Operator Group for Loans Registration screen
Request Loan of
Loose Tool                  [P02] The System displays the Manager's pre-registered Tool Crib.
                               [P03] The Manager enters the Group Description
                               [P04] The Manager clicks the "Save" Group Button.
                             [P05] The System validates the data.
                             [P23] The Use case ends.
Alternative Flow [A01]:     [P01] The System displays the search screen
In Step [P01] of the Basic     [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the   [P03] The Manager enters the search data
"Search Groups" button      [P04] The Manager clicks the "Search" button
                              [P05] The System displays the records found.
                             [P06] The Use case ends
Alternative Flow [A02]:     [P01] The Manager starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Flow, the Manager clicks the  [P03] The Manager selects the desired record
"Edit" button                 [P04] The Manager edits the necessary data
                             [P05] The Manager clicks the "Edit" button
                             [P06] The System validates the data.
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
Business Rules             Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In Basic Flow [P01],          Tool Crib                Yes                     Tool Crib List
Add Group               Group Code             Yes          9        Sequential
                        Group Description        Yes          50       Text field
                          User Name              Yes          40      User login
                             Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

<!-- p.140 -->
Business Rules             Attributes to be         Note
[RN01]:                   displayed
In Basic Flow [P01],          Tool Crib                  Display Only
Edit Group                Group Code               Display Only
                        Group Name (Edit)          Edit
                          User Name                  Edit
                             Creation Date               Edit
                         Update Date               Edit Note
Business Rules             Attributes to be
[RN04]:                    deleted
In Alternative Flow [A03],    Group Code
Delete

   •   CDU-L06 - Assign Production Employees to Loan Group
Use Case (CDU) Name: L06 Assign Production Employees to Loan Group
General CDU
Actor:                      Supervisor
Summary:                  This Use Case describes the steps required for a Manager to Assign Operators
                                to a Loan Group
Preconditions:                 Supervisor must log in to the system.
                         Access Permission
                     A Default Tool Crib exists for the Supervisor
                    A Registered Group exists
Postconditions:
Basic Flow:                 [P01] The System displays the Assign Operators to Loan Group registration
Request Loan of            screen
Loose Tool                  [P02] The System displays the Supervisor's pre-registered Tool Crib.
                             [P03] The Supervisor enters the Group
                             [P04] The Supervisor enters the Group Operators (Badge) or the Employee's
                          Area
                             [P05] The System displays the Operators' names.
                             [P06] The Supervisor presses the "Add" Operator button.
                             [P07] The System displays the Operator in the list
                             [P08] The Supervisor clicks the "Save" Operators Button.
                             [P09] The System validates the data.
                             [P10] The Use case ends.
Alternative Flow [A01]:     [P01] The System displays the search screen
In Step [P01] of the Basic     [P02] The Supervisor chooses which field to search by.
Basic Flow, the Supervisor      [P03] The Supervisor enters the search data
clicks the "Search            [P04] The Supervisor clicks the "Search" button
Group Operators" button       [P05] The System displays the records found.
                             [P06] The Use case ends
Alternative Flow [A02]:     [P01] The Supervisor starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Basic Flow, the Supervisor    [P03] The Supervisor selects the desired record
clicks the "Edit" button        [P04] The Supervisor edits the necessary data
                             [P05] The Supervisor clicks the "Edit" button
                             [P06] The System validates the data.
                             [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternative Flow [A03]:     [P01] The Supervisor starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Basic Flow, the Supervisor    [P03] The Supervisor selects the desired record
clicks the "Delete" button     [P04] The Supervisor clicks the "Delete" button
```
