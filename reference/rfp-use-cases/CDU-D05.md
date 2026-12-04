# CDU-D05 — Reimprimir Etiqueta Porta-Ferramenta
**EN:** Reprint Tool Holder Label  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 59–61 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.59](img/p059-9724d6298b.png)  
*p.59*
![p.59](img/p059-dd0f59df14.png)  
*p.59*
![p.60](img/p060-ffa94f74d7.png)  
*p.60*
![p.61](img/p061-1f6de69c8a.png)  
*p.61*

## Português (original)

```text
<!-- p.59 -->
Figure 13: Manutenção de Cadastro em sistema atual

                               Figure 14: Inicialização de Etiquetaas Eletrônicas

   •  CDU-D05 – Reimprimir Etiqueta Porta-Ferramenta
Nome do CDU:D05    Reimprimir Etiqueta Porta-Ferramenta

<!-- p.60 -->
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Reimprimir Etiqueta
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                             Solicitação de Ferramenta em Aberto (A-Atendido/L-Liberado/M-Montado)
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Reimpressão de Etiqueta Porta-Ferramenta
Reimprimir                 [P02] O Sistema informa a Tenda do Operador
                            [P03] O Gestor entra o Código de Barra
                            [P04] O Sistema exibe as informações da Ferramenta
                            [P05] O Gestor aciona o Botão “Reimprimir”
                            [P06] O Sistema valida os dados[E01].
                            [P07] O Sistema envia para a impressora

                            [P08] O Caso de uso se encerra.
Fluxo Alternativo[A01]:    [P01] O Gestor entra com o código de barras
No Passo [P03] do Fluxo    [P02] O Sistema exibe as informações da ferramenta [RN02] com o Status “E-Entregue”
Básico, o Gestor entra     que estejam em solicitação com o Status “A-Atendido” ou “M-Montado”.
com o Código de Barras

Exceções [E01]:            [P01] O Gestor entra com Código de Barras Inválido
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código de Barra Inválido”.
Básico o Gestor entra       [P03] O cursor continua no campo.
com Código de Barra
Inválido.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                  Exibidos
No passo [P05] do Fluxo    Código de Barras           Sim          6      Número
básico, O Gestor aciona o
Botão “Reimprimir”
                       Máquina                 Sim                 Somente Informativo
                      CT                      Sim                 Somente Informativo
                        Código T da Ferramenta     Sim                 Somente Informativo
                   PN da Ferramenta          Sim                 Somente Informativo
                         UnderSize                Sim                 Somente Informativo
                       Comprimento (CM)         Sim                 Somente Informativo
                         Diâmetro Real (DREAL)      Sim                 Somente Informativo
                       Comprimento Real (CM)     Sim                 Somente Informativo

<!-- p.61 -->
Figure 15: Etiquetas de Identificação em sistema atual

   •  CDU-D06 – Entrada de Ferramenta no Estoque
Nome do CDU:D06    Entrada de Ferramenta Avulsa no Estoque
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor dar Entrada de
                         Ferramenta no Estoque
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                         Ferramenta Cadastrada
                            Local Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Entrada de Ferramenta no Estoque
Entrada de Ferramenta      [P02] O Sistema informa a Tenda do Operador
no Estoque                 [P03] O Gestor entra com o Código Embraer ou PN da Ferramenta
                            [P04] O Sistema informa a Descrição da Ferramenta
                            [P05] O Sistema exibe uma lista com os locais disponíveis para entrada da ferramenta
                            [P06] O Gestor entra com o Local da Ferramenta.
                            [P07] O Sistema exibe o Saldo atual, Quantidade mínima e Quantidade máxima do
                            Local
                            [P08] O Gestor entra com a Quantidade (Não Permitir número negativo).
                            [P09] O Gestor aciona o Botão “Salvar”.
                            [P10] O Sistema valida os dados
                            [P11] O Sistema atualiza o status na base de Locais de Estoque (CDU16)
                            [P12] O Caso de uso se encerra.
Fluxo Alternativo[A01]:    [P01] O Operador aciona o Botão “Salvar”
No Passo [P01] do Fluxo    [P02] O sistema incrementa o saldo pela quantidade na base de dados
básico, o Gestor aciona     [P03] O Sistema Limpa os campos.
```

## English (translation)

```text
<!-- p.59 -->
Figure 13: Registraࢡon Maintenance in Current System

                                        Figure 14: Electronic Tag Iniࢡalizaࢡon

  •  CDU-D05 – Reprint Tool Holder Label
Use Case (CDU) Name: D05 Reprint Tool Holder Label

<!-- p.60 -->
General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Reprint a Label. The Manager
                         must log in to the system.Preconditions:
                            Access Permission
                       Open Tool Request (A-Fulfilled/L-Released/M-Assembled)
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Holder Label Reprint screen
Reprint                      [P02] The System displays the Operator's Tool Crib
                             [P03] The Manager enters the Barcode
                                   [P04] The System displays the Tool information
                             [P05] The Manager clicks the "Reprint" Buon
                             [P06] The System validates the data[E01].
                             [P07] The System sends to the printer

                             [P08] The Use case ends.
Alternative Flow [A01]:       [P01] The Manager enters the barcode
In Step [P03] of the Basic   [P02] The System displays the information for the tool [RN02] with Status "E-Delivered" that
Flow, the Manager enters    is in a request with Status "A-Fulfilled" or "M-Assembled".
the Barcode

Exceptions [E01]:                  [P01] The Manager enters an Invalid Barcode
In Step [P01] of the Basic   [P02] The System displays the Message "Invalid Barcode".
Flow, the Manager enters                             [P03] The cursor remains in the field.
an Invalid Barcode.

Business Rules [RN01]:       Aributes to be               Required?       Limit    Note
                            Displayed
In step [P05] of the Basic   Barcode                       Yes           6       Number
Flow,  the Manager  clicks
the "Reprint" Buon

                         Machine                       Yes                        Display Only
                  WC                            Yes                        Display Only
                              Tool T-Code                    Yes                        Display Only
                              Tool PN                        Yes                        Display Only
                         UnderSize                     Yes                        Display Only
                           Length (CM)                   Yes                        Display Only
                             Actual Diameter (DREAL)        Yes                        Display Only
                             Actual Length (CM)             Yes                        Display Only

<!-- p.61 -->
Figure 15: Idenࢡficaࢡon Labels in Current System

  •  CDU-D06 – Tool Stock Entry
Use Case (CDU) Name: D06          Loose Tool Stock Entry

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to enter a Tool into Stock

Preconditions:             The Manager must log in to the system.
                            Access Permission
                             Registered Tool
                             Registered Location
Postconditions:
Basic Flow:                   [P01] The System displays the Tool Stock Entry screen
Tool Entry                    [P02] The System displays the Operator's Tool Crib
into Stock                    [P03] The Manager enters the Embraer Code or Tool PN
                                  [P04] The System displays the Tool Description
                             [P05] The System displays a list of locations available for the tool entry [P06] The Manager
                              enters the Tool Location.

                             [P07] The System displays the Location's Current Balance, Minimum Quantity and Maximum
                       Quantity

                             [P08] The Manager enters the Quantity (Negative numbers not allowed).
                             [P09] The Manager clicks the "Save" Buon.
                             [P10] The System validates the data
                             [P11] The System updates the status in the Stock Locations database (CDU16)
                             [P12] The Use case ends.
Alternative Flow [A01]:       [P01] The Operator clicks the "Save" Buon
In Step [P01] of the Basic      [P02] The system increments the balance by the quantity in the database
Flow, the Manager clicks      [P03] The System Clears the fields.
```
