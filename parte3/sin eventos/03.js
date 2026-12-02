/**
 * Pedir dos numeros por teclado e indicar cual es el mayor
 * Mostrar el mayor en un div
 */

// estructura programa

// declaracion de variables y constantes
let num1, num2, mayor;

// constantes al DOM
const divSalida = document.getElementById("salida");

// gestion de eventos
// constantes al DOM que queremos escuchar
// colocar escuchadores de eventos

// entradas
num1 = parseFloat(prompt("Introduce el primer número:"));
num2 = parseFloat(prompt("Introduce el segundo número:"));

// procesamiento
if (num1 > num2) {
    mayor = `El número mayor es ${num1}`;
} else if (num2 > num1) {
    mayor = `El número mayor es ${num2}`;
} else {
    mayor = "Ambos números son iguales";
}

// salidas
divSalida.textContent = mayor;