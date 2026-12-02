/**
 * Restricción: Utilizar únicamente estructuras `if ... else` anidadas
 * (un `if ... else` dentro de otro `if ... else`, sin usar operadores lógicos &&).
 *
 * PASOS A REALIZAR:
 * - 1 PASO: Declarar las variables (numero1, numero2, numero3, mensaje) y la constante del div #salida.
 * - 2 PASO: Pedir los tres números por teclado mediante prompt() y convertirlos con Number()[cite: 1].
 * - 3 PASO: Comparar primero 'numero1' con 'numero2' (if principal)[cite: 1]:
 *          * Si (numero1 > numero2), descartamos 'numero2' y abrimos otro 'if ... else' dentro para comparar 'numero1' con 'numero3'[cite: 1]:
 *            - Si (numero1 > numero3) -> el mayor es 'numero1'[cite: 1].
 *            - Si no (else) -> el mayor es 'numero3'[cite: 1].
 *          * Si no se cumple el if principal (else, significa que 'numero2' es mayor que 'numero1'), abrimos otro 'if ... else' dentro para comparar 'numero2' con 'numero3'[cite: 1]:
 *            - Si (numero2 > numero3) -> el mayor es 'numero2'[cite: 1].
 *            - Si no (else) -> el mayor es 'numero3'[cite: 1].
 * - 4 PASO: Mostrar el mensaje con el número mayor en el div #salida[cite: 1].
 */

// estructura programa

// declaracion de variables y constantes
let numero1;
let numero2;
let numero3;
let mensaje;

// constantes al DOM
const salida = document.getElementById('salida');

// gestion de eventos
// constantes al DOM que queremos escuchar
// colocar escuchadores de eventos

// entradas
numero1 = Number(prompt('Introduce el primer número:'));
numero2 = Number(prompt('Introduce el segundo número:'));
numero3 = Number(prompt('Introduce el tercer número:'));

// procesamiento
if (numero1 > numero2) {
    if (numero1 > numero3) {
        mensaje = `El número mayor es ${numero1}`;
    } else {
        mensaje = `El número mayor es ${numero3}`;
    }
} else {
    if (numero2 > numero3) {
        mensaje = `El número mayor es ${numero2}`;
    } else {
        mensaje = `El número mayor es ${numero3}`;
    }
}

// salidas
salida.textContent = mensaje;