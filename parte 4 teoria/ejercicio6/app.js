// Array para guardar los números y variable para la suma
const numeros = [];
let sumaTotal = 0;

// Selección de elementos del DOM
const boton = document.querySelector('button');
const inputNumero = document.querySelector('#numero');
const divResultado = document.querySelector('#resultados');
const spanLista = document.querySelector('#lista-numeros');
const spanSuma = document.querySelector('#suma-total');

// Escuchador de eventos al hacer clic en el botón
boton.addEventListener('click', function () {
    const valorInput = inputNumero.value;

    // Verificar que el input no esté vacío
    if (valorInput !== '') {
        const numero = Number(valorInput);

        // Meter el número al array
        numeros.push(numero);

        // Sumar al total acumulado
        sumaTotal += numero;

        // Mostrar el contenedor de resultados
        divResultado.classList.remove('oculto');
        divResultado.classList.add('con-datos');

        // Mostrar los números separados por coma
        spanLista.textContent = numeros.join(', ');

        // Actualizar el valor de la suma en el HTML
        spanSuma.textContent = sumaTotal;

        // Limpiar el campo del input
        inputNumero.value = '';
    }
});




