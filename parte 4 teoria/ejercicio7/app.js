/*
 Objetivo: El radar espacial ha detectado movimiento.
 El usuario debe introducir un número en el input y, al pulsar el botón, el programa debe "dibujar" en la pantalla exactamente esa cantidad de naves espaciales (🛸) usando un bucle for.
*/

const OVNI = '🛸';

// Selección de elementos del DOM según los IDs de tu HTML
const inputNaves = document.getElementById('inputNaves');
const btnInvadir = document.getElementById('btnInvadir');
const pantallaRadar = document.getElementById('pantallaRadar');

// Función para generar los OVNIs
btnInvadir.addEventListener('click', () => {
    // Convertimos el valor ingresado a número
    const cantidad = parseInt(inputNaves.value);

    // Validación básica: verificar que sea un número válido y mayor a 0
    if (isNaN(cantidad) || cantidad <= 0) {
        pantallaRadar.textContent = 'Por favor, introduce un número válido mayor a 0.';
        return;
    }

    // Variable para acumular los OVNIs
    let resultado = '';

    // Bucle for para repetir el OVNI la cantidad de veces indicada
    for (let i = 0; i < cantidad; i++) {
        resultado += OVNI;
    }

    // Mostramos el resultado en la pantalla del radar
    pantallaRadar.textContent = resultado;
});
