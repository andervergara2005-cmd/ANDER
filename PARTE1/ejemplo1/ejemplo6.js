/*
 quiero que al div salida
 le coloque las propiedades de css del objeto propiedades
 */

// variables
 
// constantes
const propiedades = {
    ancho: 300,
    alto: 100,
    fondo: 'blue',
    colorLetra: 'white'
};
// constantes al DOM
const divSalida = document.querySelector("#salida");
// entradas

// procesamiento

// salidas
divSalida.style.width = propiedades.ancho + "px";
divSalida.style.height = propiedades.alto + "px";
divSalida.style.backgroundColor = propiedades.fondo;
divSalida.style.color = propiedades.colorLetra;
// chuleta
// para cambiar las propiedades a un elemento de html
// nodoElemento.style.propiedad = valorNuevo;