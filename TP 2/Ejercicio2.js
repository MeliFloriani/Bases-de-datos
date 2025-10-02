// Ejercicio 2

const fs = require('fs');

// función para formatear la fecha y hora
function getDateTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// 1. Crear archivo datos.txt y escribir información
fs.writeFile("datos.txt", "Nombre: Juan Pérez\nEdad: 24\nCarrera: Ingeniería en Sistemas\n", (err) => {
  if (err) throw err;
  console.log("1. Archivo datos.txt creado con éxito.");

  // 2. Leer el archivo datos.txt
  fs.readFile("datos.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("2. Contenido del archivo datos.txt:\n", data);

    // 3. Agregar fecha de modificación
    const fecha = `\nFecha de modificación: ${getDateTime()}`;
    fs.appendFile("datos.txt", fecha, (err) => {
      if (err) throw err;
      console.log("3. Fecha de modificación agregada.");

      // 4. Renombrar el archivo
      fs.rename("datos.txt", "informacion.txt", (err) => {
        if (err) throw err;
        console.log("4. Archivo renombrado a informacion.txt");

        // 5. Eliminar el archivo después de 10 segundos
        setTimeout(() => {
          fs.unlink("informacion.txt", (err) => {
            if (err) throw err;
            console.log("5. Archivo informacion.txt eliminado después de 10 segundos.");
          });
        }, 10000);
      });
    });
  });
});



