# CDU-L13 — Transferir Ferramentas
**EN:** Transfer Tools  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 148–150 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.149](img/p149-469b42f142.png)  
*p.149*

## Português (original)

```text
<!-- p.148 -->
Gestor aciona o botão
“Exportar”
SubFluxo [SF01]:         [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do    [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o
Gestor acionou o Botão
“Não”

Exceções [E01]:           [P01] O Gestor entra com a chapa do usuário não numérico
No Passo [P01] do Fluxo   [P02] O Sistema exibe a Mensagem “Chapa do Usuário Inválido”
Básico o Gestor entra      [P03] O cursor continua no campo.
com a Chapa do usuário
invalida.
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],    Chapa do Usuário         Sim          5        Lista de Usuários
Alterar usuário         Nome do usuário         Não          100    Campo texto
                            Nível                   Sim                       Lista de Níveis
                                                                                      •   Operador Logístico
                                                                                      •   Gestor
                                                                                      •   Operador Usinagem
                                                                                      •   Processo
                                                                                      •   Gerência
                                                                                      •   Focal Point
                           Indicador de Ativo         Sim                      Indica se o usuário está Ativo
                   Nome do Usuário          Sim          40      Login do usuário
                        Data de Criação           Sim                  Data de Criação do Registro
                        Data de Atualização        Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio       Atributos a serem        Observação
[RN02]:                pesquisados
No Fluxo               Chapa do Usuário
Alternativo[A01],        Nome do usuário
Pesquisar                  Nível
                   Nome do Usuário
                        Data de Criação
                        Data de Atualização
                   Nome do usuário
                   Nome do Usuário
                        Data de Criação
                        Data de Atualização
                     Chapa do Usuário

   •  CDU-L13 - Transferir Ferramentas
Nome do CDU: L13    Transferir Ferramentas
CDU Geral
Ator:                   Operador
Resumo:                 Este Caso de Uso descreve os passos necessários para um Operador Transferir
                        Ferramenta e Kit.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                        Ferramentas Cadastradas
Pós-Condições:

<!-- p.149 -->
Fluxo Básico:             [P01] O Sistema exibe a tela de Transferência de Ferramentas e Kit.
Transferir Ferramentas     [P02] O Operador entra com a Tenda
ou Kit                     [P02] O Operador entra com o Tipo de Ferramenta (Kit ou Ativo).
                           [P03] O Sistema informa uma lista de ferramentas ou Kit.
                           [P05] O Operador seleciona uma ou mais ferramentas ou Kit para transferência.
                           [P06] O Operador escolha a Tenda de destino.
                           [P07] O Operador entra com a Observação da transferência.
                           [P08] O Gestor aciona o botão “Transferir”.
                           [P09] O Sistema transfere as ferramentas e Kits para (Tabela de Transferência)
                           indicado pela tenda de destino.
                           [P10] O Sistema credita as ferramentas no Estoque no Local “SEM ESTOQUE”.
                           [P10] O Sistema valida os dados.
                           [P11] O Sistema salva as informações na base de dados.
                           [P12] O Caso de uso se encerra
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],    Tenda origem             Sim                       Lista de Tendas
Tela de Transferência     Tenda Destino            Sim                       Lista de Tendas
                          Tipo de Transferência      Sim                       Lista de Tipo de
                                                                                    transferência
                                                                                      •    Kit
                                                                                      •   Ferramenta
                       Observação              Sim               Campo Texto
                   Nome do usuário         Não          100    Campo texto
                   Nome do Usuário          Sim          40      Login do usuário
                        Data de Criação           Sim                  Data de Criação do Registro
                        Data de Atualização        Sim                  Data de Atualização do
                                                                                Registro

                           Figure 62: Confirmação de Disponibilidade de Ferramentas

<!-- p.150 -->
•  CDU-L14 – Imprimir Etiqueta de Kit Ferramenta
Nome do CDU: L14     Imprimir Etiqueta do Kit Ferramenta
CDU Geral
Ator:                     Operador
Resumo:                  Este Caso de Uso descreve os passos necessários para um Operador Imprimir a
                             Etiqueta do Kit Ferramenta.
Pré-Condições:           Operador deve efetuar o login no sistema.
                         Permissão de Acesso
                          Ferramentas Cadastrado
                                  Kit Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Impressão de Etiqueta
Imprimir Etiqueta Kit         [P02] O Sistema informa a Tenda do Operador.
Ferramenta                  [P03] O Operador entra Código do Kit.
                             [P04] O Sistema informa uma lista de ferramentas do Kit.
                             [P05] O Operador seleciona uma ou mais ferramentas para impressão.
                         Para Ferramenta com Ativo imprimir uma vez
                         Para Ferramenta Sem Ativo imprimir pela quantidade de ferramenta
                             [P06] O Operador aciona o botão “Imprimir Etiqueta”.

                             [P07] O Sistema envia os dados para impressão.
                             [P08] O Caso de uso se encerra
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01]      Tenda                 Sim                       Lista de Tenda
Imprimir Etiqueta do Kit de   Código do Kit           Sim               Campo texto
Ferramenta                 Descrição do Kit         Não                 Somente Informativo
                                                                         Lista
                         Código Embraer da      Não                 Somente Informativo
                          Ferramenta
                   PN da Ferramenta       Não                 Somente Informativo
                           Descrição da Ferramenta  Não                 Somente Informativo

   •  CDU-L15 – Imprimir Etiqueta de Kit Furação
Nome do CDU: L15     Imprimir Etiqueta do Kit Furação
CDU Geral
Ator:                     Operador
Resumo:                  Este Caso de Uso descreve os passos necessários para um Operador Imprimir a
                             Etiqueta do Kit Furação.
Pré-Condições:           Operador deve efetuar o login no sistema.
                         Permissão de Acesso
                          Ferramentas Cadastrado
                                  Kit Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Impressão de Etiqueta
                             [P02] O Sistema informa a Tenda do Operador.
```

## English (translation)

```text
<!-- p.148 -->
Manager clicks the button
"Export"
SubFlow [SF01]:           [P01] The System does not change the record in the database.
In Step [A03][P05] of the    [P02] The System returns to the registration screen.
Alternative flow, the
Manager clicked the Button
"No"

Exceptions [E01]:         [P01] The Manager enters a non-numeric user badge
In Step [P01] of the Basic   [P02] The System displays the Message "Invalid User Badge"
Basic Flow, the Manager enters [P03] The cursor remains in the field.
with an invalid user
badge.
Business Rules           Attributes to be           Required?     Limit   Note
[RN01]:                  displayed
In Basic Flow [P01],       User Badge               Yes          5       User List
Edit user                User name             No           100      Text field
                           Level                    Yes                    Level List
                                                                                      •    Logistics   Operator
                                                                                      •   Manager
                                                                                      •   Machining Operator
                                                                                      •   Process
                                                                                      •   Management
                                                                                      •   Focal Point
                            Active Indicator            Yes             Indicates whether the user is Active 40
                        User Name               Yes                   User login
                           Creation Date             Yes                  Record Creation Date Record
                        Update Date              Yes                  Update Date

Business Rules           Attributes to be           Note
[RN02]:                 searched
In Alternative             User Badge
Flow [A01],              User name
Search                    Level
                        User Name
                           Creation Date
                        Update Date
                        User name
                        User Name
                           Creation Date
                        Update Date
                        User Badge

   •   CDU-L13 - Transfer Tools
Use Case (CDU) Name: L13 Transfer Tools
General CDU
Actor:                    Operator
Summary:                This Use Case describes the steps required for an Operator to Transfer Tools
                       and Kits.
Preconditions:           Operator must log in to the system.
                        Access Permission
                          Registered Tools
Postconditions:

<!-- p.149 -->
Basic Flow:               [P01] The System displays the Tool and Kit Transfer screen.
Transfer Tools or Kit        [P02] The Operator enters the Tool Crib
                           [P02] The Operator enters the Tool Type (Kit or Asset).
                                [P03] The System displays a list of tools or Kits.
                           [P05] The Operator selects one or more tools or Kits for transfer. [P06] The
                          Operator chooses the destination Tool Crib.
                           [P07] The Operator enters the transfer Note.
                           [P08] The Manager clicks the "Transfer" button.
                           [P09] The System transfers the tools and Kits to (Transfer Table) indicated by
                           the destination tool crib.
                           [P10] The System credits the tools to Stock in the "NO STOCK" Location. [P10]
                      The System validates the data.
                            [P11] The System saves the information to the database.
                           [P12] The Use case ends
Business      Rules     Attributes to be           Required?     Limit   Note
[RN01]:                  displayed
In  Basic  Flow  [P01],    Source Tool Crib           Yes                     Tool Crib List
Transfer Screen                            Destination Tool Crib        Yes                     Tool Crib List
                           Transfer Type             Yes                     Transfer Type List

                                                                                     •    Kit
                                                                                  Tool •Text Field
                        Note                     Yes
                        User name             No           100      Text field
                        User Name               Yes          40      User login
                           Creation Date             Yes                  Record    Creation   Date
                       Update Date              Yes                  Record Update Date

                                       Figure 62: Tool Availability Confirma ࢡon

<!-- p.150 -->
•   CDU-L14 – Print Tool Kit Label
Use Case (CDU) Name: L14 Print Tool Kit Label
General CDU
Actor:                     Operator
Summary:                  This Use Case describes the steps required for an Operator to Print the Tool Kit
                              Label.
Preconditions:             Operator must log in to the system.
                         Access Permission
                            Registered Tools
                            Registered Kit
Postconditions:
Basic Flow:                  [P01] The System displays the Label Printing screen
Print Kit Label                 [P02] The System displays the Operator's Tool Crib.
Tool                         [P03] The Operator enters the Kit Code.
                             [P04] The System displays a list of the Kit's tools.
                             [P05] The Operator selects one or more tools for printing.
                                For Tools with an Asset, print once
                           For Tools without an Asset, print by tool quantity
                               [P06] The Operator clicks the "Print Label" button.

                               [P07] The System sends the data for printing.
                             [P08] The Use case ends
Business Rules             Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In Basic Flow [P01]           Tool Crib                Yes                     Tool Crib List
Print Label for Kit of            Kit Code                Yes                     Text field
Tool                              Kit Description          No                      Display Only
                                                                                List
                         Embraer Code of the     No                      Display Only
                             Tool
                             Tool PN              No                      Display Only
                             Tool Description         No                      Display Only

   •   CDU-L15 – Print Drilling Kit Label
Use Case (CDU) Name: L15 Print Drilling Kit Label
General CDU
Actor:                     Operator
Summary:                  This Use Case describes the steps required for an Operator to Print the Drilling
                                   Kit Label.
Preconditions:             Operator must log in to the system.
                         Access Permission
                            Registered Tools
                            Registered Kit
Postconditions:
Basic Flow:                  [P01] The System displays the Label Printing screen
                               [P02] The System displays the Operator's Tool Crib.
```
