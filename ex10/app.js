
const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const genericPool = require("generic-pool");
const path = require("path");

const app = express();
const PORT = 6010;

// Caminho da base de dados
const caminho = path.join(__dirname, "biblioteca.db");

// Pool de ligacoes SQLite
const pool = genericPool.createPool({
    create: () => new DatabaseSync(caminho),
    destroy: (db) => db.close()
}, {
    min: 0,
    max: 2
});

// GET - Listar todos os livros
app.get("/api/books", async (req, res) => {
    let db;

    try {
        db = await pool.acquire();

        const livros = db.prepare("SELECT * FROM books").all();

        res.status(200).json(livros);
    } catch (erro) {
        res.status(500).json({ erro: "Erro na base de dados" });
    } finally {
        if (db) await pool.release(db);
    }
});

// GET - Procurar um livro pelo ID
app.get("/api/books/:id", async (req, res) => {
    let db;

    try {
        db = await pool.acquire();

        const livro = db.prepare(
            "SELECT * FROM books WHERE id = ?"
        ).get(req.params.id);

        if (!livro) {
            return res.status(404).json({
                erro: "Livro nao encontrado"
            });
        }

        res.status(200).json(livro);
    } catch (erro) {
        res.status(500).json({ erro: "Erro na base de dados" });
    } finally {
        if (db) await pool.release(db);
    }
});

// GET - Listar autores
app.get("/api/authors", async (req, res) => {
    let db;

    try {
        db = await pool.acquire();

        const autores = db.prepare("SELECT * FROM authors").all();

        res.status(200).json(autores);
    } catch (erro) {
        res.status(500).json({ erro: "Erro na base de dados" });
    } finally {
        if (db) await pool.release(db);
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor a funcionar em http://localhost:" + PORT);
});
