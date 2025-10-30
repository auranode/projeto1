
const readline = require('readline-sync');

let salario = readline.question("Digite o valor do salario: ");
salario = salario.trim().replace(/\./g, "").replace(",", ".");
salario = Number(salario);

let abono = readline.question("Digite o valor do abono: ");
abono = abono.trim().replace(/\./g, "").replace(",", ".");
abono = Number(abono);

let soma = salario + abono;

if (Number.isFinite(soma)) {
  console.log(`O valor total: R$ ${soma.toFixed(2)}`);
} else {
  console.log("Erro: digite apenas números válidos.");
}