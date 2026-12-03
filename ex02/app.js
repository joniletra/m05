
const fs = require("fs");

// 1 - Escrever um ficheiro
fs.writeFileSync("texto.txt", "Booooas, como estás?");
console.log("Ficheiro criado com sucesso!");

// 2 - Ler o ficheiro
let texto = fs.readFileSync("texto.txt", "utf8");
console.log("Conteudo:", texto);

// 3 - Atualizar o ficheiro
fs.appendFileSync("texto.txt", "\nVamos aprender Node.js!");
console.log("Ficheiro atualizado com sucesso!");

// 4 - Ler o ficheiro atualizado
texto = fs.readFileSync("texto.txt", "utf8");
console.log("Novo conteudo:", texto);

// 5 - Eliminar o ficheiro
fs.unlinkSync("texto.txt");
console.log("Ficheiro eliminado com sucesso!");
