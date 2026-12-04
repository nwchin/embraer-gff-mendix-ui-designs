# CDU-L04 — Cadastrar Kits de Ferramentas
**EN:** Register Tool Kits  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 130–134 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.130](img/p127-dd362e4179.png)  
*p.130*
![p.133](img/p133-ab9e6d1cde.png)  
*p.133*
![p.134](img/p134-4ab183fd90.png)  
*p.134*

## Português (original)

```text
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

<!-- p.131 -->
Obs.: Quando incluir as ferramentas no Kit, o Sistema deve transferir local da
                            ferramenta para o Kit.
                             [P10] O Operador aciona o botão “Salvar”.
                             [P11] O sistema valida os dados.
                             [P12] O Sistema salva as informações na base de dados
                             [P13] O Caso de uso se encerra
Fluxo Alternativo[A01]:     [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo     [P02] O Operador escolhe por qual campo deseja pesquisar.
básico, o Operador aciona    [P03] O Operador informa os dados da pesquisa.
o botão “Pesquisar Kits”      [P04] O Operador aciona o botão “Pesquisar”
                             [P05] O Sistema exibe os registros encontrados.
                             [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:     [P01] O Operador inicia uma Pesquisa.
No Passo [P01] do Fluxo     [P02] O Sistema exibe os registros encontrados.
básico, o Operador aciona    [P03] O Operador seleciona o registro desejado
o botão “Alterar”             [P04] O Operador altera os dados necessários
                             [P05] O Operador aciona o botão “Alterar”
                             [P06] O Sistema valida os dados [E01].
                             [P07] O Sistema salva as informações na base de dados.
                             [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:     [P01] O Operador inicia uma Pesquisa.
No Passo [P01] do Fluxo     [P02] O Sistema exibe os registros encontrados.
básico, o Operador aciona    [P03] O Operador seleciona o registro desejado
o botão “Excluir”             [P04] O Operador aciona o botão “Excluir”
                             [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                             [P06] O Operador aciona a tecla “Sim”
                             [P07] Existe ferramenta no Kit, então:
                                  [P01] O Sistema exibe a mensagem “Kit não pode ser excluído! Existe
                            ferramenta no Kit. ”
                                  [P02] O Sistema retorna para a tela de cadastro.
                           [P08]Fim se
                             [P07] O Sistema exclui o registro selecionado na base de dados
                             [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:    [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do      [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o          [P03] O Caso de uso se encerra
Operador aciona o botão
“Exportar”
Fluxo Alternativo[A05]:     [P01] O Operador escolhe uma ferramenta do Kit
No Passo [P01] do Fluxo     [P02] O Operador aciona o Botão “Excluir Ferramenta do Kit”
básico, o Operador aciona   Obs: Se for ativo inclui no local sem estoque gerando saldo 1
o botão “Excluir               Se for consumo excluir normalmente
Ferramenta do Kit”           [P03] O Caso de uso se encerra

SubFluxo [SF01]:           [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do      [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o
Operador acionou o Botão
“Não”

Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],      Código de Kit           Sim          10     Campo Texto
Incluir                      Descrição do Kit         Sim          100    Campo Texto
                        Tenda                 Sim                       Lista de Tenda

<!-- p.132 -->
Local Físico (Fabrica)     Sim                       Lista de Local Físico
                                                                             Ex: F107/1
                                                                             F24/2
                          Posição no Estoque      Sim                       Lista de Posição no Estoque
                           Centro de Trabalho       Sim                       Lista de Centro de Trabalho
                           Centro de Custo         Sim                       Lista de Centro de Custo
                         Responsável pelo Kit      Sim          40       Lista de Responsáveis
                         Observação             Sim          100    Campo Texto
                         Responsável
                         Código Embraer da       Sim          9        Lista de Código Embraer
                          Ferramenta
                   PN da Ferramenta       Não                       Lista de PN
                           Descrição da Ferramenta  Não                 Somente Informativo
                          Quantidade da          Sim          5
                          Ferramenta
                    Nome do Usuário        Sim          40      Login do usuário
                         Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a serem       Observação
[RN02]:                  pesquisados
No Fluxo Alternativo[A01],   Código de Kit
Pesquisar                  Descrição do Kit
                        Tenda
                            Local Físico
                            Local no Estoque
                           Centro de Trabalho
                           Centro de Custo
                         Responsável pelo Kit
                         Código Embraer da
                          Ferramenta
                   PN da Ferramenta
                    Nome do Usuário
                         Data de Atualização
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01],       Descrição do Kit         Sim          100    Campo Texto
Alterar                  Tenda                 Sim                       Lista de Tenda
                            Local Físico (Fabrica)     Sim                       Lista de Local Físico
                                                                             Ex: F107/1
                                                                             F24/2
                          Posição no Estoque      Sim                       Lista de Posição no Estoque
                           Centro de Trabalho       Sim                       Lista de Centro de Trabalho
                           Centro de Custo         Sim                       Lista de Centro de Custo
                         Responsável pelo Kit      Sim          40       Lista de Responsáveis
                         Observação             Sim          100    Campo Texto
                         Responsável
                         Código Embraer da       Sim          9        Lista de Código Embraer
                          Ferramenta
                   PN da Ferramenta       Não                       Lista de PN
                           Descrição da Ferramenta  Não                 Somente Informativo
                          Quantidade da          Sim          5
                          Ferramenta
                    Nome do Usuário        Sim          40      Login do usuário

<!-- p.133 -->
Data de Criação         Sim                  Data de Criação do Registro
                         Data de Atualização      Sim                  Data de Atualização do
                                                                                Registro
Regras de Negócio         Atributos a ser          Observação
[RN04]:                   excluído
No Fluxo Alternativo [A03],   Código do Kit           Não Pode existir nenhuma ferramenta atribuída ao Kit
Excluir

                        Figure 54: Manutenção de Cadastros e Tabelas em Sistema Atual

<!-- p.134 -->
Figure 55: Manutenção de Cadastros e Tabelas em Sistema Atual

    •  CDU-L05 - Cadastrar Ferramenta no Local
Vide o Caso de Uso CDU-D02

    •  CDU-L06 - Entrada de Ferramenta no Estoque
Vide o Caso de Uso CDU-D06

    •  CDU-L07 - Solicitar Empréstimo de Ferramenta
 Nome do CDU: L07      Solicitar Empréstimo de Ferramenta
 CDU Geral
 Ator:                     Operador da Logística
 Resumo:                  Este Caso de Uso descreve os passos necessários para um Operador Solicitar um
                          Empréstimo de Ferramenta.
 Pré-Condições:           Operador deve efetuar o login no sistema.
                           Permissão de Acesso
                                    Existir uma Tenda Padrão para o Operador
 Pós-Condições:
 Fluxo Básico:               [P01] O Sistema exibe a tela de Empréstimo de Ferramenta
  Solicitar Empréstimo de      [P02] O Sistema informa a Tenda do Operador pré-cadastrado.
 Ferramenta Avulsa           [P03] O Operador entra com o Tipo de Solicitação (Kit, Manutenção, Serviço
                               Interno e Externo)
                              [P04] O Operador entra com o Funcionário (Chapa).
                              [P05] O Sistema informa o Centro de Custo (CR) do Funcionário pré-cadastrado.
                              [P06] O Operador entra com o Tipo de Documento.
                              [P07] O Operador entra com Número do Documento.
                              [P08] O Operador entra com a Atividade
```

## English (translation)

```text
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

<!-- p.131 -->
Note: When tools are added to the Kit, the System must transfer the tool's
                               location to the Kit.
                             [P10] The Operator clicks the "Save" button.
                              [P11] The system validates the data.
                             [P12] The System saves the information to the database
                             [P13] The Use case ends
Alternative Flow [A01]:     [P01] The System displays the search screen
In Step [P01] of the Basic   [P02] The Operator chooses which field to search by.
Flow, the Operator clicks      [P03] The Operator enters the search data.
the "Search Kits" button      [P04] The Operator clicks the "Search" button
                              [P05] The System displays the records found.
                             [P06] The Use case ends
Alternative Flow [A02]:     [P01] The Operator starts a Search.
In Step [P01] of the Basic     [P02] The System displays the records found.
Flow, the Operator clicks    [P03] The Operator selects the desired record
the "Edit" button               [P04] The Operator edits the necessary data
                             [P05] The Operator clicks the "Edit" button
                             [P06] The System validates the data [E01].
                             [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternative Flow [A03]:     [P01] The Operator starts a Search.
In Step [P01] of the Basic     [P02] The System displays the records found.
Flow, the Operator clicks    [P03] The Operator selects the desired record
the "Delete" button           [P04] The Operator clicks the "Delete" button
                             [P05] The System displays the message "Do you want to delete the selected
                             record?" [P06] The Operator presses "Yes"
                             [P07] If there is a tool in the Kit, then:
                             [P01] The System displays the message "Kit cannot be deleted! There is a tool in
                             the Kit."
                              [P02] The System returns to the registration screen.
                             [P08] End if
                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternative Flow [A04]:     [P01] The System exports the data to the Microsoft Excel Application
In Step [A01][P05] of the   [P02] The System opens Microsoft Excel with the search data.
Alternative    Flow,    the   [P03] The Use case ends
Operator     clicks    the
"Export" button

Alternative Flow [A05]:       [P01] The Operator chooses a tool from the Kit
In Step [P01] of the Basic   [P02] The Operator clicks the "Remove Tool from Kit" Button
Flow, the Operator clicks   Note: If it is an asset, add it to the no-stock location, generating a balance of 1
the "Remove  Tool  from             If it is a consumable, remove normally
Kit" button                             [P03] The Use case ends

SubFlow [SF01]:            [P01] The System does not change the record in the database.
In Step [A03][P05] of the   [P02] The System returns to the registration screen.
Alternative     flow,    the
Operator clicked the "No"
Button

Business Rules [RN01]:    Attributes to be         Required?     Limit   Note
                          displayed
In Basic Flow [P01], Add      Kit Code                Yes          10Text Field 100
                                  Kit Description           Yes                     Text Field Tool
                             Tool Crib                Yes                     Crib List

<!-- p.132 -->
Physical Location (Plant)   Yes                     Physical Location List
                                                                                           E.g.: F107/1
                                                                            F24/2
                           Stock Position            Yes           Stock Position List Work Center List
                       Work Center             Yes           Cost Center List 40
                          Cost Center             Yes
                                  Kit Owner               Yes          Owner List 100
                         Note                   Yes                     Text Field
                       Owner
                        Embraer Code of the      Yes          9       Embraer Code List
                             Tool
                             Tool PN              No               PN List
                             Tool Description         No                      Display Only
                             Quantity of              Yes          5
                             Tool
                         User Name              Yes          40      User login
                            Creation Date            Yes                  Record    Creation    Date
                         Update Date             Yes                  Record Update Date

Business Rules [RN02]:    Attributes to be         Note
                        searched
In Alternative Flow [A01],    Kit Code
Search                                  Kit Description
                             Tool Crib
                             Physical Location
                           Stock Location
                       Work Center
                          Cost Center
                                  Kit Owner
                        Embraer Code of the
                             Tool
                             Tool PN
                         User Name
                         Update Date
Business Rules [RN01]:    Attributes to be         Required?     Limit   Note
                          displayed
In Basic Flow [P01], Edit       Kit Description           Yes          100      Text Field
                             Tool Crib                Yes                     Tool Crib List
                             Physical Location (Plant)   Yes                     Physical Location List
                                                                                           E.g.: F107/1
                                                                            F24/2
                           Stock Position            Yes           Stock Position List Work Center List
                       Work Center             Yes           Cost Center List 40
                          Cost Center             Yes
                                  Kit Owner               Yes          Owner List 100
                         Note                   Yes                     Text Field
                       Owner
                        Embraer Code of the      Yes          9       Embraer Code List
                             Tool
                             Tool PN              No               PN List
                             Tool Description         No                      Display Only
                             Quantity of              Yes          5
                             Tool
                         User Name              Yes          40      User login

<!-- p.133 -->
Creation Date            Yes                  Record    Creation   Date
                         Update Date             Yes                  Record Update Date

Business Rules [RN04]:    Attributes to be         Note
                           deleted
In Alternative Flow [A03],   Kit Code                 There must be no tool assigned to the Kit
Delete

                         Figure 54: Maintenance of Registraࢡons and Tables in Current System

<!-- p.134 -->
Figure 55: Maintenance of Registraࢡons and Tables in Current System

CDU-L05•      - Register Tool at Location. See Use Case CDU-D02

CDU-L06•      - Tool Stock Entry. See Use Case CDU-D06

   •   CDU-L07 - Request Tool Loan
 Use Case (CDU) Name: L07          Request Tool Loan
 General CDU
 Actor:                        Logistics Operator
 Summary:                  This Use Case describes the steps required for an Operator to Request a Tool
                            Loan.
 Preconditions:             Operator must log in to the system.
                          Access Permission
                     A Default Tool Crib exists for the Operator
 Postconditions:
 Basic Flow:                 [P01] The System displays the Tool Loan screen
 Request Loan of             [P02] The System displays the Operator's pre-registered Tool Crib.
 Loose Tool                  [P03] The Operator enters the Request Type  (Kit, Maintenance, Internal and
                               External Service)
                               [P04] The Operator enters the Employee (Badge).
                              [P05] The System displays the Employee's pre-registered Cost Center (CR). [P06]
                        The Operator enters the Document Type.
                                [P07] The Operator enters the Document Number.
                              [P08] The Operator enters the Activity
```
