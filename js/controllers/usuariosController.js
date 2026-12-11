// CAPA CONTROLADOR: coordina servicio + vista; no hace HTTP ni crea celdas.
import { obtenerUsuarios } from "../services/usuariosService.js";
import { mostrarMensaje, mostrarUsuarios, mostrarEstado, bloquearRecarga } from "../views/usuariosView.js";
export function cargarUsuarios() {
  mostrarMensaje("Cargando usuarios...");
  mostrarEstado("Petición en curso...");
  bloquearRecarga(true);
  console.log("1. Controlador: antes de pedir usuarios");
  return obtenerUsuarios()
    .then(function (usuarios) {
      console.log("3. Controlador: usuarios recibidos", usuarios.length);
      mostrarUsuarios(usuarios);
      mostrarEstado("Usuarios cargados: " + usuarios.length);
    })
    .catch(function (error) {
      console.error("Error al cargar usuarios:", error);
      mostrarMensaje("Error al cargar los usuarios.");
      mostrarEstado("La carga ha fallado. Revisad Console y Network.");
    })
    .finally(function () { bloquearRecarga(false); });
}
