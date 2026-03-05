const leia = require('readline-sync');

let numero1;
let numero2;

numero1 = leia.questionInt('digite o primeiro número: ')
numero2 = leia.questionInt('digite o segundo número: ')

if (numero1 <= numero2) {
    console.log(`\nNo Intervalo entre ${numero1} e ${numero2}:\n`)

}
else {
    console.log("o intervalo é inválido");

}


      for (let i = numero1; i <= 100; i++) {
    if (i % 3 ===0 && i % 5 === 0) {
        console.log(`${i} é múltiplo de 3 e 5`)
    }
}

