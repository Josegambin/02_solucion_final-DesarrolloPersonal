// Laboratorio  para Console: importar con import(...) desde DevTools.
// No se ejecuta al abrir la página.
// El objetivo de este laboratorio es comprender los estados de una promesa y el encadenamiento de operaciones mediante .then().

//1. Preparación del laboratorio
//   Iniciar el servidor local con python -m http.server 8000.
//   Abrir la página promesas.html en el navegador.
//   Pulsar F12 y acceder a la pestaña Console.
//   Importar el laboratorio ejecutando: const lab = await import("./js/utils/promesasLaboratorio.js");

export function demostrarEstados(exito = true) {
  const promesa = new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (exito) resolve("Operación completada");
      else reject(new Error("Fallo simulado"));
    }, 1500);
  });
  console.log("Pendiente: el resultado todavía no está disponible", promesa);
  return promesa.then(function (valor) { console.log("Cumplida:", valor); return valor; })
    .catch(function (error) { console.log("Rechazada:", error.message); });
}
export function demostrarEncadenado() {
  return Promise.resolve(5)
    .then(function (n) { console.log("Primer then:", n); return n * 2; })
    .then(function (n) { console.log("Segundo then:", n); return n + 1; })
    .then(function (n) { console.log("Resultado:", n); return n; });
}

//2. Caso 1: Promesa cumplida (Fulfilled)
//   Ejecutar: lab.demostrarEstados(true);
//   Resultado esperado:
//            Pendiente: el resultado todavía no está disponible.
//            Cumplida: Operación completada.
//   Se comprueba el funcionamiento de resolve() y .then().
//
//3. Caso 2: Promesa rechazada (Rejected)
//   Ejecutar: lab.demostrarEstados(false);
//   Resultado esperado:
//            Pendiente: el resultado todavía no está disponible.
//            Rechazada: Fallo simulado.
//   Se comprueba el funcionamiento de reject() y .catch().
//
//4. Caso 3: Encadenamiento de promesas
//   Ejecutar: lab.demostrarEncadenado();
//   Resultado esperado:
//             Primer then: 5
//             Segundo then: 10
//             Resultado: 11
//Se comprueba cómo el valor devuelto por un .then() se transmite al siguiente.
//
//5. Conclusiones
//Pending: la promesa está pendiente de completarse.
//Fulfilled: la promesa se ha cumplido correctamente.
//Rejected: la promesa ha sido rechazada.
//
//.then(): permite procesar resultados y encadenar operaciones.
//.catch(): permite capturar y gestionar errores.


