/*
  Ejercicio 2: Reversión de cadena (invertir orden de palabras)
*/

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa una frase: ", (frase) => {
  const palabrasInvertidas = frase.split(" ").reverse().join(" ");
  console.log(`Frase en orden inverso: ${palabrasInvertidas}`);
  rl.close();
});
