# CDU-L14 — Imprimir Etiqueta de Kit Ferramenta
**EN:** Print Tool Kit Label  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 150–150 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Português (original)

```text
<!-- p.150 -->
•  CDU-L14 – Imprimir Etiqueta de Kit Ferramenta
Nome do CDU: L14     Imprimir Etiqueta do Kit Ferramenta
CDU Geral
Ator:                     Operador
Resumo:                  Este Caso de Uso descreve os passos necessários para um Operador Imprimir a
                             Etiqueta do Kit Ferramenta.
Pré-Condições:           Operador deve efetuar o login no sistema.
                         Permissão de Acesso
                          Ferramentas Cadastrado
                                  Kit Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Impressão de Etiqueta
Imprimir Etiqueta Kit         [P02] O Sistema informa a Tenda do Operador.
Ferramenta                  [P03] O Operador entra Código do Kit.
                             [P04] O Sistema informa uma lista de ferramentas do Kit.
                             [P05] O Operador seleciona uma ou mais ferramentas para impressão.
                         Para Ferramenta com Ativo imprimir uma vez
                         Para Ferramenta Sem Ativo imprimir pela quantidade de ferramenta
                             [P06] O Operador aciona o botão “Imprimir Etiqueta”.

                             [P07] O Sistema envia os dados para impressão.
                             [P08] O Caso de uso se encerra
Regras de Negócio         Atributos a serem        Obrigatório?  Limite  Observação
[RN01]:                   exibidos
No Fluxo Básico [P01]      Tenda                 Sim                       Lista de Tenda
Imprimir Etiqueta do Kit de   Código do Kit           Sim               Campo texto
Ferramenta                 Descrição do Kit         Não                 Somente Informativo
                                                                         Lista
                         Código Embraer da      Não                 Somente Informativo
                          Ferramenta
                   PN da Ferramenta       Não                 Somente Informativo
                           Descrição da Ferramenta  Não                 Somente Informativo

   •  CDU-L15 – Imprimir Etiqueta de Kit Furação
Nome do CDU: L15     Imprimir Etiqueta do Kit Furação
CDU Geral
Ator:                     Operador
Resumo:                  Este Caso de Uso descreve os passos necessários para um Operador Imprimir a
                             Etiqueta do Kit Furação.
Pré-Condições:           Operador deve efetuar o login no sistema.
                         Permissão de Acesso
                          Ferramentas Cadastrado
                                  Kit Cadastrado
Pós-Condições:
Fluxo Básico:               [P01] O Sistema exibe a tela de Impressão de Etiqueta
                             [P02] O Sistema informa a Tenda do Operador.
```

## English (translation)

```text
<!-- p.150 -->
•   CDU-L14 – Print Tool Kit Label
Use Case (CDU) Name: L14 Print Tool Kit Label
General CDU
Actor:                     Operator
Summary:                  This Use Case describes the steps required for an Operator to Print the Tool Kit
                              Label.
Preconditions:             Operator must log in to the system.
                         Access Permission
                            Registered Tools
                            Registered Kit
Postconditions:
Basic Flow:                  [P01] The System displays the Label Printing screen
Print Kit Label                 [P02] The System displays the Operator's Tool Crib.
Tool                         [P03] The Operator enters the Kit Code.
                             [P04] The System displays a list of the Kit's tools.
                             [P05] The Operator selects one or more tools for printing.
                                For Tools with an Asset, print once
                           For Tools without an Asset, print by tool quantity
                               [P06] The Operator clicks the "Print Label" button.

                               [P07] The System sends the data for printing.
                             [P08] The Use case ends
Business Rules             Attributes to be         Required?     Limit   Note
[RN01]:                   displayed
In Basic Flow [P01]           Tool Crib                Yes                     Tool Crib List
Print Label for Kit of            Kit Code                Yes                     Text field
Tool                              Kit Description          No                      Display Only
                                                                                List
                         Embraer Code of the     No                      Display Only
                             Tool
                             Tool PN              No                      Display Only
                             Tool Description         No                      Display Only

   •   CDU-L15 – Print Drilling Kit Label
Use Case (CDU) Name: L15 Print Drilling Kit Label
General CDU
Actor:                     Operator
Summary:                  This Use Case describes the steps required for an Operator to Print the Drilling
                                   Kit Label.
Preconditions:             Operator must log in to the system.
                         Access Permission
                            Registered Tools
                            Registered Kit
Postconditions:
Basic Flow:                  [P01] The System displays the Label Printing screen
                               [P02] The System displays the Operator's Tool Crib.
```
