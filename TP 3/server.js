// Importamos dotenv 
require('dotenv').config();

// Obtener variables de entorno
const PORT = process.env.PORT;
const MODE = process.env.MODE;

// Mostrar mensaje
console.log(`Servidor iniciado en el puerto ${PORT} en modo ${MODE}`);
