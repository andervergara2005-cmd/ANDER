// calcular el area y el perimetro de un rectangulo
// 1- Pedir el lado1
// 2- Pedir el lado2
// 3- Calcular el area
// 4- Calcular el perimetro

/*
Ejemplo de funcionamiento
lado1=20
lado2=5
area=lado1*lado2
perimetro=2*lado1+2*lado2
*/

//variables
let lado1;
let lado2;
let area;
let perimetro;
//constantes

//constantes al dom
const $lado1 =  document.querySelectorAll('lado1');
const $lado2 = document.querySelectorAll('lado2');
const $perimetro = document.querySelectorAll('perimetro');
const $area = document.querySelectorAll('area');
//entradas
lado1 = Number(prompt("Introduce el valor del Lado 1:"));
lado2 = Number(prompt("Introduce el valor del Lado 2:"));
//procedimiento

area = lado1 * lado2;
perimetro = 2 * lado1 + 2 * lado2;
//salidas
$lado1.textContent = `Lado1: ${lado1}`;
$lado2.textContent = `Lado2: ${lado2}`;
$perimetro.textContent = `Perimetro: ${perimetro}`;
$area.textContent = `Area: ${area}`;innerHTM