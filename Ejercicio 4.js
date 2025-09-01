/*
  Ejercicio 4: Ordenar números de menor a mayor desde consola
*/

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa números separados por comas (ej. 5,3,8,1): ", (input) => {
  const numeros = input.split(",").map(Number); // Convertimos a número
  const ordenado = numeros.sort((a, b) => a - b);
  console.log("Arreglo ordenado:", ordenado);
  rl.close();
});
