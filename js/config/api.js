// CAPA CONFIGURACIÓN: centraliza las URLs; ningún componente del DOM las conoce.
//Desglosando la URL:
//- /posts: indica el recurso que quieres obtener (las publicaciones).
//- ?: indica el comienzo de los parámetros de consulta (query parameters).
//- _limit: parámetro que permite limitar la cantidad de resultados.
//- 5: número máximo de publicaciones que quieres recibir.
export const URL_USUARIOS = "https://jsonplaceholder.typicode.com/users";
export const URL_PUBLICACIONES = "https://jsonplaceholder.typicode.com/posts?_limit=5";
