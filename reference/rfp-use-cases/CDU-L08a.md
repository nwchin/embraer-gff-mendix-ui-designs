# CDU-L08a — Consultar Empréstimo de Ferramentas
**EN:** View Tool Loans  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 137–139 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.137](img/p137-2fa0a634f2.png)  
*p.137*
![p.138](img/p138-9e8744ae7a.png)  
*p.138*

## Português (original)

```text
<!-- p.137 -->
Data de         Sim                  Data de Atualização do Registro
                            Atualização

                              Figure 56: Requisição rápida conforme sistema atual

   •  CDU-L08 - Consultar Empréstimo de Ferramentas
Nome do CDU: L08   Consultar de Empréstimo de Ferramenta
CDU Geral
Ator:                   Operador da Logística
Resumo:                 Este Caso de Uso descreve os passos necessários para um operador Consultar
                        Empréstimo de Ferramentas.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir uma Tenda Padrão para o Operador
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Consulta de Solicitação de Empréstimo de
Pesquisar Solicitação      Ferramentas.
                           [P02] O Operador escolhe por qual campo deseja pesquisar
                           [P03] O Operador informa os dados da pesquisa
                           [P04] O Operador aciona o botão “Pesquisar”
                           [P05] O Sistema exibe os registros encontrados.
                           [P06] O Caso de uso se encerra
Fluxo Alternativo [A01]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo
básico, o Operador
aciona o botão “Exportar”
Fluxo Alternativo [A04]:   [P01] O Operador aciona o Botão “Cancelar”
No Passo [P01] do Fluxo   [P02] O Sistema altera o status da Solicitação para “C-Cancelado”
básico, o Operador         [P03] O caso de uso se encerra.
aciona o botão
“Cancelar”
(Usado somente para o
Perfil de Tenda)
Exceções [E01]:           [P01] O Sistema exibe a Mensagem “Data da final não pode ser menor que a data
                                    inicial”.

<!-- p.138 -->
Para Fluxo Básico [P01]    [P02] O cursor continua no campo.
o Operador Informou a
data final da solicitação
menor que a data inicial.

Regras de Negócio       Atributos a serem           Observação
[RN01]                 pesquisados
No Fluxo Básico [P01],    Tenda                            Lista de Tendas
Pesquisar Solicitação de   Chapa/Nome do Usuário         Lista de Usuários
Ferramentas              Tipo de Empréstimo              Lista de Tipos:
                                                                •   Empréstimo Comum
                                                                •   Interno
                                                                •   Externo
                                                                •   Manutenção
                          Usuário do Empréstimo         Funcionário / Terceiro
                    Tempo de Empréstimo      Em Atraso/Todos
                          Tipo de Documento              Lista de Tipos:
                                                 1 – OP/OM
                     Número do Documento       Campo Texto
Regras de Negócio       Atributos a serem exibidos   Observação
[RN02]                Tenda                     Somente Informativo
No Fluxo Básico [P05],    Chapa/Nome do Responsável   Somente Informativo
Exibe os registros         Área do Responsável         Somente Informativo
Encontrados                     Número da Solicitação        Somente Informativo
                        Data do Empréstimo          Somente Informativo
                         Dias em Atraso              Somente Informativo
                     Número da Ferramentas       Somente Informativo
                        Código Embraer da           Somente Informativo
                        Ferramenta
                  PN da Ferramenta            Somente Informativo
                          Descrição da Ferramenta      Somente Informativo
                          Tipo Documento             Somente Informativo
                     Número do Documento        Somente Informativo
                                Kit de Trabalho              Somente Informativo
                   Nome do Usuário              Login do Usuário
                        Data de Criação              Data de Criação do Registro
                        Data de Atualização           Data de Atualização do Registro

                         Figure 57: Empréstimo de Ferramentas conforme sistema atual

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
```

## English (translation)

```text
<!-- p.137 -->
Date of           Yes                  Record Update Date
                         Update

                                   Figure 56: Quick requisiࢡon in the current system

  •   CDU-L08 - View Tool Loans
Use Case (CDU) Name: L08            View Tool Loans
General CDU
Actor:                      Logistics Operator
Summary:                This Use Case describes the steps required for an operator to View Tool Loans.

Preconditions:           Operator must log in to the system.
                       Access Permission
                   A Default Tool Crib exists for the Operator
Postconditions:
Basic Flow:               [P01] The System displays the Tool Loan Request Query screen.
Search Request
                           [P02] The Operator chooses which field to search by
                              [P03] The Operator enters the search data
                           [P04] The Operator clicks the "Search" button
                             [P05] The System displays the records found.
                           [P06] The Use case ends
Alternative Flow [A01]:    [P01] The System exports the data to the Microsoft Excel Application
In Step [P01] of the Basic
Basic Flow, the Operator
clicks the "Export" button
Alternative Flow [A04]:    [P01] The Operator clicks the "Cancel" Button
In Step [P01] of the Basic   [P02] The System changes the Request status to "C-Canceled"
Basic Flow, the Operator    [P03] The use case ends.
clicks the button
"Cancel"
(Used only for the
Tool Crib Profile)
Exceptions [E01]:         [P01] The System displays the Message "End date cannot be earlier than the start
                             date".

<!-- p.138 -->
For  Basic  Flow  [P01],   [P02] The cursor remains in the field.
the Operator entered a
request end date earlier
than the start date.

Business Rules [RN01]    Attributes to be             Note
                       searched
In  Basic  Flow  [P01],   Tool Crib                        Tool Crib List
Search Tool Requests                        User Badge/Name            User List
                       Loan Type                   Type List:
                                                                •   Standard Loan Internal
                                                                •
                                                            External•   Maintenance Employee
                                                                                                   / Contractor•
                       Loan User
                       Loan Duration                  Overdue/All
                      Document Type              Type List:
                                                 1 – OP/OM
                      Document Number              Text Field
Business Rules [RN02]    Attributes to be displayed     Note
                            Tool Crib                       Display Only
In  Basic  Flow  [P05],   Owner Badge/Name            Display Only
Display   the   Records                     Owner Area                    Display Only
Found
                        Request Number                Display Only
                       Loan Date                      Display Only
                      Days Overdue                  Display Only
                            Tool Number                    Display Only
                       Embraer Code of the            Display Only
                            Tool
                            Tool PN                        Display Only
                            Tool Description                Display Only
                      Document Type                 Display Only
                      Document Number              Display Only
                      Work Kit                        Display Only
                        User Name                  User Login
                           Creation Date                Record  Creation Date Record
                       Update Date                 Update Date

                                     Figure 57: Tool Loans in the current system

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
```
