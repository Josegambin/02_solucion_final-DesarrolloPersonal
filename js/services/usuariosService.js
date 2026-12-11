// SERVICIO DE USUARIOS: conoce el recurso /users, pero no conoce el DOM.
// Devuelve la promesa de obtenerJson; el controlador decide cómo usarla.
import { URL_USUARIOS } from "../config/api.js";
import { obtenerJson, deleteRecurso } from "./apiService.js";

export function obtenerUsuarios() {
  return obtenerJson(URL_USUARIOS);
}

export function eliminarUsuario(id) {
  return deleteRecurso(`${URL_USUARIOS}/${id}`);
}
