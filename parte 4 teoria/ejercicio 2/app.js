function moastrar(e){
    const divSalida=querySelector('#salida');
    const contenidoCelda = e.target.textContent;
    divSalida.innerHTML=contenidoCelda;
}
const celda1=querySelector('#celda1');
const celda2=querySelector('#celda2');
const celda3=querySelector('#celda3');
const celda4=querySelector('#celda4');

celda1.addEventListener('click',mostrar);
celda2.addEventListener('click',mostrar);
celda3.addEventListener('click',mostrar);
celda4.addEventListener('click',mostrar);