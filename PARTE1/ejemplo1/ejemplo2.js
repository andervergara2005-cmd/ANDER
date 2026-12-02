//colocar en la consola el texto entre dos parrafos
//lucia  tiene 12 puntos
//lucia esta en el primer parrafo y 12 el segundo parrafo

//variables
let textoLucia;
let puntos = 12;
//constantes

//constantes al DOM
const parrafo1 = document.querySelector("#parrafo1");
const parrafo2 = document.querySelector("#parrafo2");

//entradas
textoLucia = parrafo1.textContent;
textoPuntos = parrafo2.textContent;

//procesamiento
resultadoFinal = textoLucia + " tiene " + textoPuntos + " puntos";

//salida
console.log(resultadoFinal)