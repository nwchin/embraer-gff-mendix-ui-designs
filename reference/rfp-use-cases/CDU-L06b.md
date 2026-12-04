# CDU-L06b — Associar Funcionários Produção ao Grupo Para Empréstimo
**EN:** Assign Production Employees to Loan Group  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 140–141 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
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

<!-- p.141 -->
[P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                             [P06] O Supervisor aciona a tecla “Sim”
                             [P07] O Sistema exclui o registro selecionado na base de dados
                             [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do      [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o          [P03] O Caso de uso se encerra
Supervisor aciona o botão
“Exportar”
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Tenda                 Sim                       Lista de Tenda
Associar Operador ao       Grupo                 Sim          9        Lista de Grupos
Grupo                    Código do Operador      Sim          9       Sequencial
                         Operador               Sim          9      Chapa
                    Nome do Operador       Não          40     Somente Informativo
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a serem       Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Tenda                 Somente Informativo
Alterar Grupo             Grupo                 Somente Informativo
                         Código do Operador      Somente Informativo
                         Operador                    Alterar
                    Nome do Operador       Somente Informativo
                    Nome do Usuário          Login do usuário
                         Data de Criação          Data de Criação do Registro
                         Data de Atualização       Data de Atualização do Registro
Regras de Negócio         Atributos a ser          Observação
[RN04]:                   excluído
No Fluxo Alternativo [A03],
Excluir
                         Código do Operador

   •  CDU-L07 - Associar Ferramentas ao Operador Para Empréstimo
Nome do CDU: L07   Associar Ferramentas ao Operador para Empréstimo
CDU Geral
Ator:                     Supervisor
Resumo:                 Este Caso de Uso descreve os passos necessários para um Supervisor Associar
                        Ferramentas ao Operador para Empréstimo
Pré-Condições:           Supervisor deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir uma Tenda Padrão para o Supervisor
                                Existir um Grupo Cadastrado
                                Existir um Operador Associado ao Grupo
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Cadastro de Grupo de Associar Operadores ao
Solicitar Empréstimo de    Grupo para Empréstimo
Ferramenta Avulsa         [P02] O Sistema informa a Tenda do Supervisor pré-cadastrado.
                           [P03] O Supervisor entra com o Grupo
                           [P04] O Supervisor entra com o Operadores. (Chapa)
```

## English (translation)

```text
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

<!-- p.141 -->
[P05] The System displays the message "Do you want to delete the selected
                             record?" [P06] The Supervisor presses "Yes"
                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternative Flow [A04]:     [P01] The System exports the data to the Microsoft Excel Application
In Step [A01][P05] of the     [P02] The System opens Microsoft Excel with the search data.
Alternative Flow, the         [P03] The Use case ends
Supervisor clicks the button
"Export"
Business Rules             Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In Basic Flow [P01],          Tool Crib                Yes                     Tool Crib List
Assign Operator to         Group                  Yes          9       Group List
Group                      Operator Code           Yes          9        Sequential
                           Operator                Yes          9      Badge
                           Operator Name         No           40       Display Only
                          User Name              Yes          40      User login
                             Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

Business Rules             Attributes to be         Note
[RN01]:                   displayed
In Basic Flow [P01],          Tool Crib                  Display Only
Edit Group                Group                     Display Only
                           Operator Code             Display Only
                           Operator                    Edit
                           Operator Name            Display Only
                          User Name              User login
                             Creation Date            Record  Creation Date Record
                         Update Date             Update Date Note
Business Rules             Attributes to be
[RN04]:                    deleted
In Alternative Flow [A03],
Delete
                           Operator Code

   •   CDU-L07 - Assign Tools to Operator for Loan
Use Case (CDU) Name: L07 Assign Tools to Operator for Loan
General CDU
Actor:                    Supervisor
Summary:                This Use Case describes the steps required for a Supervisor to Assign Tools to an
                          Operator for Loan
Preconditions:            Supervisor must log in to the system.
                        Access Permission
                   A Default Tool Crib exists for the Supervisor
                   A Registered Group exists
                     An Operator Assigned to the Group exists
Postconditions:
Basic Flow:               [P01] The System displays the Assign Operators to Loan Group registration screen
Request Loan of
Loose Tool                 [P02] The System displays the Supervisor's pre-registered Tool Crib.
                           [P03] The Supervisor enters the Group
                             [P04] The Supervisor enters the Operators (Badge)
```
