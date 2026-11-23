
// src/salvar-pedido.js - monta um pedido com as classes e grava no arquivo
// Rodar na pasta do repositório: node src/salvar-pedido.js

import Produto from "./models/Produto.js";
import Pedido from "./models/Pedido.js";
import { salvar } from "./repositories/pedidoArquivoRepository.js";

const reais = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

const acaraje = new Produto(1, "Acarajé", 1290, 30);
const moqueca = new Produto(2, "Moqueca de banana", 1590, 20);
const bobo = new Produto(3, "Bobó de camarão", 2090, 10);
const vatapa = new Produto(4, "Vatapá", 1090, 15);
const caruru = new Produto(5, "Caruru", 1890, 12);
const abara = new Produto(6, "Abará", 1290, 25);

const pedido = new Pedido("Barra", 12);

pedido.adicionarItem(acaraje, 2);
pedido.adicionarItem(moqueca, 1);
pedido.adicionarItem(bobo, 1);
pedido.adicionarItem(vatapa, 1);
pedido.adicionarItem(caruru, 1);
pedido.adicionarItem(abara, 1);

const gravado = await salvar(pedido.paraObjeto());

console.log(`Pedido ${gravado.id} gravado: ${gravado.itens.length} pratos,
${reais.format(gravado.total / 100)}`);
