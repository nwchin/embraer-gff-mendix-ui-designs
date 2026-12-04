# CDU-L11 — Consultar Inventário
**EN:** View Inventory  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 146–147 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.146](img/p146-5f485ceab0.png)  
*p.146*

## Português (original)

```text
<!-- p.146 -->
Figure 61: Relatório conforme consulta de Requisitos

   •  CDU-L11 - Consultar Inventário
Nome do CDU: L11   Consultar Inventário
CDU Geral
Ator:                   Operador da Logística
Resumo:                 Este Caso de Uso descreve os passos necessários para um operador Consultar
                              Inventário.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir uma Tenda Padrão para o Operador
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Consulta de Consulta Inventário.
Pesquisar Inventário       [P02] O Operador escolhe por qual campo deseja pesquisar
                           [P03] O Operador informa os dados da pesquisa
                           [P04] O Operador aciona o botão “Pesquisar”
                           [P05] O Sistema exibe os registros encontrados.
                           [P06] O Caso de uso se encerra
Fluxo Alternativo [A01]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo
básico, o Operador
aciona o botão “Exportar”
Regras de Negócio       Atributos a serem           Observação
[RN01]                 pesquisados
No Fluxo Básico [P01],    Tenda                            Lista de Tendas
Pesquisar Solicitação de   Local do Estoque                 Lista de Locais de Estoque da Tenda Selecionada
Ferramentas
Regras de Negócio       Atributos a serem exibidos   Observação
[RN02]                Tenda                     Somente Informativo
No Fluxo Básico [P05],    Número da Ferramenta        Somente Informativo
Exibe os registros          Status da Ferramenta         Somente Informativo
Encontrados                          Local da Ferramenta          Somente Informativo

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
```

## English (translation)

```text
<!-- p.146 -->
Figure 61: Report based on Requirements query

   •   CDU-L11 - View Inventory
Use Case (CDU) Name: L11 View Inventory
General CDU
Actor:                      Logistics Operator
Summary:                This Use Case describes the steps required for an operator to View Inventory.

Preconditions:           Operator must log in to the system.
                        Access Permission
                   A Default Tool Crib exists for the Operator
Postconditions:
Basic Flow:               [P01] The System displays the Inventory Query screen.
Search Inventory           [P02] The Operator chooses which field to search by
                              [P03] The Operator enters the search data
                           [P04] The Operator clicks the "Search" button
                             [P05] The System displays the records found.
                           [P06] The Use case ends
Alternative Flow [A01]:    [P01] The System exports the data to the Microsoft Excel Application
In Step [P01] of the Basic
Basic Flow, the Operator
clicks the "Export" button
Business Rules           Attributes to be             Note
[RN01]                 searched
In Basic Flow [P01],        Tool Crib                        Tool Crib List
Search Request of         Stock Location                 Stock Location List for the Selected Tool Crib
Revision
Business Rules           Attributes to be displayed     Note
[RN02]                     Tool Crib                       Display Only
In Basic Flow [P05],        Tool Number                    Display Only
Displays the records        Tool Status                     Display Only
Found                            Tool Location                   Display Only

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
```
