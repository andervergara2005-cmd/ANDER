/* ==============================================================================
   EJERCICIO 15: El Zoológico de Emojis 🐾 (Recorrer un NodeList con forEach)
   ============================================================================== */

// ==========================================
// 1. DATOS ORIGINALES DE RESPALDO
// ==========================================
const nombresOriginales = ["🐱 Gato", "🐶 Perro", "🦊 Zorro", "🐼 Panda", "🦁 León"];


// ==========================================
// 2. REFERENCIAS AL DOM
// ==========================================
const tarjetas = document.querySelectorAll('.tarjeta');
const salida = document.querySelector('#salida');
const btnPintarTodas = document.querySelector('#btnPintarTodas');
const btnNumerar = document.querySelector('#btnNumerar');
const btnRestablecer = document.querySelector('#btnRestablecer');


// ==========================================
// 3. ASIGNAR LISTENERS A CADA TARJETA CON forEach()
// ==========================================
tarjetas.forEach(function (tarjeta, indice) {
    tarjeta.addEventListener('click', function () {
        salida.textContent = `Has seleccionado al animal: ${tarjeta.textContent} (Posición #${indice + 1})`;
    });
});


// ==========================================
// 4. ACCIONES MASIVAS EN EL NODELIST CON forEach()
// ==========================================

// TAREA: Botón #btnPintarTodas
btnPintarTodas.addEventListener('click', function () {
    tarjetas.forEach(function (tarjeta) {
        tarjeta.style.backgroundColor = '#f39c12';
        tarjeta.style.color = 'white';
    });
    salida.textContent = "¡Todas las tarjetas se han pintado de color naranja utilizando forEach()!";
});


// TAREA: Botón #btnNumerar
btnNumerar.addEventListener('click', function () {
    tarjetas.forEach(function (tarjeta, indice) {
        tarjeta.textContent = `Nº ${indice + 1}: ${nombresOriginales[indice]}`;
    });
    salida.textContent = "¡Todas las tarjetas se han numerado correctamente usando el índice con forEach()!";
});


// TAREA: Botón #btnRestablecer
btnRestablecer.addEventListener('click', function () {
    tarjetas.forEach(function (tarjeta, indice) {
        tarjeta.style.backgroundColor = '';
        tarjeta.style.color = '';
        tarjeta.textContent = nombresOriginales[indice];
    });
    salida.textContent = "Selecciona una tarjeta o usa los botones para empezar.";
});