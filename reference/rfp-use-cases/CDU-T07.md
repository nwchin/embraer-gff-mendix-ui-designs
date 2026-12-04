# CDU-T07 — Associar Arquivos de Desenho à Ferramentas de Corte
**EN:** Attach Drawing Files to Cutting Tools  
**Módulo / Module:** Código T / T-Code  
**RFP pages:** 123–125 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.125](img/p125-d3e539c857.png)  
*p.125*

## Português (original)

```text
<!-- p.123 -->
Valor da Dimensão

   •  CDU-T07 - Associar Arquivos de Desenho à Ferramentas de Corte
Nome do CDU: T07    Associar Arquivos de Desenho à Ferramenta de Corte
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Associar um
                          Arquivo de Desenho à Ferramenta de Corte.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                          Ferramentas Cadastradas
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Associar Arquivo à Ferramenta de Corte.
Associar arquivo            [P02] O Gestor entra com o Código Embraer pré-cadastrado.
                            [P03] O Sistema exibe o PN da Ferramenta.
                            [P04] O Sistema exibe a Descrição da Ferramenta
                            [P05] O Operador aciona o Botão “Adicionar Arquivo de Desenho”
                            [P06] O Sistema exibe uma caixa de diálogo para a escolha do arquivo.
                            [P07] O Operador escolhe o arquivo.
                            [P08] O Sistema fecha a caixa de diálogo.
                            [P09] O Sistema exibe uma lista com os arquivos escolhidos.
                            [P10] O operador aciona o Botão “Salvar”
                            [P11] O Sistema Valida os dados [E01]
                            [P12] O Sistema salva as informações na base de dados.
                            [P13] O Caso de uso se encerra.
Fluxo Alternativo [A01]:   [P01] O Gestor escolhe por qual campo deseja pesquisar.
No passo[P01] do Fluxo     [P02] O Gestor informa os dados da pesquisa
Básico, O Gestor aciona o   [P03] O Gestor aciona o botão “Pesquisar”
Botão “Pesquisar”           [P04] O Sistema exibe os registros encontrados.
                            [P06] O Caso de uso se encerra.
Fluxo Alternativo[A02]:    [P01] O Gestor aciona o botão “Salvar”
No Passo [P01] do Fluxo    [P02] O Sistema valida os dados [E01]
básico, o Gestor aciona o   [P03] O Sistema salva as informações na base de dados.
botão “Salvar”              [P04] O Caso de uso se encerra

Fluxo Alternativo [A03]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P04] do     [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Gestor aciona o botão
“Exportar”
Fluxo Alternativo [A01]:   [P01] O Gestor Seleciona um ou mais acessórios.
No passo[P01] do Fluxo     [P02] O Gestor aciona o botão “Download”
Básico, O Gestor aciona o   [P03] O Sistema informa uma caixa de diálogo qual o local o Gestor deve descarregar
Botão “Download”         os arquivos.
                            [P04] O Gestor entra com o local
                            [P05] O Sistema descarrega os arquivos.
                            [P06] O Caso de uso se encerra.

<!-- p.124 -->
Exceções [E01]:            [P02] O Sistema exibe a Mensagem “Arquivo de Desenho Obrigatório”
 No passo [A02][P01] do     [P03] O cursor continua no campo.
 Fluxo básico, o Gestor
 não escolhe nenhum
 arquivo de desenho.
 Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
 [RN01]:                  exibidos
 No passo [P01] do Fluxo    Código Embraer           Sim                         Lista de Código Embraer
 básico, Associar Arquivos  PN                    Não                        Lista de PN
 de Desenho               Descrição do Acessório     Não                 Somente Informativo
                   Nome do Arquivo de        Sim         CLOB    Lista de Arquivos
                        Desenho
                            Usuário                  Sim           40      Login do usuário
                          Data de Criação            Sim                   Data de Criação do Registro
                          Data de Atualização        Sim                   Data de Atualização do
                                                                                   Registro
 Regras de Negócio        Atributos a serem         Observação
 [RN01]:                  exibidos
 No passo [P01] do Fluxo    Código Embraer                Lista de Código Embraer
 básico, Pesquisa de      PN                               Lista de PN´s
 Acessórios                 Descrição do Acessório     Campo Texto
 Regras de Negócio        Atributos a serem         Observação
 [RN01]:                  exibidos
 No passo [P09] do Fluxo   Nome Do Arquivo              Lista de Arquivos
 básico, o Sistema exibe
 os arquivos Incluídos

    05..4.  LOGÍSTICA
Na área logística o sistema GFF basicamente é utilizado para a gestão de estoques, processos de
empréstimo de ferramentas e equipamentos, contemplando também controles de fluxos nos processos
de manutenção. A área de Logística utiliza os módulos do GFC denominados “Produção” e “Tenda”,
que basicamente trata os cenários abaixo.

Módulo Tenda e Produção

    •  Empréstimo de ferramentas para uso temporário ou permanente: Processo onde o
       operador logístico registra uma requisição de empréstimo solicitada pela produção.

    •  Devolução do empréstimo: Processo onde o operador logístico recebe a ferramenta
       devolvida e procede com a inspeção da mesma, registra a devolução da ferramenta no
       sistema, encerrando a requisição, que gera saldo em estoque.

    •  Envio para calibração/manutenção: Processo onde o operador  logístico  realiza
       requisição de manutenção/calibração no sistema GFC, disponibiliza a ferramenta para
        retirada.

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
```

## English (translation)

```text
<!-- p.123 -->
Dimension Value

  •   CDU-T07 - Aach Drawing Files to Cutting Tools
Use Case (CDU) Name: T07 Aach Drawing Files to Cu tting Tools

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Aach a Drawing File to a
                        Cutting Tool.

Preconditions:             The Manager must log in to the system.
                             Registered Tools
                            Access Permission
Postconditions:
Basic Flow:                   [P01] The System displays the Aach File to Cutting Tool screen.
Aach file                    [P02] The Manager enters the pre-registered Embraer Code.
                             [P03] The System displays the Tool PN.
                                 [P04] The System displays the Tool Description
                             [P05] The Operator clicks the "Add Drawing File" Buon
                             [P06] The System displays a dialog box for choosing the file.
                             [P07] The Operator chooses the file.
                             [P08] The System closes the dialog box.
                             [P09] The System displays a list of the chosen files.
                             [P10] The operator clicks the "Save" Buon
                             [P11] The System Validates the data [E01]
                                [P12] The System saves the information to the database.
                             [P13] The Use case ends.
Alternative Flow [A01]:            [P01] The Manager chooses which field to search by.
In step [P01] of the Basic      [P02] The Manager enters the search data
Flow, the Manager clicks the   [P03] The Manager clicks the "Search" buon
"Search" Buon                  [P04] The System displays the records found.
                             [P06] The Use case ends.
Alternative Flow [A02]:       [P01] The Manager clicks the "Save" buon
In Step [P01] of the Basic      [P02] The System validates the data [E01]
Flow, the Manager clicks the     [P03] The System saves the information to the database.
"Save" buon                [P04] The Use case ends

Alternative Flow [A03]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P04] of the      [P02] The System opens Microso[ Excel with the search data.
Alternative Flow, the          [P03] The Use case ends
Manager clicks the buon
"Export"
Alternative Flow [A01]:       [P01] The Manager Selects one or more accessories.
In step [P01] of the Basic      [P02] The Manager clicks the "Download" buon
Flow, the Manager clicks the   [P03] The System displays a dialog box asking where the Manager should download the files.
"Download" Buon
                             [P04] The Manager enters the location
                             [P05] The System downloads the files.
                             [P06] The Use case ends.

<!-- p.124 -->
Exceptions [E01]:             [P02] The System displays the Message "Drawing File Required" [P03] The
                               cursor remains in the field.  In step [A02][P01] of the
 Basic Flow, the Manager
 does not choose any
 drawing file.
 Business Rules              Aributes to be               Required?       Limit    Note
 [RN01]:                     displayed
  In step [P01] of the          Embraer Code                  Yes                    Embraer Code List PN List
 Basic Flow, Aach Drawing   PN                     No
  Files                        Accessory Description        No                         Display Only
                                     File Name of the               Yes           CLOB      File List
                            Drawing
                            User                          Yes           40       User login
                             Creation Date                  Yes                      Record Creation Date Record
                                                                            Update Date                           Update Date                   Yes

 Business Rules              Aributes to be              Note
 [RN01]:                     displayed
  In step [P01] of the          Embraer Code               Embraer Code List PN List
 Basic Flow, Search for      PN
 Accessories                  Accessory Description           Text Field Note
 Business Rules              Aributes to be
 [RN01]:                     displayed
  In step [P09] of the Basic       File Name                          File List
 Flow, the System displays
 the Added files

    05..4. LOGISTICS
In the logistics area, the GFF system is mainly used for stock management and tool and equipment
loan processes, also covering flow controls in maintenance processes. The Logistics area uses the
GFC modules called "Production" and "Tool Crib", which essentially handle the scenarios below.

Tool Crib and Production Module

   •   Tool loans for temporary or permanent use: Process in which the logistics operator records a
       loan requisi tion requested by production.

   •   Loan return: Process in which the logistics operator receives the returned tool and inspects it,
        records the tool return in the system and closes the requisition, which generates stock
        balance.

   •   Sending for calibration/maintenance: Process in which the logistics operator creates a
       maintenance/calibration requisition in the GFC system and makes the tool available for
        pickup.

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
```
