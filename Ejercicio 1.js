/*
  Nombre: Sergio Michael Robles Zambrano
  No. Control: 20400810
  Materia: Desarrollo de Servicios Web
  Ejercicio 1: Conteo de caracteres desde consola
*/

const readline = require('readline');

// Creamos la interfaz para leer desde consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa una cadena de texto para contar los caracteres: ", (cadena) => {
  const cantidad = cadena.length; // .length cuenta caracteres incluyendo espacios
  console.log(`La cadena tiene ${cantidad} caracteres.`);
  rl.close(); // Cerramos la entrada una vez terminado
});
