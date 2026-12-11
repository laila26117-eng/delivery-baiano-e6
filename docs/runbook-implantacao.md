# Runbook de implantação Delivery Baiano (e6)
Versão: v1.1.0 revisado em 11/12/2026 por Agnes

## 1. O que precisa ter
- Docker Desktop aberto e em execução (com Docker Compose disponível)
- Git Bash (no Windows) ou terminal com Git e acesso ao repositório `delivery-baiano-e6` no GitHub
- Arquivo `.env` criado na hora com quem cuida do Supabase (a partir do `.env.example`, preenchendo `DATABASE_URL` via botão Connect / Session pooler do Supabase, `JWT_SEGREDO` e `PORT=3000`)
- Utilitário `openssl` disponível no Git Bash para gerar o certificado local
- Detalhes adicionais em `docs/implantacao-requisitos.md`

## 2. Primeira implantação, do zero
| # | Comando ou ação | O que deve aparecer |
|---|---|---|
| 1 | `git clone https://github.com/laila26117-eng/delivery-baiano-e6.git` | Pasta `delivery-baiano-e6` criada com os arquivos do repositório |
| 2 | `cd delivery-baiano-e6 && git checkout v1.1.0` | Repositório posicionado na tag `v1.1.0` sem erros |
| 3 | `cp .env.example .env` e preencher `DATABASE_URL` (botão Connect do Supabase), `PORT=3000` e `JWT_SEGREDO` (gerado com `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`) | Arquivo `.env` criado na raiz do projeto com as variáveis preenchidas |
| 4 | `mkdir -p nginx/certs && MSYS_NO_PATHCONV=1 openssl req -x509 -nodes -newkey rsa:2048 -days 30 -keyout nginx/certs/chave.pem -out nginx/certs/certificado.pem -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"` | Arquivos `nginx/certs/chave.pem` e `nginx/certs/certificado.pem` gerados sem erro |
| 5 | `docker compose up -d --build` | Build da imagem via `Dockerfile` e containers `api` e `nginx` em execução (`Up` via `docker compose ps`) |
| 6 | Abrir `https://localhost:8443` no navegador (e em **Avançado** > **Continuar para localhost** no aviso de certificado autoassinado) | Aplicação Delivery Baiano carregando via HTTPS na porta `8443` |

> **Encerramento após teste/apresentação em máquina limpa:** rodar `docker compose down` para parar e remover os containers/rede e apagar o arquivo `.env` da máquina (o `.env` nunca vai para o GitHub nem para grupos de mensagens).

## 3. Teste de fumaça (2 minutos, depois de toda implantação)
| ID | O que conferir | Esperado |
|---|---|---|
| F1 | `https://localhost:8443/saude` | HTTP `200` com JSON contendo `"status":"ok"`, `"banco":"ok"` e `"versao":"1.1.0"` |
| F2 | `https://localhost:8443/` | HTTP `200` com a aplicação Delivery Baiano carregando |
| F3 | `http://localhost:8080/` | Redirecionamento `301 Moved Permanently` para `https://localhost:8443/` |
| F4 | Requisição a rota protegida sem token (ex.: `/pedidos`) | HTTP `401` (`401 Unauthorized` pedindo login para continuar) |
| F5 | Login com o usuário de teste válido | HTTP `200` retornando token JWT |
| F6 | Pedido completo no modo celular do navegador (`F12` e `Ctrl+Shift+M`) | Resposta `201` com cálculo de total (pedido mínimo de R$ 30,00 nos itens sem taxa, bairro atendido, horário das 11h às 22h, pagamento em dinheiro ou Pix na entrega) e registro salvo no Supabase |

## 4. Atualizar para uma versão nova
1. Avisar a Dona Ju sobre a janela de manutenção antes de reiniciar o ambiente.
2. Gerar backup atual do banco antes da atualização: `npm run backup` (salva o arquivo JSON em `backups/`, fora do Git).
3. Buscar tags e trocar para a versão desejada: `git fetch --tags && git checkout v<nova-versao>`.
4. Subir a nova versão reconstruindo a imagem: `docker compose up -d --build`.
5. Executar o **Teste de fumaça** completo (seção 3, itens F1 a F6).
6. Registrar a implantação na **seção 8 (Histórico de implantações)** com data, versão, responsável e resultado.

## 5. Voltar para a versão anterior (rollback)
- **Quando voltar:** se o teste de fumaça falhar (ex.: `/saude` retornar `503` ou erro `5xx` em rotas críticas), houver falha no fluxo de pedidos/autenticação ou regressão grave após o deploy.
- **Comandos para voltar o código/container:**
  - `git fetch --tags`
  - `git checkout v1.1.0` (ou a tag estável anterior)
  - `docker compose up -d --build`
  - Rodar novamente o **Teste de fumaça** (seção 3) para confirmar que o sistema voltou ao normal.
- **Se a versão nova mudou o banco:** não reverter o código sozinho sem checar o schema/tabelas no Supabase; restaurar o backup feito antes da atualização (`npm run restaurar <arquivo-do-backup>`) ou aplicar o ajuste necessário no banco antes de liberar o uso.

## 6. Backup e restauração
- **Quando fazer:** antes de atualizar para uma nova versão, antes de alterações no banco e periodicamente conforme rotina da equipe.
- **Comando para gerar backup:** `npm run backup` (gera o arquivo em `backups/`).
- **Onde guardar e quem pode ter o arquivo:** fica apenas na pasta local `backups/` (ignorada por `.gitignore` e `.dockerignore`). Nunca enviar para o GitHub, WhatsApp ou Classroom (os dados contêm informações de clientes sob LGPD). Acesso restrito aos responsáveis autorizados pelo banco.
- **Como testar a restauração:** rodar `npm run restaurar <caminho-do-arquivo-json>`. O processo roda dentro de transação (`BEGIN`), cria o schema `restauro` com cópias vazias das tabelas, insere e confere a contagem de linhas de cada tabela e faz `ROLLBACK` ao final sem alterar os dados reais.

## 7. Problemas comuns
| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Falha ao rodar `docker compose up -d --build` ou erro de conexão com o Docker daemon | Docker Desktop fechado ou ainda inicializando | Abrir o Docker Desktop, aguardar ficar pronto e rodar `docker compose up -d --build` novamente |
| Erro de porta já em uso nas portas `8443`, `8080` ou `3000` | Outro processo ou container anterior ocupando a porta | Rodar `docker compose down` ou encerrar o processo que ocupa a porta e subir novamente |
| API não sobe ou `/saude` retorna `"banco":"fora do ar"` (HTTP `503`) / erro de autenticação no banco | `DATABASE_URL` incorreta ou ausente no `.env`, ou `JWT_SEGREDO` não preenchido | Conferir `.env` (com `DATABASE_URL` do Session pooler / Connect do Supabase e `JWT_SEGREDO` preenchido) e rodar `docker compose up -d --build` |
| Navegador bloqueia ou exibe aviso de conexão não particular em `https://localhost:8443` | Certificado autoassinado ainda não gerado em `nginx/certs/` ou não aceito no navegador | Gerar `nginx/certs/chave.pem` e `nginx/certs/certificado.pem` com o comando da seção 2 e, no navegador, clicar em **Avançado** e **Continuar para localhost** |

## 8. Histórico de implantações
| Data | Versão | Quem | Resultado |
|---|---|---|---|
| 10/12/2026 | v1.0.0 | Agnes | Implantação base do Delivery Baiano (`delivery-baiano-e6`) |
| 11/12/2026 | v1.1.0 | Agnes | Preparação da entrega S4-03 (rota `/saude`, backup/restauração e runbook) |
