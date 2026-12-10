# Requisições da API (Aula 16)

Conferido em 09/12/2026: as 11 requisições foram testadas novamente com a API integrada ao Supabase e apresentaram os resultados esperados.

Ligar o servidor com `npm run api`. Fazer os testes em outro terminal, usando PowerShell ou Git Bash.

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| 1 | `curl -i localhost:3000/produtos` | 200, os 6 pratos ativos | sim |
| 2 | `curl -i localhost:3000/produtos/3` | 200, Bobó de camarão | sim |
| 3 | `curl -i localhost:3000/produtos/50` | 404, prato 50 não existe | sim |
| 4 | `POST /pedidos` com 3 acarajés para a Barra às 12h | 201, total 4470 (R$ 44,70) | sim |
| 5 | `POST /pedidos` para Liberdade | 400, não entregamos em Liberdade | sim |
| 6 | `POST /pedidos` com o prato 99 | 400, prato 99 não existe | sim |
| 7 | `curl -i localhost:3000/pedidos/1` | 200, o pedido 1 | sim |
| 8 | `curl -i localhost:3000/pedidos/999` | 404, pedido 999 não existe | sim |
| 9 | `PATCH /pedidos/1/status` com "saiu para entrega" | 200, o pedido com o status novo | sim |
| 10 | `PATCH /pedidos/1/status` com "voando" | 400, status inválido | sim |
| 11 | `PATCH /pedidos/999/status` com "entregue" | 404, pedido 999 não existe | sim |

## Os comandos completos

```bash
curl -i -X POST localhost:3000/pedidos \
-H "Content-Type: application/json" \
-d '{"cliente":"Joana","bairro":"Barra","hora":12,"itens":[{"id":1,"qtd":3}]}'

curl -i -X PATCH localhost:3000/pedidos/1/status \
-H "Content-Type: application/json" \
-d '{"status":"saiu para entrega"}'
```

## LGPD (Aula 26) — Testes realizados em 05/12/2026

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| L1 | Cadastro sem aceitouPrivacidade | 400, exige aceite do aviso | Sim |
| L2 | Cadastro com aceitouPrivacidade: "sim" | 400, exige aceite verdadeiro | Sim |
| L3 | Cadastro com aceitouPrivacidade: true | 201, consentimento com versão e data | Sim |
| L4 | GET /privacidade.html | 200, página do aviso | Sim |
| L5 | DELETE /auth/conta sem token | 401 | Sim |
| L6 | DELETE /auth/conta com token da cozinha | 403 | Sim |
| L7 | DELETE /auth/conta com token da Joana | 200, conta excluída e 1 pedido anonimizado | Sim |
| L8 | Login com e-mail e senha antigos da Joana | 401, credenciais inválidas | Sim |
| L9 | GET /auth/eu com token antigo da Joana | 401, usuário não existe mais | Sim |
| L10 | GET /pedidos/1 com token da cozinha | 200, cliente "Cliente removido", total preservado | Sim |
| L11 | Novo cadastro com joana@email.com | 201, e-mail liberado | Sim |
| L12 | Procurar "senha" e "eyJ" em data/auditoria.log | Nenhuma ocorrência | Sim |

## Banco (Supabase)

Testes realizados na branch `main`, após os merges dos Passos 3, 4 e 5, utilizando o Thunder Client e o Table Editor do Supabase.

| Teste | Requisição / ação | Status esperado | Resultado no banco |
|---|---|---|---|
| B1 | `node src/testar-banco.js` | Conectou | Conexão com o banco e tabelas `usuarios` e `pedidos` encontradas. |
| B2 | `POST /auth/cadastro` | 201 | Nova linha em `usuarios`, com `senha_hash` começando com `$2`. |
| B3 | Repetir o cadastro | 400 | Nenhuma alteração no banco. |
| B4 | `POST /auth/login` | 200 | Login realizado e token retornado. |
| B5 | `POST /pedidos` (cliente) | 201 | Nova linha em `pedidos`, com `usuario_id`. |
| B6 | `GET /pedidos/meus` (cliente) | 200 | Consulta dos pedidos do cliente. |
| B7 | `GET /pedidos` (cozinha) | 200 | Consulta dos pedidos. |
| B8 | `PATCH /pedidos/1/status` (cozinha) | 200 | Status do pedido atualizado. |
| B9 | `GET /pedidos/abc` (cozinha) | 404 | Pedido não encontrado. |
| B10 | `DELETE /auth/conta` (cliente) | 200 | Cliente anonimizado, com nome "Cliente removido", e-mail vazio e dados pessoais removidos dos pedidos. |
| B11 | Reiniciar a API e executar `GET /pedidos` | 200 | Pedidos continuam armazenados no Supabase após reiniciar a API. |

**Observação:** Nenhum dos testes deve retornar erro 500. Os dados ficam armazenados no Supabase e podem ser acessados por outros integrantes da equipe utilizando a mesma conexão com o banco.