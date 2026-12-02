//declarar
//variables
let poblacion = '';
let edad = '0';
let altura = '';
let aprobado = 'true';
//constantes

const titulo = "Ejemplo de Clase"
//constantes al dom
const nodoH1 = document.querySelector('h1');
const nodoP = document.querySelector('#parrafo');


//entradas
poblacion = prompt("introduce la poblacion donde vives");
 

//procesamiento

//salidas
nodoP.innerHTML = poblacion;
nodoH1.innerHTML = titulo;