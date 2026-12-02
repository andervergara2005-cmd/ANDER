/* ==============================================================================
   EJERCICIO: El Supermercado Loco 🛒

   OBJETIVO:
   Tenemos varios botones en pantalla (nuestros productos). Queremos que al hacer
   clic en CUALQUIERA de ellos, ese producto se añada a nuestro array del carrito.

   Paso a paso:
   1. Usar querySelectorAll para capturar todos los botones a la vez.
   2. Añadir el addEventListener a cada botón
   3. En la función del evento, capturar qué botón exacto se pulsó usando el chivato
      (evento.target.textContent), meterlo en el array con .push() y mostrarlo.
   ============================================================================= */

// Mi array del carrito (donde guardaremos los productos)
const carrito = [];

// 1. Usar querySelectorAll para capturar todos los botones de la página
// Asumimos que los botones tienen la etiqueta <button>
const botonesProductos = document.querySelectorAll('button');

// 2. Añadir el addEventListener a cada botón iterando sobre el NodeList
botonesProductos.forEach(boton => {
    boton.addEventListener('click', function(evento) {
        // 3. En la función del evento:

        // a. Capturar qué botón exacto se pulsó y obtener su texto
        const productoPulsado = evento.target.textContent;

        // b. Meter el nombre del producto en el array con .push()
        carrito.push(productoPulsado);

        // c. Mostrarlo (en la consola y con un alert para feedback)
        console.clear(); // Limpia la consola para que sea más legible
        console.log("Contenido del carrito:", carrito);

        // Opcional: mostrar un mensaje visual al usuario
        alert(`¡Añadido al carrito: ${productoPulsado}!`);
    });
});

console.log('Script cargado y listo. Haz clic en los botones de productos.');