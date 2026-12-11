// Punto de entrada exclusivo de la sesión 2: misma vista, nuevo controlador.
import {
  cargarPanelCompleto,
  gestionarBorradoUsuario,
} from "./controllers/promesasController.js";
import { obtenerAccionFila } from "./views/usuariosView.js";

const accionesTabla = {
  borrar: gestionarBorradoUsuario,
};

document
  .getElementById("boton-recargar")
  .addEventListener("click", cargarPanelCompleto);

document.getElementById("cuerpo-tabla").addEventListener("click", (evento) => {
  const resultado = obtenerAccionFila(evento);
  if (!resultado) return;

  const ejecutarAccion = accionesTabla[resultado.accion];
  if (ejecutarAccion) ejecutarAccion(resultado.id);
});

cargarPanelCompleto();

console.log("2. main-s2: JavaScript continúa sin esperar a las dos respuestas");
