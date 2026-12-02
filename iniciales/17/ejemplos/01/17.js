const idAlarma =setTimeout    (() => {
    console.log("hola");
}, 5000);

const boton = document.querySelector("button");
boton.addEventListener("click", () => {
    clearTimeout(idAlarma);
});

