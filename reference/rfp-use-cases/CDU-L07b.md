# CDU-L07b — Associar Ferramentas ao Operador Para Empréstimo
**EN:** Assign Tools to Operator for Loan  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 141–143 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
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

<!-- p.142 -->
[P05] O Sistema informa o nome do Operador.
                           [P06] O Supervisor entra com o Código Embraer ou PN da Ferramenta.
                           [P07] O Supervisor informa a Descrição da Ferramenta.
                           [P06] O Supervisor pressiona o botão “Incluir” a Ferramenta.
                           [P07] O Sistema exibe a Ferramenta na lista
                           [P08] O Supervisor aciona o Botão “Salvar” Ferramentas.
                           [P09] O Sistema valida os dados.
                           [P10] O Caso de uso se encerra.
Fluxo Alternativo[A01]:   [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo   [P02] O Supervisor escolhe por qual campo deseja pesquisar.
básico, o Supervisor        [P03] O Supervisor informa os dados da pesquisa
aciona o botão             [P04] O Supervisor aciona o botão “Pesquisar”
“Pesquisar Operadores     [P05] O Sistema exibe os registros encontrados.
do Grupo”                 [P06] O Caso de uso se encerra

Fluxo Alternativo[A02]:   [P01] O Supervisor inicia uma Pesquisa.
No Passo [P01] do Fluxo   [P02] O Sistema exibe os registros encontrados.
básico, o Supervisor        [P03] O Supervisor seleciona o registro desejado
aciona o botão “Alterar”     [P04] O Supervisor altera os dados necessários
                           [P05] O Supervisor aciona o botão “Alterar”
                           [P06] O Sistema valida os dados.
                           [P07] O Sistema salva as informações na base de dados.
                           [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:   [P01] O Supervisor inicia uma Pesquisa.
No Passo [P01] do Fluxo   [P02] O Sistema exibe os registros encontrados.
básico, o Supervisor        [P03] O Supervisor seleciona o registro desejado
aciona o botão “Excluir”    [P04] O Supervisor aciona o botão “Excluir”
                           [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                           [P06] O Supervisor aciona a tecla “Sim”
                           [P07] O Sistema exclui o registro selecionado na base de dados
                           [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do    [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Supervisor aciona o
botão “Exportar”
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],    Tenda                  Sim                       Lista de Tenda
Associar Operador ao     Grupo                  Sim          9        Lista de Grupos
Grupo                   Operador                Sim          9      Chapa
                   Nome do Operador        Não          40     Somente Informativo
                        Código Embraer da        Sim          9        Lista de Código Embraer
                        Ferramenta
                  PN da Ferramenta        Não                       Lista de PN´s
                          Descrição da Ferramenta   Não                 Somente Informativo
                   Nome do Usuário          Sim          40      Login do usuário
                        Data de Criação           Sim                  Data de Criação do Registro
                        Data de Atualização        Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio       Atributos a serem        Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],    Tenda                  Somente Informativo
Alterar Grupo            Grupo                   Somente Informativo
                        Operador                Somente Informativo
                   Nome do Operador        Somente Informativo

<!-- p.143 -->
Código Embraer da           Alterar
                        Ferramenta
                  PN da Ferramenta            Lista de Pns
                          Descrição da Ferramenta    Somente Informativo
                   Nome do Usuário           Login do usuário
                        Data de Criação            Data de Criação do Registro
                        Data de Atualização        Data de Atualização do Registro
Regras de Negócio       Atributos a ser excluído   Observação
[RN04]:
No Fluxo Alternativo
[A03], Excluir
                        Código da Ferramenta

   •  CDU-L08 - Consultar Número da Ferramenta
Nome do CDU:L08   Consultar Número da Ferramenta

CDU Geral
Ator:                   Gestor
Resumo:               Este Caso de Uso descreve os passos necessários para um Gestor Consultar o
                    Número da Ferramenta
Pré-Condições:      O Gestor deve efetuar o login no sistema.
                      Permissão de Acesso
                       Ferramenta Numerada
Pós-Condições:
Fluxo Básico:           [P01] O Sistema exibe a tela de Consulta Ferramenta Numerada.
Consultar Ferramenta    [P02] O Sistema informa a Tenda do Operador
Numerada               [P03] O Gestor entra com o campo número da Ferramenta para Pesquisa
                         [P04] O Sistema informa o Local atual do Kit
                         [P05] O Sistema informa o Nome do Responsável
                         [P06] O Sistema informa a Chapa do Responsável
                         [P07] O Sistema informa o Status da Ferramenta
                         [P08] O Sistema informa a Última Solicitação da Ferramenta
                         [P09] O Sistema informa o Kit da Ferramenta
                         [P10] O Caso de uso se encerra
Fluxo                    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
Alternativo[A01]:        [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
No Passo [P01] do       [P03] O Caso de uso se encerra
Fluxo Básico, o Gestor
aciona o botão
“Exportar”
Fluxo                    [P01] O Sistema imprime o relatório.
Alternativo[A02]:        [P03] O Caso de uso se encerra.
No Passo [P01] do
Fluxo Básico, o Gestor
aciona o botão
“Imprimir”
Regras de Negócio      Atributos a serem exibidos  Observação
[RN01]:               Tenda do Operador             Lista de Operadores
No [P01] do Fluxo      Número da Ferramenta      Campo Texto
Básico, O Gestor         Local atual do Kit           Somente Informativo
aciona o Botão                  Nome do Responsável       Somente Informativo
“Pesquisar”
                    Chapa do Responsável       Somente Informativo
                         Status da Ferramenta        Somente Informativo
                         Última Solicitação da        Somente Informativo
                       Ferramenta
```

## English (translation)

```text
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

<!-- p.142 -->
[P05] The System displays the Operator's name.
                           [P06] The Supervisor enters the Embraer Code or Tool PN.
                              [P07] The Supervisor enters the Tool Description.
                           [P06] The Supervisor presses the "Add" Tool button.
                           [P07] The System displays the Tool in the list
                              [P08] The Supervisor clicks the "Save" Tools Button.
                           [P09] The System validates the data.
                           [P10] The Use case ends.
Alternative Flow [A01]:    [P01] The System displays the search screen
In  Step  [P01]  of  the   [P02] The Supervisor chooses which field to search by.
Basic     Flow,     the      [P03] The Supervisor enters the search data
Supervisor   clicks   the   [P04] The Supervisor clicks the "Search" button
"Search         Group                             [P05] The System displays the records found.
Operators" button
                           [P06] The Use case ends

Alternative Flow [A02]:    [P01] The Supervisor starts a Search.
In Step [P01] of the Basic     [P02] The System displays the records found.
Flow,   the   Supervisor    [P03] The Supervisor selects the desired record
clicks the "Edit" button       [P04] The Supervisor edits the necessary data
                           [P05] The Supervisor clicks the "Edit" button
                           [P06] The System validates the data.
                            [P07] The System saves the information to the database.
                           [P08] The Use case ends
Alternative Flow [A03]:    [P01] The Supervisor starts a Search.
In Step [P01] of the Basic     [P02] The System displays the records found.
Flow,   the   Supervisor    [P03] The Supervisor selects the desired record
clicks the "Delete" button   [P04] The Supervisor clicks the "Delete" button
                           [P05] The System displays the message "Do you want to delete the selected
                           record?" [P06] The Supervisor presses "Yes"
                           [P07] The System deletes the selected record from the database
                           [P08] The Use case ends
Alternative Flow [A04]:    [P01] The System exports the data to the Microsoft Excel Application
In Step [A01][P05] of the   [P02] The System opens Microsoft Excel with the search data.
Alternative   Flow,   the   [P03] The Use case ends
Supervisor   clicks   the
"Export"          button
Business       Rules
                           Attributes to be           Required?     Limit   Note[RN01]:
                         displayed
In  Basic  Flow  [P01],   Tool Crib                 Yes                     Tool Crib List
Assign    Operator    to                       Group                    Yes          9       Group List
Group
                          Operator                 Yes          9      Badge
                          Operator Name          No           40       Display Only
                       Embraer Code of the        Yes          9       Embraer Code List
                            Tool
                            Tool PN               No               PN List
                            Tool Description          No                      Display Only
                        User Name               Yes          40      User login
                           Creation Date             Yes                  Record    Creation   Date
                       Update Date              Yes                  Record Update Date

Business       Rules   Attributes to be           Note
[RN01]:                  displayed
In Basic Flow [P01], Edit   Tool Crib                    Display Only
Group                       Group                       Display Only
                          Operator                    Display Only
                          Operator Name              Display Only

<!-- p.143 -->
Embraer Code of the          Edit
                            Tool
                            Tool PN              PN List
                            Tool Description             Display Only
                        User Name                User login
                           Creation Date             Record  Creation Date Record
                        Update Date              Update Date Note
Business Rules           Attributes to be deleted
[RN04]:
In Alternative Flow
[A03], Delete
                            Tool Code

   •   CDU-L08 - View Tool Number
Use Case (CDU) Name: L08 View Tool Number
General CDU
Actor:                Manager
Summary:               This Use Case describes the steps required for a Manager to View the Tool
                    Number
Preconditions:        The Manager must log in to the system.
                      Access Permission
                    Numbered Tool
Postconditions:
Basic Flow:             [P01] The System displays the Numbered Tool Query screen.
View Numbered          [P02] The System displays the Operator's Tool Crib
Tool                     [P03] The Manager enters the Tool number field for the Search [P04] The
                     System displays the Kit's current Location
                          [P05] The System displays the Owner's Name
                            [P06] The System displays the Owner's Badge
                          [P07] The System displays the Tool Status
                              [P08] The System displays the Tool's Last Request
                          [P09] The System displays the Tool's Kit
                          [P10] The Use case ends
Flow                    [P01] The System exports the data to the Microsoft Excel Application
Alternative [A01]:        [P02] The System opens Microsoft Excel with the search data.
In Step [P01] of the       [P03] The Use case ends
Basic Flow, the Manager
clicks the button
"Export"
Flow                    [P01] The System prints the report.
Alternative [A02]:        [P03] The Use case ends.
In Step [P01] of the
Basic Flow, the Manager
clicks the button
"Print"
Business Rules         Attributes to be displayed   Note
[RN01]:                  Operator's Tool Crib           Operator List
In [P01] of the Basic      Tool Number                   Text Field
Flow, the Manager          Kit's current Location          Display Only
clicks the Button                       Owner's Name                Display Only
"Search"
                       Owner's Badge                Display Only
                          Tool Status                    Display Only
                         Last Request of the            Display Only
                          Tool
```
