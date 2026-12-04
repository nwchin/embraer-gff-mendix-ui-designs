# CDU-L03 — Cadastrar Local do Estoque
**EN:** Register Stock Location  
**Módulo / Module:** Logística / Logistics  
**RFP pages:** 130–130 (RFP GFF Rev B.1, v1.0 01/04/2025)

> Raw extraction from the PDF for quick reference while building prototype screens. Page ranges overlap where two use cases share a page, so the start/end of this text can include the neighbouring use case. The RFP says use cases illustrate intent, not literal specs. Always check the PDF for tables that wrap across pages.

## Figuras / Figures (current GFF screens)
![p.130](img/p127-dd362e4179.png)  
*p.130*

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
```
