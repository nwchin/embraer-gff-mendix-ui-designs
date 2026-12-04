# CDU-L21 — Cadastrar Limite de Empréstimo da Ferramenta para o Operador
**EN:** Register Tool Loan Limit per Operator  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 156–158 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.158](img/p158-6028dcbd5c.png)  
*p.158*
![p.158](img/p158-b5859ff531.png)  
*p.158*

## Português (original)

```text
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

<!-- p.157 -->
Resumo:                 Este Caso de Uso descreve os passos necessários para um Supervisor Cadastrar o
                            Limite de Empréstimo da Ferramenta para o Operador
Pré-Condições:           Supervisor deve efetuar o login no sistema.
                        Permissão de Acesso
                                Existir uma Tenda Padrão para o Supervisor
                                Existir uma Ferramenta Cadastrada
Pós-Condições:
Fluxo Básico:             [P01] O Sistema exibe a tela de Cadastro de Limite de Empréstimo de Ferramenta
Solicitar Empréstimo de    [P02] O Sistema informa a Tenda do Supervisor pré-cadastrado.
Ferramenta Avulsa         [P03] O Supervisor entra com o Código Embraer ou PN da Ferramenta.
                           [P04] O Supervisor informa a Descrição da Ferramenta.
                           [P04] O Supervisor entra com a quantidade permitida para empréstimo da
                          ferramenta naquela tenda
                           [P08] O Supervisor aciona o Botão “Salvar”.
                           [P09] O Sistema valida os dados.
                           [P10] O Caso de uso se encerra.
Fluxo Alternativo[A01]:   [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo   [P02] O Supervisor escolhe por qual campo deseja pesquisar.
básico, o Supervisor        [P03] O Supervisor informa os dados da pesquisa
aciona o botão             [P04] O Supervisor aciona o botão “Pesquisar”
“Pesquisar”                [P05] O Sistema exibe os registros encontrados.
                           [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:   [P01] O Supervisor inicia uma Pesquisa.
No Passo [P01] do Fluxo   [P02] O Sistema exibe os registros encontrados.
básico, o Supervisor        [P03] O Supervisor seleciona o registro desejado
aciona o botão “Alterar”     [P04] O Supervisor altera os dados necessários
                           [P05] O Supervisor aciona o botão “Alterar”
                           [P06] O Sistema valida os dados.
                           [P07] O Sistema salva as informações na base de dados.
                           [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do    [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Supervisor aciona o
botão “Exportar”
Regras de Negócio       Atributos a serem          Obrigatório?  Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],    Tenda                  Sim                       Lista de Tenda
Associar Operador ao     Código Embraer           Sim          9        Lista de Código Embraer
Grupo              PN da Ferramenta         Sim          40       Lista de PNs
                        Quantidade              Sim          5      Campo Numérico
                          Descrição da Ferramenta   Não                 Somente Informativo
                   Nome do Usuário          Sim          40      Login do usuário
                        Data de Criação           Sim                  Data de Criação do Registro
                        Data de Atualização        Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio       Atributos a serem        Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],     Quantidade
Alterar              Nome do Usuário
                        Data de Criação
                        Data de Atualização

<!-- p.158 -->
05..5. MATRIX
É fundamental que o novo sistema seja projetado para integrar perfeitamente o processo do
site EDE com o sistema Matrix. Essa integração deve garantir que as funcionalidades essenciais
sejam contempladas, respeitando as particularidades operacionais do segundo sistema. Vale
destacar que alguns aspectos já foram abordados nos casos de uso anteriores, como os fluxos
básicos e os atributos exibidos, mas este tópico visa reforçar o alinhamento e atendimento às
especificidades do sistema Matrix, assegurando que todos os requisitos sejam devidamente
atendidos e documentados.

    •  CDU-M01 – RASTREABILIDADE DE FERRAMENTA

                                    Figure 63: Dados gerais de uma ferramenta

                                         Figure 64: Dados técnicos do item
```

## English (translation)

```text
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

<!-- p.157 -->
Summary:                This Use Case describes the steps required for a Supervisor to Register the Tool
                       Loan Limit per Operator
Preconditions:            Supervisor must log in to the system.
                       Access Permission
                   A Default Tool Crib exists for the Supervisor
                   A Registered Tool exists
Postconditions:
Basic Flow:               [P01] The System displays the Tool Loan Limit Registration screen [P02] The
Request   Loose   Tool  System displays the Supervisor's pre-registered Tool Crib.
Loan                      [P03] The Supervisor enters the Embraer Code or Tool PN.
                              [P04] The Supervisor enters the Tool Description.
                           [P04] The Supervisor enters the quantity of the tool allowed on loan at that tool crib

                           [P08] The Supervisor clicks the "Save" Button.
                           [P09] The System validates the data.
                           [P10] The Use case ends.
Alternative Flow [A01]:    [P01] The System displays the search screen
In  Step  [P01]  of  the   [P02] The Supervisor chooses which field to search by.
Basic     Flow,     the      [P03] The Supervisor enters the search data
Supervisor   clicks   the   [P04] The Supervisor clicks the "Search" button
"Search" button                             [P05] The System displays the records found.
                           [P06] The Use case ends
Alternative Flow [A02]:    [P01] The Supervisor starts a Search.
In Step [P01] of the Basic     [P02] The System displays the records found.
Flow,   the   Supervisor    [P03] The Supervisor selects the desired record
clicks the "Edit" button       [P04] The Supervisor edits the necessary data
                           [P05] The Supervisor clicks the "Edit" button
                           [P06] The System validates the data.
                            [P07] The System saves the information to the database.
                           [P08] The Use case ends
Alternative Flow [A04]:    [P01] The System exports the data to the Microsoft Excel Application
In Step [A01][P05] of the   [P02] The System opens Microsoft Excel with the search data.
Alternative   Flow,   the   [P03] The Use case ends
Supervisor   clicks   the
"Export"          button
Business       Rules
                           Attributes to be           Required?     Limit   Note[RN01]:
                         displayed
In  Basic  Flow  [P01],   Tool Crib                 Yes                     Tool Crib List
Assign    Operator    to                       Embraer Code             Yes          9Embraer Code List 40
Group
                            Tool PN                  Yes              PN List
                           Quantity                  Yes          5       Numeric Field
                            Tool Description          No                      Display Only
                        User Name               Yes          40      User login
                           Creation Date             Yes                  Record    Creation   Date
                       Update Date              Yes                  Record Update Date

Business       Rules   Attributes to be           Note
[RN01]:                  displayed
In Basic Flow [P01], Edit    Quantity
                        User Name
                           Creation Date
                       Update Date

<!-- p.158 -->
05..5. MATRIX
The new system must be designed to integrate the EDE site process seamlessly with the Matrix
system.  This  integration must ensure  that essential functionality  is  covered, respec ting the
operational particularities of the second system. Note that some aspects have already been covered
in the previous use cases, such as basic flows and displayed aributes, but this topic aims to reinforce
alignment with and fulfillment of the Matrix system's specific needs, ensuring that all requirements
are properly met and documented.

   •  CDU-M01 – TOOL TRACEABILITY

                                              Figure 63: General tool data

                                             Figure 64: Item technical data
```
