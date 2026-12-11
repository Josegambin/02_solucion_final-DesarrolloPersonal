// CAPA SERVICIO: responsabilidad única = obtener y validar datos HTTP/JSON.
// No conoce tablas, botones ni mensajes del HTML.
export function obtenerJson(url) {
  console.log("Servicio: iniciamos GET", url);
  return fetch(url) // Devuelve una Promise<Response>.
    .then(function (respuesta) {
      console.log("Servicio: HTTP", respuesta.status, url);
      // Un 404 NO rechaza fetch por sí solo; convertimos ese estado en error.
      if (!respuesta.ok)
        throw new Error("HTTP " + respuesta.status + " en " + url);
      return respuesta.json(); // Devuelve otra promesa, con los datos interpretados.
    })
    .then(function (datos) {
      // Los endpoints de esta práctica deben devolver arrays.
      if (!Array.isArray(datos))
        throw new Error("La API no devolvió un array: " + url);
      return datos; // Este return entrega el array al siguiente then.
    });
}

export function deleteRecurso(url) {
  console.log("Servicio: iniciamos DELETE", url);
  return fetch(url, { method: "DELETE" }).then(function (respuesta) {
    console.log("Servicio: HTTP", respuesta.status, url);
    if (!respuesta.ok)
      throw new Error("HTTP " + respuesta.status + " en " + url);
    return true;
  });
}
