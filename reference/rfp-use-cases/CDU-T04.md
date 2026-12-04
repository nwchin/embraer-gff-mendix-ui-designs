# CDU-T04 — Cadastrar FCN – Ferramenta de Comando Numérico
**EN:** Register FCN – Numerical Control Tool  
**Módulo / Module:** Código T / T-Code  
**RFP pages:** 109–112 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.109](img/p109-67d82fe061.png)  
*p.109*
![p.112](img/p112-e932d3bc40.png)  
*p.112*

## Português (original)

```text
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

<!-- p.110 -->
Fluxo Alternativo[A01]:     [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo      [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o     [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar”            [P04] O Gestor aciona o botão “Pesquisar”
                              [P05] O Sistema exibe os registros encontrados.
                              [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:     [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo      [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o     [P03] O Gestor seleciona o registro desejado
botão “Alterar”               [P04] O Gestor altera os dados necessários.
                              [P05] O Gestor aciona o botão “Alterar”
                              [P06] O Sistema valida os dados [E01], [E02], [E03], [E04]
                              [P07] O Sistema salva as informações na base de dados.
                              [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:     [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo      [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o     [P03] O Gestor seleciona o registro desejado
botão “Excluir”                [P04] O Gestor aciona o botão “Excluir”
                              [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                              [P06] O Gestor aciona a tecla “Sim”
                              [P07] O Sistema exclui o registro selecionado na base de dados.
                              [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:     [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do       [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o Gestor    [P03] O Caso de uso se encerra
aciona o botão “Exportar”
Fluxo Alternativo [A05]:     [P01] O Sistema exibe uma caixa de diálogo para a escolha do arquivo
No Passo [P01] do Fluxo      [P02] O Sistema exibe o arquivo a ser selecionado
Básico, O Gestor aciona o     [P03] O Gestor escolhe o arquivo
botão “Upload Arquivo”      [P04] O Sistema exibe o arquivo selecionado.
                              [P05] O Caso de uso se encerra.
Fluxo Alternativo [A06]:     [P01] O Sistema exibe uma lista de acessórios.
No Passo [P01] do Fluxo      [P02] O Gestor escolhe os acessórios do FCN pelo PN ou Descrição (Filtro).
Básico, O Gestor aciona o     [P03] O Sistema exibe uma lista com os acessórios escolhidos
botão “Incluir Acessórios”
SubFluxo [SF01]:            [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do       [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o Gestor     [P03] O Caso de uso se encerra
aciona o Botão “Não”
Exceções [E01]:              [P01] O Gestor entra com o comprimento não numérico.
No Passo [P06] do Fluxo      [P02] O Sistema exibe a Mensagem “Comprimento Inferior Inválido”.
Básico o Gestor entra com    [P03] O cursor continua no campo.
o Comprimento –
Tolerância Inferior inválido
Exceções [E02]:              [P01] O Gestor entra com o comprimento não numérico.
No Passo [P07] do Fluxo      [P02] O Sistema exibe a Mensagem “Comprimento Superior Inválido”.
Básico o Gestor entra com    [P03] O cursor continua no campo.
o Comprimento –

<!-- p.111 -->
Tolerância Superior
inválido
Exceções [E03]:              [P01] O Gestor entra com o diâmetro não numérico.
No Passo [P08] do Fluxo      [P02] O Sistema exibe a Mensagem “Diâmetro Inferior Inválido”.
Básico o Gestor entra com    [P03] O cursor continua no campo.
o Diâmetro – Tolerância
Inferior inválido
Exceções [E04]:              [P01] O Gestor entra com o diâmetro não numérico.
No Passo [P09] do Fluxo      [P02] O Sistema exibe a Mensagem “Diâmetro Superior Inválido”.
Básico o Gestor entra com    [P03] O cursor continua no campo.
o Diâmetro – Tolerância
Superior inválido
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN01]:                    exibidos
No Fluxo Básico [P01],       Código FCN             Sim          5
Incluir Nova FCN              Utilização FCN           Sim           20
                               Série                   Sim                         Lista de Códigos de Série
                            Descrição do FCN         Sim           100
                        Comprimento Tolerância   Sim             4,3
                                  Inferior
                        Comprimento Tolerância   Sim             4,3
                             Superior
                          Diâmetro Tolerância       Sim             4,3
                                  Inferior
                          Diâmetro Tolerância       Sim             4,3
                             Superior
                            Arquivos                Sim                         Lista de Arquivos FCN
                    Nome do Usuário         Sim           40      Login do usuário
                          Data de Criação          Sim                   Data de Criação do Registro
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio         Atributos a serem        Observação
[RN02]:                   pesquisados
No Fluxo Alternativo[A01],   Código FCN
Pesquisar                      Utilização FCN
                               Série
                            Descrição do FCN
                        Comprimento Tolerância
                                  Inferior
                        Comprimento Tolerância
                             Superior
                          Diâmetro Tolerância
                                  Inferior
                          Diâmetro Tolerância
                             Superior
                         Código do Acessório
                    Nome do Usuário
                          Data de Criação

<!-- p.112 -->
Data de Atualização
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN03]:                    exibidos
No Fluxo Alternativo [A02],    Utilização FCN           Sim           20
Alterar                        Série                   Sim                         Lista de Códigos de Série
                            Descrição do FCN         Sim           100
                        Comprimento Tolerância   Sim             4,3
                                  Inferior
                        Comprimento Tolerância   Sim             4,3
                             Superior
                          Diâmetro Tolerância       Sim             4,3
                                  Inferior
                          Diâmetro Tolerância       Sim             4,3
                             Superior
                            Descrição do Acessório    Sim
                            Arquivos                Sim                         Lista de Arquivos FCN
                    Nome do Usuário         Sim           40      Login do usuário
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN04]:                    exibidos
No Fluxo Alternativo [A06],   Código Embraer do       Sim          9
Incluir                       Acessório
                    PN do Acessório         Não                 Somente Informativo
                            Descrição do Acessório    Não                 Somente Informativo

                                 Figure 49: Cadastro de FNC em sistema atual

   •  CDU-T05 - Cadastrar Ferramentas CNC
Nome do CDU: T05    Cadastrar Ferramentas CNC
CDU Geral
```

## English (translation)

```text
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

<!-- p.110 -->
Alternati ve Flow [A01]:         [P01] The System displays the search screen
In Step [P01] of the Basic    [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the                                   [P03] The Manager enters the search data
"Search" buon
                               [P04] The Manager clicks the "Search" buon
                                   [P05] The System displays the records found.
                               [P06] The Use case ends
Alternati ve Flow [A02]:         [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager clicks the                                 [P03] The Manager selects the desired record
"Edit" buon
                               [P04] The Manager edits the necessary data.
                               [P05] The Manager clicks the "Edit" buon
                               [P06] The System validates the data [E01], [E02], [E03], [E04]
                                 [P07] The System saves the information to the database.
                               [P08] The Use case ends
Alternati ve Flow [A03]:         [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager clicks the                                 [P03] The Manager selects the desired record
"Delete" buon
                               [P04] The Manager clicks the "Delete" buon
                               [P05] The System displays the message "Do you want to delete the selected record?"
                               [P06] The Manager presses "Yes"

                               [P07] The System deletes the selected record from the database.
                               [P08] The Use case ends
Alternati ve Flow [A04]:         [P01] The System exports the data to the Microso[ Excel Application
In  Step  [A01][P05]  of  the    [P02] The System opens Microso[ Excel with the search data.
Alternative     Flow,    the                               [P03] The Use case ends
Manager clicks the "Export"
buon   Alternative   Flow
[A05]:                         [P01] The System displays a dialog box for choosing the file
In Step [P01] of the Basic       [P02] The System displays the file to be selected
Flow, the Manager clicks the                               [P03] The Manager chooses the file
"Upload File" buon
                                  [P04] The System displays the selected file.
                               [P05] The Use case ends.
Alternati ve Flow [A06]:           [P01] The System displays a list of accessories.
In Step [P01] of the Basic    [P02] The Manager chooses the FCN accessories by PN or Description (Filter). [P03] The
Flow, the Manager clicks the   System displays a list of the chosen accessories
"Add  Accessories"  buon
SubFlow [SF01]:
                                [P01] The System does not change the record in the database.
In  Step  [A03][P05]  of  the    [P02] The System returns to the registration screen.
Alternative    flow,     the                               [P03] The Use case ends
Manager   clicks  the  "No"
Buon Exceptions [E01]:
                               [P01] The Manager enters a non-numeric length.
In Step [P06] of the Basic    [P02] The System displays the Message "Invalid Lower Length".
Flow, the Manager enters an                               [P03] The cursor remains in the field.
invalid  Length  –  Lower
Tolerance Exceptions [E02]:

                               [P01] The Manager enters a non-numeric length.
In Step [P07] of the Basic    [P02] The System displays the Message "Invalid Upper Length".
Flow, the Manager enters an                               [P03] The cursor remains in the field.
invalid Length –

<!-- p.111 -->
Upper Tolerance

Exceptions [E03]:                 [P01] The Manager enters a non-numeric diameter.
In Step [P08] of the Basic    [P02] The System displays the Message "Invalid Lower Diameter". [P03]
Flow, the Manager enters an   The cursor remains in the field.
invalid  Diameter  –  Lower
Tolerance Exceptions [E04]:

                                  [P01] The Manager enters a non-numeric diameter.
In Step [P09] of the Basic    [P02] The System displays the Message "Invalid Upper Diameter". [P03]
Flow, the Manager enters an   The cursor remains in the field.
invalid  Diameter  – Upper
Tolerance  Business  Rules
[RN01]:
                             Aributes to be             Required?       Limit    Note
                               displayed
In  Basic  Flow  [P01], Add   FCN Code                    Yes           5
New FCN
                         FCN Usage                   Yes           20
                                 Series                       Yes               Series Code List 100
                         FCN Description              Yes
                             Length Tolerance             Yes              4,3
                           Lower
                             Length Tolerance             Yes              4,3
                          Upper
                            Diameter Tolerance           Yes              4,3
                           Lower
                            Diameter Tolerance           Yes              4,3
                          Upper
                                     Files                         Yes           FCN File List 40
                             User Name                   Yes                      User login
                             Creation Date                Yes                      Record Creation Date Record
                                                                           Update Date                           Update Date                 Yes

Business Rules [RN02]:         Aributes to be            Note
                             searched
In  Alternative Flow  [A01],   FCN Code
Search                         FCN Usage
                                 Series
                         FCN Description
                             Length Tolerance
                           Lower
                             Length Tolerance
                          Upper
                            Diameter Tolerance
                           Lower
                            Diameter Tolerance
                          Upper
                              Accessory Code
                             User Name
                             Creation Date

<!-- p.112 -->
Update Date
Business Rules                Aributes to be             Required?       Limit    Note
[RN03]:                       displayed
In Alternative Flow [A02],      FCN Usage                   Yes           20
Edit                             Series                       Yes               Series Code List 100
                         FCN Description              Yes
                             Length Tolerance             Yes              4,3
                           Lower
                             Length Tolerance             Yes              4,3
                           Upper
                             Diameter Tolerance           Yes              4,3
                           Lower
                             Diameter Tolerance           Yes              4,3
                           Upper
                              Accessory Description         Yes
                                     Files                         Yes           FCN File List 40
                             User Name                   Yes                      User login
                           Update Date                 Yes                      Record Update Date

Business Rules                Aributes to be             Required?       Limit    Note
[RN04]:                       displayed
In Alternative Flow [A06],      Embraer Code of the          Yes           9
Add                          Accessory
                              Accessory PN            No                         Display Only
                              Accessory Description      No                         Display Only

                                     Figure 49: FCN Registraࢡon in Current System

   •   CDU-T05 - Register CNC Tools
Use Case (CDU) Name: T05 Register CNC Tools

General CDU
```
