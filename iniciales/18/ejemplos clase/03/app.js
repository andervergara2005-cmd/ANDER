 /**
 * EJERCICIO 03 - ESTILOS CSS INTERNOS Y CAMBIO DINÁMICO CON PROMPT()
 * 
 * Objetivo:
 * Integrar estilos CSS en la etiqueta <style> del <head> y modificar dinámicamente
 * el estilo en línea con JavaScript incrustado mediante prompt().
 * 
 * PASOS A REALIZAR:
 * - 1 PASO: Crear una constante nodoDiv que apunte al elemento <div> con document.querySelector("div").
 * - 2 PASO: Declarar una variable color inicializada como string vacío ("").
 * - 3 PASO: Pedir al usuario que introduzca un color en inglés mediante prompt() y almacenarlo en color.
 * - 4 PASO: Asignar el color recibido al fondo del div modificando nodoDiv.style.backgroundColor.
 */

// 1. variables y constantes
let color = "";

// 2. constantes al DOM
const nodoDiv = document.querySelector("div");

// 3. entradas
color = prompt("Introduce un color en inglés (por ejemplo: red, blue, green):");

// 4. procesamiento y salidas
nodoDiv.style.backgroundColor = color;