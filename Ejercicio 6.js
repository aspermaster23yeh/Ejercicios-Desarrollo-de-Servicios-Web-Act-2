/*
  Ejercicio 6: Filtrar elementos mayores a un número dado
*/

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa números separados por comas: ", (numsInput) => {
  rl.question("¿Mostrar solo los números mayores a...? ", (valorInput) => {
    const numeros = numsInput.split(",").map(Number);
    const valor = Number(valorInput);
    const filtrados = numeros.filter(num => num > valor);
    console.log(`Números mayores a ${valor}:`, filtrados);
    rl.close();
  });
});
