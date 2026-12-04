# CDU-D07 — Saída de Ferramenta no Estoque
**EN:** Tool Stock Issue  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 63–65 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.63](img/p063-6e5b794dbf.png)  
*p.63*
![p.65](img/p065-738409d83f.png)  
*p.65*

## Português (original)

```text
<!-- p.63 -->
Figure 16: Entrada de Ferramenta nova não numerada no Estoque no sistema atual

   •  CDU-D07 - Saída de Ferramenta no Estoque
Nome do CDU:D07    Saída de Ferramenta Avulsa no Estoque
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor dar Entrada de
                         Ferramenta no Estoque.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                         Ferramenta Cadastrada
                            Local Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Saída de Ferramenta no Estoque
Saída de Ferramenta do     [P02] O Sistema informa a Tenda do Operador
Estoque                    [P03] O Gestor entra com o Código do Local.
                            [P04] O Sistema informa o Código Embraer
                            [P05] O Sistema informa o PN da Ferramenta
                            [P06] O Sistema informa a afiação (UnderSize)
                            [P07] O Sistema informa o Saldo Atual
                            [P08] O Sistema informa o Saldo Mínimo
                            [P09] O Sistema informa o Saldo Máximo
                            [P10] O Gestor entra com a Quantidade.

<!-- p.64 -->
[P11] O Gestor aciona o Botão “Salvar”.
                            [P12] O Sistema valida os dados
                            [P13] O Sistema atualiza o status na base de Locais de Estoque (CDU16)
                            [P14] O Caso de uso se encerra.
Fluxo Alternativo[A01]:    [P01] O Gestor entra com o Código do Local.
No Passo [P01] do Fluxo    [P02] O Sistema informa o Código Embraer
básico, o Gestor entra       [P03] O Sistema informa o PN da Ferramenta
com o Código do Local.     [P04] O Sistema informa a afiação (UnderSize)
                            [P05] O Sistema informa o Saldo Atual
                            [P06] O Sistema informa o Saldo Mínimo
                            [P07] O Sistema informa o Saldo Máximo
                            [P08] O Caso de uso se encerra.
Fluxo Alternativo[A02]:    [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo    [P02] O sistema decrementa o saldo pela quantidade na base de dados.
básico, o Gestor aciona     [P03] O Sistema Limpa os campos.
botão “Salvar”              [P04] O Sistema posiciona o cursor no campo Código Embraer.
                            [P05] O Caso de uso se encerra.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                   incluídos
No passo [P09] do Fluxo    Tenda                    Sim                         Lista de Tenda
básico, O Gestor aciona o   Código Embraer           Sim          9      Número
Botão “Salvar”          PN da Ferramenta         Não                 Somente Informativo
                           Descrição da Ferramenta    Não                 Somente Informativo
                            Local da Ferramenta        Sim                  Código do Local
                        Quantidade               Sim                Número da Quantidade
                          Tipo do Local            Não                 Somente Informativo
                             Letra de Afiação          Não                 Somente Informativo
                           Descrição do Local        Não                 Somente Informativo
                          Saldo Atual              Não                 Somente Informativo
                          Saldo Mínimo            Não                 Somente Informativo
                          Saldo Máximo            Não                 Somente Informativo
                          Usuário                  Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro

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
```

## English (translation)

```text
<!-- p.63 -->
Figure 16: Entry of a new non-numbered Tool into Stock in the current system

  •  CDU-D07 - Tool Stock Issue
Use Case (CDU) Name: D07         Loose Tool Stock Issue

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to issue a Tool from Stock.

Preconditions:             The Manager must log in to the system.
                            Access Permission
                             Registered Tool
                             Registered Location
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Stock Issue screen
Tool Issue from               [P02] The System displays the Operator's Tool Crib
Stock                        [P03] The Manager enters the Location Code.
                             [P04] The System displays the Embraer Code
                             [P05] The System displays the Tool PN
                             [P06] The System displays the sharpening (UnderSize)
                             [P07] The System displays the Current Balance
                             [P08] The System displays the Minimum Balance
                             [P09] The System displays the Maximum Balance
                             [P10] The Manager enters the Quantity.

<!-- p.64 -->
[P11] The Manager clicks the "Save" Buon.
                             [P12] The System validates the data
                             [P13] The System updates the status in the Stock Locations database (CDU16)
                             [P14] The Use case ends.

Alternative Flow [A01]:       [P01] The Manager enters the Location Code.
In Step [P01] of the Basic   [P02] The System displays the Embraer Code
Flow, the Manager enters                             [P03] The System displays the Tool PN
the Location Code.
                             [P04] The System displays the sharpening (UnderSize)
                             [P05] The System displays the Current Balance
                             [P06] The System displays the Minimum Balance
                             [P07] The System displays the Maximum Balance
                             [P08] The Use case ends.
Alternative Flow [A02]:       [P01] The Operator clicks the "Save" Buon
In Step [P01] of the Basic   [P02] The system decrements the balance by the quantity in the database.
Flow,  the Manager  clicks   [P03] The System Clears the fields.
the "Save" buon
                             [P04] The System places the cursor in the Embraer Code field.
                             [P05] The Use case ends.
Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                        added
In step [P09] of the Basic   Tool Crib                       Yes                        Tool Crib List
Flow,  the Manager  clicks
                         Embraer Code                  Yes           9       Numberthe "Save" Buon
                              Tool PN                  No                         Display Only
                              Tool Description            No                         Display Only
                              Tool Location                  Yes                      Location Code
                       Quantity                       Yes                  Quantity Number
                           Location Type             No                         Display Only
                            Sharpening Leer           No                         Display Only
                           Location Description         No                         Display Only
                             Current Balance            No                         Display Only
                      Minimum Balance          No                         Display Only
                     Maximum Balance          No                         Display Only
                           User                          Yes            40       User login
                           Creation Date                  Yes                      Record Creation Date Record
                                                                           Update Date                         Update Date                   Yes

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
```
