

class Mascota {
    constructor(nombre, especie, edad, vacunado) {
        this.nombre = nombre;
        this.especie = especie;
        this.edad = edad;
        this.vacunado = vacunado;
    }

    mostrarFicha() {
        const estadoVacuna = this.vacunado ? "Sí" : "No";
        return `Mascota: ${this.nombre} | Especie: ${this.especie} | Edad: ${this.edad} años | Vacunado: ${estadoVacuna}`;
    }

    cumplirAnios() {
        this.edad++;
    }
}

class Veterinario {
    constructor(nombre, especialidad, numColegiado, enServicio = true) {
        this.nombre = nombre;
        this.especialidad = especialidad;
        this.numColegiado = numColegiado;
        this.enServicio = enServicio;
    }

    cambiarTurno() {
        this.enServicio = !this.enServicio;
    }

    atenderMascota(mascota) {
        if (this.enServicio) {
            return `${this.nombre} (${this.especialidad}) está atendiendo a ${mascota.nombre} (${mascota.especie}).`;
        } else {
            return `${this.nombre} (${this.numColegiado}) no está en servicio para atender a ${mascota.nombre}.`;
        }
    }
}



// Mascotas
const toby = new Mascota("Toby", "Perro", 4, true);
const luna = new Mascota("Luna", "Gato", 2, true);
const nemo = new Mascota("Nemo", "Tortuga", 12, false);

// Veterinarios
const draElena = new Veterinario("Dra. Elena Ruiz", "Cirugía", "COL-1045", true);
const drMarcos = new Veterinario("Dr. Marcos Soler", "Exóticos", "COL-2089", false); // Empieza fuera de servicio
const draSofia = new Veterinario("Dra. Sofía Vega", "Dermatología", "COL-3112", true);



const consola = document.getElementById("consola");
let salida = "";


function imprimir(texto) {
    salida += texto + "\n";
}

imprimir("--- FICHAS INICIALES ---");
imprimir(toby.mostrarFicha());
imprimir(luna.mostrarFicha());
imprimir(nemo.mostrarFicha());

imprimir("\n--- PRUEBA DE MÉTODOS ---");

// Toby cumple años
toby.cumplirAnios();
imprimir(`Después de cumplirAnios(): ${toby.mostrarFicha()}`);

// Atenciones médica
imprimir(draElena.atenderMascota(toby));
imprimir(drMarcos.atenderMascota(nemo));

// Cambio de turno del Dr. Marcos Soler
drMarcos.cambiarTurno();
imprimir(`Tras cambiarTurno() de ${drMarcos.nombre}:`);
imprimir(drMarcos.atenderMascota(nemo));

// Atención de la Dra. Sofía Veg
imprimir(draSofia.atenderMascota(luna));


consola.textContent = salida;