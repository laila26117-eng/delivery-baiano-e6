
import { test } from "node:test";
import assert from "node:assert/strict";

import {
    calcularSubtotal,
    subtotalDosItens,
    calcularTaxa,
    calcularDesconto,
    dentroDoHorario,
    motivoDaRecusa,
    calcularTotal,
} from "../src/regras.js";

test("calcula o subtotal dos produtos", () => {
    assert.equal(calcularSubtotal([1200, 600], [2, 1]), 3000);
});

test("calcula as taxas de entrega", () => {
    assert.equal(calcularTaxa("Barra"), 600);
    assert.equal(calcularTaxa("Rio Vermelho"), 500);
    assert.equal(calcularTaxa("Liberdade"), 0);
});

test("calcula o desconto do cupom", () => {
    assert.equal(calcularDesconto(3000, "PRIMEIRA10", true), 300);
    assert.equal(calcularDesconto(3000, "PRIMEIRA10", false), 0);
});

test("confere o horário de funcionamento", () => {
    assert.equal(dentroDoHorario(11), true);
    assert.equal(dentroDoHorario(21), true);
    assert.equal(dentroDoHorario(22), false);
});

test("calcula o subtotal dos itens do cardápio", () => {
    assert.equal(
        subtotalDosItens([{ id: 1, qtd: 2 }, { id: 6, qtd: 1 }]),
        3870
    );
});

test("aceita pedido válido e calcula o total", () => {
    const pedido = {
        itens: [{ id: 1, qtd: 2 }, { id: 2, qtd: 1 }, { id: 6, qtd: 1 }],
        bairro: "Barra",
        hora: 12,
        primeiraCompra: false,
        cupom: ""
    };

    assert.equal(motivoDaRecusa(pedido), "");
    assert.equal(calcularTotal(pedido), 6060);
});

test("recusa pedido abaixo do valor mínimo", () => {
    const pedido = {
        itens: [{ id: 1, qtd: 1 }],
        bairro: "Barra",
        hora: 12
    };

    assert.equal(
        motivoDaRecusa(pedido),
        "abaixo do mínimo de R$ 30,00 em itens"
    );
});

test("recusa pedido fora do horário", () => {
    const pedido = {
        itens: [{ id: 3, qtd: 1 }],
        bairro: "Itapuã",
        hora: 22
    };

    assert.equal(motivoDaRecusa(pedido), "pedidos só das 11h às 22h");
});

test("recusa bairro fora da área de entrega", () => {
    const pedido = {
        itens: [{ id: 4, qtd: 1 }],
        bairro: "Liberdade",
        hora: 13
    };

    assert.equal(motivoDaRecusa(pedido), "não entregamos em Liberdade");
});
