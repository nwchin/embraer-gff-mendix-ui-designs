# CDU-L07a — Solicitar Empréstimo de Ferramenta
**EN:** Request Tool Loan  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 134–137 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.134](img/p134-4ab183fd90.png)  
*p.134*
![p.136](img/p136-a0061b5bb3.png)  
*p.136*
![p.136](img/p136-0f2f002563.png)  
*p.136*
![p.137](img/p137-2fa0a634f2.png)  
*p.137*

## Português (original)

```text
<!-- p.134 -->
Figure 55: Manutenção de Cadastros e Tabelas em Sistema Atual

    •  CDU-L05 - Cadastrar Ferramenta no Local
Vide o Caso de Uso CDU-D02

    •  CDU-L06 - Entrada de Ferramenta no Estoque
Vide o Caso de Uso CDU-D06

    •  CDU-L07 - Solicitar Empréstimo de Ferramenta
 Nome do CDU: L07      Solicitar Empréstimo de Ferramenta
 CDU Geral
 Ator:                     Operador da Logística
 Resumo:                  Este Caso de Uso descreve os passos necessários para um Operador Solicitar um
                          Empréstimo de Ferramenta.
 Pré-Condições:           Operador deve efetuar o login no sistema.
                           Permissão de Acesso
                                    Existir uma Tenda Padrão para o Operador
 Pós-Condições:
 Fluxo Básico:               [P01] O Sistema exibe a tela de Empréstimo de Ferramenta
  Solicitar Empréstimo de      [P02] O Sistema informa a Tenda do Operador pré-cadastrado.
 Ferramenta Avulsa           [P03] O Operador entra com o Tipo de Solicitação (Kit, Manutenção, Serviço
                               Interno e Externo)
                              [P04] O Operador entra com o Funcionário (Chapa).
                              [P05] O Sistema informa o Centro de Custo (CR) do Funcionário pré-cadastrado.
                              [P06] O Operador entra com o Tipo de Documento.
                              [P07] O Operador entra com Número do Documento.
                              [P08] O Operador entra com a Atividade

<!-- p.135 -->
[P09] O Operador entra com o Código do Ativo
                             [P10] O Sistema informa o Código Embraer da Ferramenta
                             [P11] O Sistema informa o PN da Ferramenta.
                             [P12] O Sistema informa a Descrição da Ferramenta
                             [P13] O Operador entra com a Quantidade (Quando Ativo não habilita).
                             [P14] O Operador pressiona o botão “Incluir” a Ferramenta.
                             [P15] O Sistema incluir a ferramenta com o status “E-Emprestado”
                             [P16] O Sistema exibe a ferramenta na lista
                             [P17] O Operador aciona o Botão “Salvar” Solicitação.
                             [P18] O Sistema valida os dados [E01], [E02], [E03], [E04], [E05], [E06]
                             [P19] O Sistema Gera o número da Solicitação.
                             [P20] O Sistema salva as informações da Solicitação na base de dados com o “E-
                           Emprestado”.
                             [P21] O Caso de uso se encerra.
Fluxo Alternativo [A01]:    [P01] O Sistema exibe uma tela com as ferramentas presentes no Kit
No Passo [P09] do Fluxo     [P02] O Operador aciona o botão “Confirma”.
Básico o Operador entra     [P03] O Sistema transfere a lista de ferramentas para a tela de Solicitação de
com o Código do Ativo tipo   Empréstimo.
Kit                          [P04] O caso de uso se encerra
Fluxo Alternativo [A02]:    [P01] O Operador entra com a Opção de Empréstimo por Prazo Determinado.
No Passo [P01] do Fluxo     [P02] O Gestor informa a data de devolução.
Básico o Operador entra     [P03] O caso de uso se encerra
com o Empréstimo por
Prazo Determinado
Fluxo Alternativo [A02]:    [P01] O Sistema calcula a devolução em 8 horas (Possibilidade de Criar uma
No Passo [P01] do Fluxo     tabela de SLA)
Básico o Operador entra     [P03] O caso de uso se encerra
com o prazo Padrão
                         Obs: Bloqueio automático para os operadores que possuem ferramentas
                          pendentes aguardando devolução
Exceções [E01]:            [P01] O Sistema verifica se o Funcionário tem acesso a Tenda
No Passo [P04] do Fluxo     [P02] O Sistema emite a mensagem “Funcionário não tem Permissão para Retirar
Básico O Funcionário não    Ferramenta na Tenda”
tem permissão para retirar    [P03] O cursor continua no campo.
ferramenta na Tenda.
Exceções [E02]:            [P01] O Sistema verifica se o Documento é válido no SAP.
No Passo [P07] do Fluxo     [P02] O Sistema emite a mensagem “Documento é Inválido”
Básico, O Operador entra    [P03] O cursor continua no campo.
com o Número de
Documento inválido.
Exceções [E03]:            [P01] O Sistema identifica que o solicitante já emprestou a ferramenta (Código
No Passo [P14] do Fluxo    Embraer)
Básico, Limite de            [P02] O Sistema emite a mensagem “Ferramenta XX Bloqueada para este
Empréstimo                Operador! ”
                             [P03] O cursor continua no campo.
Exceções [E04]:            [P01] O Sistema identifica que o Operador não pode emprestar a ferramenta.
No Passo [P14] do Fluxo     [P02] O Sistema emite a mensagem “Operador não autorizado a emprestar a
Básico, Operador não       Ferramenta! ”
autorizado a emprestar a     [P03] O cursor continua no campo.
Ferramenta
Exceções [E05]:            [P01] O Sistema identifica que o Operador não pode emprestar a ferramenta, pois
No Passo [P14] do Fluxo    a validade está vencida
Básico, Operador Com       [P02] O Sistema emite a mensagem “Operador Com data de validade da Carteira
data de validade vencida     vencida para uso da ferramenta! ”
para uso da ferramenta      [P03] O cursor continua no campo.

Exceções [E06]:            [P01] O Operador escolhe o tipo de Solicitação Empréstimo “Externo”
                             [P02] O Operador não preenche o campo Atividade

<!-- p.136 -->
No Passo [P08] do Fluxo     [P03] O Sistema exibe a mensagem “Atividade Obrigatório para Empréstimo
básico O Campo Atividade   Externo”
é obrigatório.                [P04] O cursor continua no campo.
                       OB: Validar data de Retorno
Regras de Negócio         Atributos a       Obrigatório?  Limite  Observação
[RN01]:                 serem incluídos
No Fluxo Básico [P01],      Tenda          Sim                       Lista de Tenda
Incluir Nova Solicitação      Tipo de          Sim                       Lista de Solicitações:
                                   Solicitação                                 •    Kit
                                                                              •   Manutenção
                                                                              •   Serviço Interno
                                                                              •   Externo
                       Chapa do        Sim                       Lista de Operador
                             Operador
                    Nome do        Sim                 Somente Informativo
                             Operador
                           Centro de Custo   Sim                 Somente Informativo
                              (CR)
                           Tipo de          Sim                       Lista de Tipo de Documento
                           Documento                             •  OP/OM
                                                                      •   FICSA
                                                                      •  CD
                                                                      •  NS
                                                                      •  TASK
                                                                      •  N-AV
                                                                      •   CIL

                       Número do       Sim               Campo Texto
                           Documento
                             Atividade        Não               Campo Texto
                              Ativo da         Sim               Campo Texto ou Lista de Ativos
                              Ferramenta
                         Código Embraer   Sim                       Lista de Código Embraer
                        da Ferramenta
                   PN da          Não                       Lista de PNs (Somente Informativo)
                          Ferramenta
                           Descrição da     Não                 Somente Informativo
                          Ferramenta
                          Quantidade      Sim                  Numérico (Quando Ativo não
                                                                              habilita)
                    Nome do        Sim          40      Login do usuário
                           Usuário
                         Data de Criação   Sim                  Data de Criação do Registro

<!-- p.137 -->
Data de         Sim                  Data de Atualização do Registro
                            Atualização

                              Figure 56: Requisição rápida conforme sistema atual

   •  CDU-L08 - Consultar Empréstimo de Ferramentas
Nome do CDU: L08   Consultar de Empréstimo de Ferramenta
CDU Geral
Ator:                   Operador da Logística
Resumo:                 Este Caso de Uso descreve os passos necessários para um operador Consultar
                        Empréstimo de Ferramentas.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir uma Tenda Padrão para o Operador
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Consulta de Solicitação de Empréstimo de
Pesquisar Solicitação      Ferramentas.
                           [P02] O Operador escolhe por qual campo deseja pesquisar
                           [P03] O Operador informa os dados da pesquisa
                           [P04] O Operador aciona o botão “Pesquisar”
                           [P05] O Sistema exibe os registros encontrados.
                           [P06] O Caso de uso se encerra
Fluxo Alternativo [A01]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [P01] do Fluxo
básico, o Operador
aciona o botão “Exportar”
Fluxo Alternativo [A04]:   [P01] O Operador aciona o Botão “Cancelar”
No Passo [P01] do Fluxo   [P02] O Sistema altera o status da Solicitação para “C-Cancelado”
básico, o Operador         [P03] O caso de uso se encerra.
aciona o botão
“Cancelar”
(Usado somente para o
Perfil de Tenda)
Exceções [E01]:           [P01] O Sistema exibe a Mensagem “Data da final não pode ser menor que a data
                                    inicial”.
```

## English (translation)

```text
<!-- p.134 -->
Figure 55: Maintenance of Registraࢡons and Tables in Current System

CDU-L05•      - Register Tool at Location. See Use Case CDU-D02

CDU-L06•      - Tool Stock Entry. See Use Case CDU-D06

   •   CDU-L07 - Request Tool Loan
 Use Case (CDU) Name: L07          Request Tool Loan
 General CDU
 Actor:                        Logistics Operator
 Summary:                  This Use Case describes the steps required for an Operator to Request a Tool
                            Loan.
 Preconditions:             Operator must log in to the system.
                          Access Permission
                     A Default Tool Crib exists for the Operator
 Postconditions:
 Basic Flow:                 [P01] The System displays the Tool Loan screen
 Request Loan of             [P02] The System displays the Operator's pre-registered Tool Crib.
 Loose Tool                  [P03] The Operator enters the Request Type  (Kit, Maintenance, Internal and
                               External Service)
                               [P04] The Operator enters the Employee (Badge).
                              [P05] The System displays the Employee's pre-registered Cost Center (CR). [P06]
                        The Operator enters the Document Type.
                                [P07] The Operator enters the Document Number.
                              [P08] The Operator enters the Activity

<!-- p.135 -->
[P09] The Operator enters the Asset Code
                             [P10] The System displays the Tool's Embraer Code
                                 [P11] The System displays the Tool PN.
                               [P12] The System displays the Tool Description
                             [P13] The Operator enters the Quantity (Disabled for Assets).
                             [P14] The Operator presses the "Add" Tool button.
                             [P15] The System adds the tool with status "E-Loaned"
                             [P16] The System displays the tool in the list
                             [P17] The Operator clicks the "Save" Request Button.
                           [P18] The System validates the data [E01], [E02], [E03], [E04], [E05], [E06]
                              [P19] The System Generates the Request number.
                             [P20] The System saves the Request information  to the database with "E-
                           Loaned".
                             [P21] The Use case ends.
Alternative Flow [A01]:     [P01] The System displays a screen with the tools in the Kit
In Step [P09] of the Basic   [P02] The Operator clicks the "Confirm" button.
Flow, the Operator enters   [P03] The System transfers the tool list to the Loan Request screen.
a Kit-type Asset Code
                             [P04] The use case ends
Alternative Flow [A02]:     [P01] The Operator enters the Fixed-Term Loan Option. [P02] The Manager enters
In Step [P01] of the Basic   the return date.
Flow, the Operator enters   [P03] The use case ends
a    Fixed-Term    Loan
Alternative Flow [A02]:

                             [P01] The System calculates the return as 8 hours (Option to create an SLA table)
In Step [P01] of the Basic
Flow, the Operator enters   [P03] The use case ends
the Default term
                            Note: Automatic block for operators who have pending tools awaiting return

Exceptions [E01]:           [P01] The System checks whether the Employee has access to the Tool Crib
In Step [P04] of the Basic   [P02] The System displays the message "Employee does not have Permission to
Flow, the Employee does  Check Out Tools at the Tool Crib"
not  have  permission  to   [P03] The cursor remains in the field.
check out tools at the Tool
Crib. Exceptions [E02]:
                             [P01] The System checks whether the Document is valid in SAP.
In Step [P07] of the Basic   [P02] The System displays the message "Document is Invalid"
Flow, the Operator enters   [P03] The cursor remains in the field.
an    invalid   Document
Number.      Exceptions
[E03]:
                             [P01] The System identifies that the requester has already borrowed the tool
In Step [P14] of the Basic  (Embraer Code)
Flow, Loan Limit             [P02] The System displays the message "Tool XX Blocked for this Operator!"

                             [P03] The cursor remains in the field.
Exceptions [E04]:           [P01] The System identifies that the Operator cannot borrow the tool. [P02] The
In Step [P14] of the Basic  System displays the message "Operator not authorized to borrow the Tool!"
Flow,     Operator     not
authorized  to borrow  the   [P03] The cursor remains in the field.
Tool

Exceptions [E05]:           [P01] The System identifies that the Operator cannot borrow the tool because their
In Step [P14] of the Basic   certification has expired
Flow,  Operator  with  an   [P02] The System displays the message "Operator's Card certification date has
expired  certification  date   expired for using the tool!"
for using the tool                             [P03] The cursor remains in the field.

Exceptions [E06]:           [P01] The Operator chooses the "External" Loan Request type
                              [P02] The Operator does not fill in the Activity field

<!-- p.136 -->
In Step [P08] of the Basic   [P03] The System displays the message "Activity Required for External
Flow, the Activity Field  is   Loan"
required.                    [P04] The cursor remains in the field.
                      NOTE: Validate Return date
Business Rules [RN01]:    Attributes to      Required?    Limit   Note
                       be added
In Basic Flow [P01], Add   Tool Crib         Yes                     Tool Crib List
New Request                         Type of           Yes                  Request List:
                             Request                                   •    Kit
                                                                             •   Maintenance
                                                                             •    Internal External Service
                                                                             •
                       Badge of the      Yes                    Operator List
                                Operator
                    Name of the       Yes                     Display Only
                                Operator
                          Cost Center       Yes                     Display Only
                             (CR)
                         Type of           Yes                 Document Type List
                           Document                              •    OP/OM (Production/Maintenance Order)
                                                                      •   FICSA
                                                                      •  CD
                                                                      •  NS
                                                                      •  TASK
                                                                      •  N-AV
                                                                      •   CIL

                       Number of the     Yes                     Text Field
                           Document
                                  Activity         No                     Text Field
                           Asset of the       Yes                     Text Field or Asset List
                                  Tool
                        Embraer Code     Yes                  Embraer Code List
                                of the Tool
                   PN of the        No              PN List (Display Only)
                             Tool
                             Description of the  No                     Display Only
                             Tool
                             Quantity          Yes                  Numeric (Disabled for
                                                                Assets)
                    Name of the       Yes          40      User login
                         User
                            Creation Date     Yes                  Record Creation Date

<!-- p.137 -->
Date of           Yes                  Record Update Date
                         Update

                                   Figure 56: Quick requisiࢡon in the current system

  •   CDU-L08 - View Tool Loans
Use Case (CDU) Name: L08            View Tool Loans
General CDU
Actor:                      Logistics Operator
Summary:                This Use Case describes the steps required for an operator to View Tool Loans.

Preconditions:           Operator must log in to the system.
                       Access Permission
                   A Default Tool Crib exists for the Operator
Postconditions:
Basic Flow:               [P01] The System displays the Tool Loan Request Query screen.
Search Request
                           [P02] The Operator chooses which field to search by
                              [P03] The Operator enters the search data
                           [P04] The Operator clicks the "Search" button
                             [P05] The System displays the records found.
                           [P06] The Use case ends
Alternative Flow [A01]:    [P01] The System exports the data to the Microsoft Excel Application
In Step [P01] of the Basic
Basic Flow, the Operator
clicks the "Export" button
Alternative Flow [A04]:    [P01] The Operator clicks the "Cancel" Button
In Step [P01] of the Basic   [P02] The System changes the Request status to "C-Canceled"
Basic Flow, the Operator    [P03] The use case ends.
clicks the button
"Cancel"
(Used only for the
Tool Crib Profile)
Exceptions [E01]:         [P01] The System displays the Message "End date cannot be earlier than the start
                             date".
```
