
/**
 * Metemos el radio de una circunferencia en un input y calculamos
 * el area y el perimetro de la circunferencia de radio dado
 * 
 * Ese area y ese perimetro lo escribimos en los span salida 
 * ademas tambien colocamos el radio
 * 
 */

//variables
let radio = 0;
let area = 0;
let perimetro = 0;

//constantes
const PI = Math.PI;

//constantes al DOM
const inputRadio = document.querySelector('#radio');
const boton = document.querySelector('button');

//entradas
boton.addEventListener('click', function () {

    radio = Number(inputRadio.value);

    //proceso
    area = PI * radio * radio;
    perimetro = 2 * PI * radio;

    //salidas
    document.querySelector('#radioSalida').textContent = radio;
    document.querySelector('#area').textContent = area.toFixed(2);
    document.querySelector('#perimetro').textContent = perimetro.toFixed(2);

});