/*
  Ejercicio 5: Sumar elementos de un arreglo de números
*/

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa números separados por comas (ej. 2,4,6,8): ", (input) => {
  const numeros = input.split(",").map(Number);
  const suma = numeros.reduce((total, num) => total + num, 0);
  console.log("Suma total:", suma);
  rl.close();
});
