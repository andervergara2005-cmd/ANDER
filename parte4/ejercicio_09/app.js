// Estructura del programa principal

// Declaración de variables y constantes globales

// Constantes al DOM que queremos escuchar
// Apuntar al contenedor padre #paletaColores
const paletaColores = document.querySelector('#paletaColores');
// Apuntar al div #resultado
const resultado = document.querySelector('#resultado');

// Colocar escuchadores de eventos
// ¡SOLO UN addEventListener en el contenedor padre! Pasamos el parámetro (e)
paletaColores.addEventListener('click', (e) => {
    // Estructura del programa dentro de la función

    // Procesamiento con if
    // Comprobar si e.target.tagName === 'BUTTON'
    if (e.target.tagName === 'BUTTON') {
        // Si es un botón:
        // Entradas: obtener e.target.dataset.color y e.target.textContent
        const color = e.target.dataset.color;
        const textoBoton = e.target.textContent;

        // Salidas: mostrar el color seleccionado en #resultado
        resultado.textContent = `Has seleccionado el color: ${color} (pulsando en "${textoBoton}").`;
    } else {
        // Si no es un botón:
        // Salidas: avisar de que se pulsó fuera de los botones
        resultado.textContent = 'Has hecho clic dentro del contenedor, pero fuera de los botones.';
    }
});