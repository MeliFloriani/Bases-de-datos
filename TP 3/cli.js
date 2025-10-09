// cli.js
const fs = require("fs");
const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");
const { suma, resta, multiplicacion, division } = require("./math.js");

yargs(hideBin(process.argv))
  .command({
    command: "saludar",
    describe: "Muestra un saludo personalizado",
    builder: {
      nombre: {
        describe: "Nombre de la persona",
        demandOption: true,
        alias: "n",
        type: "string",
      },
    },
    handler(argv) {
      console.log(`¡Hola, ${argv.nombre}!`);
    },
  })
  .command({
    command: "despedir",
    describe: "Muestra una despedida personalizada",
    builder: {
      nombre: {
        describe: "Nombre de la persona",
        demandOption: true,
        alias: "n",
        type: "string",
      },
    },
    handler(argv) {
      console.log(`¡Hasta luego, ${argv.nombre}!`);
    },
  })
  .command({
    command: "calcular",
    describe: "Realiza una operación matemática",
    builder: {
      operacion: {
        describe: "Tipo de operación (suma, resta, multiplicacion, division)",
        demandOption: true,
        alias: "o",
        type: "string",
      },
      n1: { describe: "Primer número", demandOption: true, type: "number" },
      n2: { describe: "Segundo número", demandOption: true, type: "number" },
    },
    handler(argv) {
      try {
        const { operacion, n1, n2 } = argv;
        let resultado;

        switch (operacion) {
          case "suma":
            resultado = suma(n1, n2);
            break;
          case "resta":
            resultado = resta(n1, n2);
            break;
          case "multiplicacion":
            resultado = multiplicacion(n1, n2);
            break;
          case "division":
            resultado = division(n1, n2);
            break;
          default:
            throw new Error("Operación no válida. Usa: suma, resta, multiplicacion o division.");
        }

        console.log(`Resultado de la ${operacion}: ${resultado}`);
      } catch (error) {
        console.error(`Error: ${error.message}`);
      }
    },
  })
  .command({
    command: "leer-json",
    describe: "Lee y muestra el contenido de un archivo JSON",
    builder: {
      archivo: {
        describe: "Ruta del archivo JSON",
        demandOption: true,
        alias: "a",
        type: "string",
      },
    },
    handler(argv) {
      try {
        const contenido = fs.readFileSync(argv.archivo, "utf-8");
        const jsonData = JSON.parse(contenido);
        console.log("📄 Contenido del JSON:");
        console.log(jsonData);
      } catch (error) {
        console.error(`Error al leer el archivo: ${error.message}`);
      }
    },
  })
  .help()
  .alias("help", "h")
  .version("1.0.0")
  .alias("version", "v")
  .demandCommand(1, "Debes ingresar al menos un comando válido.")
  .argv;

