# CDU-D13 — Montar Ferramentas Preset e Balluf
**EN:** Assemble Tools (Preset and Balluf)  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 74–80 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.74](img/p074-ef881dca30.png)  
*p.74*
![p.75](img/p060-ffa94f74d7.png)  
*p.75*
![p.78](img/p078-180e45c32d.png)  
*p.78*
![p.79](img/p079-03559a024c.png)  
*p.79*
![p.79](img/p079-aa7aee9b51.png)  
*p.79*
![p.80](img/p080-c02a158cfc.png)  
*p.80*
![p.80](img/p080-b56e630583.png)  
*p.80*

## Português (original)

```text
<!-- p.74 -->
Figure 24: Relatório de Rastreamento da Utilização de Ferramenta

   •  CDU-D13 – Montar Ferramentas Preset e Balluf

Nome do CDU:D13   Montar Ferramentas Preset e Balluf
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Montar a
                         Ferramenta CNC.
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                                   Existir Solicitação de Ferramenta
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Montagem de Ferramentas.
Montar Ferramenta         [P02] O Sistema exibe Número da Solicitação
                            [P03] O Sistema exibe o Status da Solicitação
                            [P04] O Sistema exibe a Prioridade da Solicitação
                            [P05] O Sistema exibe a Data e Hora da Necessidade da Solicitação
                            [P06] O Sistema exibe Número da Confirmação da Solicitação
                            [P07] O Sistema exibe Número da OP Solicitação
                            [P08] O Sistema exibe O PN da Peça da Solicitação
                            [P09] O Sistema exibe a Operação da Solicitação
                            [P10] O Sistema exibe a Revisão da Solicitação
                            [P11] O Sistema exibe o Centro de Trabalho da Solicitação
                            [P12] O Sistema exibe a Máquina da Solicitação
                            [P13] O Sistema exibe a Lista de Ferramentas.
                            [P14] O Operador escolha a ferramenta a ser montada.

<!-- p.75 -->
[P15] O sistema informa a Tolerância do Comprimento Lim. Superior (Obs. Verificar
                      na tela de cadastro de Código T, validar a tolerância do UnderSize)
                            [P16] O sistema informa a Tolerância do Comprimento Lim. Inferior
                            [P17] O sistema informa a Tolerância do Diâmetro Lim. Superior
                            [P18] O sistema informa a Tolerância do Diâmetro Lim. Inferior
                            [P19] O Sistema informa observação da Ferramenta na Solicitação
                            [P20] O Operador faz a leitura do Código de Barras do TOOL HOLDER (Trazer
                      Somente o Tool Holder que está com status “D-Devolvido”
                            [P21] O Sistema exibe o Código de Barras (Obs. Para Balluf não existe código de
                               Barras).
                            [P22] O Operador aciona o botão de Eixo X (Diâmetro) da Máquina Preset.
                      (Máquina Externa)
                            [P23] O Sistema da Máquina Preset envia o Diâmetro para o campo P. DIAM da tela
                       de Montagem
                            [P25] O Sistema da Máquina Preset envia o Código do Sistema para o campo SIST da
                               tela de Montagem
                            [P26] O Operador aciona o botão de Eixo Z (Comprimento) da Máquina Preset.
                      (Máquina Externa)
                            [P27] O Sistema da Máquina Preset envia o Comprimento para o campo P. COMP da
                               tela de Montagem
                            [P28] O Sistema Valida os dados [E02], [E03].
                            [P29] O Sistema altera o status da Ferramenta e da Solicitação para “M-Montado”
                             Obs.: Ao término da Montagem das Ferramentas o Sistema altera o Status da
                             Solicitação Para “A-Atendido”
                            [P29] O Sistema Imprime a Etiqueta.

                            [P30] O Caso de uso se encerra
Fluxo Alternativo[A01]:    [P01] O Gestor entra com a Opção de “Itens Liberados”
No passo [P01] do Fluxo    [P02] O Sistema pesquisa as ferramentas com o Status de “L-Liberado”
básico, O Gestor aciona a   [P03] O Sistema exibe as ferramentas liberadas.
Pesquisa “Itens             [P04] O Caso de uso se encerra
Liberados”
Fluxo Alternativo[A02]:    [P01] O Gestor entra com a Opção de “Itens Montados”
No passo [P01] do Fluxo    [P02] O Sistema pesquisa as ferramentas com o Status de “M-Montado”
básico, O Gestor aciona a   [P03] O Sistema exibe as ferramentas liberadas.
Pesquisa “Itens             [P04] O Caso de uso se encerra
Montados”
Fluxo Alternativo[A03]:    [P01] O Gestor entra com a Opção de “Itens Devolvidos”
No passo [P01] do Fluxo    [P02] O Sistema pesquisa as ferramentas com o Status de “D-Devolvido”
básico, O Gestor aciona a   [P03] O Sistema exibe as ferramentas liberadas.
Pesquisa “Itens             [P04] O Caso de uso se encerra
Devolvidos”
Fluxo Alternativo[A04]:    [P01] O Gestor seleciona a ferramenta na lista
                            [P02] O Gestor aciona o botão “Reimprimir” etiqueta
                            [P03] O Sistema envia para Impressora

<!-- p.76 -->
No passo [P01] do Fluxo    [P04] O Caso de uso se encerra
básico, O Gestor aciona o
Botão “Reimprimir”
Fluxo Alternativo[A05]:    [P01] O Operador aciona o Botão “Definir Manual”
No passo [P01] do Fluxo    [P02] O Sistema exibe uma lista com os Potes Vagos.
básico, O Gestor aciona o   [P03] O Operador escolhe o Pote que a ferramenta irá ser montada.
Botão “Etiqueta             [P04] O sistema preenche o pote escolhido no campo de texto
Eletrônica”                  [P05] O Operador aciona o botão “Preset” (Comunicação com a máquina)
Fluxo Alternativo[A05]:    [P01] O Sistema abre o arquivo de desenho de FCN
No passo [P01] do Fluxo    [P02] O Caso de uso se encerra.
básico, O Gestor clica na
campo FCN da Lista de
Ferramentas
Fluxo Alternativo[A05]:    [P01] O Operador seleciona a ferramenta a ser devolvida
No passo [P01] do Fluxo    [P02 O Operador seleciona o botão “Devolver” na Ferramenta.
básico, O Gestor aciona o   [P03] O Sistema altera o Status da Ferramenta de “Entregue” para “D-Devolvido”
Botão Devolver na lista      [P02] O Caso de uso se encerra.
de Ferramentas
Exceções [E01]:            [P01] O Gestor entra com Código de Barra não numérico ou inexistente.
No Passo [P20] do Fluxo    [P02] O Sistema exibe a Mensagem “TOOL HOLDER Inválido Montado na Solicitação:
Básico, O Operador entra   XXXX Status X”
com Código de Barra       [P03] O cursor continua no campo.
Inválido
Exceções [E02]:            [P01] O Gestor entra com Código de Barra.
No Passo [P20] do Fluxo    [P01] O Sistema identifica que não há comunicação serial com o Preset
Básico, O Operador entra   [P02] O Sistema exibe a Mensagem “Não foi possível iniciar a comunicação serial,
com Código de Barra       deseja continuar tentando? ”
(Erro na Comunicação       [P03] O cursor continua no campo.
Serial)
Exceções [E03]:            [P01] O Gestor entra com Código de Barra.
No Passo [P22] do Fluxo    [P02] O Sistema identifica que o CT – Centro de Trabalho não corresponde ao Sistema
Básico, O Operador       da Maquina
aciona o botão de Eixo X    [P03] O Sistema exibe a Mensagem “O CT XXXX não corresponde ao sistema da
(Diâmetro) da Máquina    Máquina XXX. ”
Preset. (Máquina          [P04] O cursor continua no campo.
Externa)
Exceções [E04]:            [P01] O Sistema identifica que o Diâmetro está fora da Tolerância Superior e Inferior
No Passo [P22] do Fluxo   da Ferramenta
Básico, O Operador         [P02] O Sistema exibe a mensagem “D.M Real acima do Permitido Confirma a
aciona o botão de Eixo X   Impressão da Etiqueta? ”
(Diâmetro) da Máquina     [P03] O cursor continua no campo.
Preset. (Máquina
Externa)
Exceções [E05]:            [P01] O Sistema identifica que o Comprimento está fora da Tolerância Superior e
No Passo [P26] do Fluxo     Inferior da Ferramenta
Básico, O Operador         [P02] O Sistema exibe a mensagem “C.M Real acima do Permitido Confirma a
aciona o botão de Eixo Z   Impressão da Etiqueta? ”
(Comprimento) da           [P03] O cursor continua no campo.

<!-- p.77 -->
Máquina Preset.
(Máquina Externa)
Regras de Negócio        Atributos a serem         Observação
[RN01]:                  exibidos
No [P01] do Fluxo Básico,  Número da Solicitação      Somente Informativo
O Sistema exibe a tela de   Tipo da Solicitação         Somente Informativo
Montagem de              Status da Solicitação        Somente Informativo
Ferramentas com os                            Prioridade da Solicitação    Somente Informativo
dados da Solicitação                         Data e Hora da            Somente Informativo
                         Necessidade
                     Número da Confirmação    Somente Informativo
                     Número da OP            Somente Informativo
                   PN da Peça               Somente Informativo
                          Revisão                  Somente Informativo
                        Operação                Somente Informativo
                         Centro de Trabalho CT      Somente Informativo
                       Maquina                 Somente Informativo
                         Sequencia                Somente Informativo
                        Código T da Ferramenta     Somente Informativo
                        Código Embraer da         Somente Informativo
                         Ferramenta
                   PN da Ferramenta          Somente Informativo
                         UnderSize                Somente Informativo
                      C.M                     Somente Informativo
                     D.M                     Somente Informativo
                    FCN                     Somente Informativo
                       P.DIAM                  Somente Informativo
                     P.COMP                 Somente Informativo
                        Código de Barra (TOOL      Somente Informativo
                      HOLDER)
                            Status da Ferramenta       Somente Informativo
                           Descrição da Ferramenta    Somente Informativo
                        Observação             Campo Texto
                    TOOL HOLDER           Campo Numérico (Código de Barra)
                       P.DIAM                Campo Diâmetro (Valor do Preset ou Balluf)
                     P.COMP               Campo Comprimento (Valor do Preset ou Balluf)
                            Limite Superior            Somente Informativo
                       Comprimento
                            Limite Inferior             Somente Informativo
                       Comprimento
                            Limite Superior Diâmetro    Somente Informativo
                            Limite Inferior Diâmetro     Somente Informativo
Observação            Limitação de Magazines:

                     Os magazines das máquinas possuem limitações relativas ao tamanho das
                          ferramentas que são colocadas neles. Estas limitações ocorrem pela possibilidade de
                              interferência principalmente nos pontos onde é feita a curva no magazine. Assim, a

<!-- p.78 -->
abstração feita no GFF para simular o magazine implementa uma série de fórmulas
          para garantir a segurança da operação nas máquinas, evitando que esta seja
           danificada. Além destas fórmulas, foram ainda definidas pela Embraer algumas outras
           regras, as quais seguem:

         Magazines de 120 POT’s:

               •    Fileira de dentro: somente ferramentas pequenas
               •    Fileira do centro: ferramentas pequenas e médias
               •    Fileira de fora: todas as ferramentas

         Magazines de 60 POT’s:

         Somente ferramentas pequenas

           Definição:

               •   Ferramentas pequenas: até 100mm de diâmetro
               •   Ferramentas médias: de 100mm até 150mm de diâmetro
               •   Ferramentas grandes: de 150mm até 200mm de diâmetro
               •   Ferramentas extra-grandes: de 200mm até 300mm de diâmetro

Figure 25: Montagem de Ferramentas na Usinagem conforme o sistema atual

<!-- p.79 -->
Figure 26: Etiqueta eletrônica Balluf - Manutenção no sistema atual

          Figure 27: Etiqueta Eletrônica Balluf - Conteúdo

<!-- p.80 -->
Figure 28: Magazine Virtual das máquinas em sistema atual

          Figure 29: Batimento – Consulta realizada para validar diâmetro: Montagem da Ferramenta

   •  CDU-D14 - Consultar Lista de Ferramentas x PN Fabricado
Nome do CDU:D14    Consulta Lista de Ferramentas x PN Fabricado
```

## English (translation)

```text
<!-- p.74 -->
Figure 24: Tool Usage Tracking Report

  •  CDU-D13 – Assemble Tools (Preset and Balluf)
Use Case (CDU) Name: D13 Assemble Tools (Preset and Balluf)

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Assemble a CNC
                                 Tool.

Preconditions:             The Manager must log in to the system.
                            Access Permission
                      A Tool Request exists
Postconditions:
Basic Flow:                         [P01] The System displays the Tool Assembly screen.
Assemble Tool                [P02] The System displays the Request Number
                             [P03] The System displays the Request Status
                                 [P04] The System displays the Request Priority
                             [P05] The System displays the Request Need Date and Time [P06] The System
                                displays the Request Confirmation Number

                               [P07] The System displays the Request OP Number
                                  [P08] The System displays the Request Part PN
                               [P09] The System displays the Request Operation
                             [P10] The System displays the Request Revision
                                   [P11] The System displays the Request Work Center
                                [P12] The System displays the Request Machine
                             [P13] The System displays the Tool List.
                                [P14] The Operator chooses the tool to be assembled.

<!-- p.75 -->
[P15] The system displays the Length Tolerance Upper Lim. (Note: Check on the T-Code
                                registration screen; validate the UnderSize tolerance)

                             [P16] The system displays the Length Tolerance Lower Lim.
                             [P17] The system displays the Diameter Tolerance Upper Lim.
                             [P18] The system displays the Diameter Tolerance Lower Lim.
                             [P19] The System displays the Tool note from the Request
                             [P20] The Operator scans the TOOL HOLDER Barcode (Retrieve only Tool Holders with status
                            "D-Returned")

                             [P21] The System displays the Barcode (Note: Balluf has no Barcode).

                             [P22] The Operator presses the X Axis (Diameter) buon on the Preset Machine. (External
                          Machine)

                             [P23] The Preset Machine System sends the Diameter to the P. DIAM field on the Assembly
                            screen

                             [P25] The Preset Machine System sends the System Code to the SIST field on the Assembly
                            screen

                             [P26] The Operator presses the Z Axis (Length) buon on the Preset Machine. (External
                          Machine)

                             [P27] The Preset Machine System sends the Length to the P. COMP field on the Assembly
                            screen

                             [P28] The System Validates the data [E02], [E03].
                             [P29] The System changes the Tool and Request status to "M-Assembled" Note: When Tool
                          Assembly is complete, the System changes the Request Status to "A-Fulfilled"

                             [P29] The System Prints the Label.

                             [P30] The Use case ends
Alternative Flow [A01]:         [P01] The Manager enters the "Released Items" Option
In step [P01] of the Basic  [P02] The System searches for tools with Status "L-Released"
Flow, the Manager runs the                                 [P03] The System displays the released tools.
"Released Items" Search
                             [P04] The Use case ends

Alternative Flow [A02]:         [P01] The Manager enters the "Assembled Items" Option
In step [P01] of the Basic  [P02] The System searches for tools with Status "M-Assembled"
Flow, the Manager runs the                                 [P03] The System displays the released tools.
"Assembled Items" Search
                             [P04] The Use case ends

Alternative Flow [A03]:          [P01] The Manager enters the "Returned Items" Option
In step [P01] of the Basic  [P02] The System searches for tools with Status "D-Returned"
Flow, the Manager runs the                                 [P03] The System displays the released tools.
"Returned Items" Search
                             [P04] The Use case ends

Alternative Flow [A04]:       [P01] The Manager selects the tool in the list
                                [P02] The Manager clicks the "Reprint" label buon
                             [P03] The System sends to the Printer

<!-- p.76 -->
In step [P01] of the Basic   [P04] The Use case ends
Flow,  the Manager  clicks
the    "Reprint"   Buon
Alternative Flow [A05]:
                               [P01] The Operator clicks the "Set Manually" Buon
In step [P01] of the Basic       [P02] The System displays a list of Empty Pockets.
Flow,  the Manager  clicks                             [P03] The Operator chooses the Pocket where the tool will be assembled.
the "Electronic Tag" Buon
                             [P04] The system fills in the chosen pocket in the text field
                             [P05] The Operator clicks the "Preset" buon (Communication with the machine)
Alternative Flow [A05]:             [P01] The System opens the FCN drawing file
In step [P01] of the Basic   [P02] The Use case ends.
Flow,  the Manager  clicks
the FCN field in the Tool List

Alternative Flow [A05]:             [P01] The Operator selects the tool to be returned
In step [P01] of the Basic   [P02 The Operator selects the "Return" buon on the Tool.
Flow,  the Manager  clicks                             [P03] The System changes the Tool Status from "Delivered" to "D-Returned" [P02] The Use
the Return Buon  in the                            case ends.
Tool list Exceptions [E01]:

                             [P01] The Manager enters a non-numeric or non-existent Barcode.
In Step [P20] of the Basic   [P02] The System displays the Message "Invalid TOOL HOLDER Assembled in Request:
Flow, the Operator enters                        XXXX Status X"
an Invalid Barcode
                             [P03] The cursor remains in the field.

Exceptions [E02]:             [P01] The Manager enters the Barcode.
In Step [P20] of the Basic   [P01] The System identifies that there is no serial communication with the Preset
Flow, the Operator enters                             [P02] The System displays the Message "Unable to start serial communication, do you want to
the    Barcode      (Serial                          keep trying?"
Communication Error)
                             [P03] The cursor remains in the field.

Exceptions [E03]:             [P01] The Manager enters the Barcode.
In Step [P22] of the Basic   [P02] The System identifies that the WC – Work Center does not match the Machine System
Flow, the Operator presses
the  X   Axis   (Diameter)
                             [P03] The System displays the Message "WC XXXX does not match the system of Machinebuon  on   the   Preset
                             XXX."Machine.         (External
Machine)                    [P04] The cursor remains in the field.

Exceptions [E04]:             [P01] The System identifies that the Diameter is outside the Tool's Upper and Lower Tolerance
In Step [P22] of the Basic
Flow, the Operator presses                             [P02] The System displays the message "Actual D.M above Allowed. Confirm Label Printing?"
the  X   Axis   (Diameter)
buon  on   the   Preset
Machine.         (External   [P03] The cursor remains in the field.
Machine)

Exceptions [E05]:             [P01] The System identifies that the Length is outside the Tool's Upper and Lower Tolerance
In Step [P26] of the Basic
Flow, the Operator presses                             [P02] The System displays the message "Actual C.M above Allowed. Confirm Label Printing?"
the Z Axis (Length) buon
on the
                             [P03] The cursor remains in the field.

<!-- p.77 -->
Preset Machine. (External
Machine)  Business  Rules
[RN01]:
                           Aributes to be              Note
                             displayed
In [P01] of the Basic Flow,   Request Number                Display Only
the  System  displays  the                           Request Type                   Display Only
Tool Assembly screen with
the Request data            Request Status                  Display Only
                           Request Priority                 Display Only
                          Date and Time of               Display Only
                         Time
                        Confirmation Number           Display Only
                     OP Number                     Display Only
                              Part PN                         Display Only
                              Revision                        Display Only
                         Operation                      Display Only
                       Work Center WC                Display Only
                         Machine                        Display Only
                          Sequence                       Display Only
                              Tool T-Code                     Display Only
                         Embraer Code of the            Display Only
                              Tool
                              Tool PN                         Display Only
                         UnderSize                      Display Only
                      C.M                            Display Only
                     D.M                            Display Only
                    FCN                            Display Only
                       P.DIAM                         Display Only
                     P.COMP                        Display Only
                           Barcode (TOOL                  Display Only
                      HOLDER)
                              Tool Status                      Display Only
                              Tool Description                Display Only
                         Note                            Text Field
                    TOOL HOLDER              Numeric Field (Barcode)
                       P.DIAM                      Diameter Field (Preset or Balluf Value)
                     P.COMP                      Length Field (Preset or Balluf Value)
                         Upper Limit                     Display Only
                           Length
                         Lower Limit                     Display Only
                           Length
                         Upper Limit Diameter           Display Only
                         Lower Limit Diameter           Display Only
Note                 Magazine Limitations:

                         Machine magazines have limitations on the size of the tools placed in them. These
                                 limitations arise from the possibility of interference, mainly at the points where the
                          magazine curves. Therefore, the

<!-- p.78 -->
abstraction built into GFF to simulate the magazine implements a series of formulas to
ensure safe machine operation and prevent damage. In addition to these formulas, Embraer
has defined some further rules, as follows:

120-POT Magazines:

    •    Inner row: small tools only
    •    Center row: small and medium tools
    •            Outer row: all tools

60-POT Magazines:

Small tools only

Definition:

    •    Small tools: up to 100mm in diameter
    •   Medium tools: from 100mm to 150mm in diameter
    •    Large tools: from 150mm to 200mm in diameter
    •    Extra-large tools: from 200mm to 300mm in diameter

Figure 25: Tool Assembly in Machining in the current system

<!-- p.79 -->
Figure 26: Balluf Electronic Tag - Maintenance in the current system

            Figure 27: Balluf Electronic Tag - Contents

<!-- p.80 -->
Figure 28: Virtual Machine Magazine in the current system

                       Figure 29: Runout – Query performed to validate diameter: Tool Assembly

  •  CDU-D14 - View Tool List x Manufactured PN
Use Case (CDU) Name: D14       View Tool List x Manufactured PN
```
