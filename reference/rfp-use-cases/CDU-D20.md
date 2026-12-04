# CDU-D20 — Cadastrar Itens de Reafiação
**EN:** Register Resharpening Items  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 95–98 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.95](img/p095-9958a23e17.png)  
*p.95*
![p.98](img/p094-e3c82a4202.png)  
*p.98*

## Português (original)

```text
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

<!-- p.96 -->
[P18] O Gestor entra com o Número da FRS.
                              [P20] O gestor entra com o Número do Lote (Pagamento de Serviço)
                              [P21] O Gestor entra com a Observação
                              [P22] O Gestor aciona o Botão “Incluir”
                              [P23] O Sistema valida os dados [E01]
                              [P24] O Sistema salva as informações na base de dados com o E-Status Elaborado.
                              [P25] O Caso de uso se encerra.
Fluxo Alternativo [A01]:     [P01] O Gestor aciona o Botão “Liberar”
No passo [P01] do Fluxo      [P02] O Sistema atualiza data e hora da Liberação do Item
Básico o Operador aciona o   [P04] O Sistema salva as informações com o Status “L-Liberado”
Botão “Liberar” Ferramenta   Obs.: Ao encerrar todos os itens da Solicitação o Status da Mesma dever ser “L-
                              Liberado”.
                              [P05] O Sistema envia os dados para Impressora.
                              [P06] O Caso de uso se encerra.
Fluxo Alternativo [A02]:     [P01] O Gestor entra com o Usuário a ser entregue a ferramenta (Login)
No passo [P01] do Fluxo      [P02] O gestor entra com a Observação Motivo de Não pagamento.
Básico o Operador aciona o   [P03] O Gestor aciona o Botão “Encerrar”
Botão “Encerrar”              [P04] O Sistema atualiza data e hora do Encerramento do Item
Ferramenta                   [P05] O Sistema salva as informações com o Status “E-Encerrado”
                              Obs.: Ao encerrar todos os itens da Solicitação o Status da Mesma dever ser “E-
                             Encerrado”.
                              [P06] O Sistema deve enviar um e-mail para o Solicitante.
                              [P07] O Caso de uso se encerra.
Fluxo Alternativo [A03]:     [P02] O gestor entra com a Observação Motivo.
No passo [P01] do Fluxo      [P03] O Gestor aciona o Botão “Cancelar”
Básico o Operador aciona o   [P04] O Sistema atualiza data e hora do Cancelamento
Botão “Cancelar”             [P05] O Sistema salva as informações com o Status “C-Cancelado”
Ferramenta                   [P06] O sistema retorna o Status do PFER de “L-Liberado” para “E-Elaborado”
                              [P06] O Caso de uso se encerra.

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
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN01]:                     incluídos
No Fluxo Básico [P01],        Tipo de Solicitação        Sim                         Lista de Tipo de Solicitação
Incluir Nova Solicitação                                                               •   Reafiação
                                                                                      •   Fabricação
                                                                                      •   Limpeza
                         Código Embraer          Sim                         Lista de Código Embraer
                    PN da Ferramenta        Não                        Lista de PN da Ferramenta
                            Descrição da Ferramenta   Não                 Somente Informativo

<!-- p.97 -->
Código Embraer que vai   Não                        Lista de Código Embraer
                         na Nota Fiscal
                    PN que vai na nota Fiscal   Não                        Lista de PNs
                           UnderSize               Sim                         Lista de UnderSize
                          Quantidade              Sim                  Numérico
                          Quantidade a Pagar      Não                  Numérico
                         Código do Fornecedor     Sim                         Lista de Fornecedor
                         Código do Serviço        Sim                         Lista de Serviços
                    Nome do Avaliador       Não                        Lista de Avaliador(Login)
                      Número da Nota Fiscal    Não                  Numérico
                        de Saída.
                      Número da Nota Fiscal    Não                  Numérico
                        de Entrada.
                      Número da OV          Não                  Numérico
                        (Documento de Saída da
                         Nota Fiscal)
                      Número da FRS.         Não                  Numérico
                      Número do Lote         Não                  Numérico
                         (Pagamento de Serviço)
                    Nome do Inspetor       Não                        Lista de Inspetor (Login)
                    Nome do Usuário         Sim           40      Login do usuário
                          Observação              Sim               Campo Texto
                          Data de Criação          Sim                   Data de Criação do Registro
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio         Atributos a serem        Observação
[RN02]:                    exibidos na Lista
No Fluxo Alternativo [A04],   Tipo de Solicitação
o Operador aciona o Botão   Código Embraer
“Pesquisar”             PN da Ferramenta
                            Descrição da Ferramenta
                         Código Embraer que vai
                         na Nota Fiscal
                    PN que vai na nota Fiscal
                           UnderSize
                          Quantidade
                          Quantidade a Pagar
                         Código do Fornecedor
                         Código do Serviço
                    Nome do Avaliador
                      Número da Nota Fiscal
                        de Saída.
                      Número da Nota Fiscal
                        de Entrada.
                      Número da OV
                        (Documento de Saída da
                         Nota Fiscal)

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
```

## English (translation)

```text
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

<!-- p.96 -->
[P18] The Manager enters the FRS Number.
                               [P20] The manager enters the Batch Number (Service Payment)
                               [P21] The Manager enters a Note
                               [P22] The Manager clicks the "Add" Buon
                               [P23] The System validates the data [E01]
                               [P24] The System saves the information to the database with E-Status Dra[ed. [P25] The
                          Use case ends.

Alternative Flow [A01]:         [P01] The Manager clicks the "Release" Buon
In  step  [P01]  of  the  Basic  [P02] The System updates the Item Release date and time
Flow, the Operator clicks the                               [P04] The System saves the information with Status "L-Released"
Tool "Release" Buon
                              Note: When  all items in the Request are closed, the Request Status must be "L-
                               Released".

                                  [P05] The System sends the data to the Printer.
                               [P06] The Use case ends.
Alternative Flow [A02]:         [P01] The Manager enters the User the tool will be delivered to (Login)
In  step  [P01]  of  the  Basic  [P02] The manager enters the Non-payment Reason Note.
Flow, the Operator clicks the                               [P03] The Manager clicks the "Close" Buon
Tool "Close" Buon
                               [P04] The System updates the Item Closing date and time
                               [P05] The System saves the information with Status "E-Closed"
                              Note: When all items in the Request are closed, the Request Status must be "E- Closed".

                               [P06] The System must send an email to the Requester.
                               [P07] The Use case ends.
Alternative Flow [A03]:             [P02] The manager enters the Reason Note.
In  step  [P01]  of  the  Basic  [P03] The Manager clicks the "Cancel" Buon
Flow, the Operator clicks the                                [P04] The System updates the Cancellation date and time
Tool "Cancel" Buon
                               [P05] The System saves the information with Status "C-Canceled"
                               [P06] The system reverts the PFER Status from "L-Released" to "E-Dra[ed" [P06] The Use
                              case ends.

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
"Export" buon

Business Rules [RN01]:         Aributes to be             Required?       Limit    Note
                          added
In Basic Flow [P01], Add New  Request Type                Yes                      Request Type List
Request                                                                                     •    Resharpening
                                                                                          Manufacturing                                                                                     •
                                                                                               Cleaning
                                                                                     •
                           Embraer Code                Yes                    Embraer Code List
                                Tool PN                No                        Tool PN List
                                Tool Description          No                         Display Only

<!-- p.97 -->
Embraer Code that goes     No                     Embraer Code List
                         on the Invoice
                       PN that goes on the Invoice   No                  PN List
                           UnderSize                   Yes                      UnderSize List Numeric
                        Quantity                     Yes
                        Quantity to Pay           No                     Numeric
                                Supplier Code                Yes                        Supplier List
                                Service Code                 Yes                        Service List
                                Evaluator Name          No                        Evaluator List (Login) Numeric
                                 Invoice Number          No
                             (Outbound).
                                 Invoice Number          No                     Numeric
                               (Inbound).
                        SO Number             No                     Numeric
                                  (Invoice Outbound
                           Document)
                            FRS Number.             No                     Numeric
                             Batch Number            No                     Numeric
                                 (Service Payment)
                                Inspector Name          No              Inspector List (Login) 40
                             User Name                   Yes                      User login
                           Note                        Yes                         Text Field
                             Creation Date                Yes                      Record Creation Date Record
                                                                           Update Date                           Update Date                 Yes

Business Rules [RN02]:         Aributes to be            Note
                               displayed in the List
In Alternative Flow [A04], the   Request Type
Operator clicks the "Search"                           Embraer Code
Buon
                                Tool PN
                                Tool Description
                           Embraer Code that goes
                         on the Invoice
                       PN that goes on the Invoice
                           UnderSize
                        Quantity
                        Quantity to Pay
                                Supplier Code
                                Service Code
                                Evaluator Name
                                 Invoice Number
                             (Outbound).
                                 Invoice Number
                               (Inbound).
                        SO Number
                                  (Invoice Outbound
                           Document)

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
```
