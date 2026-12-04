
const express = require("express");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = 6011;

app.use(express.json());

// Lista de utilizadores
const utilizadores = [];

// POST - Registar utilizador
app.post("/api/users", async (req, res) => {
    const { username, email, password } = req.body;

    // Validar os dados
    if (
        typeof username !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !username.trim() ||
        !email.includes("@") ||
        password.length < 8
    ) {
        return res.status(400).json({
            erro: "Dados invalidos. A password deve ter pelo menos 8 caracteres."
        });
    }

    // Verificar se o email ja existe
    const existe = utilizadores.find(u => u.email === email);

    if (existe) {
        return res.status(400).json({
            erro: "Email ja registado"
        });
    }

    // Criar hash da password
    const passwordHash = await bcrypt.hash(password, 10);

    // Criar utilizador
    const utilizador = {
        id: utilizadores.length + 1,
        username: username,
        email: email,
        passwordHash: passwordHash
    };

    utilizadores.push(utilizador);

    res.status(201).json({
        mensagem: "Utilizador registado com sucesso!",
        id: utilizador.id,
        username: utilizador.username,
        email: utilizador.email
    });
});

// GET - Listar utilizadores sem mostrar passwords
app.get("/api/users", (req, res) => {
    const lista = utilizadores.map(u => ({
        id: u.id,
        username: u.username,
        email: u.email
    }));

    res.status(200).json(lista);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor a funcionar em http://localhost:" + PORT);
});
