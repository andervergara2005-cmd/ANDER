/*
Pide al usuario el precio de un producto y el IVA que se le debe aplicar.
Muestra el precio del producto en el li precio
Muestrar el precio del IVA en el li IVA
Muestra el precio total en el li total

Ejemplo:
precio=84
iva=21/100*84 = 17.64
total=84 + 17.64 = 101.64

La salida
Precio: 84
IVA: 17.64
Total: 101.64
*/

//variables
let precio = 0;
let iva = 0 ;
let total = 0;
//constantes
const IVA = 0.21;
//constantes al DOM
nodoPrecio = document.getElementById("precio");
nodoIVA = document.getElementById("iva");
nodoTotal = document.getElementById("total");
//entradas
precio=prompt("Introduce el precio del producto");
iva=promt("Introduce el IVA(tanto por ciento)");

//procesamiento
ivaTotal = precio * IVA;
total = precio + ivaTotal;
//salidas
nodoPrecio.innerHTML = "Precio: " + precio;
nodoIVA.innerHTML = "IVA: " + ivaTotal;
nodoTotal.innerHTML = "Total: " + total;
