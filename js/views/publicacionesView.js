// Vista de publicaciones: muestra solo títulos, sin mezclar HTML con servicio.
export function mostrarEstadoPublicaciones(texto) {
  document.getElementById("estado-posts").textContent = texto;
}
export function mostrarPublicaciones(publicaciones) {
  const lista = document.getElementById("lista-posts");
  lista.replaceChildren();
  publicaciones.forEach(function (publicacion) {
    const elemento = document.createElement("li");
    elemento.textContent = publicacion.title ?? "Sin título";
    lista.appendChild(elemento);
  });
}
