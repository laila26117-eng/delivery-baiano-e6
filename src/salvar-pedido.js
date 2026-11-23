// src/salvar-pedido.js
import Produto from "./models/Produto.js";
import Pedido from "./models/Pedido.js";
import { salvar } from "./repositories/pedidoArquivoRepository.js";

const reais = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
});

const acaraje = new Produto(1, "Acarajé", 1200, 30);
const abara = new Produto(6, "Abará", 1290, 25);

const pedido = new Pedido("Barra", 12);

pedido.adicionarItem(acaraje, 2);
pedido.adicionarItem(abara, 1);

const gravado = await salvar({ cliente: "Joana Santos", ...pedido.paraObjeto() });

console.log(
    `Pedido ${gravado.id} gravado: ${gravado.itens.length} pratos, ${reais.format(gravado.total / 100)}`
);