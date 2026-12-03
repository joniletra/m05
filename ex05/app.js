
const express = require("express");
const app = express();

const PORT = 6005;

// Lista de jogadores
const jogadores = [
    { id: 1, nome: "Cristiano Ronaldo", clube: "Al Nassr" },
    { id: 2, nome: "Bruno Fernandes", clube: "Manchester United" },
    { id: 3, nome: "Rafael Leao", clube: "AC Milan" }
];

// Página inicial
app.get("/", (req, res) => {
    res.status(200).json({
        mensagem: "API de Jogadores de Futebol"
    });
});

// Listar jogadores
app.get("/jogadores", (req, res) => {
    res.status(200).json(jogadores);
});

// BONUS - Health endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK"
    });
});

// Página não encontrada
app.use((req, res) => {
    res.status(404).json({
        erro: "Pagina nao encontrada"
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor Express em http://localhost:" + PORT);
});
