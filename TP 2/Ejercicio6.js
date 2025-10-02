// logger.js
const fs = require("fs");
const path = require("path");

// Ruta del directorio y archivo
const dirPath = path.join(__dirname, "logs");
const logFilePath = path.join(dirPath, "app.log");

// Función para asegurarse de que exista el directorio y el archivo
function inicializarLog() {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
    console.log("📂 Directorio 'logs' creado.");
  }
  
  if (!fs.existsSync(logFilePath)) {
    fs.writeFileSync(logFilePath, "");
    console.log("📝 Archivo 'app.log' creado.");
  }
}

// Función para registrar la ejecución
function registrarEjecucion() {
  const fechaHora = new Date().toLocaleString();
  const mensaje = `${fechaHora} - Ejecución exitosa\n`;
  fs.appendFileSync(logFilePath, mensaje);
  console.log("✅ Ejecución registrada en app.log");
}

// Función para leer las últimas 5 ejecuciones
function mostrarUltimasEjecuciones() {
  const contenido = fs.readFileSync(logFilePath, "utf8");
  const lineas = contenido.trim().split("\n");

  const ultimas5 = lineas.slice(-5);
  
  console.log("\n📋 Últimas 5 ejecuciones:");
  ultimas5.forEach((linea, i) => {
    console.log(`${i + 1}. ${linea}`);
  });
}

// Programa principal
inicializarLog();
registrarEjecucion();
mostrarUltimasEjecuciones();
