# CDU-L20 — Reativar/Desativar Ferramentas
**EN:** Reactivate/Deactivate Tools  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 155–156 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
<!-- p.155 -->
No Passo [P01] do Fluxo     [P02] O Sistema exibe a Mensagem “Código de Série Inválido”
Básico o Gestor entra com   [P03] O cursor continua no campo.
Código da Rota inválido.
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Código da Rota          Sim          5
Incluir Nova Rota            Descrição da Rota        Sim          100
                          Pontos de Atendimento    Sim                       Lista de Pontos
                             Latitude/Longitude       Não               Campo Texto
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a serem       Observação
[RN02]:                  pesquisados
No Fluxo Alternativo[A01],   Código da Rota
Pesquisar                  Descrição da Rota
                    Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio         Atributos a serem       Observação
[RN03]:                   exibidos
No Fluxo Alternativo [A02],   Código da Rota
Alterar                     Descrição da Rota
                    Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio         Atributos a ser          Observação
[RN04]:                   excluído
No Fluxo Alternativo [A03],   Código da Rota
Excluir

   •  CDU-L20 – Reativar/Desativar Ferramentas.
Nome do CDU: L20    Reativar/Desativar Ferramentas

CDU Geral
Ator:                   Operador Logística
Resumo:                 Este Caso de Uso descreve os passos necessários para um Operador Reativar ou
                           Desativar as ferramentas.
Pré-Condições:          Operador deve efetuar o login no sistema.
                        Permissão de Acesso
                        Ferramentas Cadastradas
Pós-Condições:
Fluxo Básico:             [P01] O Sistema informa a Tela de Reativação e Desativação da Ferramenta
Desativar Ferramenta      [P02] O Sistema informa a Tenda Padrão do Usuário. (Opção de Escolher a Tenda).
                           [P03] O Operador entra com a Classe da Ferramenta “F-Instrumento, E-
                         Equipamento”.
                           [P04] O Operador escolhe a o Ativo (Lista de Ativos)
                           [P05] O Sistema informa uma a Ferramenta pesquisada (Grid lado Esquerdo).
                              Lista (Ativo, Código Embraer, PN, Descrição da Ferramenta)
                          Mostrar somente ferramentas cujo seus ativos não estão em uso (Kit ou Empréstimo)

                           [P06] O Operador seleciona a ferramenta que deseja desativar.

<!-- p.156 -->
[P07] O Operador inclui a ferramenta escolhida no repositório (Grid Lado Direito)
                         para desativar
                           [P08] O Gestor entra com o Motivo da Desativação
                                •   Danificada
                                •   Vencida
                                •   Extraviada
                                •   Obsoleta/Excedente
                                •   Troca de Etiqueta Numerada
                           [P09] O Operador entra com o Número da RI (Documento de Desativação)
                           [P10] O Operador aciona o Botão “Desativar Ferramenta”
                           [P11] O Sistema salva as informações na base de dados.
                           [P12] O Caso de uso se encerra
Fluxo Alternativo[A01]:   [P01] O Operador aciona o botão “Reativar Ferramenta”.
No Passo [P01], O         [P02] O Gestor entra com o Motivo da Reativação.
Operador aciona o Botão   [P03] O Sistema reativas as ferramentas na base de dados
Reativar Ferramenta       [P04] O Caso de uso se encerra
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                pesquisados
No Fluxo Básico [P01],     Classe da Ferramenta      Sim          1        Lista de Classes
Pesquisa                                                        C-Consumo
                                                                              F-Instrumento
                                                                      E-Equipamento
                                                                             X-Instrumento Consumo
                     Número do Ativo          Sim          9       Numérico
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN02]:                  exibidos
No Fluxo Básico [P01],     Grid lado Esquerdo
Lista de Ferramentas      Código Embraer           Sim          9        Lista de Código Embraer
(Grid Lado Direito)      PN da Ferramenta         Sim          40       Lista de PNs
                          Descrição da Ferramenta    Sim          100    Somente Informativo
                         Classe da Ferramenta      Sim          1        Lista de Classes
                                                               C-Consumo
                                                                              F-Instrumento
                                                                      E-Equipamento
                                                                             X-Instrumento Consumo
                     Número do Ativo          Sim          9       Numérico
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN03]:                  exibidos
No Fluxo Básico [P01],     Grid lado Esquerdo
Lista de Ferramentas      Código Embraer           Sim          9        Lista de Código Embraer
(Grid Lado Direito)      PN da Ferramenta         Sim          40       Lista de PNs
                          Descrição da Ferramenta    Sim          100    Somente Informativo
                         Classe da Ferramenta      Sim          1        Lista de Classes
                                                               C-Consumo
                                                                              F-Instrumento
                                                                      E-Equipamento
                                                                             X-Instrumento Consumo
                     Número do Ativo          Sim          9       Numérico

   •  CDU-L21 – Cadastrar Limite de Empréstimo da Ferramenta para o Operador
Nome do CDU: L21   Cadastrar Limite de Empréstimo da Ferramenta para o Operador
CDU Geral
Ator:                     Supervisor
```

## English (translation)

```text
<!-- p.155 -->
In Step [P01] of the Basic     [P02] The System displays the Message "Invalid Series Code"
Basic Flow, the Manager enters [P03] The cursor remains in the field.
an invalid Route Code.
Business Rules             Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In Basic Flow [P01],         Route Code             Yes          5
Add New Route            Route Description         Yes          100
                            Service Points           Yes                     Point List
                             Latitude/Longitude       No                      Text Field
                          User Name              Yes          40      User login
                             Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

Business Rules             Attributes to be         Note
[RN02]:                  searched
In Alternative Flow [A01],    Route Code
Search                   Route Description
                          User Name
                             Creation Date
                         Update Date
Business Rules             Attributes to be         Note
[RN03]:                   displayed
In Alternative Flow [A02],    Route Code
Edit                      Route Description
                          User Name
                             Creation Date
                         Update Date
Business Rules             Attributes to be         Note
[RN04]:                    deleted
In Alternative Flow [A03],    Route Code
Delete

   •   CDU-L20 – Reac tivate/Deactivate Tools.
Use Case (CDU) Name: L20 Reactivate/Deactivate Tools
General CDU
Actor:                      Logistics Operator
Summary:                This Use Case describes the steps required  for an Operator  to Reactivate or
                           Deactivate tools.
Preconditions:           Operator must log in to the system.
                        Access Permission
                          Registered Tools
Postconditions:
Basic Flow:               [P01] The System displays the Tool Reactivation and Deactivation Screen [P02] The
Deactivate Tool          System displays the User's Default Tool Crib. (Option to Choose the Tool Crib). [P03]
                      The Operator enters the Tool Class "F-Instrument, E- Equipment".

                            [P04] The Operator chooses the Asset (Asset List)
                           [P05] The System displays the searched Tool (Left-side Grid). List (Asset, Embraer
                        Code, PN, Tool Description)
                    Show only tools whose assets are not in use (Kit or Loan)

                           [P06] The Operator selects the tool to deactivate.

<!-- p.156 -->
[P07] The Operator adds the chosen tool to the repository (Right-side Grid) for
                             deactivation
                           [P08] The Manager enters the Deactivation Reason
                                •   Damaged
                                •   Expired
                                •   Lost
                                •   Obsolete/Surplus
                                •   Numbered Label Replacement
                           [P09] The Operator enters the RI Number (Deactivation Document) [P10] The
                          Operator clicks the "Deactivate Tool" Button
                             [P11] The System saves the information to the database.
                           [P12] The Use case ends
Alternative Flow [A01]:     [P01] The Operator clicks the "Reactivate Tool" button.
In Step [P01], the           [P02] The Manager enters the Reactivation Reason.
Operator clicks the Button  [P03] The System reactivates the tools in the database
Reactivate Tool            [P04] The Use case ends
Business Rules           Attributes to be           Required?     Limit   Note
[RN01]:                 searched
In Basic Flow [P01],        Tool Class                Yes          1Class   List  C-Consumable   F-
Search                                                                Instrument    E-Equipment    X-
                                                                       Instrument Consumable 9

                         Asset Number            Yes                  Numeric
Business Rules           Attributes to be           Required?     Limit   Note
[RN02]:                  displayed
In Basic Flow [P01],        Left-side Grid
Tool List                Embraer Code             Yes          9Embraer Code List 40
(Right-side Grid)            Tool PN                  Yes              PN List
                            Tool Description            Yes          100      Display Only
                            Tool Class                Yes          1Class   List  C-Consumable   F-
                                                                       Instrument    E-Equipment    X-
                                                                       Instrument Consumable 9

                         Asset Number            Yes                  Numeric
Business Rules           Attributes to be           Required?     Limit   Note
[RN03]:                  displayed
In Basic Flow [P01],        Left-side Grid
Tool List                Embraer Code             Yes          9Embraer Code List 40
(Right-side Grid)            Tool PN                  Yes              PN List
                            Tool Description            Yes          100      Display Only
                            Tool Class                Yes          1Class   List  C-Consumable   F-
                                                                       Instrument    E-Equipment    X-
                                                                       Instrument Consumable 9

                         Asset Number             Yes                  Numeric

   •                  CDU-L21 – Register Tool Loan Limit per Operator
Use Case (CDU) Name: L21 Register Tool Loan Limit per Operator
General CDU
Actor:                    Supervisor
```
