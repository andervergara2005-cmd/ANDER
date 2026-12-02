// estructura del programa principal

// declaracion de variables y constantes globales

// 1 PASO: constantes al DOM que queremos escuchar
// apuntar al input #campoBusqueda
const campoBusqueda = document.querySelector('#campoBusqueda');
// apuntar al div #resultado
const resultado = document.querySelector('#resultado');

// 2 PASO: colocar escuchadores de eventos
// escuchar el evento 'keydown' en el input pasando (e)
campoBusqueda.addEventListener('keydown', (e) => {

    // estructura del programa dentro de la función

    // 3 PASO: entradas
    // obtener el nombre de la tecla con e.key
    const tecla = e.key;

    // 4 PASO: procesamiento
    // comprobar con un 'if' si es 'Enter', 'Escape' o cualquier otra tecla
    if (tecla === 'Enter') {
        const texto = e.target.value.trim();
        
        // 5 PASO: salidas
        if (texto !== "") {
            resultado.textContent = `Has pulsado ENTER: Buscando "${texto}" en la base de datos...`;
        } else {
            resultado.textContent = 'Has pulsado ENTER, pero el campo está vacío.';
        }
    } else if (tecla === 'Escape') {
        e.target.value = '';
        
        // 5 PASO: salidas
        resultado.textContent = 'Has pulsado ESCAPE: Búsqueda cancelada y campo vaciado.';
    } else {
        
        // 5 PASO: salidas
        resultado.textContent = `Última tecla pulsada: "${tecla}" (Código: ${e.code}).`;
    }
});