/* ==========================================================================
   EJERCICIO: La Máquina del Tiempo ⏳

   OBJETIVO:
   El usuario escribirá en qué año empieza su viaje temporal y en qué año termina.
   Al pulsar el botón, el programa debe usar un bucle 'for' para generar un registro
   (bitácora) que muestre todos los años que ha recorrido.

   El bucle no debe inicializarse siempre en 0, sino que debe tomar dinámicamente
   como inicio el valor introducido en "Año de partida", y detenerse cuando alcance
   el valor del "Año de destino". ¡Cuidado con las paradojas temporales!
   ========================================================================== */

const destello = "✨";

// constantes al DOM
const inputInicio = document.getElementById("inputInicio");
const inputFin = document.getElementById("inputFin");
const btnViajar = document.getElementById("btnViajar");
const pantallaViaje = document.getElementById("pantallaViaje");

// eventos
btnViajar.addEventListener("click", () => {

    // constantes y variables locales
    let bitacora = "";
    let mensajeFinal = "";

    // entradas
    const añoInicio = parseInt(inputInicio.value);
    const añoFin = parseInt(inputFin.value);

    // procesamiento
    if (añoInicio <= añoFin) {
        for (let i = añoInicio; i <= añoFin; i++) {
            bitacora += `Año ${i} ${destello}\n`;
        }
        mensajeFinal = bitacora;
    } else {
        mensajeFinal = "¡Error! Paradoja temporal detectada: el año de inicio no puede ser mayor que el año de destino.";
    }

    // salidas
    pantallaViaje.textContent = mensajeFinal;

});
