# delivery-baiano-e6

Projeto de API de delivery para a aula de Back End.

## Regras da Dona Ju

- Pedido mínimo de R$ 30,00 nos itens, sem contar a taxa de entrega.
- Cupom PRIMEIRA10: 10% de desconto nos itens, só na primeira compra.
- Entrega somente nos bairros atendidos, cada um com sua taxa.
- Pedidos das 11h às 22h.
- Pagamento em dinheiro ou Pix, na entrega.

## Como rodar

Na pasta do repositório:

```bash
npm install
npm start
npm run dev
npm test
node src/pedido-agora.js
```

## Salvar e listar pedidos

Para salvar um pedido no arquivo JSON:

```bash
node src/salvar-pedido.js
```

Para listar os pedidos gravados:

```bash
node src/listar-pedidos.js
```

Os pedidos são armazenados em `data/pedidos.json`. A pasta `data/` está no `.gitignore`, portanto os dados locais não são enviados ao Git.

O repositório disponibiliza as funções assíncronas `salvar()`, `listar()` e `buscarPorId()`.

## Bibliotecas

| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| dayjs | ^1.11.23 | Data e hora do pedido em português | MIT |

## npm audit
Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Segurança das dependências

Foi executado o comando `npm audit` para verificar as dependências do projeto.

Resultado: 0 vulnerabilidades encontradas.

Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Testes manuais (Aula 14)

| # | O que fiz | Resultado esperado | Deu certo? |
|---|---|---|---|
| 1 | Apaguei a pasta data e rodei `node src/listar-pedidos.js` | 0 pedido(s) no arquivo | Sim |
| 2 | Rodei `node src/salvar-pedido.js` | Pedido 1 gravado | Sim |
| 3 | Rodei `node src/salvar-pedido.js` novamente | Pedido 2 gravado | Sim |
| 4 | Fechei o terminal, abri outro e rodei `node src/listar-pedidos.js` | Os pedidos 1 e 2 continuaram gravados | Sim |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | Sim |

Todos os testes manuais foram realizados com sucesso.


## Pedidos em arquivo
Os pedidos ficam em data/pedidos.json (fora do Git: cada máquina tem os seus).
node src/salvar-pedido.js # grava um pedido novo, com o próximo número
node src/listar-pedidos.js # mostra os pedidos gravados
## Testes manuais (Aula 14)
| # | O que fiz | Esperado | Deu certo? |
|---|---|---|---|
| 1 | Apaguei a pasta data e rodei node src/listar-pedidos.js | 0 pedido(s) no arquivo | |
| 2 | node src/salvar-pedido.js | Pedido 1 gravado: 3 pratos, R$ 46,00 | |
| 3 | node src/salvar-pedido.js de novo | Pedido 2 gravado | |
| 4 | Fechei o terminal, abri outro e rodei node src/listar-pedidos.js | 2 pedido(s) no
arquivo, #1 e #2 | |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | |
