
function mostrar()let mostrar = function(evento) {
    console.log(evento);
    console.log(evento.target);
    console.log(evento.Target.textContent);
    }
    const parrafo1=document.querySelector("#parrafo1");
const parrafo2=document.querySelector("#parrafo2");
const parrafo3=document.querySelector("#parrafo3");
const salida=document.querySelector("#salida");

parrafo1.addEventListener("click" , function () {
    console.log(evento);
    console.log(evento.target);
    console.log(evento.Target.textContent);
    
});

parrafo2.addEventListener("click" , function () {
    console.log(evento);
    console.log(evento.target);
    console.log(evento.Target.textContent);
});

parrafo3.addEventListener("click" , function () {
   console.log(evento);
    console.log(evento.target);
    console.log(evento.Target.textContent);
});
