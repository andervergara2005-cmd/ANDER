//calcular la potencia de un numero
//1-pedir numero por teclado
//2-pedir exponente por teclado
//3-calcular la potencia
//4-mostrar cada uno de los valores en los span correspondientes

/*ejemplo de salida
  base: 2
  exponente: 3
  resultado: 2**3 = 8
*/

//variables
let base = '0';
let exponente = '0';
let resultado = '0';


//constantes
const spanBase = document.querySelectorAll('span')[0];
const spanExponente = document.querySelectorAll('span')[1];
const spanResultado = document.querySelectorAll('span')[2];
// constantes al DOM


base = prompt('Ingresa la base:');
exponente = prompt('Ingresa el exponente:');

//proceso
resultado = Number(base) ** Number(exponente);

//salidas
spanBase.textContent = base;
spanExponente.textContent = exponente;
spanResultado.textContent = `${base}**${exponente} = ${resultado}`;