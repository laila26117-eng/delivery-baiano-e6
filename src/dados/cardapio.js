
// Cardápio da Dona Ju
// Preços em centavos

const CARDAPIO = [
    { id: 1, nome: "Acarajé", preco: 1290, estoque: 30, ativo: true },
    { id: 2, nome: "Moqueca de banana", preco: 1590, estoque: 20, ativo: true },
    { id: 3, nome: "Bobó de camarão", preco: 2090, estoque: 10, ativo: true },
    { id: 4, nome: "Vatapá", preco: 1090, estoque: 15, ativo: true },
    { id: 5, nome: "Caruru", preco: 1890, estoque: 12, ativo: true },
    { id: 6, nome: "Abará", preco: 1290, estoque: 25, ativo: true }
];

function buscarProduto(id) {
    return CARDAPIO.find((produto) => produto.id === id);
}

function listarAtivos() {
    return CARDAPIO.filter((produto) => produto.ativo);
}

module.exports = {
    CARDAPIO,
    buscarProduto,
    listarAtivos
};
