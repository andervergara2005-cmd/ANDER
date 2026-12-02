//variables
let= edad = 0 
//variables globales

//constantes

//constantes al DOM
const nodoSalida=document.querySelector ('#salida');
const imputEdad=document.querySelector ('#edad');
const boton = document.querySelector('button');

//colocar escuchador de eventos

boton.addEventListener('click',function(e){
    e.preventDefault();
})
//enttradas
edad = imputEdad.value;
//proceso

//salidas
nodoSalida.textContent = edad;