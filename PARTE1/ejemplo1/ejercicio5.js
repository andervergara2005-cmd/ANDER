//variables
let Nombre ="";
let Poblacion="";
let Edad="0";
//constantes

//constantes al DOM

const nodoNombre = document.querySelector("#nombre");
const nodoPoblacion = document.querySelector("#poblacion");
const nodoEdad = document.querySelector("#edad");
//entradas
datos.nombre = nodoNombre.textContent;
datos.poblacion = nodoPoblacion.textContent;
datos.edad = nodoEdad.textContent;
//procesamiento

//salidas
console.log('Nombre: ${datos.nombre}');
console.log('Población: ${datos.poblacion}');
console.log('Edad: ${datos.edad}');