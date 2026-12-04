
const express = require("express");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = 6012;

app.use(express.json());

// Lista de utilizadores
const utilizadores = [];

// POST - Registar utilizador
app.post("/api/auth/register", async (req, res) => {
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
            erro: "Dados invalidos"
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

    // Guardar utilizador
    const utilizador = {
        id: utilizadores.length + 1,
        username,
        email,
        passwordHash
    };

    utilizadores.push(utilizador);

    res.status(201).json({
        mensagem: "Utilizador registado com sucesso!"
    });
});

// POST - Login
app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            erro: "Email e password obrigatorios"
        });
    }

    // Procurar utilizador
    const utilizador = utilizadores.find(u => u.email === email);

    if (!utilizador) {
        return res.status(401).json({
            erro: "Email ou password incorretos"
        });
    }

    // Comparar password com o hash guardado
    const correta = await bcrypt.compare(password, utilizador.passwordHash);

    if (!correta) {
        return res.status(401).json({
            erro: "Email ou password incorretos"
        });
    }

    res.status(200).json({
        mensagem: "Login efetuado com sucesso!",
        username: utilizador.username
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor a funcionar em http://localhost:" + PORT);
});
