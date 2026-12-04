# CDU-T02 — Cadastrar Séries
**EN:** Register Series  
**Módulo / Module:** Código T / T-Code  
**RFP pages:** 102–104 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.104](img/p104-1d8016d248.png)  
*p.104*

## Português (original)

```text
<!-- p.102 -->
Regras de Negócio         Atributos a serem        Observação
[RN02]:                   pesquisados
No Fluxo Alternativo[A01],   Código do CT
Pesquisar                   Descrição do CT
                               Validar Código T
                            Usuário
                          Data de Criação
                          Data de Atualização

   •  CDU-T02 - Cadastrar Séries
Nome do CDU: T02    Cadastrar Séries
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                               alterar e pesquisar Séries.
Pré-Condições:            Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Incluir Nova Série.
Incluir Séries                [P02] O Gestor entra com o Código de Série.
                            [P03] O Sistema informa a Descrição da Série.
                            [P04] O Gestor aciona o botão “Salvar”.
                            [P05] O Sistema valida o dado [E01]
                            [P06] O Sistema salva as informações na base de dados.
                            [P07] O Caso de uso se encerra
Fluxo Alternativo[A01]:    [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo    [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o   [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar Série”     [P04] O Gestor aciona o botão “Pesquisar”
                            [P05] O Sistema exibe os registros encontrados.
                            [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Alterar”             [P04] O Gestor altera os dados necessários
                            [P05] O Gestor aciona o botão “Alterar”
                            [P06] O Sistema valida os dados [E01].
                            [P07] O Sistema salva as informações na base de dados.
                            [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Excluir”              [P04] O Gestor aciona o botão “Excluir”
                            [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                            [P06] O Gestor aciona a tecla “Sim”

<!-- p.103 -->
[P07] O Sistema exclui o registro selecionado na base de dados
                            [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do     [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Gestor aciona o botão
“Exportar”
SubFluxo [SF01]:           [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do     [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o Gestor
acionou o Botão “Não”

Exceções [E01]:            [P01] O Gestor entra com Código da Série não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código de Série Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com Código da Série
inválido.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],     Código da Série            Sim          5
Incluir Nova Série          Descrição da Série          Sim           100
                   Nome do Usuário          Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem         Observação
[RN02]:                 pesquisados
No Fluxo                Código da Série
Alternativo[A01],           Descrição da Série
Pesquisar            Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio        Atributos a serem         Observação
[RN03]:                  exibidos
No Fluxo Alternativo        Descrição da Série
[A02], Alterar          Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio        Atributos a ser excluído    Observação
[RN04]:                 Código da Série
No Fluxo Alternativo
[A03], Excluir

<!-- p.104 -->
Figure 44: CADASTRO DE SÉRIE EM SISTEMA ATUAL

   •  CDU-T03 – Cadastrar Máquinas
Nome do CDU: T03       Cadastrar Máquinas
CDU Geral
Ator:                        Gestor
Resumo:                       Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                                   alterar e pesquisar Máquinas.
Pré-Condições:               Gestor deve efetuar o login no sistema.
                            Permissão de Acesso
Pós-Condições:
Fluxo Básico:                  [P01] O Sistema exibe a tela de Incluir Nova Máquina.
Incluir Máquinas               [P02] O Gestor entra com a Tenda pré-cadastrado.
                                [P03] O Gestor entra com o Código da Máquina.
                                [P04] O Sistema informa a Descrição da Máquina.
                                [P05] O Gestor entra com a Série da Máquina pré-cadastrada.
                                [P06] O Gestor entra com o Centro de Trabalho pré-cadastrado.
                                [P07] O Gestor entra com o Sistema da Máquina.
                                [P08] O Gestor entra com o número de potes da máquina.
                                [P09] O Gestor aciona o Botão “Adicionar Potes”
                                [P10] O Sistema gera uma lista com a quantidade de potes.
                                [P11] O Gestor aciona o botão “Salvar”.
```

## English (translation)

```text
<!-- p.102 -->
Business Rules                Aributes to be            Note
[RN02]:                     searched
In Alternative Flow [A01],    WC Code
Search               WC Description
                                 Validate T-Code
                             User
                             Creation Date
                           Update Date

   •   CDU-T02 - Register Series
Use Case (CDU) Name: T02 Register Series

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to add, delete, edit and
                             search Series.

Preconditions:             Manager must log in to the system.
                            Access Permission
Postconditions:
Basic Flow:                   [P01] The System displays the Add New Series screen.
Add Series                   [P02] The Manager enters the Series Code.
                              [P03] The System displays the Series Description.
                              [P04] The Manager clicks the "Save" buon.
                              [P05] The System validates the data [E01]
                                [P06] The System saves the information to the database.
                              [P07] The Use case ends
Alternative Flow [A01]:       [P01] The System displays the search screen
In Step [P01] of the Basic           [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the   [P03] The Manager enters the search data
"Search Series" buon        [P04] The Manager clicks the "Search" buon
                                 [P05] The System displays the records found.
                              [P06] The Use case ends
Alternative Flow [A02]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic         [P02] The System displays the records found.
Flow, the Manager clicks the   [P03] The Manager selects the desired record
"Edit" buon                 [P04] The Manager edits the necessary data
                              [P05] The Manager clicks the "Edit" buon
                              [P06] The System validates the data [E01].
                                [P07] The System saves the information to the database.
                              [P08] The Use case ends
Alternative Flow [A03]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic         [P02] The System displays the records found.
Flow, the Manager clicks the   [P03] The Manager selects the desired record
"Delete" buon              [P04] The Manager clicks the "Delete" buon
                              [P05] The System displays the message "Do you want to delete the selected record?"
                              [P06] The Manager presses "Yes"

<!-- p.103 -->
[P07] The System deletes the selected record from the database [P08]
                         The Use case ends

Alternati ve Flow [A04]:       [P01] The System exports the data to the Microso[ Excel Application
                             [P02] The System opens Microso[ Excel with the search data. [P03] TheIn Step [A01][P05] of the
                         Use case endsAlternative    Flow,    the
Manager clicks the "Export"
buon

SubFlow [SF01]:              [P01] The System does not change the record in the database.
In  Step  [A03][P05]  of  the   [P02] The System returns to the registration screen.
Alternative    flow,     the
Manager  clicked  the "No"
Buon

Exceptions [E01]:                 [P01] The Manager enters a non-numeric Series Code
In Step [P01] of the Basic   [P02] The System displays the Message "Invalid Series Code" [P03] The
Flow, the Manager enters   cursor remains in the field.
an invalid Series Code.

Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                             displayed
In  Basic Flow  [P01], Add   Series Code                    Yes           5
New Series
                               Series Description              Yes           100
                           User Name                    Yes           40       User login
                           Creation Date                  Yes                      Record Creation Date Record
                                                                           Update Date                         Update Date                   Yes

Business Rules [RN02]:       Aributes to be              Note
                           searched
In Alternative Flow  [A01],   Series Code
Search                               Series Description
                           User Name
                           Creation Date
                         Update Date
Business Rules [RN03]:       Aributes to be              Note
                             displayed
In Alternative Flow  [A02],   Series Description
Edit                           User Name
                           Creation Date
                         Update Date
Business Rules [RN04]:       Aributes to be deleted       Note
                               Series Code
In Alternative Flow  [A03],
Delete

<!-- p.104 -->
Figure 44: SERIES REGISTRATION IN CURRENT SYSTEM

  •   CDU-T03 – Register Machines
Use Case (CDU) Name: T03  Register Machines

General CDU
Actor:                      Manager
Summary:                        This Use Case describes the steps required for a Manager to add, delete, edit and
                                search Machines.

Preconditions:                Manager must log in to the system.
                               Access Permission
Postconditions:
Basic Flow:                      [P01] The System displays the Add New Machine screen.
Add Machines                    [P02] The Manager enters the pre-registered Tool Crib.
                                     [P03] The Manager enters the Machine Code.
                                  [P04] The System displays the Machine Description.
                                 [P05] The Manager enters the pre-registered Machine Series.
                                 [P06] The Manager enters the pre-registered Work Center.
                                    [P07] The Manager enters the Machine System.
                                 [P08] The Manager enters the machine's number of pockets.
                                  [P09] The Manager clicks the "Add Pockets" Buon
                                 [P10] The System generates a list with the number of pockets.
                                 [P11] The Manager clicks the "Save" buon.
```
