# Depuração do bugs.js

Equipe: EN  
Data: 27/10/2026  
Quem digitou: Agnes
Quem registrou: Laila
Quem revisou o pull request: Ana Gabriela

## O pedido do bugs.js

2 acarajés de R$ 12,00, 1 cocada de R$ 6,00, bairro Barra (taxa de exemplo R$ 6,00), cupom PRIMEIRA10.

## Esperado x o que o programa mostrou

| Valor | Esperado (conta na mão) | O programa mostrou |
|---|---|---|
| Itens | | |
| Desconto | | |
| Taxa | | |
| Total | | |
| Aceito ou recusado | | |

## Hipóteses, testes e resultados

Uma linha por hipótese, na ordem em que a equipe testou. Hipótese descartada também entra.

| # | Observação | Hipótese | Teste | Resultado | Linha e correção |
|---|---|---|---|---|---|
| 1 | | | | confirmada | |
| 2 | | | | | |
| 3 | | | | | |

Como preencher, com um exemplo que **não** é do bugs.js:

| # | Observação | Hipótese | Teste | Resultado | Linha e correção |
|---|---|---|---|---|---|
| 1 | o total deu 2400500 | a taxa chegou como texto e foi colada no número | breakpoint na soma; Variáveis mostrou `"500"` com aspas | confirmada | linha 10: `"500"` virou `500` |

## Saída final, depois das correções

```
(cole aqui o que o node bugs.js mostrou no fim)
```

## O que a equipe aprendeu

(duas ou três frases)

<!--
Como escrever tabela em Markdown:
- a primeira linha tem os títulos das colunas, separados por |
- a segunda linha tem um --- para cada coluna
- cada linha seguinte é uma linha da tabela
- deixe uma linha em branco antes e depois da tabela
Este bloco é um comentário: não aparece no GitHub. Pode apagar.
-->