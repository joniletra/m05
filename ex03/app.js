
const fs = require("fs");
const ficheiro = "jogadores.json";

// Criar o ficheiro se não existir
if (!fs.existsSync(ficheiro)) {
    fs.writeFileSync(ficheiro, "[]");
}

// Ler os jogadores
let jogadores = JSON.parse(fs.readFileSync(ficheiro, "utf8"));

const comando = process.argv[2];
const nome = process.argv[3];
const novoNome = process.argv[4];

// Adicionar jogador
if (comando === "add") {
    jogadores.push(nome);
    console.log("Jogador adicionado!");

// Listar jogadores
} else if (comando === "list") {
    console.log("Jogadores:", jogadores);

// Procurar jogador
} else if (comando === "search") {
    if (jogadores.includes(nome)) {
        console.log("Jogador encontrado!");
    } else {
        console.log("Jogador não encontrado!");
    }

// Atualizar jogador
} else if (comando === "update") {
    const posicao = jogadores.indexOf(nome);

    if (posicao !== -1) {
        jogadores[posicao] = novoNome;
        console.log("Jogador atualizado!");
    } else {
        console.log("Jogador não encontrado!");
    }

// Remover jogador
} else if (comando === "remove") {
    const posicao = jogadores.indexOf(nome);

    if (posicao !== -1) {
        jogadores.splice(posicao, 1);
        console.log("Jogador removido!");
    } else {
        console.log("Jogador não encontrado!");
    }

} else {
    console.log("Comando inválido!");
}

// Guardar os dados no JSON
fs.writeFileSync(ficheiro, JSON.stringify(jogadores, null, 2));
