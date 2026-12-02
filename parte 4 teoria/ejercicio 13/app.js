/* ==============================================================================
   EJERCICIO 13: La Pizzería del Chef 🍕 - SOLUCIÓN
   ============================================================================== */

// ==========================================
// 1. VARIABLES GLOBALES Y ARRAY DE LA PIZZA
// ==========================================
const ingredientes = [];


// ==========================================
// 2. REFERENCIAS AL DOM CON QUERYSELECTOR
// ==========================================
const pantallaPizza = document.querySelector('#pantallaPizza');
const contador = document.querySelector('#contador');
const btnQuitar = document.querySelector('#btnQuitar');
const btnVaciar = document.querySelector('#btnVaciar');
const btnHornear = document.querySelector('#btnHornear');


// ==========================================
// 3. CAPTURA CON QUERYSELECTORALL Y BUCLE FOR
// ==========================================
const botonesIngredientes = document.querySelectorAll('.btn-ingrediente');

for (let i = 0; i < botonesIngredientes.length; i++) {
    botonesIngredientes[i].addEventListener('click', function(eventito) {
        // a) Capturar el texto del botón pulsado
        const ingrediente = eventito.target.textContent.trim();
        
        // b) Meter ese ingrediente en el array
        ingredientes.push(ingrediente);
        
        // c) Actualizar el texto de #pantallaPizza mostrando el contenido del array
        pantallaPizza.textContent = "Pizza: " + ingredientes.join(" + ");
        
        // d) Actualizar el texto de #contador usando la propiedad ingredientes.length
        contador.textContent = `Total ingredientes: ${ingredientes.length}`;
    });
}


// ==========================================
// 4. LISTENERS DE LOS BOTONES DE ACCIÓN (QUERYSELECTOR)
// ==========================================

// Listener para el botón #btnQuitar
btnQuitar.addEventListener('click', function () {
    // a) y b) Comprobar si hay ingredientes y quitar el último
    if (ingredientes.length > 0) {
        ingredientes.pop();
        
        // c) Si aún quedan ingredientes, mostrarlos; si quedó vacío, mostrar mensaje original
        if (ingredientes.length > 0) {
            pantallaPizza.textContent = "Pizza: " + ingredientes.join(" + ");
        } else {
            pantallaPizza.textContent = "Tu pizza está vacía. ¡Añade ingredientes de la mesa!";
        }
        
        // d) Actualizar el contador
        contador.textContent = `Total ingredientes: ${ingredientes.length}`;
    }
});


// Listener para el botón #btnVaciar
btnVaciar.addEventListener('click', function () {
    // a) Vaciar el array
    ingredientes.length = 0;
    
    // b) Restaurar el mensaje inicial en #pantallaPizza
    pantallaPizza.textContent = "Tu pizza está vacía. ¡Añade ingredientes de la mesa!";
    
    // c) Actualizar el contador a 0
    contador.textContent = `Total ingredientes: ${ingredientes.length}`;
});


// Listener para el botón #btnHornear
btnHornear.addEventListener('click', function () {
    // a) Si ingredientes.length es 0, mostrar aviso
    if (ingredientes.length === 0) {
        pantallaPizza.textContent = "⚠️ ¡No se puede hornear una pizza vacía! Añade al menos un ingrediente.";
    } else {
        // b) Si tiene ingredientes, mostrar mensaje de éxito
        pantallaPizza.textContent = `🔥 ¡Marchando al horno! Pizza con ${ingredientes.length} ingredientes: ${ingredientes.join(", ")}`;
    }
});