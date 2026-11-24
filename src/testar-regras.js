
// src/testar-regras.js - confere as regras do regras.js
// Rodar na pasta do repositÃ³rio: node src/testar-regras.js
// console.assert fica quieto quando a regra acerta e avisa quando erra.

import * as regras from "./regras.js";

console.log("Testando as regras...");

// Cada regra sozinha, com dados de exemplo
console.assert(regras.calcularSubtotal([1200, 600], [2, 1]) === 3000, "subtotal: 2 x R$ 12,00 + 1 x R$ 6,00");
console.assert(regras.calcularTaxa("Lua") === 0, "bairro fora da Ã¡rea nÃ£o tem taxa");
console.assert(regras.calcularDesconto(3000, "PRIMEIRA10", true) === 300, "PRIMEIRA10 dÃ¡ 10% na primeira compra");
console.assert(regras.calcularDesconto(3000, "PRIMEIRA10", false) === 0, "PRIMEIRA10 sÃ³ vale na primeira compra");
console.assert(regras.dentroDoHorario(11) === true, "11h em ponto aceita");
console.assert(regras.dentroDoHorario(22) === false, "22h em ponto recusa");

console.assert(
    regras.subtotalDosItens([{ id: 1, qtd: 2 }, { id: 6, qtd: 1 }]) === 3870,
    "itens: 2 AcarajÃ©s + 1 AbarÃ¡"
);

// Os 5 cenÃ¡rios do pedido
const pedido1 = {
    itens: [{ id: 1, qtd: 2 }, { id: 2, qtd: 1 }, { id: 6, qtd: 1 }],
    bairro: "Barra",
    hora: 12,
    primeiraCompra: false,
    cupom: ""
};

const pedido2 = {
    itens: [{ id: 5, qtd: 2 }],
    bairro: "Rio Vermelho",
    hora: 19,
    primeiraCompra: true,
    cupom: "PRIMEIRA10"
};

const pedido3 = {
    itens: [{ id: 1, qtd: 1 }, { id: 6, qtd: 1 }],
    bairro: "Pituba",
    hora: 12,
    primeiraCompra: false,
    cupom: ""
};

const pedido4 = {
    itens: [{ id: 3, qtd: 1 }],
    bairro: "Itapuã",
    hora: 22,
    primeiraCompra: false,
    cupom: ""
};

const pedido5 = {
    itens: [{ id: 4, qtd: 1 }],
    bairro: "Liberdade",
    hora: 13,
    primeiraCompra: false,
    cupom: ""
};

// Testes dos 5 cenÃ¡rios do pedido

console.assert(regras.motivoDaRecusa(pedido1) === "", "1: pedido comum Ã© aceito");

console.assert(regras.calcularTotal(pedido1) === 6060, "1: total do pedido");

console.assert(regras.motivoDaRecusa(pedido2) === "", "2: pedido acima do mÃ­nimo Ã© aceito");

console.assert(regras.calcularTotal(pedido2) === 3902, "2: total do pedido com cupom");

console.assert(
    regras.motivoDaRecusa(pedido3) === "abaixo do mínimo de R$ 30,00 em itens",
    "3: abaixo do mÃ­nimo"
);

console.assert(
    regras.motivoDaRecusa(pedido4) === "pedidos s\u00f3 das 11h \u00e0s 22h",
    "4: horÃ¡rio de funcionamento"
);

console.assert(
    regras.motivoDaRecusa(pedido5) === "não entregamos em Liberdade",
    "5: bairro fora da Ã¡rea"
);

console.log("Fim. Se nenhum Assertion failed apareceu acima, os testes passaram.");




