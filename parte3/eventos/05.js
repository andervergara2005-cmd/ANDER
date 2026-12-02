/**
 * ENUNCIADO:
 * Ejercicio: Modifica el valor de una posición existente utilizando array[indice] = nuevoValor.
 *
 * Los arrays en JavaScript son mutables. Podemos cambiar el valor de cualquier
 * casilla simplemente indicando su índice entre corchetes y asignándole un nuevo dato.
 *
 * Array inicial de puntuaciones:
 * let puntuaciones = [85, 92, 78, 64, 90];
 *
 * Al enviar el formulario #formPuntuacion:
 * 1. Frenar la recarga con e.preventDefault().
 * 2. Obtener el índice y el nuevo valor, convirtiendo ambos a Number.
 * 3. Utilizar un 'if' para comprobar si la posición existe en el array:
 *    - Si posicion >= 0 y posicion < puntuaciones.length:
 *      * Guardar el valor antiguo en una variable para informar del cambio.
 *      * Asignar el nuevo valor: puntuaciones[posicion] = nuevoValor.
 *      * Mostrar en #resultado:
 *        'Posición [posicion] actualizada: cambió de [antiguo] a [nuevoValor]. Array: [puntuaciones].'
 *    - Si no existe:
 *      * Mostrar: 'Error: La posición [posicion] no existe. Debe estar entre 0 y 4.'
 *
 * EJEMPLO DE FUNCIONAMIENTO:
 * - Modificar posición 2 con el valor 100:
 *   Se muestra: 'Posición 2 actualizada: cambió de 78 a 100. Array: [85, 92, 100, 64, 90].'
 *
 * CONCEPTOS DE ARRAYS A UTILIZAR:
 * - array[indice] = nuevoValor: reasigna el elemento en esa posición.
 * - Validación de índice: (indice >= 0 && indice < array.length).
 *
 * PASOS A REALIZAR:
 * - 1 PASO: Declarar el array 'puntuaciones' con los 5 números iniciales.
 * - 2 PASO: Crear constantes al DOM para el formulario, los dos inputs y #resultado.
 * - 3 PASO: Escuchar 'submit' en el formulario pasando (e).
 * - 4 PASO: Detener recarga con e.preventDefault().
 * - 5 PASO: Validar con 'if' que la posición sea válida.
 * - 6 PASO: Guardar valor antiguo, reasignar puntuaciones[posicion] = nuevoValor y mostrar el array.
 */

// estructura del programa principal

// 1 PASO: Declarar el array 'puntuaciones' con los 5 números iniciales.
let puntuaciones = [85, 92, 78, 64, 90];

// 2 PASO: Crear constantes al DOM para el formulario, los dos inputs y #resultado.
// Apuntar a #formPuntuacion, #inputPosicion, #inputValor y #resultado
const formPuntuacion = document.querySelector('#formPuntuacion');
const inputPosicion = document.querySelector('#inputPosicion');
const inputValor = document.querySelector('#inputValor');
const resultado = document.querySelector('#resultado');

// 3 PASO: Escuchar 'submit' en el formulario pasando (e).
formPuntuacion.addEventListener('submit', function (e) {
    // 4 PASO: Detener recarga con e.preventDefault().
    e.preventDefault();

    // Entradas: obtener posición y nuevo valor como números
    const posicion = parseInt(inputPosicion.value);
    const nuevoValor = parseFloat(inputValor.value);

    // 5 PASO: Validar con 'if' que la posición sea válida (>= 0 && < longitud).
    if (posicion >= 0 && posicion < puntuaciones.length) {
        // 6 PASO: Guardar valor antiguo, reasignar puntuaciones[posicion] = nuevoValor y mostrar el array.
        const valorAntiguo = puntuaciones[posicion];
        puntuaciones[posicion] = nuevoValor;

        // Salidas: mostrar el cambio realizado y el array actualizado en #resultado
        resultado.innerHTML = `
            <p>Se ha cambiado la posición <strong>${posicion}</strong> de <strong>${valorAntiguo}</strong> a <strong>${nuevoValor}</strong>.</p>
            <p><strong>Array actualizado:</strong> [${puntuaciones.join(', ')}]</p>
        `;
    } else {
        resultado.innerHTML = `<p style="color: red;">Error: La posición ${posicion} no es válida. Debe estar entre 0 y ${puntuaciones.length - 1}.</p>`;
    }
});