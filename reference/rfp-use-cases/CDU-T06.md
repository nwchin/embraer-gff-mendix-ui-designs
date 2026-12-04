# CDU-T06 — Cadastrar Ferramentas CNC para Testes
**EN:** Register CNC Tools for Testing  
**Módulo / Module:** Código T / T-Code  
**RFP pages:** 118–123 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.118](img/p118-74c3a79e19.png)  
*p.118*

## Português (original)

```text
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

<!-- p.119 -->
[P08] O Sistema informa a Quantidade em Estoque da Ferramenta
                              [P09] O Gestor informa o FCN pré-cadastrado.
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
Fluxo Alternativo [A01]:     [P01] O sistema deve preencher e selecionar o código da tenda na caixa de listagem
No passo[P03] do Fluxo     quando somente houver uma opção.
Básico, O Sistema informa
a Sigla T
Fluxo Alternativo [A02]:     [P01] O Sistema informa a PN e a Descrição da Ferramenta.
No passo [P05] do Fluxo
Básico o Gestor entra com
o Código Embraer
Fluxo Alternativo [A03]:     [P01] O Gestor escolhe por qual campo deseja pesquisar.
No passo[P01] do Fluxo       [P02] O Gestor informa os dados da pesquisa
Básico, O Gestor aciona o     [P03] O Gestor aciona o botão “Pesquisar”
Botão “Pesquisar”             [P04] O Sistema exibe os registros encontrados.
                              [P05] O Caso de uso se encerra.
Fluxo Alternativo[A04]:     [P01] O Gestor inicia uma Pesquisa.
No Passo [P01] do Fluxo      [P02] O Sistema exibe os registros encontrados.
Básico, o Gestor aciona o     [P03] O Gestor seleciona o registro desejado
botão “Alterar”               [P04] O Gestor altera os dados necessários.
                              [P05] O Gestor aciona o botão “Alterar”
                              [P06] O Sistema valida os dados [E01], [E02], [E03], [E04], [E05]
                              [P07] O Sistema salva as informações na base de dados.
                              [P08] O Caso de uso se encerra
Fluxo Alternativo [A06]:     [P01] O Sistema exporta os dados para o Aplicativo Microsoft Excel
No Passo [A01][P04] do       [P02] O Sistema abre o Microsoft Excel com os dados da pesquisa.
Fluxo Alternativo, o Gestor    [P03] O Caso de uso se encerra
aciona o botão “Exportar”
Fluxo Alternativo [A05]:     [P01] O Gestor aciona o Botão “Incluir Arquivo”
No Passo [P01] do Fluxo      [P02] O Sistema exibe uma caixa de diálogo para a escolha do arquivo.
Básico, o Gestor aciona o     [P03] O Gestor escolhe o arquivo.
botão “Incluir Arquivo”       [P04] O Sistema exibe o arquivo selecionado

<!-- p.120 -->
Exceções [E01]:              [P01] O Gestor entra com o CM não numérico.
No passo [P10] do Fluxo      [P02] O Sistema exibe a Mensagem “Valor CM Inválido”
Básico, o Gestor entra com    [P03] O cursor continua no campo.
o CM inválido.
Exceções [E02]:              [P01] O Gestor entra com o Over Hang não numérico.
No passo [P12] do Fluxo      [P02] O Sistema exibe a Mensagem “Valor Over Hang Inválido”
Básico, o Gestor entra com    [P03] O cursor continua no campo.
o Over Hang inválido.

Exceções [E03]:              [P01] O Gestor entra com o Nominal life não numérico.
No passo [P17] do Fluxo      [P02] O Sistema exibe a Mensagem “Valor Nominal life Inválido”
Básico, o Gestor entra com    [P03] O cursor continua no campo.
o Nominal life inválido.

Exceções [E04]:              [P01] O Gestor entra com o SL não numérico.
No passo [P18] do Fluxo      [P02] O Sistema exibe a Mensagem “Valor SL Inválido”
Básico, o Gestor entra com    [P03] O cursor continua no campo.
o SL inválido.
Exceções [E05]:              [P01] O Gestor entra com o AC não numérico.
No passo [P19] do Fluxo      [P02] O Sistema exibe a Mensagem “Valor AC Inválido”
Básico, o Gestor entra com    [P03] O cursor continua no campo.
o AC inválido.
Regras de Negócio         Atributos a serem         Obrigatório?   Limite  Observação
[RN01]:                    exibidos
No passo [P01] do Fluxo     Código da Máquina       Sim                         Lista de Máquinas
básico, Atualização de         Sigla T                  Sim                         Lista de Sigla T
Ferramentas CNC                                                                     •   T
                         Código T                Sim               Campo Numérico
                         Código Embraer         Não          9         Lista de Código Embraer
                    PN                  Não                 Somente Informativo
                            Descrição da Ferramenta   Não                 Somente Informativo
                          Quantidade em Estoque    Sim                 Somente Informativo
                      FCN                    Sim                         Lista de FCN´s
                         Dimensões (D1,L1,Raio e                                   (Lista de Dimensões)
                           Ângulo)                                     Somente Informativo
                  CM – Comprimento de     Sim
                      Montagem
                          Diâmetro (UnderSize)      Sim                         Lista de UnderSize
                                                          A
                                                                      A/B
                                                                          A/F
                                                                           C/F
                         Over Hang              Sim
                      PTN – Program Number    Sim             O mesmo que o código T
                       FTN – Function Number    Sim             O mesmo que o código T
                        Medida (Inch/Métric.)                             0=métrica
                                                                      1=Polegada

<!-- p.121 -->
Tipo de Controle de Vida                     0=Tempo (minutos)
                              (Tool Life Type)                                    1=Distância (Especial)
                                                                         2=Count;
                                                             3=Tempo 1 seg.(Especial)
                             Valor de Vida Útil
                          (Nominal life)
                           SL (Spindle Load Value -
                             Valor de Limite de
                             Tração)
                     AC (Adaptative Control
                             Value)
                            Tool Size (Tamanho da                        1=Pequena (até 100mm);
                            Ferramenta)                                 2=Média (150mm);
                                                                    3=Grande (até 200mm);
                                                                              4=Extra Grande (até300mm)

                            Tool Simbol (Indica o                       0=No symbol
                          Símbolo ou Código da                                 1=Drill
                             espécie (kind) da                                    2=Ball End Mill
                            Ferramenta)                                 3=End Mill
                                                                         4=Boring Bar
                                                                         5=Spring Tool
                                                                         6=Spring Tool
                                                                  7=Tap
                                                             8=Ream
                                                                      9=Face Mill
                         Código do Tipo da                                     F=First Use Tool
                           Ferramenta (Tool Type)                          C=Operator Call Tool
                                                                   A=Alarm Tool
                                                            N=Not Available Tool
                                                                    T=TL Alarm Valid
                                                        D=CCD Camera Tool
                           Arquivo de Desenho                      Nome do Arquivo de
                                                                   Desenho
                            Usuário                                          Login do usuário
                          Data de Criação                                 Data de Criação do Registro
                          Data de Atualização                              Data de Atualização do
                                                                                  Registro
Regras de Negócio         Atributos a serem        Observação
[RN01]:                    exibidos
No passo [P01] do Fluxo     Código da Máquina          Lista de Máquinas
básico, Pesquisa de            Sigla T                        Lista de Sigla T
Ferramentas CNC                                            •   T
                         Código T                Gerado automaticamente pelo sistema
                         Código Embraer              Lista de Código Embraer
                    PN                             Lista de PN
                            Descrição da Ferramenta   Campo Texto
                      FCN                           Lista de FCN´s

<!-- p.122 -->
CM – Comprimento de    Campo Numérico
                      Montagem
                          Diâmetro (UnderSize)        Lista de UnderSize
                                        A
                                                 A/B
                                                   A/F
                                                    C/F
                         Over Hang
                      PTN – Program Number   O mesmo que o código T
                       FTN – Function Number   O mesmo que o código T
                        Medida (Inch/Métric.)      0=métrica
                                                 1=Polegada
                            Tipo de Controle de Vida   0=Tempo (minutos)
                              (Tool Life Type)            1=Distância (Especial)
                                                   2=Count;
                                          3=Tempo 1 seg.(Especial)
                             Valor de Vida Útil
                          (Nominal life)
                           SL (Spindle Load Value -
                             Valor de Limite de
                             Tração)
                     AC (Adaptative Control
                             Value)
                            Tool Size (Tamanho da    1=Pequena (até 100mm); 2=Média (150mm);
                            Ferramenta)             3=Grande (até 200mm); 4=Extra Grande (até300mm)

                            Tool Simbol (Indica o     0=No symbol
                          Símbolo ou Código da      1=Drill
                             espécie (kind) da           2=Ball End Mill
                            Ferramenta)             3=End Mill
                                                  4=Boring Bar
                                                   5=Spring Tool
                                                   6=Spring Tool
                                              7=Tap
                                          8=Ream
                                                 9=Face Mill
                         Código do Tipo da          F=First Use Tool
                           Ferramenta (Tool Type)     C=Operator Call Tool A=Alarm Tool
                                          N=Not Available Tool
                                               T=TL Alarm Valid
                                       D=CCD Camera Tool
                            Usuário                   Login do usuário
                          Data de Criação           Data de Criação do Registro
                          Data de Atualização       Data de Atualização do Registro
Regras de Negócio         Atributos a serem        Observação
[RN02]:                    exibidos
No passo [P08] do Fluxo      Tipo de Dimensão          Valores de dimensões
básico, o Sistema informa a                             D1, D2, D3, L1, L2, L3
lista de Dimensões                                     Raio e Ângulo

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
```

## English (translation)

```text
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

<!-- p.119 -->
[P08] The System displays the Tool's Stock Quantity
                                [P09] The Manager enters the pre-registered FCN.
                               [P10] The Manager enters the CM – Assembly Length.
                                [P11] The Manager enters the Diameter (UnderSize).
                               [P12] The Manager enters the Over Hang.
                                [P13] The System Displays the PTN – Program to Number.
                                [P14] The System Displays the FTN – Function to number.
                               [P15] The Manager enters the Unit of Measure (Inch/Metric)
                               [P16] The Manager enters the Life Control Type (Tool Life Type).
                               [P17] The Manager enters the Tool Life Value (Nominal life).
                               [P18] The Manager enters the SL (Spindle Load Value - Traction Limit Value) [P19] The
                          Manager enters the AC (Adaptive Control Value)

                               [P20] The Manager enters the Tool Size
                               [P21] The Manager enters the Tool Symbol (Indicates the Symbol or Kind Code of the Tool).

                               [P22] The Manager enters the Tool Type Code (Tool Type).
                               [P23] The Manager presses the "Save" buon.
                               [P24] The System Validates the data [E01], [E02], [E03], [E04], [E05]
                                 [P25] The System saves the information to the database.
                               [P26] The Use case ends.
Alternati ve Flow [A01]:         [P01] The system must fill in and select the tool crib code in the list box when there is only
                          one option.In step [P03] of the Basic
Flow, the System displays the
T Abbreviation

Alternati ve Flow [A02]:         [P01] The System displays the Tool PN and Description.
In step [P05] of the Basic
Flow,  the Manager  enters
the Embraer Code

Alternati ve Flow [A03]:         [P01] The Manager chooses which field to search by.
In step [P01] of the Basic       [P02] The Manager enters the search data
Flow, the Manager clicks the                               [P03] The Manager clicks the "Search" buon
"Search" Buon
                                   [P04] The System displays the records found.
                               [P05] The Use case ends.
Alternati ve Flow [A04]:         [P01] The Manager starts a Search.
In Step [P01] of the Basic       [P02] The System displays the records found.
Flow, the Manager clicks the                                 [P03] The Manager selects the desired record
"Edit" buon
                               [P04] The Manager edits the necessary data.
                               [P05] The Manager clicks the "Edit" buon
                               [P06] The System validates the data [E01], [E02], [E03], [E04], [E05]
                                 [P07] The System saves the information to the database.
                               [P08] The Use case ends
Alternati ve Flow [A06]:         [P01] The System exports the data to the Microso[ Excel Application
In  Step  [A01][P04]  of  the    [P02] The System opens Microso[ Excel with the search data.
Alternative     Flow,    the                               [P03] The Use case ends
Manager clicks the "Export"
buon   Alternative   Flow
[A05]:                            [P01] The Manager clicks the "Add File" Buon
In Step [P01] of the Basic    [P02] The System displays a dialog box for choosing the file.
Flow, the Manager clicks the                               [P03] The Manager chooses the file.
"Add File" buon
                                  [P04] The System displays the selected file

<!-- p.120 -->
Exceptions [E01]:                 [P01] The Manager enters a non-numeric CM.
In step [P10] of the Basic   [P02] The System displays the Message "Invalid CM Value"
Flow, the Manager enters an                               [P03] The cursor remains in the field.
invalid CM.

Exceptions [E02]:                  [P01] The Manager enters a non-numeric Over Hang.
In step [P12] of the Basic   [P02] The System displays the Message "Invalid Over Hang Value"
Flow, the Manager enters an   [P03] The cursor remains in the field.
invalid Over Hang.

Exceptions [E03]:                 [P01] The Manager enters a non-numeric Nominal life.
In step [P17] of the Basic   [P02] The System displays the Message "Invalid Nominal life Value"
Flow, the Manager enters an   [P03] The cursor remains in the field.
invalid Nominal life.

Exceptions [E04]:                 [P01] The Manager enters a non-numeric SL.
In step [P18] of the Basic     [P02] The System displays the Message "Invalid SL Value"
Flow, the Manager enters an                               [P03] The cursor remains in the field.
invalid SL.

Exceptions [E05]:                 [P01] The Manager enters a non-numeric AC.
In step [P19] of the Basic     [P02] The System displays the Message "Invalid AC Value"
Flow, the Manager enters an                               [P03] The cursor remains in the field.
invalid AC.

Business Rules [RN01]:         Aributes to be             Required?       Limit    Note
                               displayed
In step [P01] of the Basic   Machine Code                Yes                    Machine List T Abbreviation
Flow, CNC Tool Update                                                                                   List                           T Abbreviation               Yes
                                                                                     •   T
                             T-Code                       Yes                    Numeric Field
                           Embraer Code            No           9        Embraer Code List
                    PN                   No                         Display Only
                                Tool Description          No                         Display Only
                               Stock Quantity               Yes                        Display Only
                     FCN                         Yes                   FCN List
                            Dimensions (D1, L1, Radius and                        (Dimension List)
                               Angle)                                                    Display Only
                   CM – Length of               Yes
                            Assembly
                            Diameter (UnderSize)         Yes                      UnderSize List A

                                                                      A/B
                                                                          A/F
                                                                           C/F
                         Over Hang                  Yes
                      PTN – Program Number     Yes                  Same as the T-Code Same
                                                                                      as  the  T-Code  0=metric                       FTN – Function Number     Yes                                                                                  1=Inch
                          Measure (Inch/Metric)

<!-- p.121 -->
Life Control Type                                  0=Time (minutes) 1=Distance
                                                                                                  (Special) 2=Count;                              (Tool Life Type)

                                                                          3=Time 1 sec. (Special)
                                Tool Life Value
                          (Nominal life)
                           SL (Spindle Load Value -
                                Traction Limit
                                Value)
                     AC (Adaptative Control
                             Value)
                                Tool Size                                     1=Small (up to 100mm);
                                  (Tool Size)                                    2=Medium (150mm); 3=Large
                                                                                   (up to 200mm); 4=Extra Large
                                                                                   (up to 300mm)

                                Tool Symbol (Indicates the                     0=No symbol
                           Symbol or Kind Code                                    1=Drill
                                of the Tool)                                          2=Ball End Mill
                                  (Tool Size)                                   3=End Mill
                                                                        4=Boring Bar
                                                                         5=Spring Tool
                                                                         6=Spring Tool
                                                                  7=Tap
                                                            8=Ream
                                                                      9=Face Mill
                                Tool Type                                               F=First Use Tool
                          Code (Tool Type)                                C=Operator Call Tool
                                                                   A=Alarm Tool
                                                            N=Not Available Tool
                                                                    T=TL Alarm Valid
                                                                   D=CCD Camera Tool Drawing
                                                                                                          File Name                            Drawing File

                             User                                               User login
                             Creation Date                                       Record Creation Date Record
                                                                           Update Date                           Update Date

Business Rules [RN01]:         Aributes to be            Note
                               displayed
In step [P01] of the Basic     Machine Code             Machine List
Flow, CNC Tool Search                           T Abbreviation              T Abbreviation List
                                                             •   T
                             T-Code                  Automatically generated by the system
                                                     Embraer Code List                           Embraer Code
                    PN                    PN List
                                Tool Description               Text Field
                     FCN                    FCN List

<!-- p.122 -->
CM – Length of             Numeric Field
                            Assembly
                            Diameter (UnderSize)         UnderSize List
                                        A
                                                A/B
                                                   A/F
                                                    C/F
                         Over Hang
                      PTN – Program Number    Same as the T-Code
                       FTN – Function Number    Same as the T-Code
                          Measure (Inch/Metric)       0=metric
                                                         1=Inch
                                      Life Control Type            0=Time (minutes)
                              (Tool Life Type)             1=Distance (Special)
                                                  2=Count;
                                                    3=Time 1 sec. (Special)
                                Tool Life Value
                          (Nominal life)
                           SL (Spindle Load Value -
                                Traction Limit
                                Value)
                     AC (Adaptative Control
                             Value)
                                Tool Size                1=Small (up to 100mm); 2=Medium (150mm);
                                  (Tool Size)                   3=Large (up to 200mm); 4=Extra Large (up to 300mm)

                                Tool Symbol (Indicates the   0=No symbol
                           Symbol or Kind Code          1=Drill
                                of the Tool)                 2=Ball End Mill
                                  (Tool Size)               3=End Mill
                                                  4=Boring Bar
                                                   5=Spring Tool
                                                   6=Spring Tool
                                              7=Tap
                                          8=Ream
                                                 9=Face Mill
                                Tool Type                    F=First Use Tool
                          Code (Tool Type)           C=Operator Call Tool A=Alarm Tool
                                          N=Not Available Tool
                                               T=TL Alarm Valid
                                       D=CCD Camera Tool
                             User                       User login
                             Creation Date               Record Creation Date
                           Update Date                Record Update Date
Business Rules [RN02]:         Aributes to be            Note
                               displayed
In  step  [P08]  of the  Basic  Dimension Type             Dimension values
Flow, the System displays the                                                     D1, D2, D3, L1, L2, L3list of Dimensions
                                                          Radius and Angle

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
```
