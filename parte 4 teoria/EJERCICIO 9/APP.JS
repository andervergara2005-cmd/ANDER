/* =================================================================
 EJERCICIO: La Megaburger (Array 1D)

 OBJETIVO:
 Igual que hicimos con el Tren de los Monstruos, vas a gestionar un array
 unidimensional.

 1. Captura el texto del ingrediente y añádelo al final del array usando el
    método .push().
 2. Cuando el usuario pulse el botón de medir, debes leer la propiedad '.length'
    del array para decirle cuántos pisos (elementos) tiene su hamburguesa.
================================================================= */

const hamburguesa = ['🍔 Pan '];


const inputIngrediente = document.getElementById('inputIngrediente');
const btnAnadir = document.getElementById('btnAnadir');
const btnMedir = document.getElementById('btnMedir');
const pantallaCocina = document.getElementById('pantallaCocina');


btnAnadir.addEventListener('click', () => {
  const ingrediente = inputIngrediente.value.trim();

  if (ingrediente !== '') {
    
    hamburguesa.push(ingrediente);

   
    pantallaCocina.textContent = `Hamburguesa: ${hamburguesa.join(' + ')}`;

    da
    inputIngrediente.value = '';
  } else {
    pantallaCocina.textContent = 'Por favor, escribe un ingrediente.';
  }
});

// 2. Evento para medir el tamaño (pisos) de la hamburguesa
btnMedir.addEventListener('click', () => {
  // Leemos la propiedad .length del array
  const numeroDePisos = hamburguesa.length;

  // Mostramos el resultado
  pantallaCocina.textContent = `Tu hamburguesa tiene ${numeroDePisos} pisos.`;
});