/**
 * Crear un objeto llamado cuenta con dos propiedades: titular y saldo.
 * un metodo que se llame ingresar que me permita ingresar un saldo a la cuenta
 * un metodo que se llame retirar que me permita retirar un saldo a la cuenta
 * un metodo que se llame dibujar que me permita dibujar el titular y el saldo de la cuenta
 */

// Declaración de variables y constantes
const cuenta = {
    titular: "Ana Pérez", 
    saldo: 1500,          
    
    ingresar: function(cantidad) {
        if (cantidad > 0) {
            this.saldo += cantidad;
            this.dibujar();
        } else {
            alert("Por favor, introduce una cantidad válida mayor a 0.");
        }
    },
    
    retirar: function(cantidad) {
        if (cantidad > 0 && cantidad <= this.saldo) {
            this.saldo -= cantidad;
            this.dibujar();
        } else if (cantidad > this.saldo) {
            alert("Fondos insuficientes.");
        } else {
            alert("Por favor, introduce una cantidad válida mayor a 0.");
        }
    },
    
    dibujar: function() {
        lblTitular.textContent = this.titular;
        lblSaldo.textContent = this.saldo;
    }
};

// Constantes que apuntan al DOM
const lblTitular = document.querySelector("#titular");
const lblSaldo = document.querySelector("#saldo");
const inputCantidad = document.querySelector("#cantidad");
const btnIngresar = document.querySelector("#btnIngresar");
const btnRetirar = document.querySelector("#btnRetirar");

// Eventos
btnIngresar.addEventListener("click", (e) => {
    e.preventDefault(); 
    const cantidad = parseFloat(inputCantidad.value);
    cuenta.ingresar(cantidad);
    inputCantidad.value = ""; 
});

btnRetirar.addEventListener("click", (e) => {
    e.preventDefault();
    const cantidad = parseFloat(inputCantidad.value);
    cuenta.retirar(cantidad);
    inputCantidad.value = ""; 
});


cuenta.dibujar();