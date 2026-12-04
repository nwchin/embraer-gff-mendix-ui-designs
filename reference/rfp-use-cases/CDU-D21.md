# CDU-D21 — Cadastrar Fornecedor
**EN:** Register Supplier  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 98–101 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.98](img/p094-e3c82a4202.png)  
*p.98*
![p.101](img/p101-443546b431.png)  
*p.101*

## Português (original)

```text
<!-- p.98 -->
Número da FRS.
                      Número do Lote
                         (Pagamento de Serviço)
                    Nome do Inspetor
                    Nome do Usuário
                          Observação
                    Nome do Usuário
                          Data de Atualização

                              Figure 42: Requisição de Afiação em sistema atual II

   •  CDU-D21 - Cadastrar Fornecedor

Nome do CDU: D21   Cadastrar Fornecedor
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                               alterar e pesquisar Fornecedor.
Pré-Condições:            Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Incluir Novo Fornecedor.
Incluir Séries                [P02] O Gestor entra com o Código do Fornecedor.
                            [P03] O Gestor entra a Descrição do Fornecedor.
                            [P03] O Gestor entra com opção Ativo ou Inativo do Fornecedor
                            [P04] O Gestor aciona o botão “Salvar”.

<!-- p.99 -->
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
No Fluxo Básico [P01],     Código do Fornecedor      Sim          5       Numérico
Incluir Nova Série          Descrição do Fornecedor    Sim           100    Campo Texto
                         Fornecedor Ativo ou        Sim          1        0-Ativo / 1-Inativo
                              Inativo
                   Nome do Usuário          Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro

<!-- p.100 -->
Data de Atualização        Sim                   Data de Atualização do
                                                                                   Registro
 Regras de Negócio        Atributos a serem         Observação
 [RN02]:                 pesquisados
 No Fluxo                Código do Fornecedor
 Alternativo[A01],           Descrição do Fornecedor
 Pesquisar                 Fornecedor Ativo ou
                               Inativo
                   Nome do Usuário
                          Data de Criação
                          Data de Atualização
 Regras de Negócio        Atributos a serem         Observação
 [RN03]:                  exibidos
 No Fluxo Alternativo       Código do Fornecedor
 [A02], Alterar              Descrição do Fornecedor
                          Fornecedor Ativo ou
                               Inativo
                   Nome do Usuário
                          Data de Criação
                          Data de Atualização
 Regras de Negócio        Atributos a ser excluído    Observação
 [RN04]:                 Código do Fornecedor
 No Fluxo Alternativo
 [A03], Excluir

    05..3. CÓDIGO T
Esse módulo é utilizado pela Engenharia de Manufatura, que é a responsável por cadastrar as
informações das listas de ferramentas por máquinas, contendo as informações das ferramentas
que serão montadas para a área de usinagem. Nesse módulo são cadastrados e armazenados os
padrões de montagem, código das máquinas e ferramentas, especificações de peças e ferramentas
e etc.

Nesse módulo existe integração com a máquina de Preset (equipamento de medição), que faz as
verificações das especificações de ferramentas.

Existe ainda nesse módulo a integração do GFF com o sistema de gravação do Balluf (sistema de
identificação RFID), que são dispositivos semelhantes a etiquetas e que dispõem de chips onde são
gravadas informações do GFF, comumente chamadas de etiquetas eletrônicas.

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
```

## English (translation)

```text
<!-- p.98 -->
FRS Number.
                             Batch Number
                                 (Service Payment)
                                Inspector Name
                             User Name
                           Note
                             User Name
                           Update Date

                                Figure 42: Sharpening Requisiࢡon in Current System II

  •  CDU-D21 - Register Supplier
Use Case (CDU) Name: D21 Register Supplier

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to add, delete, edit and
                             search Suppliers.

Preconditions:             Manager must log in to the system.
                            Access Permission
Postconditions:
Basic Flow:                     [P01] The System displays the Add New Supplier screen.
Add Series                         [P02] The Manager enters the Supplier Code.
                              [P03] The Manager enters the Supplier Description.
                             [P03] The Manager selects the Supplier's Active or Inactive option
                             [P04] The Manager clicks the "Save" buon.

<!-- p.99 -->
[P05] The System validates the data [E01]
                                [P06] The System saves the information to the database.
                             [P07] The Use case ends
Alternati ve Flow [A01]:       [P01] The System displays the search screen
In Step [P01] of the Basic       [P02] The Manager chooses which field to search by.
Flow,  the Manager  clicks                             [P03] The Manager enters the search data
the "Search Series" buon
                             [P04] The Manager clicks the "Search" buon
                                 [P05] The System displays the records found.
                             [P06] The Use case ends
Alternati ve Flow [A02]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Flow,  the Manager  clicks                             [P03] The Manager selects the desired record
the "Edit" buon
                             [P04] The Manager edits the necessary data
                             [P05] The Manager clicks the "Edit" buon
                             [P06] The System validates the data [E01].
                                [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternati ve Flow [A03]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Flow,  the Manager  clicks                             [P03] The Manager selects the desired record
the "Delete" buon
                             [P04] The Manager clicks the "Delete" buon
                             [P05] The System displays the message "Do you want to delete the selected record?"
                             [P06] The Manager presses "Yes"

                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternati ve Flow [A04]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P05] of the   [P02] The System opens Microso[ Excel with the search data.
Alternative    Flow,    the                             [P03] The Use case ends
Manager clicks the "Export"
buon

SubFlow [SF01]:              [P01] The System does not change the record in the database.
In  Step  [A03][P05]  of  the   [P02] The System returns to the registration screen.
Alternative    flow,     the
Manager  clicked  the "No"
Buon

Exceptions [E01]:                 [P01] The Manager enters a non-numeric Series Code
In Step [P01] of the Basic   [P02] The System displays the Message "Invalid Series Code"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an invalid Series Code.

Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                             displayed
In  Basic Flow  [P01], Add   Supplier Code                  Yes           5        Numeric
New Series
                              Supplier Description            Yes           100      Text Field
                              Supplier Active or              Yes           1        0-Active / 1-Inactive
                              Inactive
                           User Name                    Yes           40       User login
                           Creation Date                  Yes                      Record Creation Date

<!-- p.100 -->
Update Date                   Yes                      Record Update Date

 Business Rules              Aributes to be              Note
 [RN02]:                    searched
  In Alternative                 Supplier Code
 Flow [A01],                   Supplier Description
 Search                        Supplier Active or
                               Inactive
                            User Name
                             Creation Date
                           Update Date
 Business Rules              Aributes to be              Note
 [RN03]:                     displayed
  In Alternative Flow            Supplier Code
 [A02], Edit                    Supplier Description
                                Supplier Active or
                               Inactive
                            User Name
                             Creation Date
                           Update Date
 Business Rules              Aributes to be deleted       Note
 [RN04]:                      Supplier Code
  In Alternative Flow
 [A03], Delete

    05..3. T-CODE
This module is used by Manufacturing Engineering, which is responsible for registering the tool list
informati on per machine, containing information on the tools that will be assembled for the machining
area. This module registers and stores assembly standards, machine and tool codes, part and tool
specificati ons, etc.

This module  integrates  with  the  Preset  machine  (measuring  equipment),  which  verifies  tool
specificati ons.

This module also includes the integration of GFF with the Balluf writi ng system (RFID identi fication
system): tag-like devices with chips onto which GFF information is wrien, commonly called electronic
tags.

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
```
