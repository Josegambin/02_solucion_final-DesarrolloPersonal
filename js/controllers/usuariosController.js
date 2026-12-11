// CAPA CONTROLADOR: coordina servicio + vista; no hace HTTP ni crea celdas.
import {
  mostrarMensaje,
  mostrarUsuarios,
  mostrarEstado,
  bloquearRecarga,
  mostrarModalBorrado,
  eliminarFilaUsuario,
} from "../views/usuariosView.js";
import {
  obtenerUsuarios,
  eliminarUsuario,
} from "../services/usuariosService.js";

// Guardamos la lista de usuarios en memoria para poder localizar el usuario a borrar.
let usuariosEnMemoria = [];
export function cargarUsuarios() {
  mostrarMensaje("Cargando usuarios...");
  mostrarEstado("Petición en curso...");
  bloquearRecarga(true);
  console.log("1. Controlador: antes de pedir usuarios");
  return obtenerUsuarios()
    .then(function (usuarios) {
      // Rellenamos el array de usuarios en memoria para poder localizar el usuario a borrar.
      usuariosEnMemoria = usuarios;
      console.log("3. Controlador: usuarios recibidos", usuarios.length);
      mostrarUsuarios(usuarios);
      mostrarEstado("Usuarios cargados: " + usuarios.length);
    })
    .catch(function (error) {
      console.error("Error al cargar usuarios:", error);
      mostrarMensaje("Error al cargar los usuarios.");
      mostrarEstado("La carga ha fallado. Revisad Console y Network.");
    })
    .finally(function () {
      bloquearRecarga(false);
    });
}

function esperarConfirmacionBorrado(mensaje) {
  const dialog = mostrarModalBorrado(mensaje);
  return new Promise(function (resolve) {
    dialog.addEventListener("close", function () {
      const confirmado = dialog.returnValue === "confirm";
      dialog.remove();
      resolve(confirmado);
    });
  });
}

export function gestionarBorradoUsuario(id) {
  const usuario = usuariosEnMemoria.find((u) => String(u.id) === String(id));
  // Si no está en memoria (Sesión 1), buscamos el nombre en la primera celda de la fila
  const nombre = usuario
    ? usuario.name
    : (document.querySelector(`#cuerpo-tabla tr[data-id="${id}"] td`)
        ?.textContent ?? "este usuario");

  esperarConfirmacionBorrado(`¿Desea eliminar a ${nombre}?`)
    .then(function (confirmado) {
      if (!confirmado) return null;

      mostrarEstado(`Eliminando a ${nombre}...`);
      return eliminarUsuario(id);
    })
    .then(function (eliminado) {
      if (!eliminado) return;

      usuariosEnMemoria = usuariosEnMemoria.filter(
        (u) => String(u.id) !== String(id),
      );
      eliminarFilaUsuario(id);
      mostrarEstado(`Usuario ${nombre} eliminado.`);
    })
    .catch(function (error) {
      console.error("Error al borrar:", error);
      mostrarEstado(`No se pudo eliminar a ${nombre}.`);
    });
}
