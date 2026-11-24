
import {
    CARDAPIO,
    buscarProduto,
    listarAtivos
} from "./dados/cardapio.js";

console.log("Testando o cardÃ¡pio...");

console.assert(
    CARDAPIO.length >= 6,
    "O cardÃ¡pio tem pelo menos 6 produtos"
);

console.assert(
    buscarProduto(1).nome === "Acaraj\u00e9",
    "O ID 1 Ã© o Acaraj\u00e9"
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



