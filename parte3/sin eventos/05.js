  

  
  //Enunciado:
  //Introducir dos números por teclado.
  //El programa tiene que indicar en el div #salida:
 // - Qué número es más grande.
 // - O si los números son iguales.
  
  //PASOS A REALIZAR:
    //PASO 1: Declarar las variables (numero1, numero2, mensaje) y la constante para el div #salida.
   //PASO 2: Pedir los dos números por teclado y convertirlos a número con Number().
  //PASO 3: Evaluar las tres posibilidades mediante 'if' anidados (o 'if ... else if ... else'):
      // Primera condición: si numero1 > numero2, el primero es más grande.
       // Segunda condición (dentro del else): si numero2 > numero1, el segundo es más grande.
       // Caso restante (else final): ambos números son iguales.
   //PASO 4: Mostrar el mensaje resultante en el div #salida.
 

// estructura programa

// declaracion de variables y constantes
let numero1, numero2, mensaje;

// constantes al DOM
const salida = document.getElementById("salida");

// gestion de eventos
// constantes al DOM que queremos escuchar
// colocar escuchadores de eventos

// entradas
numero1 = Number(prompt("Introduce el primer número:"));
numero2 = Number(prompt("Introduce el segundo número:"));

// procesamiento
if (numero1 > numero2) {
    mensaje = `El primer número (${numero1}) es más grande que el segundo (${numero2}).`;
} else if (numero2 > numero1) {
    mensaje = `El segundo número (${numero2}) es más grande que el primero (${numero1}).`;
} else {
    mensaje = `Ambos números son iguales (${numero1}).`;
}

// salidas
salida.textContent = mensaje;