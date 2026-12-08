
// src/rotas/produtos.js - rotas do cardápio
import { Router } from "express";
import {
    listarAtivos,
    buscarProduto,
    cadastrarProduto,
    editarProduto,
    desativarProduto,
} from "../dados/cardapio.js";
import { ErroNaoEncontrado } from "../erros.js";
import { autenticar } from "../middlewares/autenticar.js";
import { autorizar } from "../middlewares/autorizar.js";

const rotas = Router();

// Consulta pública
rotas.get("/produtos", (req, res) => {
    res.json(listarAtivos());
});

rotas.get("/produtos/:id", (req, res) => {
    const produto = buscarProduto(Number(req.params.id));

    if (!produto || !produto.ativo) {
        throw new ErroNaoEncontrado(`prato ${req.params.id} não existe`);
    }

    res.json(produto);
});

// Operações exclusivas da administração
rotas.post("/produtos", autenticar, autorizar("admin"), (req, res, next) => {
    cadastrarProduto(req.body)
        .then((produto) => res.status(201).json(produto))
        .catch(next);
});

rotas.patch("/produtos/:id", autenticar, autorizar("admin"), (req, res, next) => {
    editarProduto(Number(req.params.id), req.body)
        .then((produto) => res.json(produto))
        .catch(next);
});

rotas.patch("/produtos/:id/desativar", autenticar, autorizar("admin"), (req, res, next) => {
    desativarProduto(Number(req.params.id))
        .then((produto) => res.json(produto))
        .catch(next);
});

export default rotas;
