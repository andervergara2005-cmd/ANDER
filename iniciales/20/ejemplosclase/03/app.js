class Persona {
    constructor(nombre, edad, profesion) {
        this.nombre = nombre;
        this.edad = edad;
        this.profesion = profesion;
    }

    obtenerDatos() {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-objeto';
        tarjeta.innerHTML = `
            <h3>${this.profesion}: Persona</h3>
            <ul>
                <li><strong>nombre:</strong> "${this.nombre}"</li>
                <li><strong>edad:</strong> ${this.edad}</li>
                <li><strong>profesion:</strong> "${this.profesion}"</li>
            </ul>
        `;
        return tarjeta;
    }

    toString() {
        return `Persona [nombre=${this.nombre}, edad=${this.edad}, profesion=${this.profesion}]`;
    }
}


class Producto {
  constructor(nombre, precio, categoria) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
  }

  obtenerDatos() {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-objeto';
    tarjeta.innerHTML = `
      <h3>${this.nombre}: Producto</h3>
      <ul>
        <li><strong>nombre:</strong> "${this.nombre}"</li>
        <li><strong>precio:</strong> ${this.precio} €</li>
        <li><strong>categoria:</strong> "${this.categoria}"</li>
      </ul>
    `;
    return tarjeta;
  }

  toString() {
    return `Producto [nombre=${this.nombre}, precio=${this.precio}, categoria=${this.categoria}]`;
  }
}


class Mascota {
  constructor(nombre, especie, edad) {
    this.nombre = nombre;
    this.especie = especie;
    this.edad = edad;
  }

  obtenerDatos() {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-objeto';
    tarjeta.innerHTML = `
      <h3>${this.nombre}: Mascota</h3>
      <ul>
        <li><strong>nombre:</strong> "${this.nombre}"</li>
        <li><strong>especie:</strong> "${this.especie}"</li>
        <li><strong>edad:</strong> ${this.edad} años</li>
      </ul>
    `;
    return tarjeta;
  }

  toString() {
    return `Mascota [nombre=${this.nombre}, especie=${this.especie}, edad=${this.edad}]`;
  }
}


const estudiante = new Persona("Laura García", 20, "Estudiante");
const profesor = new Persona("Carlos Ruiz", 45, "Docente");

const portatil = new Producto("Laptop Pro", 1200, "Electrónica");
const libro = new Producto("Novela JS", 25, "Libros");

const perro = new Mascota("Toby", "Perro", 3);
const gato = new Mascota("Luna", "Gato", 2);


document.getElementById('personas').append(
  estudiante.obtenerDatos(),
  profesor.obtenerDatos()
);

document.getElementById('productos').append(
  portatil.obtenerDatos(),
  libro.obtenerDatos()
);

document.getElementById('mascotas').append(
  perro.obtenerDatos(),
  gato.obtenerDatos()
);

// Comprobación de toString() en consola
console.log(estudiante.toString());
console.log(portatil.toString());
console.log(perro.toString())