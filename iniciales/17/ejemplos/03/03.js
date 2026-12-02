// haz un contador a base del archivo index html en el cual el numero del div vaya aumentando cada 5 segundos

// declaracion de variables y constantes
let contador = 0;
let intervalo = null;

// entradas
const divSalida = document.getElementById('salida');
const btnIniciar = document.getElementById('iniciar');
const btnParar = document.getElementById('parar');

// procesamiento
function iniciarContador() {
    if (intervalo === null) {
        intervalo = setInterval(() => {
            contador++;
            divSalida.innerHTML = contador;
        }, 1000);
    }
}

function pararContador() {
    clearInterval(intervalo);
    intervalo = null;
}

// salidas / Iniciar automáticamente al cargar la página
iniciarContador();

// Eventos de los botones
btnIniciar.addEventListener('click', iniciarContador);
btnParar.addEventListener('click', pararContador);