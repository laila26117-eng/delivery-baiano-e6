# delivery-baiano-e6

Projeto de API de delivery para a aula de Back End.

## Regras da Dona Ju

- Pedido mínimo de R$ 30,00 nos itens, sem contar a taxa de entrega.
- Cupom PRIMEIRA10: 10% de desconto nos itens, só na primeira compra.
- Entrega somente nos bairros atendidos, cada um com sua taxa.
- Pedidos das 11h às 22h.
- Pagamento em dinheiro ou Pix, na entrega.

## Como rodar

Na pasta do repositório:

```bash
npm install
npm start
npm run dev
npm test
node src/pedido-agora.js
```

## Salvar e listar pedidos

Para salvar um pedido no arquivo JSON:

```bash
node src/salvar-pedido.js
```

Para listar os pedidos gravados:

```bash
node src/listar-pedidos.js
```

Os pedidos são armazenados em `data/pedidos.json`. A pasta `data/` está no `.gitignore`, portanto os dados locais não são enviados ao Git.

O repositório disponibiliza as funções assíncronas `salvar()`, `listar()` e `buscarPorId()`.

## Bibliotecas

| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| dayjs | ^1.11.23 | Data e hora do pedido em português | MIT |

## npm audit
Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Segurança das dependências

Foi executado o comando `npm audit` para verificar as dependências do projeto.

Resultado: 0 vulnerabilidades encontradas.

Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Testes manuais (Aula 14)

| # | O que fiz | Resultado esperado | Deu certo? |
|---|---|---|---|
| 1 | Apaguei a pasta data e rodei `node src/listar-pedidos.js` | 0 pedido(s) no arquivo | Sim |
| 2 | Rodei `node src/salvar-pedido.js` | Pedido 1 gravado | Sim |
| 3 | Rodei `node src/salvar-pedido.js` novamente | Pedido 2 gravado | Sim |
| 4 | Fechei o terminal, abri outro e rodei `node src/listar-pedidos.js` | Os pedidos 1 e 2 continuaram gravados | Sim |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | Sim |

Todos os testes manuais foram realizados com sucesso.


## Pedidos em arquivo
Os pedidos ficam em data/pedidos.json (fora do Git: cada máquina tem os seus).
node src/salvar-pedido.js # grava um pedido novo, com o próximo número
node src/listar-pedidos.js # mostra os pedidos gravados
## Testes manuais (Aula 14)
| # | O que fiz | Esperado | Deu certo? |
|---|---|---|---|
| 1 | Apaguei a pasta data e rodei node src/listar-pedidos.js | 0 pedido(s) no arquivo | |
| 2 | node src/salvar-pedido.js | Pedido 1 gravado: 3 pratos, R$ 46,00 | |
| 3 | node src/salvar-pedido.js de novo | Pedido 2 gravado | |
| 4 | Fechei o terminal, abri outro e rodei node src/listar-pedidos.js | 2 pedido(s) no
arquivo, #1 e #2 | |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | |

## Banco de dados (PostgreSQL)

Para testar sem instalar nada: [db-fiddle.com](https://www.db-fiddle.com/), escolhendo **Database: PostgreSQL 17**.
Cole o `db/schema.sql` e, logo embaixo, o `db/seed.sql` no painel **Schema SQL**, coloque as consultas 1 a 6 de `db/consultas.sql` no **Query SQL** e clique em **Run**. Cada consulta gera sua tabela de resultado logo abaixo.

Na máquina, é necessário ter **PostgreSQL 16 ou superior** e **pgAdmin 4**.
1. No pgAdmin: **Databases > Create > Database**, com o nome `delivery`.
2. Clique com o botão direito em `delivery` > **Query Tool > Open File** > selecione `db/schema.sql` > aperte **F5**.
3. Abra `db/seed.sql` no **Query Tool** e aperte **F5**.
4. Para testar: abra `db/consultas.sql` e execute **uma consulta por vez** (selecionando o trecho e apertando **F5**). A consulta 7 (`DELETE`) deve falhar de propósito para proteger o histórico do pedido 1; para desativar um prato, use `ativo = false`.

Para recomeçar do zero, rode `db/schema.sql` e `db/seed.sql` novamente.

Pelo `psql` (**SQL Shell**, no Windows), use barras normais (`/`) no caminho dos arquivos:

```sql
\c delivery
\i 'D:/projetos/delivery-baiano-eN/db/schema.sql'
\i 'D:/projetos/delivery-baiano-eN/db/seed.sql'

## Configuração (.env)

O segredo que assina o token do login fica no `.env`, que não vai para o Git.

Na primeira vez, em cada máquina, na pasta do repositório:

```bash
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Cole o resultado no `JWT_SEGREDO` do `.env`. Sem o `.env`, o servidor não liga e avisa o que falta.
## Banco de dados (Supabase)

A API utiliza PostgreSQL hospedado no Supabase para armazenar os usuários e pedidos.

### Configuração do banco

1. Crie uma conta no [Supabase](https://supabase.com/) e tenha acesso ao projeto da equipe.
2. No repositório, copie o arquivo `.env.example` para `.env`.
3. No arquivo `.env`, preencha a variável `DATABASE_URL` com o endereço de conexão do Supabase (Session pooler).
4. Não compartilhe o arquivo `.env` e nunca publique a senha do banco no GitHub.

### Criar as tabelas

1. Acesse o projeto no Supabase.
2. Abra o **SQL Editor**.
3. Abra o arquivo `db/supabase.sql` do repositório.
4. Copie o conteúdo e cole no SQL Editor.
5. Clique em **Run**.

As tabelas `usuarios` e `pedidos` serão criadas no banco.

### Testar a conexão

Na pasta do projeto, execute:

```bash
node src/testar-banco.js
```

Se estiver tudo certo, aparecerá uma mensagem confirmando a conexão e as tabelas `pedidos` e `usuarios`.

### Iniciar a API

Instale as dependências:

```bash
npm install
```

Inicie a API:

```bash
npm run api
```

A API utilizará o banco Supabase configurado no arquivo `.env`.

## Publicação com Docker

### Pré-requisitos
Para executar o sistema localmente com Docker, é necessário ter instalado na máquina:
- **Docker Desktop** (aberto e em execução)
- **Git Bash** (no Windows)

### 1. Configuração das variáveis de ambiente (`.env`)
Na raiz do repositório, crie um arquivo chamado `.env` contendo as variáveis de conexão com o banco e segurança (nunca envie este arquivo para o repositório). Utilize a estrutura abaixo preenchendo com as credenciais reais da equipe:

    DATABASE_URL=postgresql://usuario:senha@host:porta/postgres
    JWT_SEGREDO=sua_chave_secreta_aqui
    PORT=3000

### 2. Geração do certificado HTTPS (autoassinado)
Como o Nginx atende via HTTPS na porta `8443`, gere o certificado local executando o comando abaixo em uma única linha no **Git Bash** (na raiz do projeto):

    mkdir -p nginx/certs && MSYS_NO_PATHCONV=1 openssl req -x509 -nodes -newkey rsa:2048 -days 30 -keyout nginx/certs/chave.pem -out nginx/certs/certificado.pem -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

### 3. Como subir a aplicação
Com o Docker Desktop aberto, execute no terminal:

    docker compose up -d --build

Acesse no navegador: `https://localhost:8443` (ao aparecer o aviso de certificado autoassinado, clique em **Avançado** e **Continuar para localhost**).

### 4. Conferência de funcionamento (D1 a D9)

| # | O que fazer | Esperado | Resultado |
| :--- | :--- | :--- | :--- |
| **D1** | `docker compose ps` | `api` e `nginx` Up | OK — api (Up, porta 3000) e nginx (Up, portas 8080 e 8443) |
| **D2** | `https://localhost:8443` no navegador | abre, depois do aviso | OK — abriu o Delivery com https:// após aceitar o certificado local |
| **D3** | `curl -k https://localhost:8443/produtos` | 200, o cardápio | OK — 200 OK com os 6 pratos do cardápio em JSON |
| **D4** | `curl -I http://localhost:8080` | 301, Location: `https://localhost:8443/` | OK — 301 Moved Permanently redirecionando para `https://localhost:8443/` |
| **D5** | cadastro e login | 201 e 200, com o token | OK — 201 Created no cadastro e 200 OK com token JWT no login |
| **D6** | `curl -k https://localhost:8443/pedidos` (sem token) | 401 | OK — 401 Unauthorized ("faça login para continuar") |
| **D7** | um pedido como cliente | 201, e a linha aparece no Supabase | OK — 201 Created (pedido #2, total R$ 44,70) gravado no Supabase |
| **D8** | F12 e Ctrl+Shift+M (modo celular) | a tela cabe no celular | OK — layout adaptado à tela mobile sem quebra |
| **D9** | `docker compose restart api` e o D3 de novo | 200, e os pedidos continuam lá | OK — 200 OK no cardápio e pedido #2 persistido em `/pedidos/meus` |

### 5. Como parar a aplicação
Para encerrar e remover os containers (os dados permanecem salvos no Supabase):

    docker compose down
