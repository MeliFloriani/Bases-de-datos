const fs = require("fs");

// Tomar los argumentos de la consola
const args = process.argv.slice(2); 
if (args.length < 2) {
  console.log("Uso: node contadorPalabras.js <archivo> <palabra>");
  process.exit(1);
}

const archivo = args[0];
const palabra = args[1].toLowerCase(); // pasamos todo a minúscula para comparar

// 1. Leer el archivo
fs.readFile(archivo, "utf8", (err, data) => {
  if (err) {
    console.error(`Error al leer el archivo: ${err.message}`);
    process.exit(1);
  }

  // 2. Normalizar texto: pasarlo a minúsculas y quitar signos de puntuación
  const texto = data.toLowerCase().replace(/[.,!?]/g, "");

  // 3. Dividir el texto en palabras y contar
  const palabras = texto.split(/\s+/);
  const contador = palabras.filter(p => p === palabra).length;

  // 4. Mostrar el resultado
  console.log(`La palabra "${palabra}" aparece ${contador} veces en el archivo "${archivo}".`);
});


//Ejecutar comando "node Ejercicio4.js archivo.txt palabras"

