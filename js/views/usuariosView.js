// CAPA VISTA: responsabilidad única = crear y actualizar elementos del DOM.
// No utiliza fetch, no sabe qué servidor responde.
function crearCelda(fila, contenido) {
  const celda = document.createElement("td");
  celda.textContent = contenido ?? ""; // Datos externos como TEXTO, nunca HTML.
  fila.appendChild(celda);
}
export function pintarFilaUsuario(usuario) {
  const fila = document.createElement("tr");

  // Guardamos el id para poder localizar la fila en el array
  fila.dataset.id = usuario.id;

  crearCelda(fila, usuario.name);
  crearCelda(fila, usuario.username);
  crearCelda(fila, usuario.email);
  crearCelda(fila, usuario.phone);
  crearCelda(fila, usuario.address?.city ?? "Sin ciudad");
  const acciones = document.createElement("td");
  acciones.className = "celda-acciones";
  ["Editar", "Borrar"].forEach(function (texto) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className =
      texto === "Editar"
        ? "boton boton-secundario boton-pequeno"
        : "boton boton-peligro boton-pequeno";
    boton.textContent = texto; // Solo visual: no registra eventos.
    boton.dataset.accion = texto.toLowerCase(); // "editar" o "borrar"
    acciones.appendChild(boton);
  });
  fila.appendChild(acciones); // Sexta celda.
  return fila; // Todavía no se ha insertado en el tbody.
}
export function mostrarMensaje(mensaje) {
  const cuerpo = document.getElementById("cuerpo-tabla");
  cuerpo.replaceChildren();
  const fila = document.createElement("tr");
  const celda = document.createElement("td");
  celda.colSpan = 6; // Una celda que ocupa las seis columnas.
  celda.textContent = mensaje;
  fila.appendChild(celda);
  cuerpo.appendChild(fila);
}
export function mostrarUsuarios(usuarios) {
  if (usuarios.length === 0) {
    mostrarMensaje("No hay usuarios disponibles.");
    return;
  }
  const cuerpo = document.getElementById("cuerpo-tabla");
  cuerpo.replaceChildren(); // Elimina el mensaje de carga.
  usuarios.forEach(function (usuario) {
    cuerpo.appendChild(pintarFilaUsuario(usuario));
  });
}
export function mostrarEstado(texto) {
  document.getElementById("estado-carga").textContent = texto;
}
export function bloquearRecarga(bloqueado) {
  document.getElementById("boton-recargar").disabled = bloqueado;
}

/////////////////////////////////

export function obtenerAccionFila(evento) {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) return null;

  const fila = boton.closest("tr");
  return {
    accion: boton.dataset.accion,
    id: fila.dataset.id,
  };
}

export function eliminarFilaUsuario(id) {
  const fila = document.querySelector(`#cuerpo-tabla tr[data-id="${id}"]`);
  if (fila) fila.remove();
}

export function mostrarModalBorrado(
  mensaje = "¿Estás seguro de que deseas eliminar este elemento?",
) {
  const dialog = document.createElement("dialog");
  dialog.className = "modal-borrado";

  const form = document.createElement("form");
  form.method = "dialog";
  form.className = "modal-formulario";

  const titulo = document.createElement("h3");
  titulo.textContent = "Confirmar eliminación";

  const parrafo = document.createElement("p");
  parrafo.textContent = mensaje;

  const contenedorBotones = document.createElement("div");
  contenedorBotones.className = "modal-acciones";

  const btnCancelar = document.createElement("button");
  btnCancelar.value = "cancel";
  btnCancelar.type = "submit";
  btnCancelar.className = "boton boton-secundario";
  btnCancelar.textContent = "Cancelar";

  const btnConfirmar = document.createElement("button");
  btnConfirmar.value = "confirm";
  btnConfirmar.type = "submit";
  btnConfirmar.className = "boton boton-peligro";
  btnConfirmar.textContent = "Aceptar";

  contenedorBotones.append(btnCancelar, btnConfirmar);
  form.append(titulo, parrafo, contenedorBotones);
  dialog.appendChild(form);

  document.body.appendChild(dialog);
  dialog.showModal();

  return dialog;
}
