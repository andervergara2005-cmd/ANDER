// estructura del programa principal

// declaracion de variables y constantes globales

// constantes al DOM que queremos escuchar
// apuntar al input #campoTexto
const inputTexto = document.querySelector('#campoTexto');
// apuntar al div #resultado
const divResultado = document.querySelector('#resultado');

// colocar escuchadores de eventos
// escuchar el evento 'input' en el campo de texto pasando (e)
inputTexto.addEventListener('input', (e) => {

    // estructura del programa dentro de la función

    // entradas
    // obtener el valor directamente con e.target.value
    const textoActual = e.target.value;
    // obtener la longitud del texto
    const longitud = textoActual.length;

    // procesamiento y salidas
    // comprobar con un 'if' si la longitud es 0 o mayor que 0
    if (longitud === 0) {
        // mostrar la información en #resultado si está vacío
        divResultado.textContent = 'Esperando a que escribas algo...';
    } else {
        // mostrar la información en #resultado con la longitud y el texto en mayúsculas
        divResultado.textContent = `Caracteres: ${longitud} | En mayúsculas: ${textoActual.toUpperCase()}`;
    }

});
