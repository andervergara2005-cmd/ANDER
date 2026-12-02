//variables

//constantes

//constantes al DOM
const inputNombre = document.querySelector('#nombre');
const inputEdad = document.querySelector('#edad');
const inputPoblacion = document.querySelector('#poblacion');
const boton = document.querySelector('button');

// Seleccionamos todos los <li> que están dentro del ul del div
const elementosLi = document.querySelectorAll('div ul li');

//entradas

//proceso y salidas
boton.addEventListener('click', () => {
    // Entradas
    const valorNombre = inputNombre.value;
    const valorEdad = inputEdad.value;
    const valorPoblacion = inputPoblacion.value;

    // Salidas (asignamos cada valor en orden a los li existentes)
    elementosLi[0].textContent = `Nombre: ${valorNombre}`;
    elementosLi[1].textContent = `Edad: ${valorEdad}`;
    elementosLi[2].textContent = `Población: ${valorPoblacion}`;})