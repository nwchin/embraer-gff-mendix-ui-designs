# CDU-D03 — Gerar Etiqueta Local
**EN:** Generate Location Label  
**Módulo / Module:** Tenda / Tool Crib  
**RFP pages:** 55–56 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.56](img/p056-1122200cfb.png)  
*p.56*
![p.56](img/p056-4ef3f1c29b.png)  
*p.56*

## Português (original)

```text
<!-- p.55 -->
•  CDU-D03 – Gerar Etiqueta Local
Nome do CDU:D03    Gerar Etiqueta Local
CDU Geral
Ator:                     Gestor
Resumo:                   Este Caso de Uso descreve os passos necessários para um Gestor Gerar uma Etiqueta
                          para o Local(Estoque)
Pré-Condições:       O Gestor deve efetuar o login no sistema.
                         Permissão de Acesso
                            Local do Estoque Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Gerar Etiqueta
Gerar Etiqueta              [P02] O Sistema informa a Tenda do Operador
                            [P03] O Gestor entra o Código do Local
                            [P05] O Gestor aciona o Botão “Imprimir”.
                            [P06] O Sistema valida os dados[E01].
                            [P06] O Sistema envia para a impressora
                            [P07] O Caso de uso se encerra.
Exceções [E01]:            [P01] O Gestor entra com Código do Local
No Passo [P01] do Fluxo    [P02] O Sistema exibe a Mensagem “Código do Local Inválido” para etiquetas que
Básico o Gestor entra      não existe.
com Código do Local       [P03] O cursor continua no campo.
Inválido.
Regras de Negócio        Atributos a serem          Obrigatório?   Limite  Observação
[RN01]:                   incluídos
No passo [P05] do Fluxo    Código do Local           Sim                Número
básico, O Gestor aciona o                                                      Para Imprimir mais de um
Botão “Imprimir”                                                           código local inserir o
                                                                                 delimitador “;”

<!-- p.56 -->
Figure 11: Etiquetas para identificação de Local

                                Figure 12: Etiqueta para modelo de impressão

   •  CDU-D04 – Cadastrar Porta Ferramenta
Nome do CDU:D04    Cadastrar Porta Ferramenta
CDU Geral
Ator:                     Gestor
```

## English (translation)

```text
<!-- p.55 -->
•  CDU-D03 – Generate Locati on Label
Use Case (CDU) Name: D03 Generate Location Label

General CDU
Actor:                   Manager
Summary:                     This Use Case describes the steps required for a Manager to Generate a Label for the (Stock)
                            Location

Preconditions:             The Manager must log in to the system.
                            Access Permission
                              Registered Stock Location
Postconditions:
Basic Flow:                   [P01] The System displays the Generate Label screen
Generate Label               [P02] The System displays the Operator's Tool Crib
                              [P03] The Manager enters the Location Code
                              [P05] The Manager clicks the "Print" Buon.
                              [P06] The System validates the data[E01].
                              [P06] The System sends to the printer
                              [P07] The Use case ends.
Exceptions [E01]:             [P01] The Manager enters the Location Code
In Step [P01] of the Basic      [P02] The System displays the Message "Invalid Location Code" for labels that do not exist.
Basic Flow, the Manager enters
an Invalid Location            [P03] The cursor remains in the field.
Code.
Business Rules              Aributes to be               Required?       Limit    Note
[RN01]:                 added
In step [P05] of the Basic      Location Code                  Yes                  Number
Flow, the Manager clicks the                                                        To  print more  than one
"Print" Buon                                                                             location code, use the  ";"
                                                                                            delimiter

<!-- p.56 -->
Figure 11: Locaࢡon idenࢡficaࢡon labels

                                           Figure 12: Label print template

  •  CDU-D04 – Register Tool Holder
Use Case (CDU) Name: D04 Register Tool Holder

General CDU
Actor:                   Manager
```
