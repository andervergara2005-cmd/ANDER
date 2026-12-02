/**
 * Cuando pulso en el boton de color rojo cambiar el color de los 3 divs circulos a rojo
 * cuando pulso en el boton de color azul cambiar el color de los 3 divs circulos a azul
 * cuando pulso en el boton de color verde cambiar el color de los 3 divs circulos a verde
 */

// variables y constantes globales


// gestion de eventos
// constantes al DOM que queremos escuchar

const botonRojo = document.querySelector('#rojo');
const botonAzul = document.querySelector('#azul');
const botonVerde = document.querySelector('#verde');

// colocar escuchadores de eventos
botonRojo.addEventListener('click', function () {
    const circulos = document.querySelectorAll('.circulo');
    circulos.forEach(circulo => {
        circulo.style.backgroundColor = 'red';
    });
});

botonAzul.addEventListener('click', function () {
    const circulos = document.querySelectorAll('.circulo');
    circulos.forEach(circulo => {
        circulo.style.backgroundColor = 'blue';
    });
});

botonVerde.addEventListener('click', function () {
    const circulos = document.querySelectorAll('.circulo');
    circulos.forEach(circulo => {
        circulo.style.backgroundColor = 'green';
    });
}); 

// estructura del programa
// variables y constantes   


// constantes al DOM


// entradas


// proceso

// salidas
botonRojo.addEventListener('click', function () {
    circulos.forEach(circulo => {
        circulo.style.backgroundColor = 'red';
    });
});

// Evento para el botón azul
botonAzul.addEventListener('click', function () {
    circulos.forEach(circulo => {
        circulo.style.backgroundColor = 'blue';
    });
});

// Evento para el botón verde
botonVerde.addEventListener('click', function () {
    circulos.forEach(circulo => {
        circulo.style.backgroundColor = 'green';
    });
});