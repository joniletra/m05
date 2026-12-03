
const nome = process.argv[2];

if (nome) {
    console.log("Olá, " + nome + "!");
} else {
    console.log("Por favor, introduz um nome.");
}
