# Runbook de implantação Delivery Baiano (<equipe>)
Versão: v1.1.0 revisado em 11/12/2026 por <nome>

## 1. O que precisa ter
- Docker Desktop instalado e em execução (com Docker Compose disponível)
- Git instalado e acesso de leitura/clone ao repositório no GitHub
- Arquivo `.env` criado na hora com quem cuida do Supabase (a partir do `.env.example`, usando a `DATABASE_URL` do botão Connect no painel do Supabase)
- Certificado local configurado conforme a instrução do projeto (para acesso HTTPS na porta `8443`)
- Detalhes adicionais em `docs/implantacao-requisitos.md`

## 2. Primeira implantação, do zero
| # | Comando ou ação | O que deve aparecer |
|---|---|---|
| 1 | `git clone <url-do-repositorio>` | Criação da pasta do projeto com os arquivos do repositório |
| 2 | `cd <pasta-do-projeto> && git checkout v1.1.0` | `HEAD is now at ...` (ou troca para a tag `v1.1.0` sem erros) |
| 3 | Copiar `.env.example` para `.env` e preencher `DATABASE_URL` (via botão Connect do Supabase) e demais variáveis | Arquivo `.env` criado na raiz do projeto com as variáveis preenchidas |
| 4 | Gerar/colocar o certificado local exigido pelo `docker-compose` | Arquivos de certificado gerados/presentes no caminho esperado pelo serviço HTTPS |
| 5 | `docker compose up -d --build` | Build da imagem via `Dockerfile` e subida dos containers em execução (`Up` / `healthy`) |
| 6 | Abrir `https://localhost:8443` no navegador (e aceitar o aviso de certificado autoassinado/local, se exibido) | Página/resposta inicial da aplicação Delivery Baiano carregando sem erro de conexão |

> **Encerramento após teste/apresentação em máquina limpa:** rodar `docker compose down` para parar e remover os containers/rede e apagar o arquivo `.env` da máquina (o `.env` nunca vai para o GitHub nem para grupos de mensagens).

## 3. Teste de fumaça (2 minutos, depois de toda implantação)
| ID | O que conferir | Esperado |
|---|---|---|
| F1 | `https://localhost:8443/saude` | HTTP `200` com JSON contendo `"status":"ok"`, `"banco":"ok"` e `"versao":"1.1.0"` |
| F2 | `https://localhost:8443/` | Aplicação respondendo com status `200` e interface/rotas principais acessíveis |
| F3 | `http://localhost:8080/` | Redirecionamento para HTTPS ou resposta esperada da porta HTTP configurada |
| F4 | Requisição a rota protegida sem token de autenticação | HTTP `401` (acesso negado por falta de autenticação) |
| F5 | Login com o usuário de teste válido | HTTP `200` com token/sessão autenticada retornado |
| F6 | Fluxo de um pedido completo no modo celular do navegador | Cliente escolhe itens, vê o total, confirma o pedido e o registro aparece salvo |

## 4. Atualizar para uma versão nova
1. Avisar a Dona Ju sobre a janela de manutenção antes de reiniciar o ambiente.
2. Gerar backup atual do banco antes da atualização: `npm run backup` (exibe contagem de linhas por tabela e salva arquivo em `backups/`, fora do Git).
3. Buscar tags atualizadas e trocar para a nova versão: `git fetch --tags && git checkout v<nova-versao>`.
4. Subir a nova versão reconstruindo a imagem: `docker compose up -d --build`.
5. Executar o **Teste de fumaça** completo (seção 3, itens F1 a F6).
6. Registrar a implantação na **seção 8 (Histórico de implantações)** com data, versão, responsável e resultado.

## 5. Voltar para a versão anterior (rollback)
- **Quando voltar:** se após a atualização falhar o teste de fumaça (ex.: `/saude` retornar `503` ou erro `5xx` em rotas críticas), surgir bug grave em produção ou houver regressão bloqueante.
- **Comandos para voltar o código/container:**
  - `git fetch --tags`
  - `git checkout v1.1.0` (ou a tag estável anterior)
  - `docker compose up -d --build`
  - Rodar novamente o **Teste de fumaça** (seção 3) para confirmar estabilização.
- **Se a versão nova mudou o banco:** não reverter cegamente sem conferir schema/migrações; restaurar o backup feito antes da atualização (`npm run restaurar <arquivo-do-backup>` após validação em ambiente seguro, ou aplicar script de reversão compatível) e validar as tabelas antes de liberar o acesso.

## 6. Backup e restauração
- **Quando fazer:** antes de atualizar versão, antes de rodar scripts que alterem dados/estrutura e periodicamente conforme rotina da equipe.
- **Comando para gerar backup:** `npm run backup` (gera `backups/backup-AAAA-MM-DD-HHhmm.json`).
- **Onde guardar e quem pode ter o arquivo:** fica na pasta local `backups/` (ignorada por `.gitignore` e `.dockerignore`). Nunca enviar para o GitHub, WhatsApp ou Classroom (dados de clientes sob LGPD). Acesso restrito aos responsáveis autorizados pelo banco/ambiente.
- **Como testar a restauração:** rodar `npm run restaurar <caminho-do-arquivo-json>`. O script executa em transação (`BEGIN`), cria o schema `restauro` com cópias vazias das tabelas, insere e confere a contagem de linhas de cada tabela e faz `ROLLBACK` ao final sem alterar os dados reais.

## 7. Problemas comuns
| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Erro ao conectar no daemon do Docker ou falha no `docker compose` | Docker Desktop fechado ou ainda iniciando | Abrir o Docker Desktop, aguardar ficar pronto e rodar `docker compose up -d --build` novamente |
| Erro de porta já em uso (`bind: address already in use`) nas portas `8443` ou `8080` | Outro processo, container antigo ou instância anterior ocupando a porta | Parar containers antigos (`docker compose down`) ou encerrar o processo na porta ocupada e subir novamente |
| API sobe mas `/saude` retorna `"banco":"fora do ar"` (HTTP `503`) ou erro de conexão no banco | `DATABASE_URL` incorreta/incompleta no `.env` ou senha/rede do Supabase inválida | Conferir a `DATABASE_URL` copiada pelo botão Connect do Supabase no `.env`, recriar o container com `docker compose up -d --build` e testar `https://localhost:8443/saude` |
| Navegador exibe aviso de conexão não particular / certificado não confiável em `https://localhost:8443` | Certificado local/autoassinado ainda não aceito no navegador | Conferir se o certificado foi gerado no passo 4 e avançar/confiar no certificado local no navegador de teste |

## 8. Histórico de implantações
| Data | Versão | Quem | Resultado |
|---|---|---|---|
| 10/12/2026 | v1.0.0 | <nome> | Implantação inicial registrada na base do projeto |
| 11/12/2026 | v1.1.0 | <nome> | Pacote de entrega S4-03 preparado (rota `/saude`, backup/restauração e runbook) |
```[cite: 1, 8, 9, 10]

---

### O que conferir antes de enviar (Passo 4 / R7)
* O arquivo está exatamente em `docs/runbook-implantacao.md` na branch `docs/runbook` com PR aberto[cite: 8, 11].
* Todas as **8 seções** estão presentes, sem `<...>` sobrando e com comandos + resultados esperados (especialmente na seção 2, que será seguida do zero na segunda-feira, 14/12, na máquina do professor)[cite: 1, 8, 9, 11].

Quer que eu ajuste alguma seção desse runbook (por exemplo, o comando exato do certificado ou o nome da equipe) para já ficar 100% no ponto do seu PR?
