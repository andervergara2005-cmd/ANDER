//haz q la bara avance 10 px cada segundo al darle al boton de iniciar y parar al darle al boton de parar y reiniciar al darle al boton de reiniciar
let barra = document.getElementById("barra");
let btnIniciar = document.getElementById("iniciar");
let btnParar = document.getElementById("parar");
let btnReiniciar = document.getElementById("reiniciar");

let intervalo = null;
let anchoActual = 10; // Ancho inicial definido en el CSS

btnIniciar.addEventListener("click", () => {
    if (!intervalo) {
        intervalo = setInterval(() => {
            anchoActual += 10;
            barra.style.width = anchoActual + "px";
        }, 1000); // 1000 ms = 1 segundo
    }
});

btnParar.addEventListener("click", () => {
    clearInterval(intervalo);
    intervalo = null;
}); // <-- Aquí estaba el error (había un corchete ']' en vez de llave '}')

btnReiniciar.addEventListener("click", () => {
    clearInterval(intervalo);
    intervalo = null;
    anchoActual = 10; // Vuelve al valor inicial
    barra.style.width = anchoActual + "px";
});