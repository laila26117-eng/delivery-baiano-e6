import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";

import app from "../src/app.js";
import { SEGREDO_JWT } from "../src/config/auth.js";
import { readFileSync } from "node:fs";
import pool from "../src/db.js";
let servidor;

before(() => {
    return new Promise((resolve) => {
        servidor = app.listen(0, resolve);
    });
});

after(async () => {
    servidor.close();
    await pool.end(); // senão o teste demora a terminar
});


function url(caminho) {
    return `http://127.0.0.1:${servidor.address().port}${caminho}`;
}

function criarToken(perfil) {
    return jwt.sign(
        { id: 999, perfil },
        SEGREDO_JWT,
        { expiresIn: "5m" }
    );
}

const produtoValido = {
    nome: "Prato de teste",
    preco: 1500,
    estoque: 10,
    descricao: "Descrição do prato de teste"
};

test("lista produtos com descrição", async () => {
    const resposta = await fetch(url("/produtos"));
    const produtos = await resposta.json();

    assert.equal(resposta.status, 200);
    assert.ok(Array.isArray(produtos));
    assert.ok(produtos.every((produto) =>
        typeof produto.descricao === "string"
    ));
});

test("retorna 404 para rota inexistente", async () => {
    const resposta = await fetch(url("/rota-inexistente"));

    assert.equal(resposta.status, 404);
});

test("bloqueia cadastro de produto sem autenticação", async () => {
    const resposta = await fetch(url("/produtos"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produtoValido)
    });

    assert.equal(resposta.status, 401);
});

test("bloqueia edição de produto sem autenticação", async () => {
    const resposta = await fetch(url("/produtos/1"), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: "Novo nome" })
    });

    assert.equal(resposta.status, 401);
});

test("bloqueia desativação de produto sem autenticação", async () => {
    const resposta = await fetch(url("/produtos/1/desativar"), {
        method: "PATCH"
    });

    assert.equal(resposta.status, 401);
});

test("impede cliente de cadastrar produtos", async () => {
    const resposta = await fetch(url("/produtos"), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${criarToken("cliente")}`
        },
        body: JSON.stringify(produtoValido)
    });

    assert.equal(resposta.status, 403);
});

test("impede cliente de editar produtos", async () => {
    const resposta = await fetch(url("/produtos/1"), {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${criarToken("cliente")}`
        },
        body: JSON.stringify({ nome: "Novo nome" })
    });

    assert.equal(resposta.status, 403);
});

test("impede cliente de desativar produtos", async () => {
    const resposta = await fetch(url("/produtos/1/desativar"), {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${criarToken("cliente")}`
        }
    });

    assert.equal(resposta.status, 403);
});

test("bloqueia criação de pedido sem autenticação", async () => {
    const resposta = await fetch(url("/pedidos"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
    });

    assert.equal(resposta.status, 401);
});
test("GET /saude diz a versão e se o banco responde", async () => {
    const resposta = await fetch(url("/saude"));
    const corpo = await resposta.json();
    const pacote = JSON.parse(readFileSync("package.json", "utf8"));
    assert.equal(corpo.versao, pacote.version);
    // banco ok: 200; banco fora do ar: 503. Nunca 200 com o banco fora
    assert.equal(resposta.status, corpo.banco === "ok" ? 200 : 503);
});