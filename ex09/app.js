
const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");

// Criar ou abrir a base de dados
const db = new DatabaseSync("biblioteca.db");

// Ler o ficheiro SQL
const sql = fs.readFileSync("biblioteca.sql", "utf8");

// Executar o SQL apenas na primeira criação
const tabelas = db.prepare(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'books'"
).get();

if (!tabelas) {
    db.exec(sql);
    console.log("Base de dados criada com sucesso!");
} else {
    console.log("Base de dados ja existe!");
}

// Mostrar os livros
const livros = db.prepare("SELECT * FROM books").all();

console.log("Livros:", livros);

db.close();
