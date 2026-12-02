/**
 * ENUNCIADO:
 * Ejercicio: Reto integrador del objeto 'event'.
 * ...
 */

// estructura del programa principal

// declaracion de variables y constantes globales

// constantes al DOM que queremos escuchar
const formAviso = document.querySelector('#formAviso');
const inputAviso = document.querySelector('#inputAviso');
const listaAvisos = document.querySelector('#listaAvisos');
const resultado = document.querySelector('#resultado');

// colocar escuchadores de eventos

// 1. Escuchar el evento 'submit' en el formulario
formAviso.addEventListener('submit', (e) => {
    // evitar recarga con e.preventDefault()
    e.preventDefault();

    // entradas: obtener el texto del input sin espacios
    const texto = inputAviso.value.trim();

    // procesamiento: validar si está vacío o crear el <li> con el botón borrar
    if (texto === '') {
        resultado.textContent = 'Error: Por favor, introduce un texto válido para el aviso.';
        return;
    }

    // Crear el elemento <li> y el botón de borrado
    const li = document.createElement('li');
    li.textContent = texto + ' ';

    const btnBorrar = document.createElement('button');
    btnBorrar.textContent = 'Borrar';
    btnBorrar.className = 'btn-borrar';

    // Añadir el botón al <li> y el <li> a la lista
    li.appendChild(btnBorrar);
    listaAvisos.appendChild(li);

    // salidas: mostrar mensaje en #resultado y limpiar el input
    resultado.textContent = `Aviso "${texto}" añadido a la lista.`;
    inputAviso.value = '';
    inputAviso.focus();
});


// 2. Escuchar el evento 'click' en la lista (delegación de eventos)
listaAvisos.addEventListener('click', (e) => {
    // comprobar si e.target.classList.contains('btn-borrar')
    if (e.target.classList.contains('btn-borrar')) {
        // si es true: eliminar e.target.parentElement con .remove()
        e.target.parentElement.remove();
        
        // salidas: mostrar aviso eliminado en #resultado
        resultado.textContent = 'Aviso eliminado correctamente.';
    }
});
