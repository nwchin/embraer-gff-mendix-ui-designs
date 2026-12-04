# CDU-D19 — Solicitar Reafiação de Ferramenta
**EN:** Request Tool Resharpening  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 92–95 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.92](img/p092-635ca6aafd.png)  
*p.92*
![p.94](img/p094-e3c82a4202.png)  
*p.94*
![p.95](img/p095-9958a23e17.png)  
*p.95*

## Português (original)

```text
<!-- p.92 -->
Figure 39: Relatório de Movimentaçãao de Estoque por Ferramenta

   •  CDU-D19 – Solicitar Reafiação de Ferramenta
Nome do CDU: D19      Solicitar Reafiação de Ferramentas
CDU Geral
Ator:                       Gestor da Usinagem
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor Solicitar uma
                           Ferramenta de Corte para a Reafiação ou Fabricação.
Pré-Condições:            Operador deve efetuar o login no sistema.
                           Permissão de Acesso
                                     Existir uma Tenda Padrão para o Gestor
                                     Existir uma Ferramenta de Corte
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de Incluir Nova Solicitação de Ferramenta de Corte
Solicitar Ferramenta para     para Reafiação
Reafiação                    [P02] O Sistema informa a Tenda do Gestor pré-cadastrado.
                              [P04] O Gestor entra com a Prioridade.
                              [P05] O Gestor entra com a data e hora da necessidade.
                              [P06] O Gestor entra com o Centro de Custo do Solicitante
                              [P07] O Gestor entra com a Solicitante (Login)
                              [P08] O Sistema informa o Nome do Solicitante
                              [P09] O Gestor aciona o Botão “Incluir”
                              [P10] O Sistema Gera o Número da Solicitação
                              [P11] O Sistema valida os dados [E01]
                              [P12] O Sistema Gera o número da Solicitação.

<!-- p.93 -->
[P13] O Sistema salva as informações na base de dados com o L-Status Liberado.
                              [P14] O Caso de uso se encerra.
Fluxo Alternativo [A01]:     [P01] O sistema deve preencher e selecionar o código da tenda na caixa de listagem
No passo [P02] do Fluxo     quando somente houver uma opção
Básico o Sistema informa a
TENDA do Operador

Fluxo Alternativo [A02]:     [P01] exibir em uma Caixa de Listagem as Prioridades abaixo.
No passo [P04] do Fluxo         •  NORMAL
básico o Operador entra         •  URGENTE
com a Prioridade da             •  MÁQUINA PARADA
Solicitação:                   [P02] O Sistema deve preencher e selecionar o valor da prioridade “NORMAL” na
                               caixa de Listagem.
Fluxo Alternativo [A03]:     [P01] O Sistema identifica qual a ferramenta está liberada na solicitação.
No passo [P01] do Fluxo      [P02] O Gestor aciona o botão “Etiquetas”
Básico o Operador aciona o   [P03] O Sistema envia os dados para Impressora.
Botão “Etiqueta”              [P05] O Caso de uso se encerra.
Ferramenta
Fluxo Alternativo[A04]:     [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo      [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o     [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar”            [P04] O Gestor aciona o botão “Pesquisar”
                              [P05] O Sistema exibe os registros encontrados.
                              [P06] O Caso de uso se encerra
Fluxo Alternativo[A05]:     [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo      [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Básico, o Gestor aciona o     [P03] O Caso de uso se encerra
botão “Exportar”
Exceções [E01]:              [P01] O Sistema exibe a Mensagem “Data e Hora não deve ser menor que a data
No Passo [P06] do Fluxo      atual do sistema”
Básico O Campo Data e       [P02] O cursor continua no campo.
Hora não deve ser menor
que a data atual do
sistema.
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN01]:                     incluídos
No Fluxo Básico [P01],       Tenda                  Sim                         Lista de Tendas
Incluir Nova Solicitação     Número da Solicitação     Sim                  Auto Numérico
                              Status da Solicitação      Sim                    E-Elaborado
                                                                               L-Liberado
                                                                         C-Cancelado
                                                                             E-Encerrado
                           Centro de Custo (CR) do   Sim                         Lista de Centro de Custo
                                Solicitante
                                Solicitante               Sim                    Login do Solicitante
                              Prioridade               Sim                         Lista de Prioridades:
                                                                             •  NORMAL
                                                                             •  URGENTE
                                                                             •  MAQUINA PARADA

<!-- p.94 -->
Data e hora da           Sim                   Data e Hora Atual do
                           Necessidade                                      Sistema
                    Nome do Usuário         Sim           40      Login do usuário
                          Data de Criação          Sim                   Data de Criação do Registro
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio         Atributos a serem        Observação
[RN02]:                    exibidos na Lista
No Fluxo Alternativo [A04],   Número da Solicitação       Lista de Solicitação
o Operador aciona o Botão   Status da Solicitação         Lista de Status
“Pesquisar”                 Centro de Custo (CR) do     Lista de Centro de Custo
                                Solicitante
                                Solicitante                    Lista de Solicitante
                              Prioridade                    Lista de Prioridade
                          Data e hora da            Data/Hora
                           Necessidade
                    Nome do Usuário            Lista de Usuários
                          Data de Atualização       Data

                              Figure 40: Requisição de Afiação em sistema atual I

<!-- p.95 -->
Figure 41: Relatório de Requisição de Afiação de Ferramentas de Corte

   •  CDU-D20 – Cadastrar Itens de Reafiação

Nome do CDU: D20     Cadastrar Itens de Reafiação
CDU Geral
Ator:                       Gestor da Usinagem
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor cadastrar itens de
                            Reafiação ou Fabricação.
Pré-Condições:            Operador deve efetuar o login no sistema.
                           Permissão de Acesso
                                     Existir uma Tenda Padrão para o Gestor
                                     Existir uma Ferramenta de Corte
                                     Existir uma Solicitação Criada
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de Incluir Novo Item de Reafiação
Incluir item Ferramenta       [P02] O Gestor entra com o Tipo de Solicitação (Reafiação, Fabricação e Limpeza).
para Reafiação               [P03] O Gestor entra com o Código Embraer ou PN da Ferramenta.
                              [P04] O Sistema informa a Descrição da Ferramenta.
                              [P05] O Gestor entra com o Código Embraer ou PN Ferramenta que vai na Nota
                                    fiscal
                              [P06] O Sistema Informa a Descrição da Ferramenta que vai para a Nota Fiscal.
                              [P07] O Gestor entra com o UnderSize
                              [P08] O Gestor entra com a Quantidade de Ferramenta.
                              [P09] O Gestor entra com a Quantidade a pagar.
                              [P10] O gestor entra com o Inspetor (Login)
                              [P11] O Gestor Visualiza o Desenho da Ferramenta.
                              [P12] O Gestor entra com o Fornecedor.
                              [P13] O Gestor entra com o Código de Serviço.
                              [P14] O Gestor entra com o Avaliador (Login).
                              [P15] O Gestor entra com Número da Nota Fiscal de Saída.
                              [P16] O Gestor entra com Número da Nota Fiscal de Entrada.
                              [P17] O Gestor Entra com o Número da OV (Documento de Saída da Nota Fiscal)
```

## English (translation)

```text
<!-- p.92 -->
Figure 39: Stock Movement by Tool Report

  •  CDU-D19 – Request Tool Resharpening
Use Case (CDU) Name: D19 Request Tool Resharpening

General CDU
Actor:                       Machining Manager
Summary:                      This Use Case describes the steps required for a Manager to Request a Cutting Tool for
                             Resharpening or Manufacturing.

Preconditions:                Operator must log in to the system.
                              Access Permission
                       A Default Tool Crib exists for the Manager
                       A Cutting Tool exists
Postconditions:
Basic Flow:                     [P01] The System displays the Add New Cutting Tool Resharpening Request screen
Request Tool for
Resharpening                  [P02] The System displays the Manager's pre-registered Tool Crib.
                               [P04] The Manager enters the Priority.
                                    [P05] The Manager enters the need date and time.
                               [P06] The Manager enters the Requester's Cost Center
                                [P07] The Manager enters the Requester (Login)
                                 [P08] The System displays the Requester's Name
                               [P09] The Manager clicks the "Add" Buon
                                [P10] The System Generates the Request Number
                               [P11] The System validates the data [E01]
                                [P12] The System Generates the Request number.

<!-- p.93 -->
[P13] The System saves the information to the database with L-Status Released. [P14] The
                          Use case ends.

Alternative Flow [A01]:         [P01] The system must fill in and select the tool crib code in the list box when there is only
                          one optionIn  step  [P02]  of  the  Basic
Flow, the System displays the
Operator's TOOL CRIB

Alternative Flow [A02]:         [P01] Display the Priorities below in a List Box.
In  step  [P04]  of  the  Basic      •  NORMAL
Flow, the Operator enters the                              •   URGENTRequest Priority:
                              •   MACHINE STOPPED
                               [P02] The System must fill in and select the priority value "NORMAL" in the List Box.

Alternative Flow [A03]:         [P01] The System identifies which tool is released in the request.
In  step  [P01]  of  the  Basic  [P02] The Manager clicks the "Labels" buon
Flow, the Operator clicks the                                  [P03] The System sends the data to the Printer.
Tool "Label" Buon
                               [P05] The Use case ends.

Alternative Flow [A04]:         [P01] The System displays the search screen
In Step  [P01]  of the  Basic  [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the                                   [P03] The Manager enters the search data
"Search" buon
                               [P04] The Manager clicks the "Search" buon
                                   [P05] The System displays the records found.
                               [P06] The Use case ends
Alternative Flow [A05]:         [P01] The System exports the data to the Microso[ Excel Application
In Step  [P01]  of the  Basic  [P02] The System opens Microso[ Excel with the search data.
Flow, the Manager clicks the                               [P03] The Use case ends
"Export"  buon  Exceptions
[E01]:
                               [P01] The System displays the Message "Date and Time must not be earlier than the current
                             system date"In Step  [P06]  of the  Basic
Flow, the Date and Time Field                               [P02] The cursor remains in the field.
must not be earlier than the
current system date.

Business Rules [RN01]:         Aributes to be             Required?       Limit    Note
                          added
In Basic Flow [P01], Add New   Tool Crib                     Yes                        Tool Crib List
Request                             Request Number             Yes                     Auto Number E-Dra[ed
                             Request Status               Yes
                                                                                      L-Released
                                                                                  C-Canceled E-Closed

                              Cost Center (CR) of the        Yes                       Cost Center List
                             Requester
                             Requester                    Yes                      Requester Login
                                    Priority                      Yes                           Priority List:
                                                                             •   NORMAL   URGENT
                                                                         MACHINE STOPPED                                                                             •
                                                                             •

<!-- p.94 -->
Need Date and               Yes                       Current System Date and Time
                           Time
                             User Name                   Yes           40       User login
                             Creation Date                Yes                      Record Creation Date Record
                                                                           Update Date                           Update Date                 Yes

Business Rules [RN02]:         Aributes to be            Note
                               displayed in the List
In Alternative Flow [A04], the   Request Number            Request List Status List
Operator clicks the "Search"                             Request Status
Buon
                              Cost Center (CR) of the       Cost Center List
                             Requester
                             Requester                   Requester List Priority List
                                                      Date/Time                                    Priority
                         Need Date and
                           Time
                             User Name                 User List Date
                           Update Date

                                 Figure 40: Sharpening Requisiࢡon in Current System I

<!-- p.95 -->
Figure 41: Cuࢯng Tool Sharpening Requisiࢡon Report

  •  CDU-D20 – Register Resharpening Items
Use Case (CDU) Name: D20 Register Resharpening Items

General CDU
Actor:                       Machining Manager
Summary:                      This Use Case describes the steps required for a Manager to register Resharpening or
                             Manufacturing items.

Preconditions:                Operator must log in to the system.
                              Access Permission
                       A Default Tool Crib exists for the Manager
                       A Cutting Tool exists
                       A Created Request exists
Postconditions:
Basic Flow:                     [P01] The System displays the Add New Resharpening Item screen
Add Tool item                  [P02] The Manager enters the Request Type (Resharpening, Manufacturing and Cleaning).
                               [P03] The Manager enters the Embraer Code or Tool PN.for Resharpening
                                    [P04] The System displays the Tool Description.
                               [P05] The Manager enters the Embraer Code or Tool PN that goes on the Invoice

                               [P06] The System Displays the Tool Description that goes on the Invoice. [P07] The
                          Manager enters the UnderSize

                                       [P08] The Manager enters the Tool Quantity.
                                [P09] The Manager enters the Quantity to be paid.
                               [P10] The manager enters the Inspector (Login)
                                     [P11] The Manager Views the Tool Drawing.
                               [P12] The Manager enters the Supplier.
                                   [P13] The Manager enters the Service Code.
                                [P14] The Manager enters the Evaluator (Login).
                               [P15] The Manager enters the Outbound Invoice Number.
                               [P16] The Manager enters the Inbound Invoice Number.
                               [P17] The Manager Enters the SO Number (Invoice Outbound Document)
```
