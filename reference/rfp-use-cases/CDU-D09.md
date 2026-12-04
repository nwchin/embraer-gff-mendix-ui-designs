# CDU-D09 — Devolver Ferramenta Avulsa na Tenda
**EN:** Return Loose Tool to the Tool Crib  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 67–68 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.68](img/p066-1a9bb2b104.png)  
*p.68*

## Português (original)

```text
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

<!-- p.68 -->
Figure 19: Saída de Ferramenta não numerada da Tenda

   •  CDU-D10 - Retirar Ferramenta Montada na Tenda
Nome do CDU:D10    Retirar Ferramenta Montada na Tenda
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Retirar a Ferramenta
                      Montada na Tenda.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                                   Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Retirada de Ferramenta Montada
Retirar Ferramenta          [P02] O Sistema informa a Tenda do Operador
                            [P03] O Gestor entra o Código de Barra da Ferramenta.
                            [P04] O Sistema informa o Código Embraer da Ferramenta.
                            [P05] O Sistema informa o PN da Ferramenta
                            [P06] O Sistema informa o UnderSize.
                            [P07] O Gestor aciona o Botão “Salvar”.
                            [P08] O Sistema valida os dados
                            [P09] O Sistema o status na base de solicitação de ferramentas (CDU01)
                            [P10] O Caso de uso se encerra.
Fluxo Alternativo[A01]:    [P01] O Sistema exibe somente a ferramentas da Solicitação com Status “M-
No Passo [P03] do Fluxo   Montado”
básico, O Gestor entra o    [P02] O Sistema informa os campos [P03],[P04],[P05],[P06]
```

## English (translation)

```text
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

<!-- p.68 -->
Figure 19: Issue of non-numbered Tool from the Tool Crib

  •  CDU-D10 - Check Out Assembled Tool at the Tool Crib
Use Case (CDU) Name: D10 Check Out Assembled Tool at the Tool Crib

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Check Out an Assembled Tool at
                            the Tool Crib.

Preconditions:             The Manager must log in to the system.
                            Access Permission
                      A Tool Request exists
Postconditions:
Basic Flow:                   [P01] The System displays the Assembled Tool Checkout screen
Check Out Tool               [P02] The System displays the Operator's Tool Crib
                                     [P03] The Manager enters the Tool Barcode.
                                    [P04] The System displays the Tool's Embraer Code.
                             [P05] The System displays the Tool PN
                             [P06] The System displays the UnderSize.
                             [P07] The Manager clicks the "Save" Buon.
                             [P08] The System validates the data
                             [P09] The System [updates] the status in the tool request database (CDU01)
                             [P10] The Use case ends.
Alternative Flow [A01]:       [P01] The System displays only the tools from the Request with Status "M- Assembled"
In Step [P03] of the Basic
Flow, the Manager enters the       [P02] The System fills in fields [P03],[P04],[P05],[P06]
```
