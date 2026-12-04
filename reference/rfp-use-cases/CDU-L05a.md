# CDU-L05a — Cadastrar Ferramenta no Local
**EN:** Register Tool at Location  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 134–134 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.134](img/p134-4ab183fd90.png)  
*p.134*

## Português (original)

```text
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
