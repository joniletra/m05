
const express = require("express");
const app = express();

const PORT = 6008;

app.use(express.json());

// Lista de jogadores
let jogadores = [
    { id: 1, nome: "Cristiano Ronaldo", clube: "Al Nassr" },
    { id: 2, nome: "Bruno Fernandes", clube: "Manchester United" },
    { id: 3, nome: "Rafael Leao", clube: "AC Milan" }
];

// Middleware 1 - Logging
function logging(req, res, next) {
    console.log(req.method, req.url);
    next();
}

// Middleware 2 - Autenticacao simulada
function autenticacao(req, res, next) {
    if (req.headers["authorization"] === "1234") {
        next();
    } else {
        res.status(401).json({ erro: "Nao autorizado" });
    }
}

// Middleware 3 - Validacao
function validacao(req, res, next) {
    if (!req.body.nome || !req.body.clube) {
        return res.status(400).json({
            erro: "Nome e clube sao obrigatorios"
        });
    }

    next();
}

// Aplicar logging a todos os pedidos
app.use(logging);

// GET - Listar jogadores
app.get("/jogadores", (req, res) => {
    res.status(200).json(jogadores);
});

// POST - Adicionar jogador
app.post("/jogadores", autenticacao, validacao, (req, res) => {
    const novoJogador = {
        id: jogadores.length + 1,
        nome: req.body.nome,
        clube: req.body.clube
    };

    jogadores.push(novoJogador);
    res.status(201).json(novoJogador);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor a funcionar em http://localhost:" + PORT);
});
