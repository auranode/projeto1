const leia = require('readline-sync');

let salbru
let adcnot
let he
let descontos


salbru = leia.questionInt("\nDigite o valor da sua remuneração: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + salbru);

adcnot = leia.questionInt("\nDigite o valor do adicional noturno: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + adcnot);

he = leia.questionInt("\nDigite o valor das horas extras: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + he);

descontos = leia.questionInt("\nDigite o valor dos descontos: ", {limitMessage: 'Digite um numero inteiro'});
console.log("O valor inteiro digitado foi: " + descontos);

let total = (salbru + adcnot + he - descontos)
console.log("Sua remuneração bruta é " + total);