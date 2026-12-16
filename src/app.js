
// src/app.js - servidor do Delivery
import {
    ErroValidacao,
    ErroNaoEncontrado,
    ErroNaoAutenticado,
    ErroSemPermissao
} from "./erros.js";

import rotasSaude from "./rotas/saude.js";
import { auditar } from "./middlewares/auditar.js";

import express from "express";
import path from "node:path";

import rotasAuth from "./rotas/auth.js";
import rotasRelatorios from "./rotas/relatorios.js";
import rotasProdutos from "./rotas/produtos.js";
import rotasPedidos from "./rotas/pedidos.js";

const app = express();

// Log das requisições
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Auditoria: registra acessos a contas, pedidos e relatórios
app.use(auditar);

// Recebe JSON
app.use(express.json());

// Arquivos públicos
app.use(express.static(path.join(import.meta.dirname, "..", "public")));

// Rotas
app.use(rotasProdutos);
app.use(rotasPedidos);
app.use(rotasAuth);
app.use(rotasRelatorios);
app.use(rotasSaude);

// Rota não encontrada
app.use((req, res) => {
    res.status(404).json({
        erro: `rota não encontrada: ${req.method} ${req.url}`
    });
});

// Tratamento de erros
app.use((erro, req, res, next) => {
    if (erro instanceof ErroValidacao) {
        return res.status(400).json({ erro: erro.message });
    }

    if (erro instanceof ErroNaoEncontrado) {
        return res.status(404).json({ erro: erro.message });
    }

    if (erro instanceof ErroNaoAutenticado) {
        return res.status(401).json({ erro: erro.message });
    }

    if (erro instanceof ErroSemPermissao) {
        return res.status(403).json({ erro: erro.message });
    }

    if (erro.type === "entity.parse.failed") {
        return res.status(400).json({
            erro: "o corpo não é um JSON válido"
        });
    }

    console.error(erro);

    return res.status(500).json({
        erro: "erro interno, tente de novo em instantes"
    });
});

export default app;
