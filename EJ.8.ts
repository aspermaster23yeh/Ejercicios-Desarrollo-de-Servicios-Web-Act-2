/*
  Ejercicio 8: Buscar si un nombre está en un arreglo
*/

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa una lista de nombres separados por comas: ", (lista) => {
  rl.question("¿Qué nombre deseas buscar?: ", (nombreBuscado) => {
    const arreglo = lista.split(",").map(str => str.trim());
    if (arreglo.includes(nombreBuscado)) {
      console.log(`El nombre "${nombreBuscado}" SÍ está en el arreglo.`);
    } else {
      console.log(`El nombre "${nombreBuscado}" NO está en el arreglo.`);
    }
    rl.close();
  });
});
