
// src/repositories/pedidoPgRepository.js
// Os pedidos na tabela pedidos (Supabase)

import pool from "../db.js";

// A linha do banco vira o pedido que a API já usa
function paraPedido(linha) {
    if (!linha) {
        return undefined;
    }

    return {
        id: linha.id,
        criadoEm: linha.criado_em.toISOString(),
        status: linha.status,
        cliente: linha.cliente,
        usuarioId: linha.usuario_id,
        bairro: linha.bairro,
        hora: linha.hora,
        itens: linha.itens,
        total: linha.total_centavos,
    };
}

// Lista todos os pedidos
export async function listar() {
    const { rows } = await pool.query(
        "SELECT * FROM pedidos ORDER BY id"
    );

    return rows.map(paraPedido);
}

// Busca um pedido pelo ID
export async function buscarPorId(id) {
    if (!Number.isInteger(id)) {
        return undefined;
    }

    const { rows } = await pool.query(
        "SELECT * FROM pedidos WHERE id = $1",
        [id]
    );

    return paraPedido(rows[0]);
}

// Salva um novo pedido
export async function salvar(dados) {
    const { rows } = await pool.query(
        `INSERT INTO pedidos
    (usuario_id, cliente, bairro, hora, itens, total_centavos)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *`,
        [
            dados.usuarioId,
            dados.cliente,
            dados.bairro,
            dados.hora,
            JSON.stringify(dados.itens),
            dados.total,
        ]
    );

    return paraPedido(rows[0]);
}

// Atualiza o status do pedido
export async function atualizarStatus(id, status) {
    if (!Number.isInteger(id)) {
        return undefined;
    }

    const { rows } = await pool.query(
        "UPDATE pedidos SET status = $2 WHERE id = $1 RETURNING *",
        [id, status]
    );

    return paraPedido(rows[0]);
}

// Anonimiza o cliente nos pedidos
export async function anonimizarCliente(usuarioId) {
    const { rowCount } = await pool.query(
        "UPDATE pedidos SET cliente = 'Cliente removido' WHERE usuario_id = $1",
        [usuarioId]
    );

    return rowCount;
}
