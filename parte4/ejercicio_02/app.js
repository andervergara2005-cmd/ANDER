/**
 * ENUNCIADO:
 * Ejercicio: Utiliza 'e.target' para saber qué elemento disparó la acción.
 * ... (enunciado omitido por brevedad)
 */

// estructura del programa principal

// declaracion de variables y constantes globales

// constantes al DOM que queremos escuchar
// apuntar a los botones #btnAceptar y #btnCancelar
// apuntar al div #resultado
const btnAceptar = document.querySelector('#btnAceptar');
const btnCancelar = document.querySelector('#btnCancelar');
const resultado = document.querySelector('#resultado');

// definir la funcion manejadora del evento que recibe el parametro (e)
function gestionarClick(e) {
    // entradas
    // obtener e.target.id y e.target.textContent
    const idBoton = e.target.id;
    const textoBoton = e.target.textContent;

    // procesamiento
    // utilizar un 'if' para evaluar qué botón se pulsó según su id
    let mensajeAccion = '';

    if (idBoton === 'btnAceptar') {
        mensajeAccion = 'Acción: Solicitud confirmada con éxito.';
    } else if (idBoton === 'btnCancelar') {
        mensajeAccion = 'Acción: Operación cancelada por el usuario.';
    }

    // salidas
    // mostrar el resultado en pantalla
    resultado.textContent = `Has pulsado el botón con ID "${idBoton}" (Texto: "${textoBoton}"). ${mensajeAccion}`;
}

// colocar escuchadores de eventos
// escuchar el evento click en ambos botones llamando a gestionarClick
btnAceptar.addEventListener('click', gestionarClick);
btnCancelar.addEventListener('click', gestionarClick);