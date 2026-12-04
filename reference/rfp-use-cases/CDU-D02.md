# CDU-D02 — Cadastrar Ferramenta no Local
**EN:** Register Tool at Location  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 50–55 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.50](img/p050-8e8582e55f.png)  
*p.50*
![p.54](img/p054-06b9644ac2.png)  
*p.54*
![p.54](img/p054-858a30306a.png)  
*p.54*

## Português (original)

```text
<!-- p.50 -->
No passo [P05] do Fluxo    Código do local            Sim          6      Número
básico, O Gestor aciona o
Botão Excluir

                                Figure 10: Manutenção de Cadastros e Tabelas

   •  CDU-D02 - Cadastrar Ferramenta no Local
Nome do CDU:D02    Cadastrar Ferramenta no Local
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Cadastrar um Local
                       da Ferramenta
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Cadastro de Local da Ferramenta
Incluir Local                 [P02] O Sistema informa a Tenda do Operador
                            [P03] O Gestor entra o Código do Local (Descrição)
                            [P04] O Gestor entra com o Código Embraer ou PN da Ferramenta
                            [P05] O Sistema informa a Descrição da Ferramenta.

<!-- p.51 -->
[P06] O Gestor entra com o UnderSize (Letra de Afiação)
                            [P07] O Gestor entra com o Saldo Atual
                            [P08] O Gestor entra com o Estoque Mínimo.
                            [P09] O Gestor entra com o Estoque Máximo.
                            [P10] O Gestor aciona o Botão “Salvar”.
                            [P11] O Sistema valida os dados[E01].
                            [P12] O Sistema exibe as informações.
                            [P13] O Caso de uso se encerra.
Fluxo Alternativo[A01]:    [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo    [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o   [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar”           [P04] O Gestor aciona o botão “Pesquisar”
                            [P05] O Sistema exibe os registros encontrados.
                            [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Alterar”             [P04] O Gestor altera os dados necessários
                            [P05] O Gestor aciona o botão “Alterar”
                            [P06] O Sistema valida os dados [E01][E02][E03][E04].
                            [P07] O Sistema salva as informações na base de dados.
                            [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Excluir”              [P04] O Gestor aciona o botão “Excluir”
Com Saldo Zero            [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                            [P06] O Gestor aciona a tecla “Sim”
                            [P07] O Sistema exclui o registro selecionado na base de dados
                            [P08] O Caso de uso se encerra
Fluxo Alternativo[A04]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Excluir”              [P04] O Gestor aciona o botão “Excluir”
Com Saldo”                 [P05] O Sistema emite uma mensagem “Não é permitido excluir Ferramenta no Local
                           pois existe Saldo! ”
                            [P08] O Caso de uso se encerra
Fluxo Alternativo [A05]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do     [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Gestor aciona o botão
“Exportar”
Fluxo Alternativo[A06]:    [P01] O Gestor entra com o Código da Ferramenta (Ativo)
No Passo [P01] do Fluxo    [P02] O Sistema informa o Código Embraer, PN e a Descrição da Ferramenta
básico, o Gestor entra       [P02] O Sistema bloqueia o cadastro do Saldo (Somente 1 de Saldo)
com Código da             [P05] O Gestor aciona o Botão “Salvar”.
Ferramenta (Ativo)          [P06] O Sistema valida os dados[E01].
                            [P06] O Sistema exibe as informações.
                            [P07] O Caso de uso se encerra.

<!-- p.52 -->
SubFluxo [SF01]:           [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do     [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o Gestor
aciona o Botão “Não”

Exceções [E01]:            [P01] O Gestor entra com Código do Local não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código do Local Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com Código do Local
Inválido.
Exceções [E02]:            [P01] O Gestor entra com Código do Local não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Saldo Atual Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com o Saldo Atual
Invalido.
Exceções [E03]:            [P01] O Gestor entra com Código do Local não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Saldo Mínimo Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com o Saldo Mínimo
Invalido.
Exceções [E04]:            [P01] O Gestor entra com Código do Local não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Saldo Máximo Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com o Saldo Máximo
Invalido.
Regras de Negócio        Atributos a serem         Observação
[RN01]:                 Pesquisados
No passo [P01] do Fluxo    Código do Local          Número
básico, Consulta Local de   Código Embraer                Lista de Código Embraer
Estoque (Atributos a      PN da Ferramenta              Lista de PN
serem Pesquisados)                            Classe da Ferramenta          Lista de Classes
                            Ativo                            Lista de Ativos
                         UnderSize (Letra de            Lista de UnderSize
                            Afiação)
                       Tenda                           Lista de Tenda
Regras de Negócio        Atributos a serem         Observação
[RN01]:                  exibidos
No passo [P01] do Fluxo    Código do Local          Número
básico, Consulta Local de   Código Embraer                Lista de Código Embraer
Estoque (Atributos a      PN da Ferramenta              Lista de PN
serem exibidos na Grid)                            Classe da Ferramenta          Lista de Classes
                            Ativo                            Lista de Ativos
                         UnderSize (Letra de            Lista de UnderSize
                            Afiação)
                       Tenda                           Lista de Tenda

Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN02]:                   incluídos

<!-- p.53 -->
No passo [P05] do Fluxo    Código do Local           Sim          6      Número
básico, O Gestor aciona o   Código do Ativo          Não          9      Número
Botão Salvar (Exibição      Código Embraer           Sim          9      Número
dos Atributos na Lista)    PN da Ferramenta         Não                 Somente Informativo
                         UnderSize (Letra de         Sim                         Lista de UnderSize
                            Afiação)                                 A
                                                                      A/B
                                                                          A/F
                                                                           C/F
                       Tenda                    Sim                         Lista de Tenda
                          Saldo Atual               Sim          5      Número
                         Estoque Mínimo           Sim          5      Número
                         Estoque Máximo           Sim          5      Número
                          Tag(RFID)               Não          128    Campo Texto (Somente
                                                              campo Na Tabela)
                          Usuário                  Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN03]:                   alterados
No passo [P05] do Fluxo    Código Embraer           Sim          9      Número
básico, O Gestor aciona o  PN da Ferramenta         Não                 Somente Informativo
Botão Alterar              UnderSize (Letra de         Sim                         Lista de UnderSize
                            Afiação)
                       Tenda                    Sim                         Lista de Tenda
                         Estoque Mínimo          Não          5      Número
                         Estoque Máximo          Não          5      Número
                          Tag(RFID)               Não          128    Campo Texto (Somente
                                                              campo Na Tabela)
                          Usuário                  Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN04]:                   incluídos
No passo [P05] do Fluxo    Código do local            Sim          6      Número
básico, O Gestor aciona o
Botão Excluir

<!-- p.54 -->
o  Relatório

<!-- p.55 -->
•  CDU-D03 – Gerar Etiqueta Local
Nome do CDU:D03    Gerar Etiqueta Local
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Gerar uma Etiqueta
                          para o Local(Estoque)
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                            Local do Estoque Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Gerar Etiqueta
Gerar Etiqueta              [P02] O Sistema informa a Tenda do Operador
                            [P03] O Gestor entra o Código do Local
                            [P05] O Gestor aciona o Botão “Imprimir”.
                            [P06] O Sistema valida os dados[E01].
                            [P06] O Sistema envia para a impressora
                            [P07] O Caso de uso se encerra.
Exceções [E01]:            [P01] O Gestor entra com Código do Local
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código do Local Inválido” para etiquetas que
Básico o Gestor entra      não existe.
com Código do Local       [P03] O cursor continua no campo.
Inválido.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                   incluídos
No passo [P05] do Fluxo    Código do Local           Sim                Número
básico, O Gestor aciona o                                                      Para Imprimir mais de um
Botão “Imprimir”                                                           código local inserir o
                                                                                 delimitador “;”
```

## English (translation)

```text
<!-- p.50 -->
In step [P05] of the Basic      Location code                  Yes           6       Number
Flow, the Manager clicks the
Delete Buon

                                   Figure 10: Maintenance of Registraࢡons and Tables

  •  CDU-D02 - Register Tool at Location
Use Case (CDU) Name: D02 Register Tool at Location

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Register a Tool Location

Preconditions:             The Manager must log in to the system.
                            Access Permission
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Location Registration screen
Add Location                 [P02] The System displays the Operator's Tool Crib
                               [P03] The Manager enters the Location Code (Description)
                             [P04] The Manager enters the Embraer Code or Tool PN
                                  [P05] The System displays the Tool Description.

<!-- p.51 -->
[P06] The Manager enters the UnderSize (Sharpening Leer)
                             [P07] The Manager enters the Current Balance
                             [P08] The Manager enters the Minimum Stock.
                             [P09] The Manager enters the Maximum Stock.
                             [P10] The Manager clicks the "Save" Buon.
                             [P11] The System validates the data[E01].
                             [P12] The System displays the information.
                             [P13] The Use case ends.
Alternati ve Flow [A01]:       [P01] The System displays the search screen
In Step [P01] of the Basic        [P02] The Manager chooses which field to search by.
Flow, the Manager  clicks                             [P03] The Manager enters the search data
the "Search" buon
                             [P04] The Manager clicks the "Search" buon
                                 [P05] The System displays the records found.
                             [P06] The Use case ends
Alternati ve Flow [A02]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager  clicks                             [P03] The Manager selects the desired record
the "Edit" buon
                             [P04] The Manager edits the necessary data
                             [P05] The Manager clicks the "Edit" buon
                              [P06] The System validates the data [E01][E02][E03][E04].
                                [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternati ve Flow [A03]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager  clicks                             [P03] The Manager selects the desired record
the "Delete" buon
                             [P04] The Manager clicks the "Delete" buon
With Zero Balance            [P05] The System displays the message "Do you want to delete the selected record?" [P06]
                         The Manager presses "Yes"

                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternati ve Flow [A04]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager  clicks                             [P03] The Manager selects the desired record
the "Delete" buon
                             [P04] The Manager clicks the "Delete" buon
With Balance"                [P05] The System displays the message "Deleting a Tool at the Location is not allowed
                           because there is a Balance!"

                             [P08] The Use case ends
Alternati ve Flow [A05]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P05] of the   [P02] The System opens Microso[ Excel with the search data.
Alternative    Flow,    the                             [P03] The Use case ends
Manager      clicks     the
"Export" buon

Alternati ve Flow [A06]:              [P01] The Manager enters the Tool Code (Asset)
In Step [P01] of the Basic   [P02] The System displays the Embraer Code, PN and Tool Description
Flow, the Manager enters                             [P02] The System locks the Balance entry (Balance of 1 only)
the Tool Code (Asset)
                             [P05] The Manager clicks the "Save" Buon.
                             [P06] The System validates the data[E01].
                             [P06] The System displays the information.
                             [P07] The Use case ends.

<!-- p.52 -->
SubFlow [SF01]:              [P01] The System does not change the record in the database. [P02]
In  Step  [A03][P05]  of  the  The System returns to the registration screen.
Alternative    flow,     the
Manager   clicks  the  "No"
Buon

Exceptions [E01]:             [P01] The Manager enters a non-numeric Location Code [P02] The
                          System displays the Message "Invalid Location Code" [P03] TheIn Step [P01] of the Basic
                              cursor remains in the field.Flow, the Manager enters
an Invalid Location Code.

Exceptions [E02]:             [P01] The Manager enters a non-numeric Location Code [P02] The
                          System displays the Message "Invalid Current Balance" [P03] TheIn Step [P01] of the Basic
                              cursor remains in the field.Flow, the Manager enters
an Invalid Current Balance.

Exceptions [E03]:             [P01] The Manager enters a non-numeric Location Code [P02] The
                          System displays the Message "Invalid Minimum Balance" [P03] TheIn Step [P01] of the Basic
                              cursor remains in the field.Flow, the Manager enters
an     Invalid   Minimum
Balance.

Exceptions [E04]:             [P01] The Manager enters a non-numeric Location Code [P02] The
                          System displays the Message "Invalid Maximum Balance" [P03] TheIn Step [P01] of the Basic
                              cursor remains in the field.Flow, the Manager enters
an     Invalid   Maximum
Balance.

Business Rules [RN01]:       Aributes to be              Note
                           Searched
In step [P01] of the Basic  Location Code              Number
Flow, Stock Location Query                         Embraer Code               Embraer Code List PN List(Aributes to be Searched)
                              Tool PN
                              Tool Class                       Class List
                             Asset                          Asset List
                            UnderSize (Sharpening         UnderSize List
                            Leer)
                              Tool Crib                       Tool Crib List Note
Business Rules [RN01]:       Aributes to be
                             displayed
In step [P01] of the Basic  Location Code              Number
Flow, Stock Location Query                         Embraer Code               Embraer Code List PN List
(Aributes to be displayed
in the Grid)                   Tool PN
                              Tool Class                       Class List
                             Asset                          Asset List
                            UnderSize (Sharpening         UnderSize List
                            Leer)
                              Tool Crib                       Tool Crib List

Business Rules [RN02]:       Aributes to be               Required?       Limit    Note
                        added

<!-- p.53 -->
In step [P05] of the Basic   Location Code                  Yes           6       Number
Flow,  the Manager  clicks                             Asset Code               No           9       Numberthe Save Buon (Aributes
Displayed in the List)         Embraer Code                  Yes           9       Number
                              Tool PN                  No                         Display Only
                            UnderSize (Sharpening          Yes                      UnderSize List
                            Leer)                                  A
                                                                      A/B
                                                                          A/F
                                                                           C/F
                              Tool Crib                       Yes                        Tool Crib List
                             Current Balance                Yes           5       Number
                      Minimum Stock                Yes           5       Number
                     Maximum Stock                Yes           5       Number
                          Tag(RFID)                No           128      Text Field (Table Field Only)

                           User                          Yes           40       User login
                           Creation Date                  Yes                      Record Creation Date Record
                                                                           Update Date                         Update Date                   Yes

Business Rules [RN03]:       Aributes to be               Required?       Limit    Note
                            edited
In step [P05] of the Basic  Embraer Code                  Yes           9       Number
Flow,  the Manager  clicks                              Tool PN                  No                         Display Only
the Edit Buon
                            UnderSize (Sharpening          Yes                      UnderSize List
                            Leer)
                              Tool Crib                       Yes                        Tool Crib List
                      Minimum Stock            No           5       Number
                     Maximum Stock            No           5       Number
                          Tag(RFID)                No           128      Text Field (Table Field Only)

                           User                          Yes           40       User login
                           Creation Date                  Yes                      Record Creation Date Record
                                                                           Update Date                         Update Date                   Yes

Business Rules [RN04]:       Aributes to be               Required?       Limit    Note
                        added
In step [P05] of the Basic   Location code                  Yes           6       Number
Flow,  the Manager  clicks
the Delete Buon

<!-- p.54 -->
the Report

<!-- p.55 -->
•  CDU-D03 – Generate Locati on Label
Use Case (CDU) Name: D03 Generate Location Label

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Generate a Label for the (Stock)
                            Location

Preconditions:             The Manager must log in to the system.
                            Access Permission
                              Registered Stock Location
Postconditions:
Basic Flow:                   [P01] The System displays the Generate Label screen
Generate Label               [P02] The System displays the Operator's Tool Crib
                              [P03] The Manager enters the Location Code
                              [P05] The Manager clicks the "Print" Buon.
                              [P06] The System validates the data[E01].
                              [P06] The System sends to the printer
                              [P07] The Use case ends.
Exceptions [E01]:             [P01] The Manager enters the Location Code
In Step [P01] of the Basic      [P02] The System displays the Message "Invalid Location Code" for labels that do not exist.
Basic Flow, the Manager enters
an Invalid Location            [P03] The cursor remains in the field.
Code.
Business Rules              Aributes to be               Required?       Limit    Note
[RN01]:                 added
In step [P05] of the Basic      Location Code                  Yes                  Number
Flow, the Manager clicks the                                                        To  print more  than one
"Print" Buon                                                                             location code, use the  ";"
                                                                                            delimiter
```
