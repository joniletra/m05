
const express = require("express");
const app = express();

const PORT = 6007;

app.use(express.json());

// Lista de jogadores
let jogadores = [
    { id: 1, nome: "Cristiano Ronaldo", clube: "Al Nassr" },
    { id: 2, nome: "Bruno Fernandes", clube: "Manchester United" },
    { id: 3, nome: "Rafael Leao", clube: "AC Milan" }
];

// GET - Listar todos os jogadores
app.get("/jogadores", (req, res) => {
    res.status(200).json(jogadores);
});

// GET - Procurar jogador pelo ID
app.get("/jogadores/:id", (req, res) => {
    const jogador = jogadores.find(j => j.id === Number(req.params.id));

    if (!jogador) {
        return res.status(404).json({ erro: "Jogador nao encontrado" });
    }

    res.status(200).json(jogador);
});

// POST - Adicionar jogador
app.post("/jogadores", (req, res) => {
    const novoJogador = {
        id: jogadores.length > 0
            ? Math.max(...jogadores.map(j => j.id)) + 1
            : 1,
        nome: req.body.nome,
        clube: req.body.clube
    };

    if (!novoJogador.nome || !novoJogador.clube) {
        return res.status(400).json({ erro: "Nome e clube obrigatorios" });
    }

    jogadores.push(novoJogador);
    res.status(201).json(novoJogador);
});

// PUT - Substituir os dados de um jogador
app.put("/jogadores/:id", (req, res) => {
    const jogador = jogadores.find(j => j.id === Number(req.params.id));

    if (!jogador) {
        return res.status(404).json({ erro: "Jogador nao encontrado" });
    }

    if (!req.body.nome || !req.body.clube) {
        return res.status(400).json({ erro: "Nome e clube obrigatorios" });
    }

    jogador.nome = req.body.nome;
    jogador.clube = req.body.clube;

    res.status(200).json(jogador);
});

// PATCH - Atualizar alguns dados de um jogador
app.patch("/jogadores/:id", (req, res) => {
    const jogador = jogadores.find(j => j.id === Number(req.params.id));

    if (!jogador) {
        return res.status(404).json({ erro: "Jogador nao encontrado" });
    }

    if (req.body.nome !== undefined) {
        jogador.nome = req.body.nome;
    }

    if (req.body.clube !== undefined) {
        jogador.clube = req.body.clube;
    }

    res.status(200).json(jogador);
});

// DELETE - Eliminar jogador
app.delete("/jogadores/:id", (req, res) => {
    const posicao = jogadores.findIndex(j => j.id === Number(req.params.id));

    if (posicao === -1) {
        return res.status(404).json({ erro: "Jogador nao encontrado" });
    }

    jogadores.splice(posicao, 1);
    res.status(200).json({ mensagem: "Jogador eliminado!" });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor a funcionar em http://localhost:" + PORT);
});
