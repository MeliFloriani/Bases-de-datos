// Ejercicio 3

const fs = require('fs');
const archivo = "contactos.json";

// 1. Función para agregar un contacto
function agregarContacto(nombre, telefono, email) {
  fs.readFile(archivo, "utf8", (err, data) => {
    if (err) throw err;

    let contactos = JSON.parse(data); // convertir JSON a array de objetos
    contactos.push({ nombre, telefono, email });

    fs.writeFile(archivo, JSON.stringify(contactos, null, 4), (err) => {
      if (err) throw err;
      console.log(`Contacto agregado: ${nombre}`);
    });
  });
}

// 2. Función para mostrar todos los contactos
function mostrarContactos() {
  fs.readFile(archivo, "utf8", (err, data) => {
    if (err) throw err;

    let contactos = JSON.parse(data);
    console.log("📒 Lista de contactos:");
    contactos.forEach((c, i) => {
      console.log(`${i + 1}. ${c.nombre} | Tel: ${c.telefono} | Email: ${c.email}`);
    });
  });
}

// 3. Función para eliminar un contacto por nombre
function eliminarContacto(nombre) {
  fs.readFile(archivo, "utf8", (err, data) => {
    if (err) throw err;

    let contactos = JSON.parse(data);
    const nuevosContactos = contactos.filter(c => c.nombre !== nombre);

    fs.writeFile(archivo, JSON.stringify(nuevosContactos, null, 4), (err) => {
      if (err) throw err;
      console.log(`Contacto eliminado: ${nombre}`);
    });
  });
}

// Código de prueba
agregarContacto("Carlos López", "987-654-3210", "carlos@example.com");

setTimeout(() => {
  mostrarContactos();

  setTimeout(() => {
    eliminarContacto("Juan Pérez");

    setTimeout(() => {
      mostrarContactos();
    }, 1000);
  }, 1000);
}, 1000);
