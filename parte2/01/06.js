/**
 * Crear un formulario con un input type number y un boton
 * 
 * En el input escribir el lado de un cuadrado
 * El programa me tiene que 
 * calcular el area de un cuadrado
 * calcular el perimetro de un cuadrado
 * mostrar el lado en su span salida
 * 
 * quiero que dibuje el cuadrado con svg
 * 
 * Lo tiene que realizar cuando pulse el boton
 */

//variables
let lado = 0;
let area = 0;
let perimetro = 0;

//constantes
const PI = Math.PI;

//constantes al DOM
const inputLado = document.querySelector('#lado');
const boton = document.querySelector('button');

//entradas
boton.addEventListener('click', function () {

    lado = Number(inputLado.value);

    //proceso
    area = lado * lado;
    perimetro = 4 * lado;

    //salidas
    document.querySelector('#lado').textContent = lado;
    document.querySelector('#area').textContent = area;
    document.querySelector('#perimetro').textContent = perimetro;

    //dibujar el cuadrado
    document.querySelector('#cuadrado').setAttribute('width', lado);
    document.querySelector('#cuadrado').setAttribute('height', lado);
})