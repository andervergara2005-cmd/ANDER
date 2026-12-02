// estructura del programa principal

// declaracion de variables y constantes globales

// constantes al DOM que queremos escuchar
// apuntar a la zona interactiva (#zonaInteractiva)
const zonaInteractiva = document.querySelector('#zonaInteractiva');
// apuntar al div #resultado
const resultado = document.querySelector('#resultado');

// colocar escuchadores de eventos
// escuchar el evento 'click' en la zona interactiva pasando (e)
zonaInteractiva.addEventListener('click', (e) => {

    // estructura del programa dentro de la función

    // entradas
    // obtener coordenadas globales (e.clientX, e.clientY)
    const clientX = e.clientX;
    const clientY = e.clientY;

    // obtener coordenadas dentro de la caja (e.offsetX, e.offsetY)
    const offsetX = e.offsetX;
    const offsetY = e.offsetY;

    // obtener el ancho de la caja (e.target.clientWidth)
    const anchoCaja = e.target.clientWidth;

    // procesamiento
    // comprobar con un 'if' si el clic ocurrió en la mitad izquierda o derecha
    let lado = "";
    if (offsetX < (anchoCaja / 2)) {
        lado = "IZQUIERDA";
    } else {
        lado = "DERECHA";
    }

    // salidas
    // mostrar el resultado detallado en #resultado
    resultado.textContent = `Coordenadas ventana: (X: ${clientX}px, Y: ${clientY}px) | Coordenadas en la caja: (X: ${offsetX}px, Y: ${offsetY}px). Has pulsado en la mitad ${lado}.`;

});
