# CDU-T01 — Cadastrar CT
**EN:** Register Work Center (CT)  
**Módulo / Module:** Código T / T-Code  
**RFP pages:** 101–102 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.101](img/p101-443546b431.png)  
*p.101*

## Português (original)

```text
<!-- p.101 -->
Figure 43: Esquematização de Módulo de Código T

   •  CDU-T01 - Cadastrar CT

Nome do CDU: T01     Cadastrar CT
CDU Geral
Ator:                       Gestor
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor Altera e pesquisar
                           CT(Centro de Trabalho).
Pré-Condições:             Gestor deve efetuar o login no sistema.
                           Permissão de Acesso
                           Centro de Trabalho no SAP
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de alterar CT.
Alterar CT                    [P02] O Gestor entra com a opção de Validar Código T.
                              [P03] O Gestor aciona o botão “Salvar”.
                              [P04] O Sistema salva as informações na base de dados.
                              [P05] O Caso de uso se encerra
Fluxo Alternativo[A01]:     [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo      [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o     [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar Série”       [P04] O Gestor aciona o botão “Pesquisar”
                              [P05] O Sistema exibe os registros encontrados.
                              [P06] O Caso de uso se encerra
Fluxo Alternativo [A04]:     [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do       [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o Gestor    [P03] O Caso de uso se encerra
aciona o botão “Exportar”
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN01]:                    exibidos
No Fluxo Básico [P01],       Código da Série          Sim          5
Alterar CT                   Descrição da Série       Não          100
                               Validar Código T          Sim          1      Opção de Validar Código T
                    Nome do Usuário         Sim           40      Login do usuário
                          Data de Criação          Sim                   Data de Criação do Registro
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro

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
```

## English (translation)

```text
<!-- p.101 -->
Figure 43: T-Code Module Diagram

   •   CDU-T01 - Register CT
Use Case (CDU) Name: T01 Register WC

General CDU
Actor:                     Manager
Summary:                      This Use Case describes the steps required for a Manager to edit and search WCs (Work
                                 Centers).

Preconditions:              Manager must log in to the system.
                              Access Permission
                         Work Center in SAP
Postconditions:
Basic Flow:                     [P01] The System displays the Edit WC screen.
Edit WC                           [P02] The Manager enters the Validate T-Code option.
                                [P03] The Manager clicks the "Save" buon.
                                  [P04] The System saves the information to the database.
                                [P05] The Use case ends
Alternative Flow [A01]:         [P01] The System displays the search screen
In Step [P01] of the Basic        [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the        [P03] The Manager enters the search data
"Search Series" buon          [P04] The Manager clicks the "Search" buon
                                   [P05] The System displays the records found.
                                [P06] The Use case ends
Alternative Flow [A04]:         [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P05] of the        [P02] The System opens Microso[ Excel with the search data.
Alternative Flow, the Manager   [P03] The Use case ends
clicks the "Export" buon
Business Rules                Aributes to be             Required?       Limit    Note
[RN01]:                       displayed
In Basic Flow [P01],              Series Code                  Yes           5
Edit WC                         Series Description         No           100
                                 Validate T-Code               Yes           1Validate T-Code Option 40
                             User Name                   Yes                      User login
                             Creation Date                Yes                      Record Creation Date Record
                                                                           Update Date                           Update Date                 Yes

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
```
