# CDU-U03 — Consultar Solicitação de Ferramentas
**EN:** View Tool Requests  
**Módulo / Module:** Usinagem / Machining  
**RFP pages:** 41–45 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.41](img/p041-aac915d1bf.png)  
*p.41*
![p.41](img/p041-6b9f8f7939.png)  
*p.41*
![p.44](img/p044-b945459443.png)  
*p.44*

## Português (original)

```text
<!-- p.41 -->
Figure 6: Troca de Ferramenta em Sistema Atual

                               Figure 7: Troca de Ferramenta em Sistema atual

   •  CDU-U03 - Consultar Solicitação de Ferramentas
Nome do CDU: U03   Consultar de Solicitação de Ferramenta
CDU Geral
Ator:                   Operador da Usinagem
Resumo:                   Este Caso de Uso descreve os passos necessários para um operador Consultar
                             Solicitação de Ferramentas.
Pré-Condições:

<!-- p.42 -->
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Consulta de Solicitação de Ferramentas.
Pesquisar Solicitação        [P02] O Operador escolhe por qual campo deseja pesquisar
                            [P03] O Operador informa os dados da pesquisa
                            [P04] O Operador aciona o botão “Pesquisar”
                            [P05] O Sistema exibe os registros encontrados.
                            [P06] O Caso de uso se encerra
Fluxo Alternativo [A01]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo
básico, o Operador
aciona o botão “Exportar”
Fluxo Alternativo [A02]:   [P01] O Operador aciona o Botão “Montar”
No Passo [P01] do Fluxo    [P02] O Sistema identifica que a solicitação é do tipo “Kit Montado”
básico, o Operador         [P03] O Sistema valida se a Solicitação está com o Status “L-Liberado”, “M-Montado”,
aciona o botão “Montar”    “R-Reserva” ou “T-Troca”
(Usado somente para o     [P03 O Sistema exibe a tela de Montagem.
Perfil de Tenda)             [P04] O caso de uso se encerra.
Fluxo Alternativo [A03]:   [P01] O Operador aciona o Botão “Reservar”
No Passo [P01] do Fluxo    [P02] O Sistema altera o status da Solicitação para “R-Reservado”
básico, o Operador         [P03] O caso de uso se encerra.
aciona o botão “Reservar”
(Usado somente para o
Perfil de Tenda)
Fluxo Alternativo [A04]:   [P01] O Operador aciona o Botão “Cancelar”
No Passo [P01] do Fluxo    [P02] O Sistema altera o status da Solicitação para “C-Cancelado”
básico, o Operador         [P03] O caso de uso se encerra.
aciona o botão
“Cancelar”
(Usado somente para o
Perfil de Tenda)
Fluxo Alternativo [A04]:   [P01] O Operador aciona o Botão “Entregue Área”
No Passo [P01] do Fluxo    [P02] O Sistema altera o status da Solicitação para “EA – Entregue na Área”
básico, o Operador         [P03] O caso de uso se encerra.
aciona o botão “Entregue
na Área”
(Usado somente para o
Perfil de Tenda)
Fluxo Alternativo [A05]:   [P01] O Operador aciona o Botão “Em Devolução”
No Passo [P01] do Fluxo    [P02] O Sistema altera o status da Solicitação para “ED – Em Devolução”
básico, o Operador         [P03] O caso de uso se encerra.
aciona o botão “Em
Devolução”
(Usado somente para o
Perfil de Tenda)
Exceções [E01]:            [P01] O Sistema exibe a Mensagem “Data da final não pode ser menor que a data
Para Fluxo Básico [P01] o     inicial”.
Operador Informou a       [P02] O cursor continua no campo.
data final da solicitação
menor que a data inicial.

<!-- p.43 -->
Exceções [E02]:            [P01] O Operador aciona o Botão “Montar”
No Passo [A02] do Fluxo    [P02] O Sistema identifica que a solicitação é do tipo “Kit não Montado”
Alternativo, o Operador     [P03] O Sistema exibe a mensagem “Kit não Montado não requer montagem”.
aciona o botão “Montar”    [P04] O caso de uso se encerra.
(Usado somente para o
Perfil de Tenda)
Regras de Negócio        Atributos a serem            Observação
[RN01]                  pesquisados
No Fluxo Básico [P01],      Data Início da Solicitação
Pesquisar Solicitação de    Data Final da Solicitação
Ferramentas            Número da Solicitação
                     Número da Confirmação
                         Centro de Trabalho (CT)
                       Tenda
Regras de Negócio        Atributos a serem exibidos    Observação
[RN02]               Número da Solicitação
No Fluxo Básico [P05],      Tipo da Solicitação           Montado (K) ou Não Montado (A)
Exibe os registros        PN da Peça
Encontrados                          Tipo de Documento         OP/OM
                     Número da Confirmação
                        Código ANDOM
                         Data da Necessidade
                            Status da Solicitação           A-Atendida (Tela de Retirada da Ferramenta)
                                                      C-Cancelado (Tela de Cons. Da Solicitação)
                                                               F-Finalizada (Tela de Devolução da Ferramenta)
                                                          L-Liberado (Tela de Solicitação de Ferramenta)
                                             M-Montagem (Status é alterado na Tela de
                                             Montagem
                                                        R-Reserva (Tela de Cons. De Ferramenta)
                                                         T-Troca (Na Tela de Troca de Ferramenta)
                            Status de Urgência                   •  N – Normal
                                                                •  U – Urgente
                                                                •   P – Máquina parada
                         Centro de Custo (CR)
                         Centro de Trabalho (CT)
                            Local da Ferramenta no
                         Estoque
                   Nome do Usuário              Login do Usuário
                         Data de Criação               Data de Criação do Registro
                         Data de Atualização            Data de Atualização do Registro

<!-- p.44 -->
Figure 8: Requisição de Ferramentas em sistema atual

MELHORIAS:

O sistema GFF não deve cadastrar ferramentas de corte, sendo que as mesmas devem ser extraídas
do GESFER, evitando redundância nos dados. Essas informações deverão ser armazenadas em uma
tabela do GFF.
Criar a tabela com as seguintes informações:

    •  Código Embraer
    •   Part Number
    •   Descrição da Ferramenta
    •  Dimensões
    •  Quantidade em Estoque
    •   Local da Ferramenta (SAP)
    •  OP
    •  Operação
    •   Revisão
    •  Número de Confirmação

<!-- p.45 -->
•  CDU-U04 - Cadastrar Motivos da Troca
Nome do CDU: U04   Cadastrar Motivos da Troca
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                               alterar e pesquisar Motivos da Troca.
Pré-Condições:            Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Incluir Nova Motivo.
Incluir Motivo               [P02] O Gestor entra com o Código do Motivo.
                            [P03] O Sistema informa a Descrição do Motivo.
                            [P04] O Gestor aciona o botão “Salvar”.
                            [P05] O Sistema valida o dado [E01]
                            [P06] O Sistema salva as informações na base de dados.
                            [P07] O Caso de uso se encerra
Fluxo Alternativo[A01]:    [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo    [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o   [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar Motivo”   [P04] O Gestor aciona o botão “Pesquisar”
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
```

## English (translation)

```text
<!-- p.41 -->
Figure 6: Tool Change in Current System

                                       Figure 7: Tool Change in Current System

  •  CDU-U03 - View Tool Requests
Use Case (CDU) Name: U03          View Tool Request

General CDU
Actor:                     Machining Operator
Summary:                     This Use Case describes the steps required for an operator to View Tool Requests.

Preconditions:

<!-- p.42 -->
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Request Query screen.
Search Request               [P02] The Operator chooses which field to search by
                                   [P03] The Operator enters the search data
                             [P04] The Operator clicks the "Search" buon
                                 [P05] The System displays the records found.
                             [P06] The Use case ends
Alternati ve Flow [A01]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [P01] of the Basic
Flow, the Operator clicks the
"Export" buon Alternative
Flow [A02]:
                             [P01] The Operator clicks the "Assemble" Buon
In Step [P01] of the Basic  [P02] The System identifies that the request is of type "Assembled Kit"
Flow, the Operator clicks the                             [P03] The System validates whether the Request has Status "L-Released", "M-Assembled", "R-
"Assemble"  buon  (Used                           Reserved" or "T-Change"
only   for  the  Tool  Crib
Profile)                     [P03 The System displays the Assembly screen.
                             [P04] The use case ends.
Alternati ve Flow [A03]:       [P01] The Operator clicks the "Reserve" Buon
In Step [P01] of the Basic  [P02] The System changes the Request status to "R-Reserved"
Flow, the Operator clicks the                             [P03] The use case ends.
"Reserve" buon (Used only
for the Tool Crib Profile)

Alternati ve Flow [A04]:       [P01] The Operator clicks the "Cancel" Buon
In Step [P01] of the Basic  [P02] The System changes the Request status to "C-Canceled"
Flow, the Operator clicks the                             [P03] The use case ends.
"Cancel" buon

(Used only for the Tool Crib
Profile)

Alternati ve Flow [A04]:       [P01] The Operator clicks the "Delivered to Area" Buon
In Step [P01] of the Basic  [P02] The System changes the Request status to "EA – Delivered to Area"
Flow, the Operator clicks the                             [P03] The use case ends.
"Delivered to Area" buon

(Used only for the Tool Crib
Profile)

Alternati ve Flow [A05]:       [P01] The Operator clicks the "Being Returned" Buon
In Step [P01] of the Basic  [P02] The System changes the Request status to "ED – Being Returned"
Flow, the Operator clicks the                             [P03] The use case ends.
"Being Returned" buon

(Used only for the Tool Crib
Profile) Exceptions [E01]:

                             [P01] The System displays the Message "End date cannot be earlier than the start date".
For  Basic Flow  [P01], the
Operator entered a request                             [P02] The cursor remains in the field.
end date  earlier than the
start date.

<!-- p.43 -->
Exceptions [E02]:             [P01] The Operator clicks the "Assemble" Buon
In  Step  [A02]  of  the    [P02] The System identifies that the request is of type "Unassembled Kit" [P03] The
Alternative    Flow,   the   System displays the message "Unassembled Kit does not require assembly". [P04] The
Operator     clicks    the   use case ends.
"Assemble" buon (Used
only  for  the  Tool  Crib
Profile)   Business   Rules
[RN01]
                           Aributes to be                Note
                           searched
In Basic Flow [P01], Search   Request Start Date
Tool Requests                           Request End Date
                           Request Number
                        Confirmation Number
                       Work Center (WC)
                              Tool Crib
Business Rules [RN02]        Aributes to be displayed        Note
                           Request Number
In Basic Flow [P05], Display   Request Type                   Assembled (K) or Unassembled (A)
the Records Found
                              Part PN
                        Document Type              OP/OM (Production/Maintenance Order)
                        Confirmation Number
                    ANDON Code
                       Need Date
                           Request Status                     A-Fulfilled  (Tool  Checkout  Screen)  C-Canceled
                                                             (Request Query Screen) F-Finalized (Tool Return
                                                               Screen)  L-Released  (Tool  Request  Screen) M-
                                                         Assembly  (Status  is changed on the Assembly
                                                            Screen

                                                            R-Reserved (Tool Query Screen) T-Change (On the
                                                                 Tool Change Screen)

                          Urgency Status                       •  N – Normal
                                                                •   U – Urgent
                                                                •   P – Machine stopped
                            Cost Center (CR)
                       Work Center (WC)
                              Tool Location in
                             Stock
                           User Name                      User Login
                           Creation Date                    Record Creation Date
                         Update Date                     Record Update Date

<!-- p.44 -->
Figure 8: Tool Requisiࢡon in Current System

IMPROVEMENTS:

The GFF system must not register cutting tools; they must instead be pulled from GESFER, avoiding data
redundancy. This information must be stored in a GFF table.

Create the table with the following informati on:

    •   Embraer Code
    •   Part Number
    •   Tool Description
    •   Dimensions
    •   Stock Quantity
    •   Tool Location (SAP)
    •  OP
    •   Operation
    •   Revision
    •   Confirmation Number

<!-- p.45 -->
•  CDU-U04 - Register Change Reasons
Use Case (CDU) Name: U04 Register Change Reasons

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to add, delete, edit and
                             search Change Reasons.

Preconditions:             Manager must log in to the system.
                            Access Permission
Postconditions:
Basic Flow:                    [P01] The System displays the Add New Reason screen.
Add Reason                  [P02] The Manager enters the Reason Code.
                               [P03] The System displays the Reason Description.
                             [P04] The Manager clicks the "Save" buon.
                             [P05] The System validates the data [E01]
                                [P06] The System saves the information to the database.
                             [P07] The Use case ends
Alternative Flow [A01]:       [P01] The System displays the search screen
In Step [P01] of the Basic           [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the   [P03] The Manager enters the search data
"Search Reason" buon       [P04] The Manager clicks the "Search" buon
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

                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternative Flow [A04]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P05] of the      [P02] The System opens Microso[ Excel with the search data.
Alternative Flow, the          [P03] The Use case ends
Manager clicks the buon
"Export"
SubFlow [SF01]:              [P01] The System does not change the record in the database.
In Step [A03][P05] of the      [P02] The System returns to the registration screen.
Alternative flow, the Manager
clicked the "No" Buon
```
