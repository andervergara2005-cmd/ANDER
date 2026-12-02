const inputNombre = document.getElementById("mombre");
const inputNota = document.getElementById("nota");
const botonGuardar = document.querySelector("button");
const lista = document.getElementById("lista");

botonGuardar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const nota = inputNota.value.trim();

  if (nombre === "" || nota === "") {
    alert("Por favor, rellena el nombre y la nota.");
    return;
  }

  const li = document.createElement("li");
  li.textContent = `${nombre}: ${nota}`;
  lista.appendChild(li);

  inputNombre.value = "";
  inputNota.value = "";
  inputNombre.focus();
});
