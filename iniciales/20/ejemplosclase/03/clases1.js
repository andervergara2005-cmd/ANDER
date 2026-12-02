class Persona {
    constructor(nombre, edad, profesion) {
        this.nombre = nombre;
        this.edad = edad;
        this.profesion = profesion;
    }

    obtenerDatos() {
        const el = document.createElement("div");
        el.className = "dato-objeto";
        el.textContent = this.toString();
        return el;
    }

    toString() {
        return `Persona -> nombre: "${this.nombre}", edad: ${this.edad}, profesion: "${this.profesion}"`;
    }
}

class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    obtenerDatos() {
        const el = document.createElement("div");
        el.className = "dato-objeto";
        el.textContent = this.toString();
        return el;
    }

    toString() {
        return `Producto -> nombre: "${this.nombre}", precio: ${this.precio}, categoria: "${this.categoria}"`;
    }
}

class Mascota {
    constructor(nombre, especie, edad) {
        this.nombre = nombre;
        this.especie = especie;
        this.edad = edad;
    }

    obtenerDatos() {
        const el = document.createElement("div");
        el.className = "dato-objeto";
        el.textContent = this.toString();
        return el;
    }

    toString() {
        return `Mascota -> nombre: "${this.nombre}", especie: "${this.especie}", edad: ${this.edad}`;
    }
}

// Dos objetos instanciados por clase
const estudiante = new Persona("Laura García", 20, "Estudiante");
const profesor = new Persona("Carlos Ruiz", 45, "Docente");

const portatil = new Producto("Laptop Pro", 1200, "Electrónica");
const libro = new Producto("Novela JS", 25, "Libros");

const perro = new Mascota("Toby", "Perro", 3);
const gato = new Mascota("Luna", "Gato", 2);

const objetos = [estudiante, profesor, portatil, libro, perro, gato];
const salida = document.getElementById("salida");

objetos.forEach(obj => {
    salida.appendChild(obj.obtenerDatos());
    console.log(obj.toString());
});