# Validação final — Delivery Baiano (E6)

- Versão: 1.1.0
- Commit: 26a610c
- Data: 11/12/2026
- Ambiente: execução local no Windows, com conexão ao Supabase.

## 1. Testes de fumaça

| Teste | Resultado | Evidência |
|---|---|---|
| F1 — Saúde da API e banco | APROVADO | /saude retornou status ok e banco ok. |
| F2 — Página inicial | APROVADO | Página inicial retornou HTTP 200. |
| F3 — Redirecionamento HTTPS | NÃO EXECUTADO | Docker não estava instalado/disponível no ambiente. |
| F4 — Proteção sem token | APROVADO | Rota /pedidos retornou HTTP 401 sem autenticação. |
| F5 — Cadastro e login | APROVADO | Cadastro, login e consulta /auth/eu funcionaram. |
| F6 — Pedido completo | APROVADO | Pedido 5 criado e consultado em /pedidos/meus, total de R$ 44,70. |

## 2. Testes automatizados

- Comando: npm test
- Resultado: 25 testes aprovados, 0 falhas.

## 3. Backup e restauração

- Backup criado em backups/backup-2026-12-11-23h47.json.
- Usuários: 5 registros.
- Pedidos: 5 registros.
- Restauração: 5 usuários e 5 pedidos restaurados com sucesso.
- Arquivo de backup confirmado como ignorado pelo Git.

## 4. Conclusão

Os testes executados confirmaram o funcionamento da API, autenticação,
criação e consulta de pedidos, conexão com o banco e recuperação do backup.

O teste de redirecionamento HTTPS com Docker permanece pendente,
pois o Docker não estava disponível no ambiente de validação.
