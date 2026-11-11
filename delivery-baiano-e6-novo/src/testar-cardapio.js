
const {
    CARDAPIO,
    buscarProduto,
    listarAtivos
} = require("./dados/cardapio.js");

console.log("Testando o cardápio...");

console.assert(
    CARDAPIO.length >= 6,
    "O cardápio tem pelo menos 6 produtos"
);

console.assert(
    buscarProduto(1).nome === "Acarajé",
    "O ID 1 é o Acarajé"
);

console.assert(
    buscarProduto(99) === undefined,
    "ID inexistente devolve undefined"
);

console.assert(
    listarAtivos().length === 6,
    "5 produtos ativos hoje"
);

console.log(listarAtivos().map((p) => p.nome));

console.log("Fim. Se nenhum Assertion failed apareceu acima, tudo passou.");
