
const express = require("express");
const app = express();

const PORT = 6006;

// Lista de livros sobre jogadores de futebol
const livros = [
    { id: 1, titulo: "Cristiano Ronaldo", autor: "Guillem Balague" },
    { id: 2, titulo: "Messi", autor: "Guillem Balague" },
    { id: 3, titulo: "I Am Zlatan Ibrahimovic", autor: "Zlatan Ibrahimovic" }
];

// Listar todos os livros
app.get("/api/books", (req, res) => {
    res.status(200).json(livros);
});

// Procurar um livro pelo ID
app.get("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);

    const livro = livros.find(l => l.id === id);

    if (livro) {
        res.status(200).json(livro);
    } else {
        res.status(404).json({
            erro: "Livro nao encontrado"
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor a funcionar em http://localhost:" + PORT);
});
