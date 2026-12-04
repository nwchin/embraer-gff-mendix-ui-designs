# CDU-D08 — Retirar Ferramenta Avulsa na Tenda
**EN:** Check Out Loose Tool at the Tool Crib  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 65–67 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.65](img/p065-738409d83f.png)  
*p.65*
![p.66](img/p066-1a9bb2b104.png)  
*p.66*

## Português (original)

```text
<!-- p.65 -->
Figure 17: Saída de Ferramenta não numerada do Estoque

   •  CDU-D08 - Retirar Ferramenta Avulsa na Tenda
Nome do CDU:D08      Retirar Ferramenta Avulsa na Tenda
CDU Geral
Ator:                       Gestor
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor Retirar a
                           Ferramenta na Tenda.
Pré-Condições:        O Gestor deve efetuar o login no sistema.
                           Permissão de Acesso
                                     Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de Retirada de Ferramenta Avulsa
Retirar Ferramenta            [P02] O Sistema informa a Tenda do Operador
                              [P03] O Gestor entra o Número da Solicitação da ferramenta
                              [P04] O Sistema exibe a lista de ferramentas da solicitação
                              [P05] O Gestor escolhe a ferramenta a ser retirada.
                              [P06] O Gestor entra com a Observação da Ferramenta (Opcional)
                              [P07] O Gestor aciona o Botão “Salvar”.
                              [P08] O Sistema valida os dados
                              [P09] O Sistema o status na base de solicitação de ferramentas (CDU-U01)
                              [P10] O Caso de uso se encerra.
Fluxo Alternativo[A01]:     [P01] O Sistema exibe somente a lista de ferramentas da Solicitação com Status “L-
                             Liberado”

<!-- p.66 -->
No Passo [P04] do Fluxo
básico, o Sistema exibe a
lista de ferramentas da
solicitação
Fluxo Alternativo[A02]:     [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo      [P02] O Sistema atualiza o status da Solicitação para “A-Atendido”
básico, o Gestor aciona       Obs.: Só atualiza o status para atendido se todas as ferramentas da Solicitação
botão “Salvar”              forem retiradas.
                              [P03] O Sistema atualiza o status de cada Ferramenta escolhida para “E-Entregue”
                              Obs.: Salvar data por Status
                              [P05] O Caso de uso se encerra.
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN01]:                    exibidos
No passo [P07] do Fluxo     Tenda                  Sim                         Lista de Tenda
básico, O Gestor aciona o    Número da Solicitação     Sim          9      Número
Botão “Salvar”              Quantidade              Sim          5      Número
                         Código Embraer          Sim                 Somente Informativo
                    PN da Ferramenta        Sim                 Somente Informativo
                           UnderSize               Sim                 Somente Informativo
                          Observação da           Sim               Campo texto
                           Ferramenta
                            Usuário                 Sim           40      Login do usuário
                          Data de Criação          Sim                   Data de Criação do Registro
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro

                           Figure 18: Saída de Ferramenta não Numerada da Tenda

<!-- p.67 -->
•  CDU-D09 - Devolver Ferramenta Avulsa na Tenda
Nome do CDU:D09  Devolver Ferramenta Avulsa na Tenda
CDU Geral
Ator:                    Gestor
Resumo:                 Este Caso de Uso descreve os passos necessários para um Gestor Devolver a
                        Ferramenta na Tenda.
Pré-Condições:      O Gestor deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Retirada de Ferramenta Avulsa
Retirar Ferramenta        [P02] O Sistema informa a Tenda do Operador
                          [P03] O Gestor entra o Número da Solicitação da ferramenta
                          [P04] O Sistema exibe a lista de ferramentas da solicitação
                          [P05] O Gestor escolhe a ferramenta a ser retirada.
                          [P06] O Gestor entra com a Observação da Ferramenta (Opcional)
                          [P07] O Gestor aciona o Botão “Salvar”.
                          [P08] O Sistema valida os dados
                          [P09] O Sistema o status na base de solicitação de ferramentas (CDU01)
                          [P10] O Caso de uso se encerra.
Fluxo                     [P01] O Sistema exibe somente a lista de ferramentas da Solicitação com Status “A-
Alternativo[A01]:        Atendida” ou “T-Troca”
No Passo [P04] do
Fluxo básico, o Sistema
exibe a lista de
ferramentas da
solicitação
Fluxo                     [P01] O Operador aciona o Botão “Salvar”
Alternativo[A02]:        [P02] O Sistema atualiza o status da Solicitação para “F-Finalizado”
No Passo [P01] do        Obs.: Só atualiza para finalizado se todas as ferramentas da Solicitação forem
Fluxo básico, o Gestor     devolvidas.
aciona botão “Salvar”
                          [P03] O Sistema atualiza o status de cada Ferramenta escolhida para “D-Devolvido”
                           Obs.: Salvar data por Status
                          [P05] O Caso de uso se encerra.
Regras de Negócio      Atributos a serem exibidos   Obrigatório?   Limite  Observação
[RN01]:               Tenda                     Sim                         Lista de Tenda
No passo [P07] do      Número da Solicitação        Sim          9      Número
Fluxo básico, O Gestor    Quantidade                 Sim          5      Número
aciona o Botão “Salvar”                      Código Embraer             Sim                 Somente Informativo
                  PN da Ferramenta           Sim                 Somente Informativo
                        UnderSize                  Sim                 Somente Informativo
                       Observação da Ferramenta    Sim               Campo texto
                         Usuário                    Sim           40      Login do usuário
                       Data de Criação             Sim                   Data de Criação do Registro
                       Data de Atualização          Sim                   Data de Atualização do
                                                                                  Registro
```

## English (translation)

```text
<!-- p.65 -->
Figure 17: Issue of non-numbered Tool from Stock

  •  CDU-D08 - Check Out Loose Tool at the Tool Crib
Use Case (CDU) Name: D08 Check Out Loose Tool at the Tool Crib

General CDU
Actor:                     Manager
Summary:                      This Use Case describes the steps required for a Manager to Check Out a Tool at the Tool
                                   Crib.

Preconditions:               The Manager must log in to the system.
                              Access Permission
                       A Tool Request exists
Postconditions:
Basic Flow:                     [P01] The System displays the Loose Tool Checkout screen
Check Out Tool                 [P02] The System displays the Operator's Tool Crib
                               [P03] The Manager enters the tool Request Number
                               [P04] The System displays the list of tools in the request
                                  [P05] The Manager chooses the tool to check out.
                               [P06] The Manager enters a Tool Note (Optional)
                               [P07] The Manager clicks the "Save" Buon.
                               [P08] The System validates the data
                               [P09] The System [updates] the status in the tool request database (CDU-U01) [P10] The
                          Use case ends.

Alternative Flow [A01]:         [P01] The System displays only the list of tools from the Request with Status "L- Released"

<!-- p.66 -->
In Step [P04] of the Basic
Flow, the System displays the

list of tools in the request

Alternati ve Flow [A02]:         [P01] The Operator clicks the "Save" Buon
In Step [P01] of the Basic    [P02] The System updates the Request status to "A-Fulfilled"
Flow, the Manager clicks the                              Note: The status is only updated to fulfilled if all tools in the Request are checked out.
"Save" buon

                               [P03] The System updates the status of each chosen Tool to "E-Delivered" Note: Save
                              date per Status

                               [P05] The Use case ends.
Business Rules [RN01]:         Aributes to be             Required?       Limit    Note
                               displayed
In step [P07] of the Basic    Tool Crib                     Yes                        Tool Crib List
Flow, the Manager clicks the
                             Request Number             Yes           9       Number"Save" Buon
                        Quantity                     Yes           5       Number
                           Embraer Code                Yes                        Display Only
                                Tool PN                      Yes                        Display Only
                           UnderSize                   Yes                        Display Only
                           Note on the                  Yes                         Text field
                                Tool
                             User                         Yes           40       User login
                             Creation Date                Yes                      Record Creation Date Record
                                                                           Update Date                           Update Date                 Yes

                               Figure 18: Issue of non-Numbered Tool from the Tool Crib

<!-- p.67 -->
•  CDU-D09 - Return Loose Tool to the Tool Crib
Use Case (CDU) Name: D09 Return Loose Tool to the Tool Crib

General CDU
Actor:                  Manager
Summary:                   This Use Case describes the steps required for a Manager to Return a Tool to the Tool Crib.

Preconditions:            The Manager must log in to the system.
                          Access Permission
                     A Tool Request exists
Postconditions:
Basic Flow:                      [P01] The System displays the Loose Tool Checkout screen
Check Out Tool             [P02] The System displays the Operator's Tool Crib
                                   [P03] The Manager enters the tool Request Number
                                [P04] The System displays the list of tools in the request
                            [P05] The Manager chooses the tool to check out.
                            [P06] The Manager enters a Tool Note (Optional)
                            [P07] The Manager clicks the "Save" Buon.
                            [P08] The System validates the data
                            [P09] The System [updates] the status in the tool request database (CDU01)
                            [P10] The Use case ends.
Flow                       [P01] The System displays only the list of tools from the Request with Status "A- Fulfilled"
                           or "T-Change"Alternati ve [A01]:
In Step [P04] of the
Basic Flow, the System
displays the list of
tools in the
request
Flow                       [P01] The Operator clicks the "Save" Buon
Alternati ve [A02]:          [P02] The System updates the Request status to "F-Finalized"
In Step [P01] of the         Note: Only updated to finalized if all tools in the Request are returned.
Basic Flow, the Manager
clicks the "Save" buon
                            [P03] The System updates the status of each chosen Tool to "D-Returned" Note: Save date
                          per Status

                            [P05] The Use case ends.
Business Rules             Aributes to be displayed       Required? Yes    Limit    Note
[RN01]:                    Tool Crib                                                    Tool Crib List
In step [P07] of the         Request Number                 Yes           9       Number
Basic Flow, the Manager    Quantity                        Yes           5       Number
clicks the "Save" Buon                        Embraer Code                   Yes                        Display Only
                            Tool PN                          Yes                        Display Only
                        UnderSize                       Yes                        Display Only
                            Tool Note                        Yes                         Text field
                         User                            Yes           40       User login
                          Creation Date                    Yes                      Record Creation Date Record
                                                                           Update Date                        Update Date                     Yes
```
