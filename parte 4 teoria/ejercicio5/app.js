//haz q al tocar en una celda se cambia a color rojo la celda que has tocado

// Seleccionamos todas las celdas de la tabla
function cambiarColor(e){
    //celda sobre la que he pulsado
    const celda = e.target;

    //cambiar de color a la celda
    celda.style.backgroundColor = 'red'

}
const celdas = document.querySelectorAll('td');

celdas[0].addEventListener('click',cambiarColor);
celdas[1].addEventListener('click',cambiarColor);
celdas[2].addEventListener('click',cambiarColor);
celdas[3].addEventListener('click',cambiarColor);

