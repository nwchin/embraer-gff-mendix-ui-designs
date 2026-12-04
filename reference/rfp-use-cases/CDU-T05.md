# CDU-T05 — Cadastrar Ferramentas CNC
**EN:** Register CNC Tools  
**Módulo / Module:** Código T / T-Code  
**RFP pages:** 112–118 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.112](img/p112-e932d3bc40.png)  
*p.112*
![p.118](img/p118-74c3a79e19.png)  
*p.118*

## Português (original)

```text
<!-- p.112 -->
Data de Atualização
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN03]:                    exibidos
No Fluxo Alternativo [A02],    Utilização FCN           Sim           20
Alterar                        Série                   Sim                         Lista de Códigos de Série
                            Descrição do FCN         Sim           100
                        Comprimento Tolerância   Sim             4,3
                                  Inferior
                        Comprimento Tolerância   Sim             4,3
                             Superior
                          Diâmetro Tolerância       Sim             4,3
                                  Inferior
                          Diâmetro Tolerância       Sim             4,3
                             Superior
                            Descrição do Acessório    Sim
                            Arquivos                Sim                         Lista de Arquivos FCN
                    Nome do Usuário         Sim           40      Login do usuário
                          Data de Atualização       Sim                   Data de Atualização do
                                                                                  Registro
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN04]:                    exibidos
No Fluxo Alternativo [A06],   Código Embraer do       Sim          9
Incluir                       Acessório
                    PN do Acessório         Não                 Somente Informativo
                            Descrição do Acessório    Não                 Somente Informativo

                                 Figure 49: Cadastro de FNC em sistema atual

   •  CDU-T05 - Cadastrar Ferramentas CNC
Nome do CDU: T05    Cadastrar Ferramentas CNC
CDU Geral

<!-- p.113 -->
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor alterar uma
                         Ferramenta CNC.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                       Máquinas Cadastradas
                          Ferramentas Cadastradas (SAP)
                    FCN Cadastrado
                         Permissão de Acesso
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Atualização de Ferramentas CNC.
Incluir Ferramentas CNC    [P02] O Gestor entra com o Código da Máquina pré-cadastrado.
                            [P03] O Gestor entra com a Sigla T.
                            [P04] O Gestor entra com o Código T.
                            [P05] O Gestor entra com o Código Embraer ou PN pré-cadastrado.
                            [P06] O Sistema exibe a Descrição da Ferramenta
                            [P07] O Sistema informa uma lista de dimensões da ferramenta
                            [P08] O Sistema informa a Quantidade em Estoque da Ferramenta
                            [P09] O Gestor entra o FCN pré-cadastrado.
                            [P10] O Gestor entra com o CM – Comprimento de Montagem.
                            [P11] O Gestor entra com o Diâmetro (UnderSize).
                            [P12] O Gestor entra com o Over Hang.
                            [P13] O Sistema Informa o PTN – Program to Number.
                            [P14] O Sistema Informa o FTN – Function to number.
                            [P15] O Gestor entra com a Unidade de Medida (Inch/Métric.)
                            [P16] O Gestor entra com o Tipo de Controle de Vida (Tool Life Type).
                            [P17] O Gestor entra com o Valor de Vida Útil (Nominal life).
                            [P18] O Gestor entra com o SL (Spindle Load Value - Valor de Limite de Tração)
                            [P19] O Gestor entra com o AC (Adaptative Control Value)
                            [P20] O Gestor entra com o Tool Size (Tamanho da Ferramenta)
                            [P21] O Gestor entra com o Tool Simbol (Indica o Símbolo ou Código da espécie
                              (kind) da Ferramenta).
                            [P22] O Gestor entra com o Código do Tipo da Ferramenta (Tool Type).
                            [P23] O Gestor pressiona o botão “Salvar”.
                            [P24] O Sistema Valida os dados [E01], [E02], [E03], [E04], [E05]
                            [P25] O Sistema salva as informações na base de dados.
                            [P26] O Caso de uso se encerra.
Fluxo Alternativo [A01]:   [P01] O sistema deve preencher e selecionar o código da tenda na caixa de listagem
No passo[P03] do Fluxo    quando somente houver uma opção.
Básico, O Sistema
informa a Sigla T
Fluxo Alternativo [A02]:   [P01] O Sistema informa a PN e a Descrição da Ferramenta.
No passo [P05] do Fluxo
Básico o Gestor entra
com o Código Embraer
Fluxo Alternativo [A03]:   [P01] O Gestor escolhe por qual campo deseja pesquisar.
No passo[P01] do Fluxo     [P02] O Gestor informa os dados da pesquisa
Básico, O Gestor aciona o   [P03] O Gestor aciona o botão “Pesquisar”
Botão “Pesquisar”           [P04] O Sistema exibe os registros encontrados.
                            [P05] O Caso de uso se encerra.

<!-- p.114 -->
Fluxo Alternativo[A04]:    [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo    [P02] O Sistema exibe os registros encontrados.
Básico, o Gestor aciona o   [P03] O Gestor seleciona o registro desejado
botão “Alterar”             [P04] O Gestor altera os dados necessários.
                            [P05] O Gestor aciona o botão “Alterar”
                            [P06] O Sistema valida os dados [E01], [E02], [E03], [E04], [E05]
                            [P07] O Sistema salva as informações na base de dados.
                            [P08] O Caso de uso se encerra
Fluxo Alternativo [A06]:   [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P04] do     [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o         [P03] O Caso de uso se encerra
Gestor aciona o botão
“Exportar”
Fluxo Alternativo [A06]:   [P01] O Gestor aciona o Botão “Visualizar Arquivo”
No Passo [P01] do Fluxo    [P02] O Sistema exibe uma caixa de diálogo para a escolha do arquivo.
Básico, o Gestor aciona o   [P03] O Gestor escolhe o arquivo.
botão “Visualizar            [P04] O Sistema exibe o arquivo selecionado
Arquivo”
Fluxo Alternativo [A07]:   [P01] O Gestor aciona o Botão “Incluir Ferramentas o Excel”
No Passo [P01] do Fluxo    [P02] O Sistema exibe uma caixa de diálogo para a escolha do arquivo.
Básico, o Gestor aciona o   [P03] O Gestor escolhe o arquivo.
botão “Incluir               [P04] O Sistema exibe o arquivo selecionado
Ferramentas do Excel”      [P05] O Sistema valida os dados da Planilha (Manter padrão da Planilha)
                            [P06] O Sistema altera e incluir os dados da Planilha para a base de dados do GFF
                            [P07] O Caso de uso se encerra.
Exceções [E01]:            [P01] O Gestor entra com o CM não numérico.
No passo [P10] do Fluxo    [P02] O Sistema exibe a Mensagem “Valor CM Inválido”
Básico, o Gestor entra       [P03] O cursor continua no campo.
com o CM inválido.
Exceções [E02]:            [P01] O Gestor entra com o Over Hang não numérico.
No passo [P12] do Fluxo    [P02] O Sistema exibe a Mensagem “Valor Over Hang Inválido”
Básico, o Gestor entra       [P03] O cursor continua no campo.
com o Over Hang
inválido.
Exceções [E03]:            [P01] O Gestor entra com o Nominal life não numérico.
No passo [P17] do Fluxo    [P02] O Sistema exibe a Mensagem “Valor Nominal life Inválido”
Básico, o Gestor entra       [P03] O cursor continua no campo.
com o Nominal life
inválido.
Exceções [E04]:            [P01] O Gestor entra com o SL não numérico.
No passo [P18] do Fluxo    [P02] O Sistema exibe a Mensagem “Valor SL Inválido”
Básico, o Gestor entra       [P03] O cursor continua no campo.
com o SL inválido.
Exceções [E05]:            [P01] O Gestor entra com o AC não numérico.
No passo [P19] do Fluxo    [P02] O Sistema exibe a Mensagem “Valor AC Inválido”
Básico, o Gestor entra       [P03] O cursor continua no campo.
com o AC inválido.

<!-- p.115 -->
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                  exibidos
No passo [P01] do Fluxo    Código da Máquina         Sim                         Lista de Máquinas
básico, Atualização e        Sigla T                   Sim                         Lista de Sigla T
Inclusão de Ferramentas                                                              •   T
CNC                    Código T                 Sim               Campo Numérico
                        Código Embraer           Sim          9
                   PN                    Não                 Somente Informativo
                           Descrição da Ferramenta    Não                 Somente Informativo
                        Quantidade em Estoque     Sim                 Somente Informativo
                    FCN                     Sim                         Lista de FCN´s
                       Dimensões (D1,L1,Raio e                                     (Lista de Dimensões)
                         Ângulo)                                      Somente Informativo
                                                            D1 – DIÂMETRO
                                                                          L1 – COMPRIMENTO
                                                               R – RAIO
                                                          A - ANGULO
                 CM – Comprimento de      Sim
                     Montagem
                         Diâmetro (UnderSize)       Sim                         Lista de UnderSize
                                                          A
                                                                      A/B
                                                                          A/F
                                                                           C/F
                        Over Hang                Sim
                     PTN – Program Number     Sim             O mesmo que o código T
                     FTN – Function Number     Sim               Campo texto
                         ITN                      Sim               Vem do Presset e Balluf
                       Medida (Inch/Métric.)                               0=métrica
                                                                      1=Polegada
                          Tipo de Controle de Vida                      0=Tempo (minutos)
                            (Tool Life Type)                                      1=Distância (Especial)
                                                                         2=Count;
                                                             3=Tempo 1 seg.(Especial)
                           Valor de Vida Útil (Nominal
                                       life)
                         SL (Spindle Load Value -
                           Valor de Limite de Tração)
                    AC (Adaptative Control
                           Value)
                          Tool Size (Tamanho da                          1=Pequena (até 100mm);
                          Ferramenta)                                  2=Média (150mm);
                                                                    3=Grande (até 200mm);
                                                                              4=Extra Grande (até300mm)

<!-- p.116 -->
Tool Simbol (Indica o                        0=No symbol
                        Símbolo ou Código da                                   1=Drill
                           espécie (kind) da                                      2=Ball End Mill
                          Ferramenta)                                  3=End Mill
                                                                         4=Boring Bar
                                                                         5=Spring Tool
                                                                         6=Spring Tool
                                                                  7=Tap
                                                             8=Ream
                                                                      9=Face Mill
                        Código do Tipo da                                      F=First Use Tool
                         Ferramenta (Tool Type)                            C=Operator Call Tool
                                                                   A=Alarm Tool
                                                            N=Not Available Tool
                                                                    T=TL Alarm Valid
                                                        D=CCD Camera Tool
                          Arquivo de Desenho                       Nome do Arquivo de
                                                                   Desenho
                          Usuário                                            Login do usuário
                         Data de Criação                                   Data de Criação do Registro
                         Data de Atualização                               Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem         Observação
[RN01]:                  exibidos
No passo [P01] do Fluxo    Código da Máquina            Lista de Máquinas
básico, Pesquisa de          Sigla T                          Lista de Sigla T
Ferramentas CNC                                            •   T
                        Código T                 Gerado automaticamente pelo sistema
                        Código Embraer                Lista de Código Embraer
                   PN                      Somente Informativo
                           Descrição da Ferramenta    Somente Informativo
                    FCN                             Lista de FCN´s
                 CM – Comprimento de
                     Montagem
                         Diâmetro (UnderSize)          Lista de UnderSize
                                        A
                                                 A/B
                                                   A/F
                                                    C/F
                        Over Hang
                     PTN – Program Number    O mesmo que o código T
                     FTN – Function Number    O mesmo que o código T
                       Medida (Inch/Métric.)        0=métrica
                                                 1=Polegada
                          Tipo de Controle de Vida    0=Tempo (minutos)
                            (Tool Life Type)              1=Distância (Especial)
                                                   2=Count;
                                          3=Tempo 1 seg.(Especial)

<!-- p.117 -->
Valor de Vida Útil (Nominal
                                       life)
                         SL (Spindle Load Value -
                           Valor de Limite de Tração)
                    AC (Adaptative Control
                           Value)
                          Tool Size (Tamanho da      1=Pequena (até 100mm); 2=Média (150mm);
                          Ferramenta)               3=Grande (até 200mm); 4=Extra Grande (até300mm)

                          Tool Simbol (Indica o      0=No symbol
                        Símbolo ou Código da        1=Drill
                           espécie (kind) da             2=Ball End Mill
                          Ferramenta)              3=End Mill
                                                  4=Boring Bar
                                                   5=Spring Tool
                                                   6=Spring Tool
                                              7=Tap
                                          8=Ream
                                                 9=Face Mill
                        Código do Tipo da            F=First Use Tool
                         Ferramenta (Tool Type)      C=Operator Call Tool A=Alarm Tool
                                          N=Not Available Tool
                                               T=TL Alarm Valid
                                       D=CCD Camera Tool
                          Usuário                    Login do usuário
                         Data de Criação            Data de Criação do Registro
                         Data de Atualização                               Data de Atualização do
                                                                                  Registro
Regras de Negócio        Atributos a serem         Observação
[RN01]:                  exibidos
No passo [P08] do Fluxo    Tipo de Dimensão            Valores de dimensões
básico, o Sistema informa                              D1, D2, D3, L1, L2, L3
a lista de Dimensões                                   Raio e Ângulo
                           Valor da Dimensão

<!-- p.118 -->
Figure 50: Cadastro de Código T em sistema atual

   •  CDU-T06 - Cadastrar Ferramentas CNC para Testes

Nome do CDU: T06     Cadastrar Ferramentas CNC Teste
CDU Geral
Ator:                       Gestor
Resumo:                     Este Caso de Uso descreve os passos necessários para um Gestor alterar uma
                           Ferramenta CNC.
Pré-Condições:        O Gestor deve efetuar o login no sistema.
                         Máquinas Cadastradas
                           Ferramentas Cadastradas (SAP)
                      FCN Cadastrado
                           Permissão de Acesso
Pós-Condições:
Fluxo Básico:                [P01] O Sistema exibe a tela de Atualização de Ferramentas CNC.
Incluir Ferramentas CNC      [P02] O Gestor entra com o Código da Máquina pré-cadastrado.
Teste                         [P03] O Gestor entra com a Sigla T.
                              [P04] O Gestor entra o Código T.
                              [P05] O Gestor entra com o Código Embraer ou PN pré-cadastrado.
                              [P06] O Sistema exibe a Descrição da Ferramenta
                              [P07] O Sistema informa uma lista de dimensões da ferramenta
```

## English (translation)

```text
<!-- p.112 -->
Update Date
Business Rules                Aributes to be             Required?       Limit    Note
[RN03]:                       displayed
In Alternative Flow [A02],      FCN Usage                   Yes           20
Edit                             Series                       Yes               Series Code List 100
                         FCN Description              Yes
                             Length Tolerance             Yes              4,3
                           Lower
                             Length Tolerance             Yes              4,3
                           Upper
                             Diameter Tolerance           Yes              4,3
                           Lower
                             Diameter Tolerance           Yes              4,3
                           Upper
                              Accessory Description         Yes
                                     Files                         Yes           FCN File List 40
                             User Name                   Yes                      User login
                           Update Date                 Yes                      Record Update Date

Business Rules                Aributes to be             Required?       Limit    Note
[RN04]:                       displayed
In Alternative Flow [A06],      Embraer Code of the          Yes           9
Add                          Accessory
                              Accessory PN            No                         Display Only
                              Accessory Description      No                         Display Only

                                     Figure 49: FCN Registraࢡon in Current System

   •   CDU-T05 - Register CNC Tools
Use Case (CDU) Name: T05 Register CNC Tools

General CDU

<!-- p.113 -->
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to edit a CNC Tool.

Preconditions:             The Manager must log in to the system.
                             Registered Machines
                             Registered Tools (SAP)
                             Registered FCN
                            Access Permission
Postconditions:
Basic Flow:                   [P01] The System displays the CNC Tool Update screen.
Add CNC Tools                [P02] The Manager enters the pre-registered Machine Code.
                             [P03] The Manager enters the T Abbreviation.
                             [P04] The Manager enters the T-Code.
                             [P05] The Manager enters the pre-registered Embraer Code or PN.
                                 [P06] The System displays the Tool Description
                             [P07] The System displays a list of tool dimensions
                             [P08] The System displays the Tool's Stock Quantity
                             [P09] The Manager enters the pre-registered FCN.
                             [P10] The Manager enters the CM – Assembly Length.
                              [P11] The Manager enters the Diameter (UnderSize).
                             [P12] The Manager enters the Over Hang.
                              [P13] The System Displays the PTN – Program to Number.
                              [P14] The System Displays the FTN – Func tion to number.
                             [P15] The Manager enters the Unit of Measure (Inch/Metric)
                             [P16] The Manager enters the Life Control Type (Tool Life Type).
                             [P17] The Manager enters the Tool Life Value (Nominal life).
                             [P18] The Manager enters the SL (Spindle Load Value  - Trac tion Limit Value) [P19] The
                        Manager enters the AC (Adaptive Control Value)

                             [P20] The Manager enters the Tool Size
                             [P21] The Manager enters the Tool Symbol (Indicates the Symbol or Kind Code of the Tool).

                             [P22] The Manager enters the Tool Type Code (Tool Type).
                             [P23] The Manager presses the "Save" buon.
                             [P24] The System Validates the data [E01], [E02], [E03], [E04], [E05]
                                [P25] The System saves the information to the database.
                             [P26] The Use case ends.
Alternative Flow [A01]:       [P01] The system must fill in and select the tool crib code in the list box when there is only
                        one option.In step [P03] of the Basic
Flow, the System  displays
the T Abbreviation

Alternative Flow [A02]:            [P01] The System displays the Tool PN and Description.
In step [P05] of the Basic
Flow, the Manager enters
the     Embraer    Code
Alternative Flow [A03]:
                                  [P01] The Manager chooses which field to search by.
In step [P01] of the Basic   [P02] The Manager enters the search data
Flow,  the Manager  clicks                             [P03] The Manager clicks the "Search" buon
the "Search" Buon
                                 [P04] The System displays the records found.
                             [P05] The Use case ends.

<!-- p.114 -->
Alternati ve Flow [A04]:       [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager  clicks                             [P03] The Manager selects the desired record
the "Edit" buon
                             [P04] The Manager edits the necessary data.
                             [P05] The Manager clicks the "Edit" buon
                             [P06] The System validates the data [E01], [E02], [E03], [E04], [E05]
                                [P07] The System saves the information to the database.
                             [P08] The Use case ends
Alternati ve Flow [A06]:       [P01] The System exports the data to the Microso[ Excel Application
In Step [A01][P04] of the   [P02] The System opens Microso[ Excel with the search data.
Alternative    Flow,    the                             [P03] The Use case ends
Manager      clicks     the
"Export" buon

Alternati ve Flow [A06]:           [P01] The Manager clicks the "View File" Buon
In Step [P01] of the Basic   [P02] The System displays a dialog box for choosing the file.
Flow, the Manager  clicks                             [P03] The Manager chooses the file.
the "View File" buon
                             [P04] The System displays the selected file

Alternati ve Flow [A07]:          [P01] The Manager clicks the "Add Tools from Excel" Buon
In Step [P01] of the Basic   [P02] The System displays a dialog box for choosing the file.
Flow, the Manager  clicks                             [P03] The Manager chooses the file.
the "Add Tools from Excel"
                             [P04] The System displays the selected filebuon
                             [P05] The System validates the Spreadsheet data (Keep the Spreadsheet template)
                             [P06] The System updates and adds the Spreadsheet data to the GFF database [P07] The
                         Use case ends.

Exceptions [E01]:             [P01] The Manager enters a non-numeric CM.
In step [P10] of the Basic     [P02] The System displays the Message "Invalid CM Value"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an invalid CM. Excepti ons
[E02]:
                                [P01] The Manager enters a non-numeric Over Hang.
In step [P12] of the Basic   [P02] The System displays the Message "Invalid Over Hang Value"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an invalid Over Hang.

Exceptions [E03]:                [P01] The Manager enters a non-numeric Nominal life.
In step [P17] of the Basic   [P02] The System displays the Message "Invalid Nominal life Value"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an invalid Nominal life.

Exceptions [E04]:             [P01] The Manager enters a non-numeric SL.
In step [P18] of the Basic     [P02] The System displays the Message "Invalid SL Value"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an  invalid  SL. Excepti ons
[E05]:
                             [P01] The Manager enters a non-numeric AC.
In step [P19] of the Basic     [P02] The System displays the Message "Invalid AC Value"
Flow, the Manager enters                             [P03] The cursor remains in the field.
an invalid AC.

<!-- p.115 -->
Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                             displayed
In step [P01] of the Basic   Machine Code                 Yes                    Machine List
Flow, CNC  Tool  Update                          T Abbreviation                 Yes                     T Abbreviation List
and Addi tion
                                                                                     •   T
                           T-Code                        Yes                    Numeric Field
                         Embraer Code                  Yes           9
                   PN                     No                         Display Only
                              Tool Description            No                         Display Only
                             Stock Quantity                 Yes                        Display Only
                    FCN                           Yes                   FCN List
                           Dimensions (D1, L1, Radius and                          (Dimension List)
                             Angle)                                                      Display Only
                                                                   D1 – DIAMETER
                                                                                 L1 – LENGTH
                                                                     R – RADIUS
                                                                 A - ANGLE
                  CM – Length of                 Yes
                          Assembly
                           Diameter (UnderSize)           Yes                      UnderSize List
                                                          A
                                                                      A/B
                                                                          A/F
                                                                           C/F
                        Over Hang                    Yes
                     PTN – Program Number       Yes                  Same as the T-Code Text field
                     FTN – Function Number       Yes
                        ITN                            Yes                  Comes  from  Preseer  and
                                                                                                 Balluf 0=metric                         Measure (Inch/Metric)
                                                                                  1=Inch
                                   Life Control Type                                    0=Time (minutes) 1=Distance
                                                                                                  (Special) 2=Count;                            (Tool Life Type)

                                                                          3=Time 1 sec. (Special)
                              Tool Life Value (Nominal
                                       life)
                         SL (Spindle Load Value -
                              Traction Limit Value)
                    AC (Adaptative Control
                           Value)
                              Tool Size                                      1=Small (up to 100mm);
                                (Tool Size)                                     2=Medium (150mm); 3=Large
                                                                                   (up to 200mm); 4=Extra Large
                                                                                   (up to 300mm)

<!-- p.116 -->
Tool Symbol (Indicates the                      0=No symbol
                         Symbol or Kind Code                                      1=Drill
                              of the Tool)                                           2=Ball End Mill
                                (Tool Size)                                    3=End Mill
                                                                        4=Boring Bar
                                                                         5=Spring Tool
                                                                         6=Spring Tool
                                                                  7=Tap
                                                            8=Ream
                                                                      9=Face Mill
                              Tool Type                                                F=First Use Tool
                        Code (Tool Type)                                  C=Operator Call Tool
                                                                   A=Alarm Tool
                                                            N=Not Available Tool
                                                                    T=TL Alarm Valid
                                                                   D=CCD Camera Tool Drawing
                                                                                                          File Name                          Drawing File

                           User                                                 User login
                           Creation Date                                         Record Creation Date Record
                                                                           Update Date                         Update Date

Business Rules [RN01]:       Aributes to be              Note
                             displayed
In step [P01] of the Basic   Machine Code               Machine List
Flow, CNC Tool Search                          T Abbreviation               T Abbreviation List
                                                             •   T
                           T-Code                    Automatically generated by the system
                                                     Embraer Code List                         Embraer Code
                   PN                             Display Only
                              Tool Description                Display Only
                    FCN                     FCN List
                  CM – Length of
                          Assembly
                           Diameter (UnderSize)          UnderSize List
                                        A
                                                A/B
                                                   A/F
                                                    C/F
                        Over Hang
                     PTN – Program Number     Same as the T-Code
                     FTN – Function Number     Same as the T-Code 0=metric
                         Measure (Inch/Metric)
                                                         1=Inch
                                   Life Control Type             0=Time (minutes)
                            (Tool Life Type)               1=Distance (Special)
                                                  2=Count;
                                                    3=Time 1 sec. (Special)

<!-- p.117 -->
Tool Life Value (Nominal
                                       life)
                         SL (Spindle Load Value -
                              Traction Limit Value)
                    AC (Adaptative Control
                           Value)
                              Tool Size                  1=Small (up to 100mm); 2=Medium (150mm);
                                (Tool Size)                    3=Large (up to 200mm); 4=Extra Large (up to 300mm)

                              Tool Symbol (Indicates the    0=No symbol
                         Symbol or Kind Code           1=Drill
                              of the Tool)                   2=Ball End Mill
                                (Tool Size)                3=End Mill
                                                  4=Boring Bar
                                                   5=Spring Tool
                                                   6=Spring Tool
                                              7=Tap
                                          8=Ream
                                                 9=Face Mill
                              Tool Type                      F=First Use Tool
                        Code (Tool Type)            C=Operator Call Tool A=Alarm Tool
                                          N=Not Available Tool
                                               T=TL Alarm Valid
                                       D=CCD Camera Tool
                           User                        User login
                           Creation Date                 Record Creation Date
                         Update Date                                          Record Update Date

Business Rules [RN01]:       Aributes to be              Note
                             displayed
In step [P08] of the Basic  Dimension Type              Dimension values
Flow, the System  displays                                                     D1, D2, D3, L1, L2, L3the list of Dimensions
                                                          Radius and Angle
                          Dimension Value

<!-- p.118 -->
Figure 50: T-Code Registraࢡon in Current System

  •   CDU-T06 - Register CNC Tools for Testi ng
Use Case (CDU) Name: T06 Register CNC Test Tools

General CDU
Actor:                     Manager
Summary:                      This Use Case describes the steps required for a Manager to edit a CNC Tool.

Preconditions:               The Manager must log in to the system.
                               Registered Machines
                               Registered Tools (SAP)
                               Registered FCN
                              Access Permission
Postconditions:
Basic Flow:                     [P01] The System displays the CNC Tool Update screen.
Add CNC Tools                  [P02] The Manager enters the pre-registered Machine Code.
Test                            [P03] The Manager enters the T Abbreviation.
                               [P04] The Manager enters the T-Code.
                               [P05] The Manager enters the pre-registered Embraer Code or PN.
                                   [P06] The System displays the Tool Description
                               [P07] The System displays a list of tool dimensions
```
