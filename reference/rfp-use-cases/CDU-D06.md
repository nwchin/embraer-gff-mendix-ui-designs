# CDU-D06 — Entrada de Ferramenta no Estoque
**EN:** Tool Stock Entry  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 61–63 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.61](img/p061-1f6de69c8a.png)  
*p.61*
![p.63](img/p063-6e5b794dbf.png)  
*p.63*

## Português (original)

```text
<!-- p.61 -->
Figure 15: Etiquetas de Identificação em sistema atual

   •  CDU-D06 – Entrada de Ferramenta no Estoque
Nome do CDU:D06    Entrada de Ferramenta Avulsa no Estoque
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor dar Entrada de
                         Ferramenta no Estoque
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                         Ferramenta Cadastrada
                            Local Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Entrada de Ferramenta no Estoque
Entrada de Ferramenta      [P02] O Sistema informa a Tenda do Operador
no Estoque                 [P03] O Gestor entra com o Código Embraer ou PN da Ferramenta
                            [P04] O Sistema informa a Descrição da Ferramenta
                            [P05] O Sistema exibe uma lista com os locais disponíveis para entrada da ferramenta
                            [P06] O Gestor entra com o Local da Ferramenta.
                            [P07] O Sistema exibe o Saldo atual, Quantidade mínima e Quantidade máxima do
                            Local
                            [P08] O Gestor entra com a Quantidade (Não Permitir número negativo).
                            [P09] O Gestor aciona o Botão “Salvar”.
                            [P10] O Sistema valida os dados
                            [P11] O Sistema atualiza o status na base de Locais de Estoque (CDU16)
                            [P12] O Caso de uso se encerra.
Fluxo Alternativo[A01]:    [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo    [P02] O sistema incrementa o saldo pela quantidade na base de dados
básico, o Gestor aciona     [P03] O Sistema Limpa os campos.

<!-- p.62 -->
botão “Salvar” Sem         [P04] O Sistema posiciona o cursor no campo Código Embraer.
Inventário                  [P05] O Caso de uso se encerra.

Fluxo Alternativo[A02]:    [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo    [P02] O sistema atualiza o saldo pela quantidade na base de dados.
básico, o Gestor aciona     [P03] O Sistema Limpa os campos.
botão “Salvar” Com         [P04] O Sistema posiciona o cursor no campo Código Embraer.
Inventário                  [P05] O Caso de uso se encerra.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                   incluídos
No passo [P09] do Fluxo    Tenda                    Sim                         Lista de Tenda
básico, O Gestor aciona o   Código Embraer           Sim          9      Número
Botão “Salvar”          PN da Ferramenta         Não                 Somente Informativo
                           Descrição da Ferramenta    Não                 Somente Informativo
                            Local da Ferramenta        Sim          6         Lista de Local
                        Quantidade               Sim          5      Número da Quantidade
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
```

## English (translation)

```text
<!-- p.61 -->
Figure 15: Idenࢡficaࢡon Labels in Current System

  •  CDU-D06 – Tool Stock Entry
Use Case (CDU) Name: D06          Loose Tool Stock Entry

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to enter a Tool into Stock

Preconditions:             The Manager must log in to the system.
                            Access Permission
                             Registered Tool
                             Registered Location
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Stock Entry screen
Tool Entry                    [P02] The System displays the Operator's Tool Crib
into Stock                    [P03] The Manager enters the Embraer Code or Tool PN
                                  [P04] The System displays the Tool Description
                             [P05] The System displays a list of locations available for the tool entry [P06] The Manager
                              enters the Tool Location.

                             [P07] The System displays the Location's Current Balance, Minimum Quantity and Maximum
                       Quantity

                             [P08] The Manager enters the Quantity (Negative numbers not allowed).
                             [P09] The Manager clicks the "Save" Buon.
                             [P10] The System validates the data
                             [P11] The System updates the status in the Stock Locations database (CDU16)
                             [P12] The Use case ends.
Alternative Flow [A01]:       [P01] The Operator clicks the "Save" Buon
In Step [P01] of the Basic      [P02] The system increments the balance by the quantity in the database
Flow, the Manager clicks      [P03] The System Clears the fields.

<!-- p.62 -->
"Save"  buon   Without   [P04] The System places the cursor in the Embraer Code field. [P05] The
Inventory                 Use case ends.

Alternative Flow [A02]:       [P01] The Operator clicks the "Save" Buon
In Step [P01] of the Basic   [P02] The system updates the balance by the quantity in the database.
Flow,  the Manager  clicks   [P03] The System Clears the fields.
the  "Save"  buon  With
                             [P04] The System places the cursor in the Embraer Code field. [P05] TheInventory
                         Use case ends.

Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                        added
In step [P09] of the Basic   Tool Crib                       Yes                        Tool Crib List
Flow,  the Manager  clicks
                         Embraer Code                  Yes           9       Numberthe "Save" Buon
                              Tool PN                  No                         Display Only
                              Tool Description            No                         Display Only
                              Tool Location                  Yes           6        Location List
                       Quantity                       Yes           5       Quantity Number
                           Location Type             No                         Display Only
                            Sharpening Leer           No                         Display Only
                           Location Description         No                         Display Only
                             Current Balance            No                         Display Only
                      Minimum Balance          No                         Display Only
                     Maximum Balance          No                         Display Only
                           User                          Yes            40       User login
                           Creation Date                  Yes                      Record Creation Date Record
                                                                           Update Date                         Update Date                   Yes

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
```
