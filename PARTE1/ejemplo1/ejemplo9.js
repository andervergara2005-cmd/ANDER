//pide nombre de usuario y muestra bienvenido, nombre en un parrafo con id salidaBienvenida.
//variables
let nombreUsuario;

//constantes

//constantes al DOM
const divSalidaBienvenida = document.querySelector("#salidaBienvenida");

//entradas
nombreUsuario = prompt("Introduce tu nombre de usuario:");

//procedimiento

//salidas
divSalidaBienvenida.textContent = `Bienvenido, ${nombreUsuario}`;