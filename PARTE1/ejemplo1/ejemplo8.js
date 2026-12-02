//pedir nombre de usuario
//mostrar nombre de usuario tal como se escribe en el div nombre
//mostrar nombre de usuario sin espacios en blanco por delante y por detras y en minusculas en el div salida

//variables
let nombreUsuario;
let nombreUsuarioLimpio;

//constantes


//constantes al DOM
const divNombre = document.querySelector("#nombre");
const divSalida = document.querySelector("#salida");

//entradas
nombreUsuario = prompt("Introduce tu nombre de usuario:");

//procedimiento



//salidas
divNombre.textContent = nombreUsuario;
divSalida.textContent = nombreUsuarioLimpio;