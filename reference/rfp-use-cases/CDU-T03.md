# CDU-T03 — Cadastrar Máquinas
**EN:** Register Machines  
**Módulo / Module:** Código T / T-Code  
**RFP pages:** 104–109 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.104](img/p104-1d8016d248.png)  
*p.104*
![p.107](img/p107-45b0a649f4.png)  
*p.107*
![p.108](img/p108-19e279e1c4.png)  
*p.108*
![p.108](img/p108-4b4d68b486.png)  
*p.108*
![p.109](img/p109-67d82fe061.png)  
*p.109*

## Português (original)

```text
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

<!-- p.105 -->
[P12] O Sistema valida os dados [E01], [E02], [E03], [E04], [E05]
                                [P13] O Sistema salva as informações na base de dados.
                                [P14] O Caso de uso se encerra
Fluxo Alternativo[A01]:       [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo        [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o       [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar”              [P04] O Gestor aciona o botão “Pesquisar”
                                [P05] O Sistema exibe os registros encontrados.
                                [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:       [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo        [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o       [P03] O Gestor seleciona o registro desejado.
botão “Alterar”                 [P04] O Gestor altera os dados necessários.
                                [P05] O Gestor aciona o botão “Alterar”
                                [P06] O Sistema valida os dados.
                                [P07] O Sistema salva as informações na base de dados.
                                [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:       [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo        [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o       [P03] O Gestor seleciona o registro desejado
botão “Excluir”                 [P04] O Gestor aciona o botão “Excluir”
                                [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                                [P06] O Gestor aciona a tecla “Sim”
                                [P07] O Sistema exclui o registro selecionado na base de dados caso não houver
                              dependências).
                           Caso houver dependências exibir a mensagem “Registro não pode ser excluído,
                               pois possui dependências! ”

                                [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:      [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do        [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o Gestor      [P03] O Caso de uso se encerra
aciona o botão “Exportar”
Fluxo Alternativo [A05]:      [P01] O Sistema excluir todos os potes da Máquina.
No Passo [P01] do Fluxo        [P02] O Sistema Limpa a Lista de Potes.
Básico, O Gestor aciona o       [P03] O Caso de uso se encerra
Botão Excluir Potes
SubFluxo [SF01]:              [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do        [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o Gestor      [P03] O Caso de uso se encerra
aciona o Botão “Não”
Exceções [E01]:                [P01] O Gestor entra com o comprimento não numérico.
No Passo [P10] do Fluxo        [P01] O Sistema exibe a Mensagem “Comprimento Inferior Inválido”.
Básico o Gestor entra com o    [P02] O cursor continua no campo.
Comprimento – Tolerância
Inferior inválido
Exceções [E02]:                [P01] O Gestor entra com o comprimento não numérico.
No Passo [P11] do Fluxo        [P02] O Sistema exibe a Mensagem “Comprimento Superior Inválido”.
Básico o Gestor entra com o    [P03] O cursor continua no campo.

<!-- p.106 -->
Comprimento – Tolerância
Superior inválido
Exceções [E03]:                [P01] O Gestor entra com o sistema não numérico.
No Passo [P08] do Fluxo        [P02] O Sistema exibe a Mensagem “Sistema da Máquina Inválido”.
Básico o Gestor entra com o    [P03] O cursor continua no campo.
sistema inválido
Regras de Negócio [RN01]:   Atributos a        Obrigatório?   Limite  Observação
No Fluxo Básico [P01], Incluir   serem exibidos
Nova Máquina              Tenda            Sim          6         Lista de Tendas
                           Código da         Sim          20     Campo Texto
                          Máquina
                              Descrição da       Sim           100    Campo Texto
                          Máquina
                           Código da Série    Sim          5         Lista de Códigos de Série
                             Centro de         Sim          8         Lista de Centros de Trabalho
                             Trabalho (CT)
                           Código do        Sim          3      Campo Numérico
                             Sistema
                       Número de Potes   Sim          3
                             Login do Usuário   Sim          8       Login do usuário
                         de Criação
                             Login do Usuário   Sim          8       Login do usuário
                          da Última
                                atualização
                            Data de Criação    Sim                   Data de Criação do Registro
                            Data de           Sim                   Data da Última Atualização do
                               Atualização                                  Registro
Regras de Negócio [RN02]:   Atributos a       Observação
No Fluxo Alternativo[A01],     serem
Pesquisar Máquina           pesquisados
(Atributos de Pesquisa mais    Tenda
Exibição)                   Código da
                          Máquina
                              Descrição da
                          Máquina
                             Centro de
                             Trabalho
                           Código do
                             Sistema
                             Login do Usuário
                         de Criação
                             Login do Usuário
                         de Atualização
                            Data de Criação
                            Data de
                               Atualização
Regras de Negócio [RN03]:   Atributos a       Observação
                         serem alterados

<!-- p.107 -->
No Fluxo Alternativo [A02],     Descrição da
Alterar Máquina             Máquina
                           Código da Série
                             Centro de
                             Trabalho (CT)
                           Código do
                             Sistema
                       Número de Potes
                             Login do Usuário
                         de Atualização
                            Data de
                               Atualização
Regras de Negócio [RN04]:   Atributos a ser    Observação
No Fluxo Alternativo [A03],     excluído
Excluir
                           Código da
                          Máquina

                               Figure 45: Cadastro de Máquina em sistema atual

<!-- p.108 -->
Figure 46: Cadastro de Máquinas da Série

  Figure 47: Cadastro de Máquina x CT

<!-- p.109 -->
Figure 48: Cadastro de Magazine

   •  CDU-T04 – Cadastrar FCN – Ferramenta de Comando Numérico
Nome do CDU: T04     Cadastrar FCN – Ferramenta de Comando Numérico
CDU Geral
Ator:                       Gestor
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                                 alterar e pesquisar FCN´s.
Pré-Condições:             Gestor deve efetuar o login no sistema.
                           Permissão de Acesso
                                     Existir Códigos de Séries Cadastrados
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de Incluir Novo FCN.
Incluir FCN                   [P02] O Gestor entra com o Código FCN.
                              [P03] O Gestor entra com a Utilização FCN.
                              [P04] O Gestor entra com o Código de Série pré-cadastrado.
                              [P05] O Gestor entra com a Descrição FCN.
                              [P06] O Gestor entra com o Comprimento – Tolerância Inferior.
                              [P07] O Gestor entra com o Comprimento – Tolerância Superior.
                              [P08] O Gestor entra com o Diâmetro – Tolerância Inferior.
                              [P09] O Gestor entra com o Diâmetro – Tolerância Superior.
                              [P10] O Gestor entra com o arquivo relacionado ao FCN.
                              [P11] O Gestor aciona o botão “Salvar”.
                              [P12] O Sistema valida os dados [E01], [E02], [E03], [E04]
                              [P13] O Sistema salva as informações na base de dados.
                              [P14] O Caso de uso se encerra
```

## English (translation)

```text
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

<!-- p.105 -->
[P12] The System validates the data [E01], [E02], [E03], [E04], [E05]
                                 [P13] The System saves the information to the database.
                                 [P14] The Use case ends
Alternati ve Flow [A01]:           [P01] The System displays the search screen
In Step [P01] of the Basic Flow,    [P02] The Manager chooses which field to search by.
the   Manager    clicks   the                                     [P03] The Manager enters the search data
"Search" buon
                                 [P04] The Manager clicks the "Search" buon
                                     [P05] The System displays the records found.
                                 [P06] The Use case ends
Alternati ve Flow [A02]:           [P01] The Manager starts a Search.
In Step [P01] of the Basic Flow,       [P02] The System displays the records found.
the Manager clicks the "Edit"                                   [P03] The Manager selects the desired record.
buon
                                  [P04] The Manager edits the necessary data.
                                 [P05] The Manager clicks the "Edit" buon
                                 [P06] The System validates the data.
                                 [P07] The System saves the information to the database.
                                 [P08] The Use case ends
Alternati ve Flow [A03]:           [P01] The Manager starts a Search.
In Step [P01] of the Basic Flow,       [P02] The System displays the records found.
the   Manager    clicks   the                                   [P03] The Manager selects the desired record
"Delete" buon
                                 [P04] The Manager clicks the "Delete" buon
                                 [P05] The System displays the message "Do you want to delete the selected record?"
                                 [P06] The Manager presses "Yes"

                                 [P07] The System deletes the selected record from the database  if there are no
                                dependencies).

                                                   If there are dependencies, display the message "Record cannot be deleted because it
                              has dependencies!"

                                 [P08] The Use case ends
Alternati ve Flow [A04]:           [P01] The System exports the data to the Microso[ Excel Application
In  Step  [A01][P05]  of  the    [P02] The System opens Microso[ Excel with the search data.
Alternative Flow, the Manager                                 [P03] The Use case ends
clicks  the  "Export"  buon
Alternati ve Flow [A05]:
                                  [P01] The System deletes all of the Machine's pockets.
In Step [P01] of the Basic Flow,    [P02] The System Clears the Pocket List.
the Manager clicks the Delete                                 [P03] The Use case ends
Pockets   Buon   SubFlow
[SF01]:
                                 [P01] The System does not change the record in the database.
In  Step  [A03][P05]  of  the    [P02] The System returns to the registration screen.
Alternative flow, the Manager                                 [P03] The Use case ends
clicks   the   "No"   Buon
Exceptions [E01]:
                                 [P01] The Manager enters a non-numeric length.
In Step [P10] of the Basic Flow,    [P01] The System displays the Message "Invalid Lower Length".
the Manager enters an invalid                                 [P02] The cursor remains in the field.
Length – Lower Tolerance

Exceptions [E02]:                 [P01] The Manager enters a non-numeric length.
In Step [P11] of the Basic Flow,    [P02] The System displays the Message "Invalid Upper Length".
the Manager enters an                                 [P03] The cursor remains in the field.

<!-- p.106 -->
invalid   Length   –   Upper
Tolerance

Exceptions [E03]:                   [P01] The Manager enters a non-numeric system.
In Step [P08] of the Basic Flow,   [P02] The System displays the Message "Invalid Machine System". [P03]
the Manager enters an invalid   The cursor remains in the field.
system

Business Rules [RN01]:          Aributes to         Required?       Limit    Note
In Basic Flow [P01], Add New   be displayed
Machine                                  Tool Crib              Yes          6         Tool Crib List
                           Code of the           Yes          20        Text Field
                            Machine
                                 Description of the     Yes          100      Text Field
                            Machine
                                   Series Code           Yes          5Series Code List 8
                          Work                 Yes                  Work Center List
                               Center (WC)
                           Code of the           Yes          3        Numeric Field
                             System
                         Number of Pockets    Yes          3
                              User Login            Yes          8        User login
                               Creation
                              User Login            Yes          8        User login
                                   Last
                              update
                               Creation Date         Yes                     Record  Creation  Date  Record
                                                                                      Last Update Date                              Date of               Yes
                             Update
Business Rules [RN02]:          Aributes to        Note
In   Alternative  Flow   [A01],   be
Search Machine (Search  plus                              searched
Display Aributes)
                                  Tool Crib
                           Code of the
                            Machine
                                 Description of the
                            Machine
                          Work
                               Center
                           Code of the
                             System
                              User Login
                               Creation
                              User Login
                             Update
                               Creation Date
                              Date of
                             Update
Business Rules [RN03]:          Aributes to        Note
                           be edited

<!-- p.107 -->
In Alternative Flow [A02], Edit   Description of the
Machine                            Machine
                                   Series Code
                          Work
                               Center (WC)
                           Code of the
                             System
                         Number of Pockets
                              User Login
                             Update
                              Date of
                             Update
Business Rules [RN04]:          Aributes to be     Note
In   Alternative  Flow   [A03],   deleted
Delete

                           Code of the
                            Machine

                                  Figure 45: Machine Registraࢡon in Current System

<!-- p.108 -->
Figure 46: Series Machine Registraࢡon

  Figure 47: Machine x WC Registraࢡon

<!-- p.109 -->
Figure 48: Magazine Registraࢡon

  •   CDU-T04 – Register FCN – Numerical Control Tool
Use Case (CDU) Name: T04 Register FCN – Numerical Control Tool

General CDU
Actor:                     Manager
Summary:                      This Use Case describes the steps required for a Manager to add, delete, edit and
                              search FCNs.

Preconditions:              Manager must log in to the system.
                              Access Permission
                               Registered Series Codes exist
Postconditions:
Basic Flow:                      [P01] The System displays the Add New FCN screen.
Add FCN                       [P02] The Manager enters the FCN Code.
                               [P03] The Manager enters the FCN Usage.
                               [P04] The Manager enters the pre-registered Series Code.
                               [P05] The Manager enters the FCN Description.
                               [P06] The Manager enters the Length – Lower Tolerance.
                               [P07] The Manager enters the Length – Upper Tolerance.
                               [P08] The Manager enters the Diameter – Lower Tolerance.
                               [P09] The Manager enters the Diameter – Upper Tolerance.
                               [P10] The Manager enters the file related to the FCN.
                               [P11] The Manager clicks the "Save" buon.
                               [P12] The System validates the data [E01], [E02], [E03], [E04]
                                 [P13] The System saves the information to the database.
                               [P14] The Use case ends
```
