/*
  Ejercicio 3: Verificar si una palabra/frase es palíndromo
*/

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa una palabra o frase: ", (entrada) => {
  const limpia = entrada.toLowerCase().replace(/\s+/g, "");
  const invertida = limpia.split("").reverse().join("");

  if (limpia === invertida) {
    console.log(`"${entrada}" es un palíndromo.`);
  } else {
    console.log(`"${entrada}" NO es un palíndromo.`);
  }

  rl.close();
});
