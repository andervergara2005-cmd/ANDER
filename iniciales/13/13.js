//pedir por teclado alto, ancho y color de un rectangulo.
//mostrar esos datos en los div correspondientes
//colocar el div con id caja con el ancho, alto y color utilizando css 

//variables
let ancho=0,
    alto=0,
    color="";

//constantes

//al DOM
const divCaja=document.querySelector('#caja');
const divAncho=document.querySelector('#ancho');
const divAlto=document.querySelector('#alto')
const divColor=document.querySelector('#color')

//entradas

ancho=prompt('ingresa el ancho del rectangulo');
alto=prompt('ingresa el alto del rectangulo')
color=promt('ingrese el color del rectangulo')

/procesamiento

//salidas
divAncho.innerHTML = ancho;
divAlto.innerHTML = alto;
divColor.innerHTML = color;

//colocar estilos divCaja

divCaja.style.width=ancho + px;
divCaja.style.height=alto + px;
divCaja.style.backgroundColor=color;