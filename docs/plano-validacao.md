# Plano de validação

Delivery Baiano (equipe E6)

## 1. Como a equipe valida
Verificação: o npm test confere se o código faz o que foi especificado.
Validação: cada requisito abaixo é conferido do jeito que a Dona Ju e os clientes vão usar o sistema.
Rodado em: /12/2026, por:

## 2. Matriz de rastreabilidade
| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ01 | O cardápio mostra cada prato com nome, descrição e preço em reais | funcional | Dado que a API está no ar e há pratos cadastrados, Quando consulto GET /produtos, Então a API responde 200 com a lista dos pratos ativos contendo nome, descrição e preço | npm test (GET /produtos) e requisição #1 do Requisicoes.md (`GET /produtos`) | | |
| RQ03 | Só entrega nos bairros atendidos, cada um com a sua taxa | funcional | Dado um cliente logado em horário válido, Quando envia POST /pedidos para o bairro Liberdade (fora da área), Então a API responde 400 com mensagem informando que não entrega em Liberdade e não grava o pedido | npm test (cenário 5) e requisição #5 do Requisicoes.md (`POST /pedidos` para Liberdade) | | |
| RQ04 | Pedido fora do horário das 11h às 22h é recusado com mensagem | funcional | Dado um cliente logado e um bairro atendido, Quando envia POST /pedidos às 22h em ponto, Então a API responde 400 com mensagem indicando que pedidos só são aceitos das 11h às 22h e não grava o pedido | npm test (cenário 4) | | |
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado | funcional | Dado um cliente logado, no horário, Quando ele pede 1 Acarajé e 1 Cocada (R$ 18,00) para a Barra, Então a API responde 400 com "abaixo do mínimo" e o pedido não é gravado | npm test (cenário 3) e um POST /pedidos com esses itens e o token de cliente | | |
| RQ12 | A cozinha vê a fila de pedidos, do mais antigo para o mais novo | funcional | Dado um usuário autenticado com perfil cozinha, Quando consulta GET /pedidos, Então a API responde 200 com a lista de pedidos ordenados do mais antigo para o mais novo | requisição `GET /pedidos` com token de cozinha e conferência do teste `cliente pedindo a fila da cozinha responde 403` no npm test | | |
| RQ13 | A cozinha muda o status: recebido, em preparo, saiu para entrega, entregue ou cancelado | funcional | Dado o pedido 1 existente, Quando a cozinha envia PATCH /pedidos/1/status com "saiu para entrega", Então responde 200 com status atualizado; se enviar "voando", responde 400 com status inválido | requisições #9 e #10 do Requisicoes.md (`PATCH /pedidos/1/status`) | | |
| RQ17 | Cada perfil só acessa as próprias rotas: cliente, cozinha e administradora | funcional | Dado um usuário com perfil cliente, Quando tenta acessar a fila da cozinha em GET /pedidos, Então a API responde 403; sem token em POST /pedidos, responde 401 | npm test (`POST /pedidos sem token responde 401` e `cliente pedindo a fila da cozinha responde 403`) e requisições L5 e L6 | | |
| RQ18 | O cadastro pede consentimento, e o cliente pode excluir a própria conta | funcional | Dado um novo cadastro sem `aceitouPrivacidade: true`, Quando envia POST /auth/cadastro, Então responde 400; com `aceitouPrivacidade: true`, responde 201 com consentimento (versão e data); ao chamar DELETE /auth/conta com token do cliente, exclui a conta e anonimiza pedido | npm test (`cadastro sem aceitar a privacidade responde 400`) e requisições L1, L2, L3, L7 e L10 do Requisicoes.md | | |
| RQ14 | Só a administradora cadastra, altera e desativa pratos | funcional | Dado um usuário sem permissão de administração, Quando tenta cadastrar, alterar ou desativar prato na rota administrativa, Então o acesso é bloqueado (401/403), enquanto a administradora consegue concluir a operação | requisições com token de admin vs. sem token / outro perfil e conferência em `GET /produtos` | | |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2 | cadastrar pelo POST /auth/cadastro e abrir o data/usuarios.json | | |
| NF03 | Todo acesso a rota protegida fica registrado com usuário, ação, rota e IP | não funcional | Dado o acesso a rotas protegidas e o fluxo de exclusão de conta (L7), Quando verifico `data/auditoria.log`, Então o registro aparece sem conter senha em texto puro nem token JWT (`eyJ`) | requisição L12 do Requisicoes.md (`data/auditoria.log`) após rodar os testes/requisições | | |
| NF05 | As regras têm testes automáticos e o npm test passa | não funcional | Dado o repositório da equipe E6 com `tests/regras.test.js` e `tests/api.test.js`, Quando executo `npm test`, Então o executor `node:test` roda os testes e encerra com 0 falhas (`fail 0`) | rodar `npm test` no terminal na raiz do repositório | | |

## 3. Resumo
Passaram: de 
Falharam: (issues: #_)
Ficam para o servidor (09 a 11/12):
