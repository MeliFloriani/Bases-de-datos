// copiarArchivo.js
const fs = require("fs");

// Obtenemos los parámetros desde la línea de comandos
const [,, archivoOrigen, archivoDestino] = process.argv;

// Verificamos que se pasaron los dos parámetros
if (!archivoOrigen || !archivoDestino) {
  console.error("❌ Debes indicar archivo de origen y archivo de destino.");
  console.error("Ejemplo: node copiarArchivo.js origen.txt destino.txt");
  process.exit(1);
}

// Verificamos si el archivo de origen existe
if (!fs.existsSync(archivoOrigen)) {
  console.error(`❌ El archivo de origen "${archivoOrigen}" no existe.`);
  process.exit(1);
}

// Copiamos el archivo
try {
  fs.copyFileSync(archivoOrigen, archivoDestino);
  console.log(`✅ Se copió el contenido de "${archivoOrigen}" a "${archivoDestino}".`);
} catch (error) {
  console.error("❌ Error al copiar el archivo:", error.message);
}

// Ejecutar comando "node Ejercicio5.js archivo.txt archivo1.txt"