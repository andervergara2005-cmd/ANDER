// Selección de elementos del DOM
const numeros = document.querySelectorAll('[data-numero]');
const operadores = document.querySelectorAll('[data-operador]');
const acciones = document.querySelectorAll('[data-accion]');
const pantalla = document.querySelector('#display'); // En index.html el ID es #display

let operandoPrevio = '';
let operandoActual = '0';
let operacion = null;
let reiniciarPantalla = false;

// Actualizar la pantalla LCD
function actualizarPantalla() {
    pantalla.textContent = operandoActual;
}

// Agregar números al display
numeros.forEach(boton => {
    boton.addEventListener('click', () => {
        const valor = boton.dataset.numero;
        
        if (operandoActual === '0' || reiniciarPantalla) {
            operandoActual = valor;
            reiniciarPantalla = false;
        } else {
            operandoActual += valor;
        }
        actualizarPantalla();
    });
});

// Seleccionar operación (+, -, *, /)
operadores.forEach(boton => {
    boton.addEventListener('click', () => {
        if (operacion !== null) calcular();
        operandoPrevio = operandoActual;
        operacion = boton.dataset.operador;
        reiniciarPantalla = true;
    });
});

// Acciones principales (C e =)
acciones.forEach(boton => {
    boton.addEventListener('click', () => {
        const accion = boton.dataset.accion;

        if (accion === 'borrar') {
            limpiar();
        } else if (accion === 'igual') {
            calcular();
        }
    });
});

// Función para realizar la operación matemática
function calcular() {
    if (operacion === null || reiniciarPantalla) return;

    let resultado;
    const anterior = parseFloat(operandoPrevio);
    const actual = parseFloat(operandoActual);

    if (isNaN(anterior) || isNaN(actual)) return;

    switch (operacion) {
        case '+':
            resultado = anterior + actual;
            break;
        case '-':
            resultado = anterior - actual;
            break;
        case '*':
            resultado = anterior * actual;
            break;
        case '/':
            if (actual === 0) {
                alert("No se puede dividir por cero");
                limpiar();
                return;
            }
            resultado = anterior / actual;
            break;
        default:
            return;
    }

    operandoActual = resultado.toString();
    operacion = null;
    reiniciarPantalla = true;
    actualizarPantalla();
}

// Resetear la calculadora
function limpiar() {
    operandoActual = '0';
    operandoPrevio = '';
    operacion = null;
    actualizarPantalla();
}