const leia = require('readline-sync');

let Nota1
let Nota2
let Nota3
let Nota4


Nota1 = leia.questionInt("\nDigite o valor da primeira nota: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + Nota1);

Nota2 = leia.questionInt("\nDigite o valor da segunda nota: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + Nota2);

Nota3 = leia.questionInt("\nDigite o valor da terceira nota: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + Nota3);

Nota4 = leia.questionInt("\nDigite o valor da quarta nota: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + Nota4);

let media = (Nota1 + Nota2 + Nota3 + Nota4) / 4
console.log("A média das notas é " + media);
