# Plano de validação

Delivery Baiano (equipe E6)

## 1. Como a equipe valida

Verificação: o `npm test` confere se o código faz o que foi especificado.

Validação: cada requisito abaixo é conferido do jeito que a Dona Ju e os clientes vão usar o sistema.

Rodado em: 08/12/2026, por: equipe E6

## 2. Matriz de rastreabilidade

| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ01 | O cardápio mostra cada prato com nome, descrição e preço em reais | funcional | Dado que a API está no ar e há pratos cadastrados, Quando consulto GET /produtos, Então a API responde 200 com a lista dos pratos ativos contendo nome, descrição e preço | npm test (GET /produtos) e requisição #1 do Requisicoes.md (`GET /produtos`) | falhou | #93 |
| RQ03 | Só entrega nos bairros atendidos, cada um com a sua taxa | funcional | Dado um cliente logado em horário válido, Quando envia POST /pedidos para o bairro Liberdade (fora da área), Então a API responde 400 com mensagem informando que não entrega em Liberdade e não grava o pedido | POST /pedidos para Liberdade com token de cliente | passou | |
| RQ04 | Pedido fora do horário das 11h às 22h é recusado com mensagem | funcional | Dado um cliente logado e um bairro atendido, Quando envia POST /pedidos às 22h em ponto, Então a API responde 400 com mensagem indicando que pedidos só são aceitos das 11h às 22h e não grava o pedido | POST /pedidos às 22h com token de cliente | passou | |
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado | funcional | Dado um cliente logado, no horário, Quando ele pede itens abaixo de R$ 30,00 para a Barra, Então a API responde 400 com mensagem "abaixo do mínimo" e o pedido não é gravado | POST /pedidos com 1 Acarajé (R$ 12,90) e token de cliente. Teste adaptado porque Cocada não está cadastrada no cardápio | passou | |
| RQ12 | A cozinha vê a fila de pedidos, do mais antigo para o mais novo | funcional | Dado um usuário autenticado com perfil cozinha, Quando consulta GET /pedidos, Então a API responde 200 com a lista de pedidos ordenados do mais antigo para o mais novo | GET /pedidos com token de cozinha e conferência da ordem de dois pedidos | passou | |
| RQ13 | A cozinha muda o status: recebido, em preparo, saiu para entrega, entregue ou cancelado | funcional | Dado o pedido 1 existente, Quando a cozinha envia PATCH /pedidos/1/status com "saiu para entrega", Então responde 200 com status atualizado; se enviar "voando", responde 400 com status inválido | PATCH /pedidos/1/status com token de cozinha, usando um status válido e outro inválido | passou | |
| RQ17 | Cada perfil só acessa as próprias rotas: cliente, cozinha e administradora | funcional | Dado um usuário com perfil cliente, Quando tenta acessar a fila da cozinha em GET /pedidos, Então a API responde 403; sem token em POST /pedidos, responde 401 | npm test (`POST /pedidos sem token responde 401` e `cliente pedindo a fila da cozinha responde 403`) e teste com token de cliente | passou |
| RQ18 | O cadastro pede consentimento, e o cliente pode excluir a própria conta | funcional | Dado um novo cadastro sem `aceitouPrivacidade: true`, Quando envia POST /auth/cadastro, Então responde 400; com `aceitouPrivacidade: true`, responde 201 com consentimento (versão e data); ao chamar DELETE /auth/conta com token do cliente, exclui a conta e anonimiza pedido | npm test (`cadastro sem aceitar a privacidade responde 400`) e requisições L1, L2, L3, L7 e L10 do Requisicoes.md | passou |
| RQ14 | Só a administradora cadastra, altera e desativa pratos | funcional | Dado um usuário sem permissão de administração, Quando tenta cadastrar, alterar ou desativar prato na rota administrativa, Então o acesso é bloqueado (401/403), enquanto a administradora consegue concluir a operação | Requisições com token de admin vs. sem token / outro perfil e conferência em GET /produtos | falhou |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2 | Cadastrar pelo POST /auth/cadastro e conferir o armazenamento em data/usuarios.json | passou |
| NF03 | Todo acesso a rota protegida fica registrado com usuário, ação, rota e IP | não funcional | Dado o acesso a rotas protegidas e o fluxo de exclusão de conta (L7), Quando verifico data/auditoria.log, Então o registro aparece sem conter senha em texto puro nem token JWT (`eyJ`) | Conferir data/auditoria.log após executar requisições protegidas | passou |
| NF05 | As regras têm testes automáticos e o npm test passa | não funcional | Dado o repositório da equipe E6 com `tests/regras.test.js` e `tests/api.test.js`, Quando executo `npm test`, Então o executor `node:test` roda os testes e encerra com 0 falhas (`fail 0`) | Rodar `npm test` na raiz do repositório e conferir também a existência dos dois arquivos exigidos | falhou |

## 3. Resumo

Passaram: 9 (RQ03, RQ04, RQ06, RQ12, RQ13, RQ17, RQ18, NF01 e NF03).

Falharam: 3 (RQ01 - Issue #93; RQ14 - Issue #94; NF05 - Issue #95).

Pendentes de validação: 0.

Ficam para o servidor:
- Corrigir o RQ01, incluindo a descrição dos pratos no cardápio.
- Implementar as funções administrativas para gerenciar os pratos (RQ14).
- Criar os arquivos de testes exigidos pelo NF05.