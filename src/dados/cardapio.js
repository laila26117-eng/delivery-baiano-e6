
// src/dados/cardapio.js - gerenciamento do cardápio
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { lerCardapioCsv } from "./importarCardapio.js";
import { ErroValidacao, ErroNaoEncontrado } from "../erros.js";

const ARQUIVO = path.join(import.meta.dirname, "cardapio.csv");

export const CARDAPIO = await lerCardapioCsv(ARQUIVO);

export function buscarProduto(id) {
    return CARDAPIO.find((produto) => produto.id === id);
}

export function listarAtivos() {
    return CARDAPIO.filter((produto) => produto.ativo);
}

function validarProduto(produto) {
    if (typeof produto.nome !== "string" || !produto.nome.trim()) {
        throw new ErroValidacao("informe o nome do prato");
    }

    if (!Number.isInteger(produto.preco) || produto.preco <= 0) {
        throw new ErroValidacao("o preço deve ser informado em centavos e ser maior que zero");
    }

    if (!Number.isInteger(produto.estoque) || produto.estoque < 0) {
        throw new ErroValidacao("o estoque deve ser um número inteiro igual ou maior que zero");
    }

    if (typeof produto.descricao !== "string" || !produto.descricao.trim()) {
        throw new ErroValidacao("informe a descrição do prato");
    }

    for (const campo of [produto.nome, produto.descricao]) {
        if (/[;\r\n]/.test(campo)) {
            throw new ErroValidacao("nome e descrição não podem conter ponto e vírgula ou quebra de linha");
        }
    }
}

async function gravarCardapio(produtos) {
    const linhas = [
        "id;nome;preco;estoque;ativo;descricao",
        ...produtos.map((produto) => [
            produto.id,
            produto.nome,
            (produto.preco / 100).toFixed(2).replace(".", ","),
            produto.estoque,
            produto.ativo ? "sim" : "nao",
            produto.descricao,
        ].join(";")),
    ];

    await writeFile(ARQUIVO, linhas.join("\n") + "\n", "utf-8");
}

export async function cadastrarProduto(dados) {
    validarProduto(dados);

    const maiorId = CARDAPIO.reduce(
        (maior, produto) => Math.max(maior, produto.id),
        0
    );

    const novo = {
        id: maiorId + 1,
        nome: dados.nome.trim(),
        preco: dados.preco,
        estoque: dados.estoque,
        ativo: true,
        descricao: dados.descricao.trim(),
    };

    await gravarCardapio([...CARDAPIO, novo]);
    CARDAPIO.push(novo);

    return novo;
}

export async function editarProduto(id, dados) {
    const produto = buscarProduto(id);

    if (!produto) {
        throw new ErroNaoEncontrado(`prato ${id} não existe`);
    }

    const atualizado = { ...produto };

    for (const campo of ["nome", "preco", "estoque", "descricao"]) {
        if (dados[campo] !== undefined) {
            atualizado[campo] = dados[campo];
        }
    }

    validarProduto(atualizado);

    const novaLista = CARDAPIO.map((item) =>
        item.id === id ? atualizado : item
    );

    await gravarCardapio(novaLista);
    Object.assign(produto, atualizado);

    return produto;
}

export async function desativarProduto(id) {
    const produto = buscarProduto(id);

    if (!produto) {
        throw new ErroNaoEncontrado(`prato ${id} não existe`);
    }

    const atualizado = { ...produto, ativo: false };

    const novaLista = CARDAPIO.map((item) =>
        item.id === id ? atualizado : item
    );

    await gravarCardapio(novaLista);
    Object.assign(produto, atualizado);

    return produto;
}
