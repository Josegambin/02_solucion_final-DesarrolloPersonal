// PUNTO DE ENTRADA. type="module" difiere la ejecución hasta analizar el HTML.
import { cargarUsuarios } from "./controllers/usuariosController.js";
document.getElementById("boton-recargar").addEventListener("click", cargarUsuarios);
cargarUsuarios(); // Una única carga inicial.
console.log("2. main-s1: la petición sigue en curso (normalmente)");
