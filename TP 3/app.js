const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

const argv = yargs(hideBin(process.argv))
  .option('nombre', {
    alias: 'n',
    type: 'string',
    demandOption: true,
    describe: 'Nombre de la persona',
  })
  .option('edad', {
    alias: 'e',
    type: 'number',
    demandOption: true,
    describe: 'Edad de la persona',
  })
  .check((argv) => {
    if (!argv.nombre) {
      throw new Error('El nombre es obligatorio.');
    }
    if (isNaN(argv.edad) || argv.edad <= 0) {
      throw new Error('La edad debe ser mayor que 0.');
    }
    return true;
  })
  .help()
  .argv;

console.log(`Hola ${argv.nombre}, tenés ${argv.edad} años.`);

