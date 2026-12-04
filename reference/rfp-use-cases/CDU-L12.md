# CDU-L12 — Cadastrar Usuários
**EN:** Register Users  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 147–148 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
<!-- p.147 -->
Código Embraer da           Somente Informativo
                        Ferramenta
                  PN da Ferramenta            Somente Informativo
                          Descrição da Ferramenta      Somente Informativo
                                Kit de Trabalho              Somente Informativo
                         RI                        Somente Informativo
                   Nome do Usuário              Login do Usuário
                        Data de Criação              Data de Criação do Registro
                        Data de Atualização           Data de Atualização do Registro

   •  CDU-L12 - Cadastrar Usuários
Nome do CDU: L12   Cadastrar Usuários
CDU Geral
Ator:                    Gestor
Resumo:                 Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                               alterar e pesquisar Usuários.
Pré-Condições:          Gestor deve efetuar o login no sistema.
                        Permissão de Acesso
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Alterar Usuário.
Alterar Usuários            [P02] O Gestor entra com a Chapa do Usuário.
                           [P03] O Sistema informa a Descrição do Usuário.
                           [P05] O Gestor escolhe o Nível do Usuário.
                           [P06] O gestor escolha a Tenda padrão do Usuário
                           [P04] O Gestor aciona o botão “Salvar”.
                           [P05] O Sistema valida os dados.
                           [P06] O Sistema salva as informações na base de dados.
                           [P07] O Caso de uso se encerra
Fluxo Alternativo[A01]:   [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo   [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o   [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar           [P04] O Gestor aciona o botão “Pesquisar”
Usuários”                  [P05] O Sistema exibe os registros encontrados.
                           [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:   [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo   [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Alterar”             [P04] O Gestor altera os dados necessários
                           [P05] O Gestor aciona o botão “Alterar”
                           [P06] O Sistema valida os dados
                           [P07] O Sistema salva as informações na base de dados.
                           [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:   [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo   [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Excluir”             [P04] O Gestor aciona o botão “Excluir”
                           [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                           [P06] O Gestor aciona a tecla “Sim”
                           [P07] O Sistema exclui o registro selecionado na base de dados
                           [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do    [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra

<!-- p.148 -->
Gestor aciona o botão
“Exportar”
SubFluxo [SF01]:         [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do    [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o
Gestor acionou o Botão
“Não”

Exceções [E01]:           [P01] O Gestor entra com a chapa do usuário não numérico
No Passo [P01] do Fluxo   [P02] O Sistema exibe a Mensagem “Chapa do Usuário Inválido”
Básico o Gestor entra      [P03] O cursor continua no campo.
com a Chapa do usuário
invalida.
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],    Chapa do Usuário         Sim          5        Lista de Usuários
Alterar usuário         Nome do usuário         Não          100    Campo texto
                            Nível                   Sim                       Lista de Níveis
                                                                                      •   Operador Logístico
                                                                                      •   Gestor
                                                                                      •   Operador Usinagem
                                                                                      •   Processo
                                                                                      •   Gerência
                                                                                      •   Focal Point
                           Indicador de Ativo         Sim                      Indica se o usuário está Ativo
                   Nome do Usuário          Sim          40      Login do usuário
                        Data de Criação           Sim                  Data de Criação do Registro
                        Data de Atualização        Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio       Atributos a serem        Observação
[RN02]:                pesquisados
No Fluxo               Chapa do Usuário
Alternativo[A01],        Nome do usuário
Pesquisar                  Nível
                   Nome do Usuário
                        Data de Criação
                        Data de Atualização
                   Nome do usuário
                   Nome do Usuário
                        Data de Criação
                        Data de Atualização
                     Chapa do Usuário

   •  CDU-L13 - Transferir Ferramentas
Nome do CDU: L13    Transferir Ferramentas
CDU Geral
Ator:                   Operador
Resumo:                 Este Caso de Uso descreve os passos necessários para um Operador Transferir
                        Ferramenta e Kit.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                        Ferramentas Cadastradas
Pós-Condições:
```

## English (translation)

```text
<!-- p.147 -->
Embraer Code of the            Display Only
                            Tool
                            Tool PN                        Display Only
                            Tool Description                Display Only
                      Work Kit                        Display Only
                         RI                              Display Only
                        User Name                  User Login
                           Creation Date                Record  Creation Date Record
                       Update Date                 Update Date

  •   CDU-L12 - Register Users
Use Case (CDU) Name: L12 Register Users
General CDU
Actor:                 Manager
Summary:                This Use Case describes the steps required for a Manager to add, delete, edit and
                         search Users.
Preconditions:          Manager must log in to the system.
                       Access Permission
Postconditions:
Basic Flow:               [P01] The System displays the Edit User screen.
Edit Users                  [P02] The Manager enters the User's Badge.
                            [P03] The System displays the User Description.
                           [P05] The Manager chooses the User Level.
                             [P06] The manager chooses the User's default Tool Crib
                           [P04] The Manager clicks the "Save" button.
                           [P05] The System validates the data.
                            [P06] The System saves the information to the database.
                           [P07] The Use case ends
Alternative Flow [A01]:    [P01] The System displays the search screen
In Step [P01] of the Basic     [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the [P03] The Manager enters the search data
"Search                   [P04] The Manager clicks the "Search" button
Users" button                [P05] The System displays the records found.
                           [P06] The Use case ends
Alternative Flow [A02]:    [P01] The Manager starts a Search.
In Step [P01] of the Basic    [P02] The System displays the records found.
Flow, the Manager clicks the [P03] The Manager selects the desired record
"Edit" button               [P04] The Manager edits the necessary data
                           [P05] The Manager clicks the "Edit" button
                           [P06] The System validates the data
                            [P07] The System saves the information to the database.
                           [P08] The Use case ends
Alternative Flow [A03]:    [P01] The Manager starts a Search.
In Step [P01] of the Basic    [P02] The System displays the records found.
Flow, the Manager clicks the [P03] The Manager selects the desired record
"Delete" button             [P04] The Manager clicks the "Delete" button
                           [P05] The System displays the message "Do you want to delete the selected
                           record?" [P06] The Manager presses "Yes"
                           [P07] The System deletes the selected record from the database
                           [P08] The Use case ends
Alternative Flow [A04]:    [P01] The System exports the data to the Microsoft Excel Application
In Step [A01][P05] of the    [P02] The System opens Microsoft Excel with the search data.
Alternative Flow, the        [P03] The Use case ends

<!-- p.148 -->
Manager clicks the button
"Export"
SubFlow [SF01]:           [P01] The System does not change the record in the database.
In Step [A03][P05] of the    [P02] The System returns to the registration screen.
Alternative flow, the
Manager clicked the Button
"No"

Exceptions [E01]:         [P01] The Manager enters a non-numeric user badge
In Step [P01] of the Basic   [P02] The System displays the Message "Invalid User Badge"
Basic Flow, the Manager enters [P03] The cursor remains in the field.
with an invalid user
badge.
Business Rules           Attributes to be           Required?     Limit   Note
[RN01]:                  displayed
In Basic Flow [P01],       User Badge               Yes          5       User List
Edit user                User name             No           100      Text field
                           Level                    Yes                    Level List
                                                                                      •    Logistics   Operator
                                                                                      •   Manager
                                                                                      •   Machining Operator
                                                                                      •   Process
                                                                                      •   Management
                                                                                      •   Focal Point
                            Active Indicator            Yes             Indicates whether the user is Active 40
                        User Name               Yes                   User login
                           Creation Date             Yes                  Record Creation Date Record
                        Update Date              Yes                  Update Date

Business Rules           Attributes to be           Note
[RN02]:                 searched
In Alternative             User Badge
Flow [A01],              User name
Search                    Level
                        User Name
                           Creation Date
                        Update Date
                        User name
                        User Name
                           Creation Date
                        Update Date
                        User Badge

   •   CDU-L13 - Transfer Tools
Use Case (CDU) Name: L13 Transfer Tools
General CDU
Actor:                    Operator
Summary:                This Use Case describes the steps required for an Operator to Transfer Tools
                       and Kits.
Preconditions:           Operator must log in to the system.
                        Access Permission
                          Registered Tools
Postconditions:
```
