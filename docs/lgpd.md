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
- Corrigir dados: o cliente pode solicitar a correção diretamente à administração do delivery.
- Apagar dados: o cliente pode excluir sua própria conta pela rota `DELETE /auth/conta`. O sistema remove ou anonimiza os dados pessoais, preservando as informações dos pedidos que precisam continuar registradas.

## 4. O que nunca sai do sistema
- Os dados dos clientes, como nome, telefone, endereço e e-mail, não devem ser enviados em prints, planilhas ou grupos de WhatsApp.
- Os relatórios devem mostrar apenas informações dos pedidos, sem expor dados pessoais ou senhas.
- Os arquivos com dados dos clientes e senhas devem ficar protegidos e não podem ser publicados no GitHub.

## 5. Consentimento

* **O que o cliente aceita:** No cadastro (`POST /auth/cadastro`), o cliente declara ciência e concordância com os termos do aviso de privacidade por meio de uma ação explícita (`"aceitouPrivacidade": true`). Sem esse aceite booleano verdadeiro, o sistema rejeita o cadastro com status `400`.
* **Onde está o aviso:** Disponível publicamente na página `http://localhost:3000/privacidade.html`, detalhando quais dados são coletados, suas finalidades, o tempo de retenção e os direitos do titular.
* **Prova do aceite:** O sistema grava junto ao registro do usuário em `data/usuarios.json` o objeto `consentimento` contendo a versão aceita (`"2026-12-04"`) e a data/hora exata em formato ISO (`em`).
* **Por que cozinha e admin não têm consentimento:** As contas da equipe interna são criadas diretamente pelo terminal (`src/criar-usuario.js`) com `consentimento: null`. Para colaboradores do Delivery, a base legal aplicável na LGPD é a execução de contrato de trabalho, não o consentimento.

## 6. Excluir a conta

* **O que é apagado:** Ao acionar `DELETE /auth/conta` (exclusivo para o perfil `cliente`), o sistema anonimiza o registro do usuário em `data/usuarios.json` sem guardar cópia dos dados originais: o `nome` vira `"Cliente removido"`, `email` e `telefone` passam a `null`, `senhaHash` e `consentimento` são removidos e é registrada a data em `removidoEm`. Nos pedidos desse usuário em `data/pedidos.json`, o campo `cliente` também é substituído por `"Cliente removido"`.
* **O que fica e por quê:** O `id` interno do usuário é mantido para preservar o vínculo referencial, e os dados dos pedidos (itens, valores, bairro e horário) permanecem registrados para cumprimento de obrigação legal, fiscal e contábil do Delivery.
* **O que acontece com o login e os pedidos:** Como o e-mail passa a `null`, qualquer tentativa de login com as credenciais antigas retorna `401` (e o e-mail fica liberado caso a pessoa deseje criar uma nova conta no futuro). Requisições usando o token antigo após a exclusão também falham (`401`, usuário não existe mais). Os pedidos antigos continuam visíveis para a cozinha e a administração, mas sem identificação pessoal do cliente.
* **Quanto tempo leva:** A anonimização é imediata (processada de forma síncrona no momento da requisição `DELETE /auth/conta`).

## 7. Auditoria

| Campo | Exemplo | Por que guardar |
| :--- | :--- | :--- |
| `em` | `"2026-12-04T18:38:39.461Z"` | Registrar a data e hora exatas da operação para rastreabilidade cronológica. |
| `usuarioId` | `1` (ou `null`) | Identificar qual conta realizou a ação ou indicar que o acesso ocorreu sem usuário autenticado. |
| `perfil` | `"cliente"` (ou `null`) | Verificar o nível de permissão do usuário no momento da requisição. |
| `metodo` | `"DELETE"` | Saber qual operação HTTP foi executada (leitura, criação, alteração ou exclusão). |
| `caminho` | `"/auth/conta"` | Identificar qual recurso/rota foi acessado (sem parâmetros de consulta após `?`). |
| `status` | `200` | Confirmar se a requisição foi autorizada e concluída ou bloqueada (`400`, `401`, `403`). |
| `ip` | `"::1"` | Identificar a origem de rede do acesso para investigação de incidentes de segurança. |

* **O que nunca entra na auditoria:** Senhas, tokens JWT, o corpo da requisição (`req.body`) e parâmetros de query string (tudo após `?` na URL).
* **Quem pode ler:** Apenas a administração com acesso direto ao servidor, pois o arquivo `data/auditoria.log` fica fora do controle de versão (`.gitignore`).
* **Por quanto tempo fica:** Por 6 meses, conforme informado no aviso de privacidade (`public/privacidade.html`).

