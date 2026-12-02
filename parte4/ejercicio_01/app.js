// estructura del programa principal

// declaracion de variables y constantes globales
let mensaje = "";

// constantes al DOM que queremos escuchar
// apuntar al botón #btnSaludar
const btnSaludar = document.querySelector("#btnSaludar");

// colocar escuchadores de eventos
// escuchar el evento 'click' del botón pasando el parámetro (e)
btnSaludar.addEventListener("click", function (e) {

    // estructura del programa dentro de la función

    // declaracion de variables y constantes
    let tipoEvento, etiquetaHTML;

    // constantes al DOM
    // apuntar al div #resultado
    const divResultado = document.querySelector("#resultado");

    // entradas
    // obtener e.type y e.target.tagName
    tipoEvento = e.type;
    etiquetaHTML = e.target.tagName;

    // procesamiento
    // componer el mensaje explicativo
    mensaje = `Has disparado un evento de tipo: "${tipoEvento}" sobre una etiqueta <${etiquetaHTML}>.`;

    // salidas
    // mostrar el mensaje en #resultado
    divResultado.textContent = mensaje;

});