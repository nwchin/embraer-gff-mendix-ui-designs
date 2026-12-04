# CDU-L02 — Numerar Ferramenta
**EN:** Number Tool  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 127–130 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.127](img/p127-dd362e4179.png)  
*p.127*
![p.130](img/p127-dd362e4179.png)  
*p.130*

## Português (original)

```text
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

<!-- p.128 -->
Fluxo Alternativo[A01]:     [P01] O Operador entra com a Classe da Ferramenta “X-Instrumento”.
No Passo [P03], O           [P02] O Operador entra com ativo da Ferramenta (Digita o Ativo)
Operador escolhe Numerar   [P03] O Operador escolhe o Código Embraer da Ferramenta (Lista de Código
Ferramenta                Embraer)
(X – Instrumento)            [P04] O Sistema informa o PN da Ferramenta
                             [P05] O Sistema informa a descrição da Ferramenta
                             [P05] O Operador entra com uma Observação.
                             [P06] O Operador escolhe o Local de Armazenamento.
                             [P07] O Operador aciona o botão “Salvar”.
                             [P08] O Sistema valida os dados.
                             [P09] O Sistema salva as informações na base de dados.
                             [P10] O Caso de uso se encerra
Fluxo Alternativo[A02]:     [P01] O Operador entra com a Classe da Ferramenta “C-Consumo”.
No Passo [P03], O           [P02] O Sistema gera o ativo da Ferramenta (Buscar o Ultimo Ativo da Classe C e
Operador escolhe Numerar   Incrementar)
Ferramenta                  [P03] O Operador escolhe o Código Embraer da Ferramenta (Lista de Código
(C – Consumo)             Embraer)
                             [P04] O Sistema informa o PN da Ferramenta
                             [P05] O Sistema informa a descrição da Ferramenta
                             [P05] O Operador entra com uma Observação.
                             [P06] O Operador escolhe o Local de Armazenamento.
                             [P07] O Operador aciona o botão “Salvar”.
                             [P08] O Sistema valida os dados.
                             [P09] O Sistema salva as informações na base de dados.
                             [P10] O Caso de uso se encerra
Fluxo Alternativo[A03]:     [P01] O Operador aciona o Botão “Imprimir Etiqueta”
No Passo [P01] do Fluxo     [P02] O Sistema envia para Impressora
básico, o Gestor aciona o    [P03] O Caso de uso se encerra
botão “Imprimir Etiqueta”

Fluxo Alternativo[A04]:     [P01] Se o tipo de armazenamento for “Tenda” (Local de Armazenagem)
No Passo [P09] do             [P01][P01] O Sistema Habilita o Botão “Imprimir Etiqueta”
Fluxo básico, o Gestor     [P02] Senão, o Sistema desabilita o Botão “Imprimir Etiqueta”
escolhe o Local de         [P03] O caso de uso se encerra.
Armazenamento
Fluxo Alternativo[A05]:     [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo     [P02] Se o local for do tipo Kit, então:
básico, o Operador aciona        [P02][P01] O Sistema inclui a ferramenta na tabela de Kit.
o botão “Salvar”             [P03] Senão, inclui a ferramenta no local de armazenagem
                             [P04] O Sistema salva as informações na base de dados.
                             [P05] O Caso de uso se encerra
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Código Embraer         Sim          9        Lista de Código Embraer
Numerar Ferramenta      PN da Ferramenta        Sim          40       Lista de PNs
                           Descrição da Ferramenta  Sim          100    Somente Informativo
                          Classe da Ferramenta     Sim          1        Lista de Classes
                                                               C-Consumo
                                                                              F-Instrumento
                                                                      E-Equipamento
                                                                             X-Instrumento Consumo

<!-- p.129 -->
Número do Ativo         Sim          9       Numérico
                         Observação            Não          255    Campo Texto
                            Local da Ferramenta      Sim                       Lista de Local de
                                                                  Armazenamento ou Kit
                       Tag (RFID)            Não          128    Campo Texto
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Código Embraer         Sim          9        Lista de Código Embraer
Numerar Ferramenta      PN da Ferramenta        Sim          40       Lista de PNs
                           Descrição da Ferramenta  Sim          100    Somente Informativo
                          Classe da Ferramenta     Sim          1        Lista de Classes
                                                               C-Consumo
                                                                              F-Instrumento
                                                                      E-Equipamento
                                                                             X-Instrumento Consumo
                       Número do Ativo         Sim          9       Numérico
                         Observação            Não          255    Campo Texto
                            Local da Ferramenta      Sim                       Lista de Local de
                                                                  Armazenamento ou Kit
                       Tag (RFID)            Não          128    Campo Texto
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Classe da Ferramenta
Alterar Numerar           Número do Ativo
Ferramenta            Nome do Usuário
                         Data de Criação
                         Data de Atualização

Regras de Negócio         Atributos a serem       Observação
[RN02]:                   exibidos e pesquisados
No Fluxo Básico [P01],      Código Embraer             Lista de Código Embraer
Pesquisa             PN da Ferramenta          Lista de PNs
                           Descrição da Ferramenta  Somente Informativo
                          Classe da Ferramenta     Somente Informativo “C-Consumo”
                       Número do Ativo          Numérico
                         Observação           Campo Texto
                    Nome do Usuário          Login do usuário
                         Data de Criação          Data de Criação do Registro
                         Data de Atualização       Data de Atualização do Registro

<!-- p.130 -->
Figure 53: Manutenção de Cadastros de Ferramentas

    •  CDU-L03 - Cadastrar Local do Estoque
Vide Caso de Uso CDU-D01.

    •  CDU-L04 - Cadastrar Kits de Ferramentas
 Nome do CDU: L04     Cadastrar Kits de Ferramenta
 CDU Geral
 Ator:                     Operador Logística
 Resumo:                  Este Caso de Uso descreve os passos necessários para um Operador Cadastrar
                                  Kits de Ferramenta.
 Pré-Condições:           Operador deve efetuar o login no sistema.
                           Permissão de Acesso
                           Ferramentas Cadastradas
 Pós-Condições:
 Fluxo Básico:               [P01] O Sistema exibe a tela de Cadastrar Kits de Ferramenta.
 Cadastrar Kits de            [P02] O Sistema informa a Tenda do Operador.
 Ferramenta                  [P03] O Operador entra com o Código do KIT
                              [P04] O Operador entra com a Descrição do Kit.
                              [P05] O Operador entra com o Local Físico (Fabrica) do Kit (F107/1; F24/2 etc...)
                              [P06] O Operador entra com a Localização do Kit no Estoque.
                              [P07] O Operador entra com os Responsáveis pelo Kit.
                              [P08] O Sistema informa o Centro de Custo do Responsável
                              [P09] O Operador entra com as Ferramentas que compõem o Kit (Mostrar somente
                             ferramentas que não estão em outro kit)
```

## English (translation)

```text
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

<!-- p.128 -->
Alternative Flow [A01]:     [P01] The Operator enters the Tool Class "X-Instrument".
In Step [P03], the Operator  [P02] The Operator enters the Tool asset (Types the Asset)
chooses Number Tool        [P03] The Operator chooses the Tool's Embraer Code (Embraer Code List)

(X – Instrument)                 [P04] The System displays the Tool PN
                               [P05] The System displays the Tool description
                                   [P05] The Operator enters a Note.
                             [P06] The Operator chooses the Storage Location.
                             [P07] The Operator clicks the "Save" button.
                             [P08] The System validates the data.
                             [P09] The System saves the information to the database.
                             [P10] The Use case ends
Alternative Flow [A02]:     [P01] The Operator enters the Tool Class "C-Consumable".
In Step [P03], the Operator  [P02] The System generates the Tool asset (Retrieve the Last Class C Asset and
chooses Number Tool        Increment)
                             [P03] The Operator chooses the Tool's Embraer Code (Embraer Code List)
(C – Consumable)
                                [P04] The System displays the Tool PN
                               [P05] The System displays the Tool description
                                   [P05] The Operator enters a Note.
                               [P06] The Operator chooses the Storage Location.
                             [P07] The Operator clicks the "Save" button.
                             [P08] The System validates the data.
                             [P09] The System saves the information to the database.
                             [P10] The Use case ends
Alternative Flow [A03]:       [P01] The Operator clicks the "Print Label" Button
In Step [P01] of the Basic  [P02] The System sends to the Printer
Flow,  the Manager  clicks  [P03] The Use case ends
the "Print Label" button

Alternative Flow [A04]:     [P01] If the storage type is "Tool Crib" (Storage Location) [P01][P01] The System
In  Step  [P09]  of  the  Enables the "Print Label" Button
Basic Flow, the Manager  [P02] Otherwise, the System disables the "Print Label" Button
chooses   the  Storage  [P03] The use case ends.
Location

Alternative Flow [A05]:     [P01] The Operator clicks the "Save" Button
In Step [P01] of the Basic  [P02] If the location is of type Kit, then:
Flow,  the Operator  clicks  [P02][P01] The System adds the tool to the Kit table.
the "Save" button            [P03] Otherwise, adds the tool to the storage location
                             [P04] The System saves the information to the database.
                             [P05] The Use case ends
Business Rules [RN01]:    Attributes to be         Required?     Limit   Note
                          displayed
In   Basic   Flow   [P01],  Embraer Code           Yes          9Embraer Code List 40
Number Tool                             Tool PN                 Yes              PN List
                             Tool Description          Yes          100      Display Only
                             Tool Class               Yes          1       Class        List      C-
                                                                   Consumable          F-
                                                                               Instrument E-Equipment
                                                                              X-Instrument
                                                                   Consumable

<!-- p.129 -->
Asset Number            Yes          9       Numeric
                         Note                No           255      Text Field
                             Tool Location            Yes           Storage Location or Kit List 128

                       Tag (RFID)            No                      Text Field
                         User Name              Yes          40      User login
                            Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

Business      Rules      Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In  Basic Flow  [P01],      Embraer Code           Yes          9Embraer Code List 40
Number Tool                             Tool PN                 Yes              PN List
                             Tool Description          Yes          100      Display Only
                             Tool Class               Yes          1Class     List   C-Consumable    F-
                                                                      Instrument E-Equipment X-Instrument
                                                           Consumable 9

                           Asset Number            Yes                  Numeric
                         Note                No           255      Text Field
                             Tool Location            Yes           Storage Location or Kit List 128

                       Tag (RFID)            No                      Text Field
                         User Name              Yes          40      User login
                            Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

Business      Rules      Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In  Basic Flow  [P01],       Tool Class
Edit Number Tool                           Asset Number
                         User Name
                            Creation Date
                         Update Date

Business      Rules      Attributes to be         Note
[RN02]:                   displayed and searched
In  Basic Flow  [P01],      Embraer Code           Embraer Code List
Search                             Tool PN             PN List
                             Tool Description            Display Only
                             Tool Class                 Display Only "C-Consumable"
                           Asset Number            Numeric
                         Note                       Text Field
                         User Name              User login
                            Creation Date            Record  Creation  Date  Record
                         Update Date             Update Date

<!-- p.130 -->
Figure 53: Tool Registraࢡon Maintenance

CDU-L03•      - Register Stock Location. See Use Case CDU-
D01.

   •   CDU-L04 - Register Tool Kits
 Use Case (CDU) Name: L04 Register Tool Kits
 General CDU
 Actor:                        Logistics Operator
 Summary:                  This Use Case describes the steps required for an Operator to Register Tool Kits.

 Preconditions:             Operator must log in to the system.
                          Access Permission
                             Registered Tools
 Postconditions:
 Basic Flow:                 [P01] The System displays the Register Tool Kits screen.
 Register Kits of               [P02] The System displays the Operator's Tool Crib.
 Tool                           [P03] The Operator enters the KIT Code
                               [P04] The Operator enters the Kit Description.
                              [P05] The Operator enters the Kit's Physical Location (Plant) (F107/1; F24/2 etc...)
                              [P06] The Operator enters the Kit's Stock Location.
                               [P07] The Operator enters those Responsible for the Kit.
                              [P08] The System displays the Responsible person's Cost Center
                              [P09] The Operator enters the Tools that make up the Kit (Show only tools not in
                             another kit)
```
