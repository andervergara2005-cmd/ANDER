/**
 * EJERCICIO 02 - SELECCIÓN DOBLE (if ... else)
 * 
 * Enunciado:
 * Pedir una nota por teclado (1 al 10) y mostrar en el div #salida
 * si el alumno ha aprobado o ha suspendido.
 * Para aprobar debe sacar un 5 o más.
 * 
 * PASOS A REALIZAR:
 * - 1 PASO: Declarar las variables (nota, mensaje) y la constante del DOM (#salida).
 * - 2 PASO: Pedir una nota con prompt(), convertirla con Number() y me almacenar en la variable 'nota'.
 * - 3 PASO: Comparar la nota con el 5 mediante una estructura 'if ... else':
 *      * Si nota >= 5 entonces el alumno ha aprobado.
 *      * Si no (else, cuando nota < 5) entonces el alumno ha suspendido.
 * - 4 PASO: Mostrar en el div #salida si el alumno ha aprobado o suspendido.
 */

// estructura programa

// declaracion de variables y constantes
let nota;
let mensaje;

// constantes al DOM
const salida = document.getElementById("salida");

// gestion de eventos
// constantes al DOM que queremos escuchar
// colocar escuchadores de eventos

// entradas
nota = Number(prompt("Introduce una nota (1 al 10):"));

// procesamiento
if (nota >= 5) {
    mensaje = "El alumno ha aprobado.";
} else {
    mensaje = "El alumno ha suspendido.";
}

// salidas
salida.textContent = mensaje;