# Panel de Usuarios · refactorización por capas · T45 S1 y S2

Ejecutar desde esta carpeta: `python -m http.server 8000`.
Abrir `http://localhost:8000/tabla.html` (sesión 1) y `http://localhost:8000/promesas.html` (sesión 2).
No abrir con `file://`: los módulos ES requieren servidor HTTP. Se necesita Internet para JSONPlaceholder.

## Responsabilidades
- `config`: URLs de la API.
- `services`: peticiones HTTP, validación y conversión JSON; sin DOM.
- `views`: construcción y actualización segura del DOM; sin fetch.
- `controllers`: orquestación de servicios, estados y errores.
- `main-s1.js` / `main-s2.js`: inicialización y eventos.
- `utils/promesasLaboratorio.js`: ejemplos opcionales de promesas, sin efectos automáticos.

Se conservan las seis columnas, la ciudad anidada, el estado de carga, el botón de recarga y los botones Editar/Borrar sin funcionalidad. En S2 se añaden cinco publicaciones.

## Nota de diseño
No se ha introducido framework ni async/await. `Promise.all` se usa en el controlador de S2; `obtenerJson` devuelve una promesa y valida HTTP, JSON y estructura.
La vista nunca conoce la URL. Los servicios nunca manipulan el DOM.
