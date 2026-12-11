# Pruebas guiadas en DevTools

1. Console: `document.querySelectorAll("#cuerpo-tabla tr").length` → 10 después de cargar.
2. Console: `document.querySelector("#cuerpo-tabla tr").children.length` → 6.
3. Network → Fetch/XHR → F5 en tabla.html → una petición `/users`. En promesas.html → `/users` y `/posts?_limit=5`.
4. Network → Timing: observar que ambas solicitudes se inician sin esperar la finalización de la otra; el orden de finalización puede variar.
5. Network → Offline → Volver a cargar → aparece error; restaurar No throttling / Online.
6. En `config/api.js`, cambiar temporalmente `/posts?_limit=5` por `/ruta-inexistente`: en S2 falla el conjunto. Restaurar.
7. Sources → `promesasController.js`: breakpoint en `const [usuarios, publicaciones] = resultados;`. Inspeccionar `resultados[0]` y `resultados[1]`.
8. Console: `import("./js/utils/promesasLaboratorio.js").then(m => m.demostrarEstados(true))`; repetir con `false`.
9. Console: `import("./js/utils/promesasLaboratorio.js").then(m => m.demostrarEncadenado())` → 5, 10, 11.
10. Elements: inspeccionar `#lista-posts` y el `tbody` de seis columnas.

**Recordatorio:** los códigos 304 de caché no son un error del proyecto. No desactivar seguridad CORS.
