# CDU-U02 — Trocar Ferramenta
**EN:** Change Tool  
**Módulo / Module:** Usinagem / Machining  
**RFP pages:** 38–41 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.41](img/p041-aac915d1bf.png)  
*p.41*
![p.41](img/p041-6b9f8f7939.png)  
*p.41*

## Português (original)

```text
<!-- p.38 -->
MELHORIAS: Na tela de Solicitação de Ferramentas o Número da Confirmação deve ser atribuído
pelo Gestor e os demais campos como: OP, PN, Operação e Revisão devem ser preenchidas.

    •  CDU-U02 - Trocar Ferramenta
 Nome do CDU: U02                            Trocar Ferramenta
 CDU Geral
 Ator:                   Operador da Usinagem
 Resumo:                  Este Caso de Uso descreve os passos necessários para um operador trocar uma
                          Ferramenta de Corte para a fabricação da Peça.
 Pré-Condições:              Existir uma Solicitação Atendida
 Pós-Condições:
 Fluxo Básico:              [P01] O Sistema exibe a tela para a Troca de Ferramenta
 Trocar Ferramenta         [P02] O Sistema informa a Tenda do Operador pré-cadastrado
                             [P03] O Operador entra com a Data e Hora da Necessidade.
                             [P04] O Operador entra com o a Opção de Código ANDON.
                             [P05] O Operador entra com o motivo da troca.
                             [P06] O Operador entra com o Tipo de Solicitação.
                             [P07] O Sistema exibe os registros na lista
                             [P08] O Sistema informa a Máquina (Pré-cadastrado) da Solicitação da Ferramenta
                    como Padrão
                        (O Operador tem a opção de escolher uma outra máquina onde a ferramenta vai ser
                               substituída).
                             [P09] O Operador entra com Status da Operação (Produção parada ou não?).
                             [P10] O Operador Executa a Troca da Ferramenta.
                             [P11] O Sistema validas os dados.
                             [P12] O Sistema salva as informações na base de dados.
                             [P13] O Caso de uso se encerra.
 Fluxo Alternativo         [P01] O sistema deve preencher e selecionar o código da tenda na caixa de listagem
 [A01]:                 quando somente houver uma opção
 No passo [P01] do Fluxo
 Básico o Sistema
 informa a Tenda do
 Operador
 Fluxo Alternativo         [P01] O Operador entra com o Tipo de Solicitação “Kit Montado”
 [A02]:                     [P02] O Sistema exibe o campo Código de barra da Ferramenta de Corte
 No passo [P06] do Fluxo   [P03] O Operador entra com o Código de Barra da Ferramenta de Corte [E01].
 Básico o Operador entra   [P04] O Sistema exibe os registros da solicitação.
 com o Tipo de
 Solicitação “Kit
 Montado”
 Fluxo Alternativo         [P01] O Operador entra com o Tipo de Solicitação “Kit Não Montado”
 [A03]:                     [P02] O Sistema exibe o campo Número da Solicitação.
 No passo [P06] do Fluxo   [P03] O Operador entra com o Número da Solicitação/Data/Chapa/CT/PN da Peça
 Básico o Operador entra   [E02].
 com o Tipo de             [P04] O Sistema informa a lista de Ferramentas de Corte.
 Solicitação “Kit Não        [P05] O Operador escolhe a (s) ferramenta (s) de corte que deseja trocar.
 Montado”                 [P06] O Sistema exibe os registros da solicitação.

<!-- p.39 -->
Fluxo Alternativo         [P01] O Sistema Atualiza no banco de dados a ferramenta com o Status do Tipo “T”
[A04]:                      (Troca)
No passo [P10] do Fluxo   [P02] O Sistema exibe a mensagem “Requisição: XXXX Em Estado de Troca”
Básico o Operador
Excuta a Troca da
Ferramenta
Fluxo Alternativo         [P01] O Sistema exibir a lista de máquinas somente do centro de trabalho da requisição.
[A05]:
No passo [P08] do Fluxo
Básico o Operador Entra
com a Máquina
SubFluxo [SF01]:          [P01] O Sistema deve trazer somente a solicitação que está com o status do tipo “A –
No passo [A02][P04] do    Atendido”. (Status Gerenciado no Módulo TENDA)
fluxo alternativo , exibir    [P02] - O Sistema deve trazer somente as ferramentas que estão com o status do tipo
os registros de             “E - Entregue” ” (Status Gerenciado no Módulo TENDA) na solicitação.
solicitação
SubFluxo [SF02]:          [P01] O Sistema deve trazer somente a solicitação que está com o status do tipo “A –
No passo [A03][P04] do    Atendido”. (Status Gerenciado no Módulo TENDA)
fluxo alternativo , exibir    [P02] - O Sistema deve trazer somente as ferramentas que estão com o status do tipo
os registros de             “E - Entregue” ” (Status Gerenciado no Módulo TENDA) na solicitação.
solicitação
Exceções [E01]:           [P01] O Operador entra com o código da ferramenta não numérico ou um código não
Para Fluxo Alternativo      existente na base de dados
[A02][P03] o Operador     [P02] O Sistema exibe a Mensagem “Código da Ferramenta Inválida”.
Informou o Código de     [P03] O cursor continua no campo.
Barra da Ferramenta
inválido
Exceções [E02]:           [P01] O Sistema exibe a Mensagem “Número da Solicitação Inválida”.
Para Fluxo Alternativo      [P02] O cursor continua no campo.
[A03][P03] o Operador
Informou o Número da
Solicitação inválido
Regras de Negócio       Atributos a serem exibidos na Lista         Observação
[RN01]                 Código de Barras da Ferramenta
No Fluxo Alternativo      Data e Hora da Necessidade
[A02][P01], Tipo de       Código ANDON
Solicitação “Kit Montado                       Motivo da troca                                     Lista de Motivos
(K)”                         Tipo da Solicitação (Kit Montado (K))              Lista de Solicitação
                                                                              •    Kit Montado (K)
                                                                              •    Kit Não Montado (A)
                           Status da Operação                         Opções:
                                                                              •   Sim
                                                                              •   Não
                      Máquina da Solicitação                             Lista de Máquinas
                    Número da Solicitação                     Somente Informativo
                           Status da Solicitação                      Somente Informativo
                         Centro de Trabalho (CT)                    Somente Informativo

<!-- p.40 -->
Tenda                                  Somente Informativo
                        PN. Fabricado                           Somente Informativo
                         Revisão                                Somente Informativo
                       Operação                               Somente Informativo
                       Código T                               Somente Informativo
                         Posição                                Somente Informativo
                       Código Embraer                          Somente Informativo
                   PN da Ferramenta                        Somente Informativo
                         UnderSize (Diâmetro Ex: A/F)                Somente Informativo
                    FCN                                   Somente Informativo
                CM – Comprimento de Montagem           Somente Informativo
                       ST – Status (E) da Ferramenta de Corte        Somente Informativo
                        Diâmetro Real da Ferramenta               Somente Informativo
                      Comprimento Real                        Somente Informativo
                  Nome do Usuário                            Login do usuário
                        Data de Criação                            Data de Criação do Registro
                        Data de Atualização                         Data de Atualização do Registro
Regras de Negócio       Atributos a serem exibidos na Lista         Observação
[RN01]                 Código de Barras da Ferramenta
No Fluxo Alternativo      Data e Hora da Necessidade
[A03][P01], Tipo de       Código ANDON
Solicitação “Kit Não                       Motivo da TROCA                                  Lista de Motivo
Montado”                         Tipo da Solicitação (Kit Montado (K))              Lista de Solicitação
                                                                              •    Kit Montado (K)
                                                                              •    Kit Não Montado (A)
                           Status da Operação                         Opções:
                                                                              •   Sim
                                                                              •   Não
                      Máquina da Solicitação                             Lista de Máquinas
                    Número da Solicitação
                         Ferramentas                                         Lista de Ferramentas
                         Centro de Trabalho (CT)                    Somente Informativo
                       Tenda                                  Somente Informativo
                        PN. Fabricado                           Somente Informativo
                         Revisão                                Somente Informativo
                       Operação                               Somente Informativo
                       Código Embraer                          Somente Informativo
                   PN da Ferramenta                        Somente Informativo
                       ST – Status (E) da Ferramenta de Corte        Somente Informativo
                  Nome do Usuário                            Login do usuário
                        Data de Criação                            Data de Criação do Registro
                        Data de Atualização                         Data de Atualização do Registro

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
```

## English (translation)

```text
<!-- p.38 -->
IMPROVEMENTS: On the Tool Request screen, the Confirmation Number must be assigned by the
Manager and the other fields such as OP, PN, Operation and Revision must be filled in.

   •  CDU-U02 - Change Tool
 Use Case (CDU) Name: U02                     Change Tool

 General CDU
 Actor:                    Machining Operator
 Summary:                    This Use Case describes the steps required for an operator to change a Cutting Tool for Part
                             manufacturing.

 Preconditions:           A Fulfilled Request exists
 Postconditions:
 Basic Flow:                       [P01] The System displays the Tool Change screen
 Change Tool                 [P02] The System displays the Operator's pre-registered Tool Crib
                                    [P03] The Operator enters the Need Date and Time.
                                    [P04] The Operator enters the ANDON Code Option.
                              [P05] The Operator enters the reason for the change.
                                   [P06] The Operator enters the Request Type.
                              [P07] The System displays the records in the list
                              [P08] The System displays the (Pre-registered) Machine from the Tool Request as the Default

                            (The Operator can choose another machine where the tool will be replaced).

                              [P09] The Operator enters the Operation Status (Production stopped or not?).
                                  [P10] The Operator Performs the Tool Change.
                              [P11] The System validates the data.
                                [P12] The System saves the information to the database.
                              [P13] The Use case ends.
 Alternative Flow             [P01] The system must fill in and select the tool crib code in the list box when there is only one
                        option [A01]:
  In step [P01] of the
 Basic Flow, the System
  displays the Tool Crib of the
 Operator
 Alternative Flow             [P01] The Operator enters the Request Type "Assembled Kit"
 [A02]:                      [P02] The System displays the Cutting Tool barcode field
  In step [P06] of the          [P03] The Operator enters the Cutting Tool Barcode [E01].
  Basic Flow, the Operator enters [P04] The System displays the request records.
 the Request
 Type "Assembled
  Kit"
 Alternative Flow             [P01] The Operator enters the Request Type "Unassembled Kit"
 [A03]:                          [P02] The System displays the Request Number field.
  In step [P06] of the          [P03] The Operator enters the Request Number/Date/Badge/WC/Part PN [E02].
  Basic Flow, the Operator enters
 the Request                       [P04] The System displays the list of Cutting Tools.
 Type "Unassembled          [P05] The Operator chooses the cutting tool(s) to change.
  Kit"                         [P06] The System displays the request records.

<!-- p.39 -->
Alternati ve Flow [A04]:      [P01] The System updates the tool in the database with Status Type "T" (Change)

In step [P10] of the Basic   [P02] The System displays the message "Requisi tion: XXXX In Change Status"
Flow,    the    Operator
Performs the Tool Change

Alternati ve Flow [A05]:      [P01] The System displays the list of machines only from the requisi tion's work center.

In step [P08] of the Basic
Flow, the Operator Enters
the   Machine   SubFlow
[SF01]:
                             [P01] The System must retrieve only the request with status type "A – Fulfilled". (Status
                      Managed in the TOOL CRIB Module)In step [A02][P04] of the
alternative  flow,  display                             [P02] - The System must retrieve only the tools in the request with status type "E - Delivered"
the request records                              (Status Managed in the TOOL CRIB Module).

SubFlow [SF02]:             [P01] The System must retrieve only the request with status type "A – Fulfilled". (Status
                      Managed in the TOOL CRIB Module)In step [A03][P04] of the
alternative  flow,  display                             [P02] - The System must retrieve only the tools in the request with status type "E - Delivered"
the request records                              (Status Managed in the TOOL CRIB Module).

Exceptions [E01]:            [P01] The Operator enters a non-numeric tool code or a code that does not exist in the
                          databaseFor Alternative Flow [A02]
[P03],    the    Operator                             [P02] The System displays the Message "Invalid Tool Code".
entered  an  invalid  Tool
                             [P03] The cursor remains in the field.Barcode

Exceptions [E02]:            [P01] The System displays the Message "Invalid Request Number".
For Alternative Flow [A03]   [P02] The cursor remains in the field.
[P03],    the    Operator
entered an invalid Request
Number  Business  Rules
[RN01]
                           Aributes to be displayed in the List             Note
                             Tool Barcode
In Alternative Flow [A02]  Need Date and Time
[P01],    Request    Type
                   ANDON Code"Assembled Kit (K)"
                         Reason for change                             Reason List
                          Request Type (Assembled Kit (K))                 Request List
                                                                    Assembled•       Kit (K) Unassembled
                                                                                             Kit (A) Options:                                                                             •
                        Operation Status
                                                                             •    Yes
                                                                             •   No
                          Request Machine                             Machine List
                          Request Number                                   Display Only
                          Request Status                                     Display Only
                      Work Center (WC)                                  Display Only

<!-- p.40 -->
Tool Crib                                           Display Only
                         Manufactured PN                                   Display Only
                             Revision                                            Display Only
                        Operation                                          Display Only
                          T-Code                                             Display Only
                              Position                                            Display Only
                         Embraer Code                                      Display Only
                             Tool PN                                            Display Only
                           UnderSize (Diameter e.g.: A/F)                      Display Only
                    FCN                                                Display Only
                  CM – Assembly Length                              Display Only
                          ST – Cutting Tool Status (E)                          Display Only
                             Actual Tool Diameter                               Display Only
                             Actual Length                                      Display Only
                          User Name                                    User login
                          Creation Date                                  Record  Creation  Date  Record
                                                                    Update Date Note                         Update Date
Business Rules [RN01]       Aributes to be displayed in the List
                             Tool Barcode
In  Alternative  Flow      Need Date and Time
[A03][P01],   Request
                   ANDON CodeType   "Unassembled
Kit"                      Reason for CHANGE                           Reason List
                          Request Type (Assembled Kit (K))                 Request List
                                                                             •   Assembled Kit (K)
                                                                   Unassembled•         Kit (A) Options:
                        Operation Status
                                                                             •    Yes
                                                                             •   No
                          Request Machine                             Machine List
                          Request Number
                             Revision                                           Tool List
                      Work Center (WC)                                  Display Only
                             Tool Crib                                           Display Only
                         Manufactured PN                                   Display Only
                             Revision                                            Display Only
                        Operation                                          Display Only
                         Embraer Code                                      Display Only
                             Tool PN                                            Display Only
                          ST – Cutting Tool Status (E)                          Display Only
                          User Name                                    User login
                          Creation Date                                  Record  Creation  Date  Record
                                                                    Update Date                         Update Date

<!-- p.41 -->
Figure 6: Tool Change in Current System

                                       Figure 7: Tool Change in Current System

  •  CDU-U03 - View Tool Requests
Use Case (CDU) Name: U03          View Tool Request

General CDU
Actor:                     Machining Operator
Summary:                     This Use Case describes the steps required for an operator to View Tool Requests.

Preconditions:
```
