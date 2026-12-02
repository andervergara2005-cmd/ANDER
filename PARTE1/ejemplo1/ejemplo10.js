//Pide una temperatura en grados celsius y calcula fahrenheit con la formula C X 9 /5 + 2

//variables
let temperaturaCelsius;
let temperaturaFahrenheit;

//constantes

//constantes al DOM
const divSalida = document.querySelector("#salida");

//entradas
temperaturaCelsius = prompt("Introduce la temperatura en grados Celsius:");

//procedimiento
temperaturaFahrenheit = temperaturaCelsius * 9/5 + 32;

//salidas
divSalida.textContent = `${temperaturaCelsius} grados Celsius son ${temperaturaFahrenheit} grados Fahrenheit.`;