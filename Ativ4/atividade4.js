const leia = require('readline-sync');

let n1
let n2
let n3
let n4


n1 = leia.questionInt("\nDigite um número: ", {limitMessage: 'Digite um numero inteiro'});
n2 = leia.questionInt("\nDigite um número: ", {limitMessage: 'Digite um numero inteiro'});
n3 = leia.questionInt("\nDigite um número: ", {limitMessage: 'Digite um numero inteiro'});
n4 = leia.questionInt("\nDigite um número: ", {limitMessage: 'Digite um numero inteiro'});

diferença = (n1 * n2) - (n3 * n4)

console.log("A diferença do produto é " + diferença)
