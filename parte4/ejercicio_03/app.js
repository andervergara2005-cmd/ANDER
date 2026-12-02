// estructura del programa principal

// declaracion de variables y constantes globales

// constantes al DOM que queremos escuchar
// apuntar al formulario (#formulario)
const formulario = document.querySelector('#formulario');
// apuntar al input (#nombre)
const inputNombre = document.querySelector('#nombre');
// apuntar al div (#resultado)
const divResultado = document.querySelector('#resultado');

// colocar escuchadores de eventos
// escuchar el evento 'submit' en el formulario pasando (e)
formulario.addEventListener('submit', function(e) {

    // estructura del programa dentro de la función

    // 1. Evitar la recarga por defecto del formulario con e.preventDefault()
    e.preventDefault();

    // entradas
    // obtener el valor del input con .trim()
    const nombre = inputNombre.value.trim();

    // procesamiento
    // usar un 'if' para comprobar si el nombre está vacío o relleno
    if (nombre === '') {
        // salidas - Caso error
        divResultado.textContent = 'Error: Debes escribir un nombre antes de enviar.';
    } else {
        // salidas - Caso éxito
        divResultado.textContent = `¡Formulario procesado con éxito! Bienvenido/a, ${nombre}.`;
    }

});
