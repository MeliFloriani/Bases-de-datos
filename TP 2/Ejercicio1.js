// Ejercicio 1

const fs = require('fs');

// función para obtener la fecha/hora formateada
function getDateTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  return `[${year}-${month}-${day} ${hours}:${minutes}:${seconds}]`;
}

// escribir "Inicio del programa"
fs.appendFile("log.txt", `${getDateTime()} - Inicio del programa\n`, (error) => {
  if (error) return console.log("No se pudo crear el archivo: ", error);
  console.log("Inicio del programa escrito en log.txt");
});

// escribir "Ejecutando tarea..."
fs.appendFile("log.txt", `${getDateTime()} - Ejecutando tarea...\n`, (error) => {
  if (error) return console.log("No se pudo crear el archivo: ", error);
  console.log("Ejecutando tarea escrito en log.txt");
});

// después de 5 segundos, escribir "Tarea completada"
setTimeout(() => {
  fs.appendFile("log.txt", `${getDateTime()} - Tarea completada\n`, (error) => {
    if (error) return console.log("No se pudo crear el archivo: ", error);
    console.log("Tarea completada escrita en log.txt");
  });
}, 5000);
