
const http = require("http");

// Lista de jogadores
let jogadores = [
    { id: 1, nome: "Cristiano Ronaldo", clube: "Al Nassr" },
    { id: 2, nome: "Bruno Fernandes", clube: "Manchester United" },
    { id: 3, nome: "Rafael Leao", clube: "AC Milan" }
];

// Criar servidor HTTP
const servidor = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json; charset=utf-8");

    // Página inicial
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200);
        res.end(JSON.stringify({ mensagem: "API de Jogadores de Futebol" }));

    // Listar jogadores
    } else if (req.url === "/jogadores" && req.method === "GET") {
        res.writeHead(200);
        res.end(JSON.stringify(jogadores));

    // Adicionar jogador
    } else if (req.url === "/jogadores" && req.method === "POST") {
        jogadores.push({
            id: 4,
            nome: "Pedro Goncalves",
            clube: "Sporting CP"
        });

        res.writeHead(201);
        res.end(JSON.stringify({ mensagem: "Jogador adicionado!" }));

    // URL não encontrada
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ erro: "Pagina nao encontrada" }));
    }
});

// Iniciar servidor
servidor.listen(6004, () => {
    console.log("Servidor a funcionar em http://localhost:6004");
});
