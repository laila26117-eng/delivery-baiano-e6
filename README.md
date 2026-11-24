# delivery-baiano-e6
projeto api de delivery para a aula de back end
## Regras da Dona Ju
- Pedido mínimo de R$ 30,00 nos itens, sem contar a taxa de entrega.
- Cupom PRIMEIRA10: 10% de desconto nos itens, só na primeira compra.
- Entrega só nos bairros atendidos, cada um com a sua taxa.
- Pedidos das 11h às 22h.
- Pagamento em dinheiro ou Pix, na entrega.

## Como rodar

Na pasta do repositório:
npm install
npm start # monta dois pedidos com as classes
npm run dev # o mesmo, rodando de novo cada vez que salvar
npm test # confere as regras e o cardápio
node src/pedido-agora.js # um pedido com a hora de agora
## Bibliotecas
| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| dayjs | ^1.11.23 | data e hora do pedido em português | MIT |
## npm audit
Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Segurança das dependências

Foi executado o comando `npm audit` para verificar as dependências do projeto.

Resultado: 0 vulnerabilidades encontradas.