console.log("Hola JS")


const miObjeto ={
    nombre: "Victor",
    apellido: "Villazón",
    colorFavorito: "verde",
    edad: 40,
}

//Sin destructuring
const nombre = miObjeto.nombre
const apellido = miObjeto.apellido
const edad = miObjeto.edad

console.log(nombre,apellido,edad)

// con destructuring
const { colorFavorito} = miObjeto
console.log(colorFavorito)

// alias en distructuring de objetos

const {edad: miEdad} = miObjeto
console.log(miEdad)

// destructuring en arrays

// sin destructuring

// con destructuring