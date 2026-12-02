/*
Pedir un numero por teclado y 
en el parrafo salida escribir el doble de ese numero
*/

//variables
let numero;

//constantes

//constantes al DOM
const nodoSalida = document.querySelector("#salida");
//ENTRADAS
numero = Number(prompt('introduce un numero',0));
//PROCESO
let doble = numero * 2;
//SALIDAS
nodoSalida.textContent = "El doble de " + numero + " es " + doble;