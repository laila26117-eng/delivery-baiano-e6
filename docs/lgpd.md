# LGPD no Delivery
Equipe E6 — versão de 03/12/2026

## 1. Os dados pessoais que o sistema guarda
| Dado | Onde fica | Para quê | Base legal | Quem vê | Até quando |
|---|---|---|---|---|---|
| E-mail | `data/usuarios.json` | Para fazer login no sistema | Execução do pedido | O cliente e o sistema | Enquanto a conta existir |
| Nome | `data/usuarios.json` e `data/pedidos.json` | Identificar quem fez o pedido | Execução do pedido | O cliente, o administrador e quem cuida do pedido | Enquanto o pedido precisar ficar registrado |
| Telefone | `data/usuarios.json` (se cadastrado) | Falar com o cliente sobre o pedido | Execução do pedido | O cliente e o administrador | Enquanto for necessário para entrar em contato |
| Endereço de entrega/bairro | `data/pedidos.json` | Realizar a entrega | Execução do pedido | O cliente, o administrador e quem faz a entrega | Enquanto for necessário para realizar e registrar o pedido |
| Senha (somente o hash) | `data/usuarios.json` | Permitir o login com segurança | Execução do pedido | Somente o sistema | Enquanto a conta existir |
| Identificador do usuário no pedido (`usuarioId`) | `data/pedidos.json` | Identificar quem fez o pedido e evitar que os outros clientes vejam | Execução do pedido | O sistema e o administrador | Enquanto o pedido precisar ficar registrado |

## 2. O que a equipe pode deixar de guardar
- Telefone: como o sistema ainda não faz contato por ligação e o campo já é opcional, ele não precisa ser guardado no cadastro.
- Dados pessoais em pedidos antigos: depois que o pedido é entregue ou cancelado e passa o prazo de conferência, o nome e o vínculo com o cliente podem ser apagados, mantendo só os itens e o valor para o controle de vendas.

## 3. Como o cliente pede para ver, corrigir ou apagar os dados dele
- Ver os dados: o próprio cliente consulta seus dados de cadastro pela rota `GET /auth/eu` e seus pedidos pela rota `GET /pedidos/meus`.
- Corrigir ou apagar: como o sistema ainda não tem opção automática para editar ou excluir a conta, o cliente precisa pedir a alteração ou exclusão diretamente para a administração do delivery.

## 4. O que nunca sai do sistema
- Os dados dos clientes, como nome, telefone, endereço e e-mail, não devem ser enviados em prints, planilhas ou grupos de WhatsApp.
- Os relatórios devem mostrar apenas informações dos pedidos, sem expor dados pessoais ou senhas.
- Os arquivos com dados dos clientes e senhas devem ficar protegidos e não podem ser publicados no GitHub.
