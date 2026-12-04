
Trabalho realizado por: *João Letra*, número **13151**. Informática, 04/12/2026.

# Módulo 05 - Node.js e Express

Este repositório contém os 12 exercícios práticos realizados no âmbito do Módulo 05 da unidade curricular de Programação Web.

Os exercícios têm como objetivo aplicar os conceitos fundamentais de Node.js e Express, incluindo manipulação de ficheiros, JSON, servidores HTTP, APIs, bases de dados e autenticação.

---

## Exercícios Realizados

- **ex01** — First Node Program (Nível L1)
- **ex02** — File System (Nível L2)
- **ex03** — JSON Data Manager (Nível L2)
- **ex04** — HTTP Server (Nível L3)
- **ex05** — First Express API (Nível L1)
- **ex06** — Routes and Parameters (Nível L2)
- **ex07** — CRUD API (Nível L3)
- **ex08** — Middleware (Nível L3)
- **ex09** — Database (Nível L1)
- **ex10** — Node Base de Dados SQL (Nível L3)
- **ex11** — User Registration (Nível L2)
- **ex12** — Login (Nível L3)

---

## Tomadas de Decisão e Aspetos Técnicos

### ex01 — First Node Program

- **Node.js:** Criação de um programa JavaScript executado através do terminal.
- **Argumentos:** Utilização de `process.argv` para receber nomes introduzidos na linha de comandos.
- **Validação:** Apresentação de uma mensagem quando nenhum nome é introduzido.

### ex02 — File System

- **Módulo fs:** Utilização do módulo File System do Node.js.
- **Ficheiros:** Implementação das operações de criação, leitura, atualização e eliminação.
- **Operações:** Utilização de `writeFileSync()`, `readFileSync()`, `appendFileSync()` e `unlinkSync()`.

### ex03 — JSON Data Manager

- **JSON:** Criação de um ficheiro `jogadores.json` para guardar jogadores de futebol.
- **Operações:** Implementação dos comandos `add`, `list`, `search`, `update` e `remove`.
- **Persistência:** Os jogadores ficam guardados no ficheiro JSON após a execução do programa.
- **Argumentos:** Utilização de `process.argv` para receber comandos no terminal.

### ex04 — HTTP Server

- **Servidor HTTP:** Criação de um servidor utilizando o módulo nativo `http` do Node.js.
- **Rotas:** Implementação de diferentes URLs.
- **Métodos HTTP:** Utilização dos métodos GET e POST.
- **Respostas:** Envio de dados em formato JSON e utilização de códigos HTTP.
- **Restrição:** O exercício foi realizado sem Express.

### ex05 — First Express API

- **Express:** Criação de uma API de jogadores de futebol.
- **GET:** Implementação de rotas para apresentar informações e listar jogadores.
- **JSON:** Envio de respostas através de `res.json()`.
- **Status Codes:** Utilização dos códigos HTTP 200 e 404.
- **Bónus:** Implementação da rota `/health` para verificar se o servidor responde corretamente.

### ex06 — Routes and Parameters

- **API:** Criação de uma API de livros relacionados com jogadores de futebol.
- **Rotas:** Implementação de `/api/books` e `/api/books/:id`.
- **Parâmetros:** Utilização de `req.params.id` para obter o ID do livro.
- **Pesquisa:** Utilização de `find()` para procurar um livro pelo ID.
- **Erros:** Apresentação do código 404 quando o livro não existe.

### ex07 — CRUD API

- **CRUD:** Implementação das operações de criação, consulta, atualização e eliminação de jogadores.
- **GET:** Consultar jogadores.
- **POST:** Adicionar jogadores.
- **PUT:** Substituir os dados de um jogador.
- **PATCH:** Atualizar apenas alguns dados.
- **DELETE:** Eliminar jogadores.
- **JSON:** Utilização de `express.json()` para receber dados.

### ex08 — Middleware

- **Logging:** Criação de middleware para registar os pedidos HTTP recebidos.
- **Autenticação:** Implementação de uma autenticação simulada através de um cabeçalho.
- **Validação:** Verificação dos campos obrigatórios antes de adicionar jogadores.
- **next():** Utilização da função para continuar o processamento do pedido.

### ex09 — Database

- **SQLite:** Criação de uma base de dados para uma biblioteca.
- **Tabelas:** Criação das tabelas `books`, `authors` e `categories`.
- **Relações:** Utilização de chaves primárias e estrangeiras.
- **SQL:** Utilização de `CREATE TABLE`, `INSERT INTO` e `SELECT`.
- **Node.js:** Utilização de `node:sqlite` para criar e consultar a base de dados sem aplicações externas.

### ex10 — Node Base de Dados SQL

- **Express:** Criação de uma API ligada à base de dados SQLite.
- **Conexão:** Utilização da base de dados criada no EX09.
- **Pool:** Utilização de `generic-pool` para gerir ligações à base de dados.
- **Queries:** Execução de consultas SQL para obter livros e autores.
- **Parâmetros:** Utilização de consultas parametrizadas para procurar livros pelo ID.

### ex11 — User Registration

- **Registo:** Criação de uma API para registar utilizadores.
- **Dados:** Utilização de username, email e password.
- **Validação:** Verificação dos campos obrigatórios e do tamanho mínimo da password.
- **Hashing:** Utilização de `bcryptjs` para criar hashes das passwords.
- **Segurança:** As passwords não são devolvidas nas respostas da API.

### ex12 — Login

- **Registo:** Implementação da rota `POST /api/auth/register`.
- **Login:** Implementação da rota `POST /api/auth/login`.
- **Autenticação:** Verificação do email e da password.
- **Hashing:** Utilização de `bcrypt.hash()` e `bcrypt.compare()`.
- **Validação:** Verificação das credenciais introduzidas.
- **Respostas:** Apresentação de mensagens de sucesso ou erro.

---

## Tecnologias Utilizadas

- **Node.js** — Execução de JavaScript fora do navegador.
- **JavaScript** — Desenvolvimento dos programas.
- **Express** — Criação de servidores e APIs.
- **JSON** — Armazenamento e troca de dados.
- **HTTP** — Comunicação entre cliente e servidor.
- **SQLite** — Armazenamento de dados em bases de dados.
- **SQL** — Criação de tabelas e consultas.
- **bcryptjs** — Hashing de passwords.
- **generic-pool** — Gestão de ligações à base de dados.
- **Git e GitHub** — Organização e armazenamento dos exercícios.

---

## Execução dos Exercícios

Os exercícios EX01, EX02, EX03 e EX09 são executados através do terminal com Node.js.

Nos exercícios que utilizam servidores HTTP ou Express, é necessário executar `node app.js` dentro da pasta correspondente e manter o terminal aberto.

Cada servidor utiliza uma porta diferente para evitar conflitos entre os exercícios.

Nos projetos Express, as dependências são instaladas através do comando `npm install`.

A pasta `node_modules` é excluída do Git através do ficheiro `.gitignore`.
