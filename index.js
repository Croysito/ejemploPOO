class Perro{
    constructor(nombre, raza, edad){
        this.nombre = nombre;
        this.raza = raza;
        this.edad = edad;
    }

    ladrar(){
        console.log(`${this.nombre} dice : Guau!`)
    }

    presentarse(){
        console.log(`Hola, soy ${this.nombre}, un ${this.raza} y tengo ${this.edad} años`)
    }

    cumplirAnios(){
        this.edad = this.edad +1;
        console.log(`Felicidades ${this.nombre}! Ahora tienes ${this.edad} años.`)
    }
}

const perro1 = new Perro("Bobby", "Salchicha", 3);
const perro2 = new Perro("Solomino", "Pastor Aleman", 5);

perro1.presentarse();
perro1.ladrar();

perro2.presentarse();
perro2.cumplirAnios();