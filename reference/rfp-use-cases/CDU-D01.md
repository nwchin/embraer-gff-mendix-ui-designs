# CDU-D01 — Cadastrar Local do Estoque
**EN:** Register Stock Location  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 47–50 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.47](img/p047-b7c8ddf326.png)  
*p.47*
![p.50](img/p050-8e8582e55f.png)  
*p.50*

## Português (original)

```text
<!-- p.47 -->
movimentação de entrada da ferramenta no estoque ou a baixa da mesma, caso não esteja em
   boas condições para o uso.

-   Processo Ferramentas Avulsas: O processo é semelhante ao anterior, a diferença é que são
    solicitadas ferramentas avulsas. Da mesma forma, o operador da Tenda recebe a solicitação de
    ferramenta avulsa, verifica o saldo no estoque e em seguida envia para o cliente conforme a
    solicitação.
   Ao término do uso, existe o processo de devolução da ferramenta, onde são realizadas
    inspeções da ferramenta para verificação das condições de uso e em seguida é realizado a
   movimentação de entrada da ferramenta no estoque ou a baixa da mesma, caso não esteja em
   boas condições para o uso.

-   Processo Afiação de Ferramentas: É o processo onde o operador da Tenda recebe a
    solicitação de afiação de uma determinada ferramenta, faz uma requisição de afiação no
    sistema, imprime etiqueta com as informações da ferramenta e procede com o envio da
    ferramenta para a afiação.

Quando houver o retorno das ferramentas afiadas, são realizadas inspeções da ferramenta para
verificação da qualidade da afiação do fornecedor. Se por algum motivo o fornecedor “matar” a
peça ou não atingir a qualidade esperada, o mesmo não receberá o pagamento dos serviços
prestados, conforme contrato com a Embraer.

                              Figure 9: Esquematização de Módulos: Tenda

•  CDU-D01 - Cadastrar Local do Estoque

<!-- p.48 -->
Nome do CDU:D01    Cadastrar Local do Estoque
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Cadastrar um Local
                       de Estoque
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Cadastro de Local do Estoque
Incluir Local                 [P02] O Gestor entra o Código do Local
                            [P03] O Gestor entra com a Descrição do Local
                            [P04] O Gestor entra com o Tipo do Local
                            [P05] O Gestor aciona o Botão “Salvar”.
                             Obs.: Toda Tenda é necessário possuir um Local chamado “Sem Local”
                                 Incluir sistematicamente
                            [P06] O Sistema valida os dados.
                            [P06] O Sistema exibe as informações.
                            [P07] O Caso de uso se encerra.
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
Fluxo Alternativo [A04]:   [P01] O Gestor Aciona o Botão “Visualizar Locais Disponíveis”
No Passo [P02] do Fluxo    [P02] O Sistema Exibe uma lista de Locais Disponíveis
Básico, o Gestor aciona o   [P03] O gestor escolhe o local desejado.
                            [P04] O Sistema preenche o campo Código do Local

<!-- p.49 -->
Botão de “Visualizar         [P03] O Caso de uso se encerra
Locais Disponíveis”
SubFluxo [SF01]:           [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do     [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o Gestor
aciona o Botão “Não”

Exceções [E01]:            [P01] O Gestor entra com Código do Local não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código do Local Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com Código do Local
Inválido.
Exceções [E02]:            [P01] O Sistema identifica que há saldo na posição.
No Passo [A03][P06] do     [P02] O Sistema exibe a mensagem “Não permitido a Exclusão! Posição com Saldo”
Fluxo Básico o Sistema      [P03] O cursor continua no campo.
Não permitido a
Exclusão! Posição com
Saldo

Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                  exibidos
No passo [P01] do Fluxo    Código do Local          Não                Número
básico, Consulta Local      Descrição do local         Não
(Atributos a serem         Tipo do Local            Não
Pesquisados)
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN02]:                   incluídos
No passo [P05] do Fluxo    Código do local            Sim          6      Número
básico, O Gestor aciona o   Descrição do local          Sim           50
Botão Salvar (Exibição      Tipo do Local              Sim                         Lista de Tipos de Local
dos Atributos na Lista)                                           B=BOA
                                                            C=CEGA
                                                           O=OBSOLETO
                                                                       K=KIT DE ARMAZENAMENTO
                                                   M=MONTADO
                                                      N=NUMERADO
                          Usuário                                            Login do usuário
                         Data de Criação                                   Data de Criação do Registro
                         Data de Atualização                               Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN03]:                   alterados
No passo [P05] do Fluxo    Descrição do local          Sim           50
básico, O Gestor aciona o   Tipo do Local              Sim                         Lista de Local
Botão Alterar              Usuário                  Sim                    Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN04]:                   incluídos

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
```

## English (translation)

```text
<!-- p.47 -->
the stock entry movement for the tool, or its write-off if it is not in good condition for use.

-   Loose Tools Process: The process is similar to the previous one; the difference is that loose tools are
    requested. Likewise, the Tool Crib operator receives the loose tool request, checks the stock balance
    and then ships to the customer according to the request.

    At the end of use, there is the tool return process, in which tool inspections are performed to check
    the condi tions of use, followed by the stock entry movement for the tool, or its write-off if it is not in
    good condition for use.

-    Tool Sharpening Process: The process in which the Tool Crib operator receives a sharpening request
     for a given tool, creates a sharpening requisition in the system, prints a label with the tool informati on
    and proceeds to send the tool for sharpening.

When the sharpened tools are returned, tool inspections are performed to check the quality of the
supplier's sharpening. If for any reason the supplier "kills" the part or does not achieve the expected
quality, the supplier will not be paid for the services rendered, per the contract with Embraer.

                                     Figure 9: Module Diagram: Tool Crib

•  CDU-D01 - Register Stock Location

<!-- p.48 -->
Use Case (CDU) Name: D01   Register Stock Location

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Register a Stock Location

Preconditions:             The Manager must log in to the system.
                            Access Permission
Postconditions:
Basic Flow:                   [P01] The System displays the Stock Location Registration screen
Add Location                 [P02] The Manager enters the Location Code
                             [P03] The Manager enters the Location Description
                             [P04] The Manager enters the Location Type
                             [P05] The Manager clicks the "Save" Buon.
                            Note: Every Tool Crib must have a Location called "No Location"
                       Add systematically
                             [P06] The System validates the data.
                             [P06] The System displays the information.
                             [P07] The Use case ends.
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
                             [P06] The System validates the data [E01].
                                [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternati ve Flow [A03]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager  clicks                             [P03] The Manager selects the desired record
the "Delete" buon
                             [P04] The Manager clicks the "Delete" buon
                             [P05] The System displays the message "Do you want to delete the selected record?" [P06]
                         The Manager presses "Yes"

                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternati ve Flow [A04]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P05] of the   [P02] The System opens Microso[ Excel with the search data.
Alternative    Flow,    the                             [P03] The Use case ends
Manager      clicks     the
"Export" buon

Alternati ve Flow [A04]:       [P01] The Manager clicks the "View Available Locations" Buon
In Step [P02] of the Basic      [P02] The System Displays a list of Available Locations
Flow, the Manager clicks the                             [P03] The manager chooses the desired location.
                                  [P04] The System fills in the Location Code field

<!-- p.49 -->
"View Available Locations"   [P03] The Use case ends
Buon SubFlow [SF01]:

                              [P01] The System does not change the record in the database.
In  Step  [A03][P05]  of  the   [P02] The System returns to the registration screen.
Alternative    flow,     the
Manager   clicks  the  "No"
Buon

Exceptions [E01]:                [P01] The Manager enters a non-numeric Location Code
In Step [P01] of the Basic   [P02] The System displays the Message "Invalid Location Code"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an Invalid Location Code.

Exceptions [E02]:               [P01] The System identi fies that there is a balance in the position.
In Step [A03][P06] of the   [P02] The System displays the message "Deletion Not Allowed! Position with Balance"
Basic  Flow,  the  System:   [P03] The cursor remains in the field.
Deletion   Not   Allowed!
Posi tion with Balance

Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                             displayed
In step [P01] of the Basic  Location Code             No                  Number
Flow,    Location   Query                           Location description         No
(Aributes to be Searched)
                           Location Type             No

Business Rules [RN02]:       Aributes to be               Required?       Limit    Note
                        added
In step [P05] of the Basic  Location code                  Yes           6       Number
Flow,  the Manager  clicks
                           Location description            Yes           50the Save Buon (Aributes
Displayed in the List)         Location Type                  Yes                      Location Type List B=GOOD

                                                                           C=BLIND
                                                                      O=OBSOLETE
                                                                      K=STORAGE KIT M=ASSEMBLED
                                                               N=NUMBERED

                           User                                                 User login
                           Creation Date                                         Record  Creation  Date  Record
                                                                           Update Date                         Update Date

Business Rules [RN03]:       Aributes to be               Required?       Limit    Note
                            edited
In step [P05] of the Basic  Location description            Yes           50
Flow,  the Manager  clicks                           Location Type                  Yes                      Location List
the Edit Buon
                           User                          Yes                      User login
                           Creation Date                 Yes Required?   Record Creation Date Limit
Business Rules [RN04]:       Aributes to be                                    Note
                        added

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
```
