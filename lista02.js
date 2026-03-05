const leia = require('readline-sync');

let menores21 = 0
let maiores50= 0
let idade = 0

idade = leia.questionInt("digite uma idade:  ")

while (idade >= 0) {
    if (idade < 21) {
        menores21++;
    }

    if (idade > 50) {
        maiores50++;
    }

    idade = leia.questionInt("digite uma idade: ")
}

console.log(`total número de pessoas menores de 21 anos: ${menores21}` );
console.log(`total número de pessoas maiores de 50 anos: ${maiores50}` )
