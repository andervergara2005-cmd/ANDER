/**
 * En un formulario con 2 cajas de tipo numero
 * Colocar 4 botones que nos permitan 
 * sumar
 * restar
 * multiplicar 
 * dividir
 * 
 * Al pulsar un boton mostrar el resultado lo quiero en un div llamado salida
 */

//variables


//constantes


//constantes al DOM
const inputNumero1 = document.querySelector('#numero1');
const inputNumero2 = document.querySelector('#numero2');

const botones = document.querySelectorAll('button');

const btnSumar = botones[0];
const btnRestar = botones[1];
const btnMultiplicar = botones[2];
const btnDividir = botones[3];

const divSalida = document.querySelector('#salida');


//entradas
function obtenerEntradas() {
    const numero1 = parseFloat(inputNumero1.value);
    const numero2 = parseFloat(inputNumero2.value);

    return {
        numero1,
        numero2
    };
}


//proceso
function sumar(numero1, numero2) {
    return numero1 + numero2;
}

function restar(numero1, numero2) {
    return numero1 - numero2;
}

function multiplicar(numero1, numero2) {
    return numero1 * numero2;
}

function dividir(numero1, numero2) {
    return numero1 / numero2;
}


//salidas
btnSumar.addEventListener('click', () => {
    const datos = obtenerEntradas();
    const resultado = sumar(datos.numero1, datos.numero2);
    divSalida.innerHTML = resultado;
});

btnRestar.addEventListener('click', () => {
    const datos = obtenerEntradas();
    const resultado = restar(datos.numero1, datos.numero2);
    divSalida.innerHTML = resultado;
});

btnMultiplicar.addEventListener('click', () => {
    const datos = obtenerEntradas();
    const resultado = multiplicar(datos.numero1, datos.numero2);
    divSalida.innerHTML = resultado;
});

btnDividir.addEventListener('click', () => {
    const datos = obtenerEntradas();
    const resultado = dividir(datos.numero1, datos.numero2);
    divSalida.innerHTML = resultado;
});

