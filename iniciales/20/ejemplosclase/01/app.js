class Alumno{
nombre = '';
edad = 0;
nota = 0;
aprobado() {
    return this.nota >= 5;
}
}

const alumno1 = new Alumno();
alumno1.nombre = 'Paco';
alumno1.edad = 20;
alumno1.nota = 6;
console.log(alumno1);
console.log(alumno1.aprobado());
