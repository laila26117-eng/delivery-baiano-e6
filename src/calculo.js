const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const PRATOS = ["Acarajé", "Caruru", "Moqueca de banana", "Bobó de camarão", "Vatapá", "Abara"];
const PRECOS = [1200, 1000, 4200, 3800, 1500, 600]; 
const PEDIDO_MINIMO = 3000;

const qtds = [2, 1, 0, 0, 0, 1];
const bairro = "Barra";
const hora = 12;
const primeiraCompra = false; 
const cupom = "";

let subtotal = 0;
let totalItens = 0;

for (let i = 0; i < PRECOS.length; i++) {
  if (qtds[i] === 0) {
    continue; 
  }

  subtotal += PRECOS[i] * qtds[i];
  totalItens += qtds[i];
  console.log(` ${qtds[i]} x ${PRATOS[i]}`);
}

const palavra = totalItens === 1 ? "item" : "itens";
console.log(`${totalItens} ${palavra}: ${reais.format(subtotal / 100)}`);

let taxa = 0;
switch (bairro) {
  case "Rio Vermelho":
    taxa = 500;
    break;
  case "Barra":
    taxa = 600;
    break;
  case "Pituba":
    taxa = 700;
    break;
  case "Itapuã":
    taxa = 900;
    break;
}

if (taxa === 0) {
  console.log(`Recusado: não entregamos em ${bairro}.`);
} else if (hora < 11 || hora >= 22) {
  console.log("Recusado: pedidos só das 11h às 22h.");
} else if (subtotal < PEDIDO_MINIMO) {
  const falta = PEDIDO_MINIMO - subtotal;
  console.log(`Recusado: faltam ${reais.format(falta / 100)} para o mínimo de ${reais.format(PEDIDO_MINIMO / 100)}.`);
} else {
  const temDesconto = primeiraCompra && cupom === "PRIMEIRA10";
  const desconto = temDesconto ? Math.round((subtotal * 10) / 100) : 0;
  const total = subtotal - desconto + taxa;

  if (desconto > 0) {
    console.log(`Desconto: ${reais.format(-desconto / 100)}`);
  }
  console.log(`Taxa:  ${reais.format(taxa / 100)}`);
  console.log(`Total: ${reais.format(total / 100)}`);
}