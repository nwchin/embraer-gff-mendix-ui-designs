# CDU-U04 — Cadastrar Motivos da Troca
**EN:** Register Change Reasons  
**Módulo / Module:** Usinagem / Machining  
**RFP pages:** 45–47 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.47](img/p047-b7c8ddf326.png)  
*p.47*

## Português (original)

```text
<!-- p.45 -->
•  CDU-U04 - Cadastrar Motivos da Troca
Nome do CDU: U04   Cadastrar Motivos da Troca
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor incluir, excluir,
                               alterar e pesquisar Motivos da Troca.
Pré-Condições:            Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Incluir Nova Motivo.
Incluir Motivo               [P02] O Gestor entra com o Código do Motivo.
                            [P03] O Sistema informa a Descrição do Motivo.
                            [P04] O Gestor aciona o botão “Salvar”.
                            [P05] O Sistema valida o dado [E01]
                            [P06] O Sistema salva as informações na base de dados.
                            [P07] O Caso de uso se encerra
Fluxo Alternativo[A01]:    [P01] O Sistema exibe a tela de pesquisa
No Passo [P01] do Fluxo    [P02] O Gestor escolhe por qual campo deseja pesquisar.
básico, o Gestor aciona o   [P03] O Gestor informa os dados da pesquisa
botão “Pesquisar Motivo”   [P04] O Gestor aciona o botão “Pesquisar”
                            [P05] O Sistema exibe os registros encontrados.
                            [P06] O Caso de uso se encerra
Fluxo Alternativo[A02]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Alterar”             [P04] O Gestor altera os dados necessários
                            [P05] O Gestor aciona o botão “Alterar”
                            [P06] O Sistema valida os dados [E01].
                            [P07] O Sistema salva as informações na base de dados.
                            [P08] O Caso de uso se encerra
Fluxo Alternativo[A03]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Excluir”              [P04] O Gestor aciona o botão “Excluir”
                            [P05] O Sistema emite uma mensagem “Deseja excluir o registro selecionado? ”
                            [P06] O Gestor aciona a tecla “Sim”
                            [P07] O Sistema exclui o registro selecionado na base de dados
                            [P08] O Caso de uso se encerra
Fluxo Alternativo [A04]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P05] do     [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Gestor aciona o botão
“Exportar”
SubFluxo [SF01]:           [P01] O Sistema não altera o registro na base de dados.
No Passo [A03][P05] do     [P02] O Sistema retorna para a tela de cadastro.
Fluxo alternativo o Gestor
acionou o Botão “Não”

<!-- p.46 -->
Exceções [E01]:            [P01] O Gestor entra com Código da Série não numérico
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código de Série Inválido”
Básico o Gestor entra       [P03] O cursor continua no campo.
com Código da Série
inválido.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                  exibidos
No Fluxo Básico [P01],     Código do Motivo          Sim          5
Incluir Nova Série          Descrição do Motivo        Sim           100
                   Nome do Usuário          Sim           40      Login do usuário
                         Data de Criação            Sim                   Data de Criação do Registro
                         Data de Atualização        Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem         Observação
[RN02]:                 pesquisados
No Fluxo                Código do Motivo
Alternativo[A01],           Descrição do Motivo
Pesquisar            Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio        Atributos a serem         Observação
[RN03]:                  exibidos
No Fluxo Alternativo       Código do Motivo
[A02], Alterar              Descrição do Motivo
                   Nome do Usuário
                         Data de Criação
                         Data de Atualização
Regras de Negócio        Atributos a ser excluído    Observação
[RN04]:                 Código do Motivo
No Fluxo Alternativo
[A03], Excluir

   05..2. TENDA
  As ferramentas ficam fisicamente armazenadas em locais chamados de “tenda”. Dispostas
  em prateleiras, onde cada item possui uma identificação ordenada que possibilita a fácil
   identificação através de etiquetas impressas. O Sistema possui controle de localização do
  armazenamento dos itens de estoque, onde todos os locais são cadastrados por
  tenda.Nesse módulo é possível controlar o estoque mínimo e máximo de ferramentas, sendo
   exibidos avisos quando os valores mínimos ou máximos são atingidos. Dentro do módulo
  “Tenda” são tratados os seguintes processos da área de usinagem:

    -   Processo Ferramentas Montadas: Processo onde o operador da Tenda recebe uma solicitação
      de kit de ferramentas montadas. O processo consiste em verificar a disponibilidade em estoque
      e  enviar os componentes para a montagem da  ferramenta,  realizando o  “Preset” e
      posteriormente o envio para o cliente.
     Ao término do uso, existe o processo de devolução da ferramenta, onde são realizadas
      inspeções da ferramenta para verificação das condições de uso e em seguida é realizado a

<!-- p.47 -->
movimentação de entrada da ferramenta no estoque ou a baixa da mesma, caso não esteja em
   boas condições para o uso.

-   Processo Ferramentas Avulsas: O processo é semelhante ao anterior, a diferença é que são
    solicitadas ferramentas avulsas. Da mesma forma, o operador da Tenda recebe a solicitação de
    ferramenta avulsa, verifica o saldo no estoque e em seguida envia para o cliente conforme a
    solicitação.
   Ao término do uso, existe o processo de devolução da ferramenta, onde são realizadas
    inspeções da ferramenta para verificação das condições de uso e em seguida é realizado a
   movimentação de entrada da ferramenta no estoque ou a baixa da mesma, caso não esteja em
   boas condições para o uso.

-   Processo Afiação de Ferramentas: É o processo onde o operador da Tenda recebe a
    solicitação de afiação de uma determinada ferramenta, faz uma requisição de afiação no
    sistema, imprime etiqueta com as informações da ferramenta e procede com o envio da
    ferramenta para a afiação.

Quando houver o retorno das ferramentas afiadas, são realizadas inspeções da ferramenta para
verificação da qualidade da afiação do fornecedor. Se por algum motivo o fornecedor “matar” a
peça ou não atingir a qualidade esperada, o mesmo não receberá o pagamento dos serviços
prestados, conforme contrato com a Embraer.

                              Figure 9: Esquematização de Módulos: Tenda

•  CDU-D01 - Cadastrar Local do Estoque
```

## English (translation)

```text
<!-- p.45 -->
•  CDU-U04 - Register Change Reasons
Use Case (CDU) Name: U04 Register Change Reasons

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to add, delete, edit and
                             search Change Reasons.

Preconditions:             Manager must log in to the system.
                            Access Permission
Postconditions:
Basic Flow:                    [P01] The System displays the Add New Reason screen.
Add Reason                  [P02] The Manager enters the Reason Code.
                               [P03] The System displays the Reason Description.
                             [P04] The Manager clicks the "Save" buon.
                             [P05] The System validates the data [E01]
                                [P06] The System saves the information to the database.
                             [P07] The Use case ends
Alternative Flow [A01]:       [P01] The System displays the search screen
In Step [P01] of the Basic           [P02] The Manager chooses which field to search by.
Flow, the Manager clicks the   [P03] The Manager enters the search data
"Search Reason" buon       [P04] The Manager clicks the "Search" buon
                                 [P05] The System displays the records found.
                             [P06] The Use case ends
Alternative Flow [A02]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic         [P02] The System displays the records found.
Flow, the Manager clicks the   [P03] The Manager selects the desired record
"Edit" buon                 [P04] The Manager edits the necessary data
                             [P05] The Manager clicks the "Edit" buon
                             [P06] The System validates the data [E01].
                                [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternative Flow [A03]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic         [P02] The System displays the records found.
Flow, the Manager clicks the   [P03] The Manager selects the desired record
"Delete" buon              [P04] The Manager clicks the "Delete" buon
                             [P05] The System displays the message "Do you want to delete the selected record?"
                             [P06] The Manager presses "Yes"

                             [P07] The System deletes the selected record from the database
                             [P08] The Use case ends
Alternative Flow [A04]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P05] of the      [P02] The System opens Microso[ Excel with the search data.
Alternative Flow, the          [P03] The Use case ends
Manager clicks the buon
"Export"
SubFlow [SF01]:              [P01] The System does not change the record in the database.
In Step [A03][P05] of the      [P02] The System returns to the registration screen.
Alternative flow, the Manager
clicked the "No" Buon

<!-- p.46 -->
Exceptions [E01]:             [P01] The Manager enters a non-numeric Series Code [P02] The
                          System displays the Message "Invalid Series Code" [P03] The cursorIn Step [P01] of the Basic
                           remains in the field.
Basic Flow, the Manager enters
an invalid Series
Code.
Business Rules              Aributes to be               Required?       Limit    Note
[RN01]:                     displayed
In Basic Flow [P01],          Reason Code                   Yes           5
Add New Series             Reason Description             Yes           100
                           User Name                    Yes           40       User login
                            Creation Date                  Yes                      Record Creation Date Record
                                                                           Update Date                          Update Date                   Yes

Business Rules              Aributes to be              Note
[RN02]:                    searched
In Alternative               Reason Code
Flow [A01],                Reason Description
Search                     User Name
                            Creation Date
                          Update Date
Business Rules              Aributes to be              Note
[RN03]:                     displayed
In Alternative Flow          Reason Code
[A02], Edit                 Reason Description
                           User Name
                            Creation Date
                          Update Date
Business Rules              Aributes to be deleted       Note
[RN04]:                   Reason Code
In Alternative Flow
[A03], Delete

   05..2. TOOL CRIB
   Tools are physically stored in locations called "tool cribs" (tendas). They are arranged on shelves,
  where each item has an ordered identification that allows easy identification through printed
   labels. The System controls the storage location of stock items, with all locations registered per
   tool crib. In this module  it  is possible to control minimum and maximum tool stock, with
   warnings displayed when minimum or maximum values are reached. The "Tool Crib" module
   handles the following machining-area processes:

    -   Assembled Tools Process: Process in which the Tool Crib operator receives a request for an assembled
        tool kit. The process consists of checking stock availability and sending the components for tool
       assembly, performing the "Preset" and then shipping to the customer.

       At the end of use, there is the tool return process, in which tool inspections are performed to check
       the condi tions of use, followed by

<!-- p.47 -->
the stock entry movement for the tool, or its write-off if it is not in good condition for use.

-   Loose Tools Process: The process is similar to the previous one; the difference is that loose tools are
    requested. Likewise, the Tool Crib operator receives the loose tool request, checks the stock balance
    and then ships to the customer according to the request.

    At the end of use, there is the tool return process, in which tool inspections are performed to check
    the condi tions of use, followed by the stock entry movement for the tool, or its write-off if it is not in
    good condition for use.

-    Tool Sharpening Process: The process in which the Tool Crib operator receives a sharpening request
     for a given tool, creates a sharpening requisition in the system, prints a label with the tool informati on
    and proceeds to send the tool for sharpening.

When the sharpened tools are returned, tool inspections are performed to check the quality of the
supplier's sharpening. If for any reason the supplier "kills" the part or does not achieve the expected
quality, the supplier will not be paid for the services rendered, per the contract with Embraer.

                                     Figure 9: Module Diagram: Tool Crib

•  CDU-D01 - Register Stock Location
```
