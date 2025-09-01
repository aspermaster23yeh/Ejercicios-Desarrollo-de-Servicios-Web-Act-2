/*
  Ejercicio 7: Concatenar dos listas de palabras
*/

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa la primera lista de palabras (separadas por comas): ", (input1) => {
  rl.question("Ingresa la segunda lista de palabras: ", (input2) => {
    const arr1 = input1.split(",");
    const arr2 = input2.split(",");
    const combinado = arr1.concat(arr2);
    console.log("Arreglo combinado:", combinado);
    rl.close();
  });
});
