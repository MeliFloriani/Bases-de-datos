const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const config = require('./config');

// Configurar Yargs para leer el argumento --saludo
const argv = yargs(hideBin(process.argv))
  .option('saludo', {
    alias: 's',
    type: 'string',
    demandOption: true,
    describe: 'Mensaje de saludo'
  })
  .help()
  .argv;

// Mostrar mensaje final
console.log(
  `Servidor corriendo en el puerto ${config.port} (modo ${config.mode}): ${argv.saludo}`
);
