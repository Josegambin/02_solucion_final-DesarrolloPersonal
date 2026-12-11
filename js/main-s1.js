// PUNTO DE ENTRADA. type="module" difiere la ejecución hasta analizar el HTML.
import {
  cargarUsuarios,
  gestionarBorradoUsuario,
} from "./controllers/usuariosController.js";
import { obtenerAccionFila } from "./views/usuariosView.js";
document
  .getElementById("boton-recargar")
  .addEventListener("click", cargarUsuarios);

cargarUsuarios(); // Una única carga inicial.

const accionesTabla = {
  borrar: gestionarBorradoUsuario,
};

document.getElementById("cuerpo-tabla").addEventListener("click", (evento) => {
  const resultado = obtenerAccionFila(evento);
  if (!resultado) return;

  const ejecutarAccion = accionesTabla[resultado.accion];
  if (ejecutarAccion) ejecutarAccion(resultado.id);
});
console.log("2. main-s1: la petición sigue en curso (normalmente)");
