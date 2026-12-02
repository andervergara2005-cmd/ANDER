// estructura del programa principal

// declaracion de variables y constantes globales

// constantes al DOM que queremos escuchar
// apuntar al botón #btnEspecial
const btnEspecial = document.querySelector('#btnEspecial');
// apuntar al div #resultado
const resultado = document.querySelector('#resultado');

// colocar escuchadores de eventos
// escuchar el evento 'click' en el botón pasando (e)
btnEspecial.addEventListener('click', (e) => {

    // estructura del programa dentro de la función

    // procesamiento
    // comprobar con 'if / else if / else' si e.shiftKey, e.ctrlKey o e.altKey son true
    let mensaje = '';

    if (e.shiftKey) {
        mensaje = '¡Modo Turbo! Has hecho clic manteniendo pulsada la tecla SHIFT.';
    } else if (e.ctrlKey) {
        mensaje = '¡Modo Administrador! Has hecho clic manteniendo pulsada la tecla CTRL.';
    } else if (e.altKey) {
        mensaje = '¡Modo Descarga directa! Has hecho clic manteniendo pulsada la tecla ALT.';
    } else {
        mensaje = 'Clic normal registrado. Consejo: Prueba a mantener pulsado Shift o Ctrl mientras haces clic.';
    }

    // salidas
    // mostrar el mensaje resultante en #resultado
    resultado.textContent = mensaje;
});