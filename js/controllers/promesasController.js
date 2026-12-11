// SESIÓN 2: el controlador coordina DOS servicios INDEPENDIENTES.
import {
  obtenerUsuarios,
  eliminarUsuario,
} from "../services/usuariosService.js";
import { obtenerPublicaciones } from "../services/publicacionesService.js";
import {
  mostrarMensaje,
  mostrarUsuarios,
  mostrarEstado,
  bloquearRecarga,
  mostrarModalBorrado,
  eliminarFilaUsuario,
} from "../views/usuariosView.js";
import {
  mostrarEstadoPublicaciones,
  mostrarPublicaciones,
} from "../views/publicacionesView.js";

// Guardamos la lista de usuarios en memoria para poder localizar el usuario a borrar.
let usuariosEnMemoria = [];

export function cargarPanelCompleto() {
  mostrarMensaje("Cargando usuarios y publicaciones...");
  mostrarEstado("Esperando las dos peticiones...");
  mostrarEstadoPublicaciones("Cargando publicaciones...");
  document.getElementById("lista-posts").replaceChildren();
  bloquearRecarga(true);
  console.log("1. Inicio: lanzamos dos peticiones");
  // Ambas funciones se invocan ya: no esperamos a que acabe la primera.
  // Promise.all cumple cuando ambas cumplen; rechaza si cualquiera rechaza.
  return Promise.all([obtenerUsuarios(), obtenerPublicaciones()])
    .then(function (resultados) {
      // Los resultados conservan el orden del array de entrada.
      const [usuarios, publicaciones] = resultados;
      console.log(
        "3. Las dos listas están disponibles",
        usuarios.length,
        publicaciones.length,
      );
      // Rellenamos el array de usuarios en memoria para poder localizar el usuario a borrar.
      usuariosEnMemoria = usuarios;
      mostrarUsuarios(usuarios);
      mostrarPublicaciones(publicaciones);
      mostrarEstado("Usuarios cargados: " + usuarios.length);
      mostrarEstadoPublicaciones(
        "Publicaciones cargadas: " + publicaciones.length,
      );
    })
    .catch(function (error) {
      // Política de esta práctica: si falla una petición, no mostramos un panel parcial.
      console.error("Falló la carga conjunta:", error);
      mostrarMensaje("Error al cargar el panel.");
      mostrarEstado("No se pudo completar la carga conjunta.");
      mostrarEstadoPublicaciones("No se pudieron cargar las publicaciones.");
    })
    .finally(function () {
      bloquearRecarga(false);
    });
  // El segundo mensaje síncrono aparece antes del then, incluso si la red es rápida.
}

////////////////////////////////

// Modal de confirmación de borrado: devuelve una promesa que se cumple con true/false.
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
  // Find busca en el array de usuarios en memoria el usuario con ese id.
  const usuario = usuariosEnMemoria.find((u) => String(u.id) === String(id));
  if (!usuario) return;

  // Llamamos a la promesa de la modal
  esperarConfirmacionBorrado(`¿Desea eliminar a ${usuario.name}?`)
    .then(function (confirmado) {
      // Si pulsó "Cancelar", cortamos la cadena devolviendo null
      if (!confirmado) return null;

      mostrarEstado(`Eliminando a ${usuario.name}...`);
      // Si pulsó "Borrar", encadenamos la segunda promesa (el fetch DELETE)
      return eliminarUsuario(id);
    })
    .then(function (eliminado) {
      // Si es cancelar o id null  no hacemos nada.
      if (!eliminado) return;

      // Crear una nueva lista sin ese elemento después de borra
      usuariosEnMemoria = usuariosEnMemoria.filter(
        (u) => String(u.id) !== String(id),
      );
      eliminarFilaUsuario(id);
      mostrarEstado(`Usuario ${usuario.name} eliminado.`);
    })
    .catch(function (error) {
      console.error("Error al borrar:", error);
      mostrarEstado(`No se pudo eliminar a ${usuario.name}.`);
    });
}
