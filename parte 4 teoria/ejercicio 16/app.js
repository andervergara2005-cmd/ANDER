// ==========================================
// 1. ARRAY GLOBAL DE RESERVAS
// ==========================================
let reservas = [];


// ==========================================
// 2. REFERENCIAS AL DOM
// ==========================================
const butacas = document.querySelectorAll('.butaca');
const pantallaInfo = document.querySelector('#pantallaInfo');
const contador = document.querySelector('#contador');

const btnNumerar = document.querySelector('#btnNumerar');
const btnOcuparTodas = document.querySelector('#btnOcuparTodas');
const btnLiberarTodas = document.querySelector('#btnLiberarTodas');
const btnListarOcupadas = document.querySelector('#btnListarOcupadas');


// ==========================================
// 3. ASIGNACIÓN INICIAL Y EVENTOS CON forEach()
// ==========================================
butacas.forEach(function (butaca, indice) {
    // 1. Escribir el texto inicial de la butaca
    butaca.textContent = `💺 Butaca ${indice + 1}`;

    // 2. Añadir el escuchador de eventos 'click'
    butaca.addEventListener('click', function () {
        const nombreButaca = `Butaca ${indice + 1}`;

        if (!butaca.classList.contains('ocupada')) {
            // Reservar butaca
            butaca.classList.add('ocupada');
            reservas.push(nombreButaca);
            pantallaInfo.textContent = `Has reservado la ${nombreButaca}.`;
        } else {
            // Liberar butaca
            butaca.classList.remove('ocupada');
            const index = reservas.indexOf(nombreButaca);
            if (index > -1) {
                reservas.splice(index, 1);
            }
            pantallaInfo.textContent = `Has liberado la ${nombreButaca}.`;
        }

        // Actualizar el contador visualmente
        contador.textContent = reservas.length;
    });
});


// ==========================================
// 4. ACCIONES MASIVAS PRACTICANDO forEach()
// ==========================================

// Botón #btnNumerar
btnNumerar.addEventListener('click', function () {
    butacas.forEach(function (butaca, indice) {
        butaca.textContent = `💺 Butaca ${indice + 1}`;
    });
    pantallaInfo.textContent = "Se han restablecido los números de todas las butacas.";
});


// Botón #btnOcuparTodas
btnOcuparTodas.addEventListener('click', function () {
    reservas.length = 0; // Vaciamos el array de golpe
    
    butacas.forEach(function (butaca, indice) {
        butaca.classList.add('ocupada');
        reservas.push(`Butaca ${indice + 1}`);
    });

    pantallaInfo.textContent = "¡Se han ocupado todas las butacas del cine!";
    contador.textContent = reservas.length;
});


// Botón #btnLiberarTodas
btnLiberarTodas.addEventListener('click', function () {
    butacas.forEach(function (butaca) {
        butaca.classList.remove('ocupada');
    });

    reservas.length = 0; // Vaciamos el array

    pantallaInfo.textContent = "Se han liberado todas las butacas.";
    contador.textContent = reservas.length;
});


// Botón #btnListarOcupadas (forEach sobre un Array de JavaScript)
btnListarOcupadas.addEventListener('click', function () {
    if (reservas.length === 0) {
        pantallaInfo.textContent = "No hay ninguna butaca reservada actualmente.";
    } else {
        let listado = "LISTADO DE RESERVAS ACTUALES:\n";
        reservas.forEach(function (reserva, indice) {
            listado += `${indice + 1}. ${reserva}\n`;
        });
        pantallaInfo.textContent = listado;
    }
});