# CDU-L01 — Consultar Identificação da Ferramenta
**EN:** View Tool Identification  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 125–127 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.125](img/p125-d3e539c857.png)  
*p.125*
![p.127](img/p127-dd362e4179.png)  
*p.127*

## Português (original)

```text
<!-- p.125 -->
•  Retorno calibração/manutenção: Processo onde o operador  logístico recebe a
       ferramenta calibrada, realiza inspeção visual, registra entrada no sistema GFC e
        disponibiliza em estoque.

    •  Reposição de ferramentas: Processo onde o operador logístico recebe pedido de
       reposição de ferramentas, registra o pedido, baixa saldo no sistema GFC, disponibiliza
       ferramentas para troca e efetua processo de recolhimento, verificando se o item ainda
      poderá ser usado ou será destinado a sucata.

    •  Recolhimento de itens para manutenção/calibração: Processo onde o operador
        logístico recebe pedido para recolhimento de itens para a manutenção/calibração,
       efetua a retirada, efetua registro no sistema GFC, envia ferramenta para manutenção
        /calibração.

    •  Retorno dos itens da manutenção/calibração: Processo onde o operador logístico
      recebe o item e realiza a conferência do mesmo, atualiza o sistema GFF fazendo a baixa
      na manutenção e entrada no GFC, disponibiliza item na caixa de entrada do cliente e
        registra entrega.

Montagem de Kits: Processo onde o operador logístico recebe solicitação para montagem ou
reformulação de kit de ferramentas, podendo ter aplicação no processo de montagem, processo de
furação ou missão. Todo kit novo é criado no sistema GFF e quando necessitam ser reformulados
também são atualizados no sistema.

                                 Figure 51: Esquematização de Módulo de Logística

    •  CDU-L01 - Consultar Identificação da Ferramenta.
 Nome do CDU: L01     Consultar Identificação da Ferramenta

<!-- p.126 -->
CDU Geral
Ator:                      Gestor Logística
Resumo:                  Este Caso de Uso descreve os passos necessários para um Gestor Consultar
                               Identificação de Ferramenta.
Pré-Condições:            Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                          Ferramentas Cadastradas
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Identificação de Ferramenta.
Consultar Identificação de    [P03] O Sistema informa a Tenda do Gestor.
Ferramentas                [P04] O Gestor entra com o Código Embraer, PN da Ferramenta ou Ativo.
                             [P05] O Sistema informa a Descrição da Ferramenta.
                             [P06] O Gestor aciona o botão “Pesquisar”.
                             [P07] O Sistema exibe as informações
                             [P08] O Caso de uso se encerra
Fluxo Alternativo[A01]:     [P01] O Gestor entra com a Ferramenta.
No Passo [P01] do Fluxo     [P02] O Gestor aciona o Botão “Imprimir Etiqueta”
básico, o Gestor aciona o    [P03] O Sistema envia para Impressora
botão “Imprimir Etiqueta”     [P04] O Caso de uso se encerra
Fluxo Alternativo[A02]:     [P01] O Sistema exibe a tela de Numerar Ferramenta de Consumo (CDU38).
No Passo [P01] do Fluxo     [P02] O Caso de uso se encerra
básico, o Gestor aciona o
botão “Numerar
Ferramenta de Consumo”
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Código Embraer         Sim          9        Lista de Código Embraer
Numerar Ferramenta de    PN da Ferramenta       Não          40       Lista de PNs
Consumo                  Descrição da Ferramenta  Não          100    Somente Informativo
                          Classe da Ferramenta     Sim          1      Somente Informativo “C-
                                                                 Consumo”
                       Número do Ativo         Sim          9       Numérico
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a serem       Observação
[RN02]:                  pesquisados
No Fluxo Alternativo[A01],   Tenda                       Lista de Tenda
Pesquisar                 Classe                   Tipo da Classe da Ferramenta
                                           F e X – Instrumento
                                       E – Máquinas
                                    C - Consumo
                         Código Embraer
                   PN da Ferramenta         Lista PNs
                           Descrição da Ferramenta  Campo texto
                          Classe da Ferramenta      Lista de Classe
                                       E – Maquina
                                           F – Instrumento
                                       X – Instrumento
                                    C - Consumo
                       Número do Ativo        Campo Numérico
                            Ativado/Desativado       Opção de Pesquisa
                    Nome do Usuário           Lista de Usuários
                         Data de Atualização       Período

<!-- p.127 -->
Figure 52: Identificação de Ferramentas através de Etiquetas Adesivas

   •  CDU-L02 - Numerar Ferramenta.
Nome do CDU: L02    Numerar Ferramenta
CDU Geral
Ator:                      Gestor Logística
Resumo:                  Este Caso de Uso descreve os passos necessários para um Gestor Identificar as
                            ferramentas através de etiquetas.
Pré-Condições:           Operador deve efetuar o login no sistema.
                         Permissão de Acesso
                          Ferramentas Cadastradas
Pós-Condições:
Fluxo Básico:               [P01] O Sistema informa a Tela de Numeração de Ferramenta
Numerar Ferramenta (F-     [P02] O Sistema informa a Tenda Padrão do Usuário. (Opção de Escolher a
Instrumento e E-            Tenda).
Equipamento)               [P03] O Operador entra com a Classe da Ferramenta “F-Instrumento, E-
                           Equipamento”.
                             [P04] O Operador escolhe o ativo da Ferramenta. (Lista de Ativos)
                             [P05] O Sistema informa o Código Embraer da Ferramenta
                             [P06] O Sistema informa o PN da Ferramenta
                             [P07] O Sistema informa a descrição da Ferramenta
                             [P08] O Operador entra com uma Observação.
                             [P09] O Operador escolhe o Local de Armazenamento.
                             [P10] O Operador aciona o botão “Salvar”.
                             [P11] O Sistema valida os dados.
                             [P12] O Sistema salva as informações na base de dados.
                             [P13] O Caso de uso se encerra
```

## English (translation)

```text
<!-- p.125 -->
•   Return from calibration/maintenance: Process in which the logistics operator receives the
        calibrated tool, performs a visual inspection, records the entry in the GFC system and makes
            it available in stock.

   •   Tool replenishment: Process in which the logistics operator receives a tool replenishment
        order, records the order, deducts the balance in the GFC system, makes tools available for
       exchange and performs the collection process, checking whether the item can still be used or
         will be scrapped.

   •   Collection of items for maintenance/calibration: Process in which the logistics operator
        receives an order to collect items for maintenance/calibration, picks them up, records it in
       the GFC system and sends the tool for maintenance/calibration.

   •   Return of items from maintenance/calibration: Process in which the logistics operator
        receives the item and checks it, updates the GFF system by closing out the maintenance and
        recording entry in GFC, makes the item available in the customer's inbox and records
         delivery.

Kit Assembly: Process in which the logistics operator receives a request to assemble or rework a tool
kit, which may be used in the assembly process, drilling process or mission. Every new kit is created
in the GFF system, and kits are also updated in the system when they need to be reworked.

                                          Figure 51: Logisࢡcs Module Diagram

   •   CDU-L01 - View Tool Identi ficati on.
 Use Case (CDU) Name: L01        View Tool Identification

<!-- p.126 -->
General CDU
Actor:                        Logistics Manager
Summary:                  This Use Case describes the steps required for a Manager to View Tool
                                  Identification.
Preconditions:           Manager must log in to the system.
                         Access Permission
                            Registered Tools
Postconditions:
Basic Flow:                 [P01] The System displays the Tool Identification screen.
View Tool Identification        [P03] The System displays the Manager's Tool Crib.
                             [P04] The Manager enters the Embraer Code, Tool PN or Asset. [P05] The
                        System displays the Tool Description.
                             [P06] The Manager clicks the "Search" button.
                             [P07] The System displays the information
                             [P08] The Use case ends
Alternative Flow [A01]:     [P01] The Manager enters the Tool.
In Step [P01] of the Basic    [P02] The Manager clicks the "Print Label" Button
Flow, the Manager clicks   [P03] The System sends to the Printer
the  "Print  Label"  button   [P04] The Use case ends
Alternative Flow [A02]:                             [P01] The System displays the Number Consumable Tool screen (CDU38).
In Step [P01] of the Basic   [P02] The Use case ends
Flow, the Manager clicks
the "Number Consumable
Tool"   button  Business
Rules [RN01]:
                            Attributes to be         Required?     Limit   Note
                          displayed
In   Basic  Flow   [P01],   Embraer Code           Yes          9Embraer Code List 40
Number Consumable Tool                             Tool PN              No               PN List
                             Tool Description         No           100      Display Only
                             Tool Class               Yes          1        Display      Only      "C-
                                                                     Consumable"
                           Asset Number            Yes          9       Numeric
                         User Name              Yes          40      User login
                            Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

Business Rules [RN02]:    Attributes to be         Note
                        searched
In Alternative Flow [A01],    Tool Crib                   Tool Crib List
Search                           Class                      Tool Class Type F and X –
                                                       Instrument
                                       E – Machines
                                    C - Consumable
                        Embraer Code
                             Tool PN             PN List
                             Tool Description           Text field
                             Tool Class                Class List
                                       E – Machine
                                           F – Instrument
                                       X – Instrument
                                    C - Consumable
                           Asset Number            Numeric Field
                           Enabled/Disabled         Search Option
                         User Name              User List
                         Update Date              Period

<!-- p.127 -->
Figure 52: Tool Idenࢡficaࢡon through Adhesive Labels

  •   CDU-L02 - Number Tool.
Use Case (CDU) Name: L02 Number Tool
General CDU
Actor:                        Logistics Manager
Summary:                  This Use Case describes the steps required for a Manager to Identify tools
                            through labels.
Preconditions:             Operator must log in to the system.
                         Access Permission
                            Registered Tools
Postconditions:
Basic Flow:                 [P01] The System displays the Tool Numbering Screen
Number Tool (F-             [P02] The System displays the User's Default Tool Crib. (Option to Choose the
Instrument and E-            Tool Crib).
Equipment)                  [P03] The Operator enters the Tool Class "F-Instrument, E- Equipment".

                             [P04] The Operator chooses the Tool asset. (Asset List)
                             [P05] The System displays the Tool's Embraer Code
                                [P06] The System displays the Tool PN
                               [P07] The System displays the Tool description
                                   [P08] The Operator enters a Note.
                               [P09] The Operator chooses the Storage Location.
                             [P10] The Operator clicks the "Save" button.
                              [P11] The System validates the data.
                             [P12] The System saves the information to the database.
                             [P13] The Use case ends
```
