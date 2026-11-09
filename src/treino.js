console.log("Oi, node!");

const PRECO_VATAPA =1500;
let quantidade = 1;
console.log(quantidade);
quantidade = 3
console.log(quantidade)

const prato = "Vatapá";
const temEstoque = true;
const cupom = null;
let observacao;

console.log(typeof PRECO_VATAPA, typeof prato, typeof temEstoque)
console.log(cupom, observacao);

console.log(`${quantidade} x ${prato}`);

const PRECO_ACARAJE = 1200;
const PRECO_COCADA = 600;

const subtotal = PRECO_VATAPA *quantidade + PRECO_COCADA * 2;
console.log(subtotal);
console.log(10 % 3)

const PEDIDO_MINIMO = 3000;
const hora = 21;
const atinguiuMinimo = subtotal>=PEDIDO_MINIMO;
const dentroDoHorario = hora >= 11 && hora < 22;
console.log(atinguiuMinimo, dentroDoHorario, atinguiuMinimo && dentroDoHorario)
console.log(2 == '2', 2 === "2")