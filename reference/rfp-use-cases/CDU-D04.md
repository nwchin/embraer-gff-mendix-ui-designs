# CDU-D04 — Cadastrar Porta Ferramenta
**EN:** Register Tool Holder  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 56–59 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.56](img/p056-1122200cfb.png)  
*p.56*
![p.56](img/p056-4ef3f1c29b.png)  
*p.56*
![p.59](img/p059-9724d6298b.png)  
*p.59*
![p.59](img/p059-dd0f59df14.png)  
*p.59*

## Português (original)

```text
<!-- p.56 -->
Figure 11: Etiquetas para identificação de Local

                                Figure 12: Etiqueta para modelo de impressão

   •  CDU-D04 – Cadastrar Porta Ferramenta
Nome do CDU:D04    Cadastrar Porta Ferramenta
CDU Geral
Ator:                     Gestor

<!-- p.57 -->
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Cadastrar um
                        Código de Barras para o Acessório (Tool Holder)
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                           Acessório Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Cadastro de Porta-Ferramentas
Incluir Porta-Ferramentas   [P02] O Sistema informa a Tenda do Operador
                            [P03] O Gestor entra com o Código de Barra do Acessório
                            [P04] O Gestor entra com o Código Embraer.
                            [P05] O Sistema exibe a Descrição da Ferramenta.
                            [P06] O Gestor entra com o Status 0-“Ativo” e 1-“Inativo”
                            [P07] O Gestor entra com a Observação.
                            [P08] O Gestor aciona o Botão “Salvar”.
                            [P09] O Sistema recalcula o saldo pela quantidade por código Embraer (Somente
                            Ativo – Não Sucata)
                                Ex:
                       9239523
                       9239523
                                      Total Saldo = 2
                       9239524
                                       Total Saldo = 1
                            [P10] O Sistema valida os dados[E01].
                            [P11] O Sistema exibe as informações.
                            [P12] O Caso de uso se encerra.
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
                            [P06] O Sistema valida os dados [E01].
                            [P07] O Sistema salva as informações na base de dados.
                            [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do     [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Gestor aciona o botão
“Exportar”
Fluxo Alternativo[A04]:    [P01] O Gestor aciona o Botão de “Gravar Etiqueta Eletrônica”
No Passo [P01] do Fluxo    [P02] O Sistema exibe a mensagem “Encoste o Cabeçote Balluf na Etiqueta”
Básico, o Gestor aciona o   [P03] O Gestor encosta o Cabeçote Balluf na Etiqueta Eletrônica
Botão de “Gravar Etiqueta   [P04] O Sistema Salva a informação na base de dados
Eletrônica”                  [P03] O Caso de uso se encerra

<!-- p.58 -->
OBS: Verificar a forma de comunicação do Balluf com o GFF
Exceções[E01]:             [P01] O Gestor entra com Código de Barras não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código de Barras Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com Código de Barras
Inválido.
Exceções[E02]:             [P01] O Gestor encosta o Cabeçote Balluf na Etiqueta Eletrônica
No Passo [A04][P03] do     [P02] O Sistema não identifica a etiqueta
Fluxo Alternativo o          [P02] O Sistema exibe a Mensagem “Observar a Luz Laranja (CodeTag Present) ”
Gestor encosta o            [P03] O cursor continua no campo.
Cabeçote Balluf na
Etiqueta Eletrônica.
Regras de Negócio        Atributos a serem         Observação
[RN01]:                  exibidos
No passo [P01] do Fluxo    Código de Barras          Número
básico, Consulta Porta-     Código Embraer          Número
Ferramentas (Atributos a    Status                       0-Ativo / 1-Inativo
serem Pesquisados)                       Tenda                           Lista de Tenda
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN02]:                   incluídos
No passo [P08] do Fluxo    Código de Barras           Sim          6      Número
básico, O Gestor aciona o   Código Embraer           Sim                         Lista de Código Embraer
Botão Salvar (Exibição      Descrição da Ferramenta     Sim                 Somente Informativo
dos Atributos na Lista)                            Status                    Sim          1        0-Ativo / 1-Inativo
                       Tenda                    Sim                         Lista de Tenda
                        Observação             Não          255      Visualizar campo somente
                                                                  quando o Status for 1-Inativo
                          Usuário                  Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN03]:                   alterados
No passo [P05] do Fluxo    Código de Barras           Sim                Número
básico, O Gestor aciona o   Código Embraer           Sim                         Lista de Código Embraer
Botão Alterar               Status                    Sim                     0-Ativo / 1-Inativo
                        Observação             Não                       Visualizar campo somente
                                                                  quando o Status for 1-Inativo
                       Tenda                                                        Lista de Tenda
                          Usuário                  Sim                    Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro

<!-- p.59 -->
Figure 13: Manutenção de Cadastro em sistema atual

                               Figure 14: Inicialização de Etiquetaas Eletrônicas

   •  CDU-D05 – Reimprimir Etiqueta Porta-Ferramenta
Nome do CDU:D05    Reimprimir Etiqueta Porta-Ferramenta
```

## English (translation)

```text
<!-- p.56 -->
Figure 11: Locaࢡon idenࢡficaࢡon labels

                                           Figure 12: Label print template

  •  CDU-D04 – Register Tool Holder
Use Case (CDU) Name: D04 Register Tool Holder

General CDU
Actor:                   Manager

<!-- p.57 -->
Summary:                     This Use Case describes the steps required for a Manager to Register a Barcode for the
                            Accessory (Tool Holder)

Preconditions:             The Manager must log in to the system.
                            Access Permission
                             Registered Accessory
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Holder Registration screen
Add Tool Holder              [P02] The System displays the Operator's Tool Crib
                                    [P03] The Manager enters the Accessory Barcode
                             [P04] The Manager enters the Embraer Code.
                                 [P05] The System displays the Tool Description.
                              [P06] The Manager enters the Status 0-"Ac tive" or 1-"Inac tive"
                             [P07] The Manager enters a Note.
                             [P08] The Manager clicks the "Save" Buon.
                             [P09] The System recalculates the balance by quantity per Embraer code (Active Only –
                         Not Scrap)

                                    E.g.:
                       9239523
                       9239523
                                Total Balance = 2
                       9239524
                                Total Balance = 1
                             [P10] The System validates the data[E01].
                             [P11] The System displays the information.
                             [P12] The Use case ends.
Alternati ve Flow [A01]:       [P01] The System displays the search screen
In Step [P01] of the Basic       [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the                             [P03] The Manager enters the search data
"Search" buon
                             [P04] The Manager clicks the "Search" buon
                                 [P05] The System displays the records found.
                             [P06] The Use case ends
Alternati ve Flow [A02]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic      [P02] The System displays the records found.
Flow, the Manager clicks the                             [P03] The Manager selects the desired record
"Edit" buon
                             [P04] The Manager edits the necessary data
                             [P05] The Manager clicks the "Edit" buon
                             [P06] The System validates the data [E01].
                                [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternati ve Flow [A03]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P05] of the  [P02] The System opens Microso[ Excel with the search data.
Alternative    Flow,    the                             [P03] The Use case ends
Manager clicks the "Export"
buon

Alternati ve Flow [A04]:       [P01] The Manager clicks the "Write Electronic Tag" Buon
In Step [P01] of the Basic   [P02] The System displays the message "Touch the Balluf Head to the Tag" [P03] The
Flow, the Manager clicks the  Manager touches the Balluf Head to the Electronic Tag
"Write    Electronic    Tag"
                               [P04] The System Saves the information to the databaseBuon
                             [P03] The Use case ends

<!-- p.58 -->
NOTE: Check how Balluf communicates with GFF
Exceptions [E01]:                   [P01] The Manager enters a non-numeric Barcode
In Step [P01] of the Basic   [P02] The System displays the Message "Invalid Barcode"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an     Invalid     Barcode.
Exceptions [E02]:

                             [P01] The Manager touches the Balluf Head to the Electronic Tag
In Step [A04][P03] of the   [P02] The System does not identify the tag
Alternative    Flow,    the                             [P02] The System displays the Message "Watch for the Orange Light (CodeTag Present)"
Manager touches the Balluf                             [P03] The cursor remains in the field.
Head to the Electronic Tag.
Business Rules [RN01]:

                           Aributes to be              Note
                             displayed
In step [P01] of the Basic   Barcode                  Number Number
Flow,  Tool  Holder  Query                         Embraer Code
(Aributes to be Searched)
                            Status                        0-Active / 1-Inactive
                                                              Tool    Crib     List                              Tool Crib
                                                       Required?
Business Rules [RN02]:       Aributes to be                                  Limit    Note
                        added
In step [P08] of the Basic   Barcode                       Yes           6       Number
Flow,  the Manager  clicks                         Embraer Code                  Yes                    Embraer Code List
the Save Buon (Aributes
Displayed in the List)          Tool Description                Yes                        Display Only
                            Status                         Yes           1        0-Active / 1-Inactive
                              Tool Crib                       Yes                        Tool Crib List
                         Note                   No           255Show field only when Status is 1-Inac tive
                                                                  40

                           User                          Yes                      User login
                           Creation Date                  Yes                      Record  Creation Date  Record
                                                                           Update Date                         Update Date                   Yes

Business Rules [RN03]:       Aributes to be               Required?       Limit    Note
                            edited
In step [P05] of the Basic   Barcode                       Yes                  Number
Flow,  the Manager  clicks                         Embraer Code                  Yes                    Embraer Code List 0-Active / 1-
the Edit Buon                                                                                         Inactive Show field only when                            Status                         Yes                                                                                          Status is 1-Inactive Tool Crib List
                         Note                   No

                              Tool Crib
                           User                          Yes                      User login
                           Creation Date                  Yes                      Record  Creation Date  Record
                                                                           Update Date                         Update Date                   Yes

<!-- p.59 -->
Figure 13: Registraࢡon Maintenance in Current System

                                        Figure 14: Electronic Tag Iniࢡalizaࢡon

  •  CDU-D05 – Reprint Tool Holder Label
Use Case (CDU) Name: D05 Reprint Tool Holder Label
```
