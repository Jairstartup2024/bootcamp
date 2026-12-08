console.log("Hola Javascript!")

//COMENTARIO DE UNA LINEA

/* Comentarios 
de multiples
 líneas */


 //algoritmo (NO ES LOGARTIMO)

 // ¿Cómo llegar a mi casa?
 //1. Tomar el bus 
 //2. Pagar mi psaje
 //3. Elijo mi asiento
 //4. Espero llegar a mi dirección
 //5. Me bajo del bus 
 //6. Me dirijo a mi casa

 // TODO: Cúales son los pasos para preara un ceviche

 // VARIABLES

 // Sirven para guardar valores (numeros,nombres,estados civil, fechas,etc)

 // Crear variables con "let" y "const"

 const nombre = "Victor"
 const apellido = "Villazon" //No se pueden modificar el programa
 const Edad = 20 //Si es modificable durante el programa

//  Edad = 25 // ❌ UNCAUGHT TyperError: Assignment to constant variable

// LET - un valor que puede cambiar 



let puntos = 0
console.log (puntos)

puntos = 10
console.log (puntos)

puntos = puntos + 5
console.log (puntos)

// Regla: Siempre usen const al principio y después si se necesita cambiar, por let

// Variables sin valores

let contenido 
console.log (contenido) //undefined


// Cómo nombrarlas: buenos nombres

// Reglas:
//1. Siempre empiezan con letras, _ o $
const precio = 22.90
const _subtotal = 199.90
const $subtotal = 199.90
//2. No deben tener espacios ni guiones
// const precio total = 222 // ❌  
// const precio-total = 222 // ❌ 
// 3. No debemos usar palabras reservadas
// const letter = 999  // ❌
// const const = 999 // ❌ 
// const class = 999  // ❌ 
// const void = "0aa" // ❌
// const public : "Hola" // ❌ 
// 4. Si distingue mayúsculas y munúsculas
const miEdad = 90
const MiEdad = 40

// TIP: Por convención, los nombres de variables
// se escriben en camelCase (la primra palbara va en minúscula ya las 
//demás empiezan con mayúscula) Ejemplo: precioConDescuento o nombreCompleto

// Consejo: Evieten poner nombres muy cortos que no expliquen para que sirven

const x = 3.1415 // PI
const p = 34.78 // precioUnitario

// TODO: Crea las variables que faltan y muestra el resultado.
// 1. Una constante con el nombre de un producto.
// 2. Una constante con su precio.
// 3. Una variable "stock" con 10 unidades.
// 4. Se venden 3: resta 3 al stock y muéstralo.
const producto = "Polo";

// TIPOS DE DATOS
// tipos de datosp primitivos

//1. Number (números)
// Ejemplo: 123, 34.59, -67, 0
console.log (20)
console.log (typeof 20) //Me dice que tipo de datos es
console.log (123) //Number
console.log (typeof 123) //Me dice que tipo de datos es
console.log (34.59) //Number 
console.log (typeof 34.59) //Me dice que tipo de datos es
console.log (-67) //Number
console.log (typeof -67) //Me dice que tipo de datos es
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER)

//2. String (Texto)
console.log("Victor")
console.log(typeof "Victor") //String
console.log('Victor')
console.log(typeof 'Victor') //String 

//3. Booolean (Verdadero o falso)
console.log(true)
console.log(typeof true) //boolean
console.log(false)
console.log(typeof false) //boolean


//4. undefined, no tiene valor aún
let z // Estoy declarando una variable 
console.log (z) // undefined

//5. null, intencionalmente vacio (undefined)
let miVariable = null
console.log(miVariable)

//6. bigint, son números enteros de gran tamaño
const numeroGrande = 12345678901234567890n
console.log(numeroGrande)

//7. symbol, identificadore únicos
const id = Symbol("id")
const otroId = Symbol("id")

console.log(id===otroId) // False

// Cambiar el tipo de un dato

const cantidad = "3" //Puede llegar desde un formulario
const precioUnitario = 20
console.log(cantidad * precioUnitario) // 60??
console.log(cantidad + precioUnitario) // 320??
console.log(Number(cantidad)+ Number(precioUnitario)) //23

console.log(Number(333))
console.log(typeof(333))
console.log(Number(42.5))
console.log(Number(-42.5))
console.log(Number("42 soles")) // NaN - not a number


// Operador matemáticos
console.log(1+3)
console.log(6-5)
console.log(2*8)
console.log(2/8)
console.log(10/2)
console.log(7%2) //Residuo
console.log(3**2) // Exponente
console.log(2**4) //exponente
console.log(Math.pow(3,2))


// TODO: Ejercicio: Dadas dos variables, a con valor 10 y b con valor 3. Realiza una operación que permita obtener el residuo de la división entre a y b. Luego muestra el resultado en consola.

// Comparar: == y no ==

// Para saber si dos valores son iguales

// ===(Igualdad estricta): compara el valor y el tipo de dato
// == (Igualdad débil): convierte los tipos antes de comparar

console.log(5 === 5) //true
console.log(5 === "5") // false

console.log(5 == 5) //true
console.log(5 == "5") // true

const cadena = "Jose"
console.log(cadena === "Jose") // true


// Concatenación (unir textos)
let nombre2 = "Victor"
let edad2 = 40
console.log("Hola" + nombre2) // HolaVictor
console.log("Hola " + nombre2) // Hola Victor
console.log("Hola " + nombre2 + ", tienes " + edad2 + " años. ") //Hola Victor, tienes 40 años. 

// mejor forma de concatenar (template strings) - backtick (altGr + })
console.log(`Hola ${nombre2}, tienes ${edad2} años.`)

//condiciones (if)
let numero = 4

if (true) {
  console.log('se cumple la condición')
}

if (numero % 2 === 0) {
    console.log ("es par")
}

let nota = 18
if (nota >= 13){
    console.log("Aprobado")
} else {
    console.log("Desaprobado")
}

let hero = "Spiderman"
if (hero === "batman") {
    console.log("Hola soy bruce")
} else if (hero === "Spiderman") {
    console.log ("Hola soy Peter")
} else if (hero === "Ironman") {
console.log ("Hola soy Tony")
} else {
    console.log("No soy un heroe")
}

// TODO: Investiguen la estructura switch

// ESTRUCTURAS REPETIDAS (for, while, do while)
// for (sirve para repetir una o varias instrucciones)

// Ejercicio: Imprimir en consola los numeros de0 al 9 

 // console.log(0)
 // console.log(1)
 // console.log(2)
 // console.log(3)
 // console.log(4)
 // console.log(5)
 // console.log(6)
 // console.log(7)
 // console.log(8)
 // console.log(9)

 for (let i = 0; i < 10; i++) {
    console.log(i)
 }

 // while 

let j = 0 

while ( j < 10 ){
    console.log(j)
    j++
}

// do while



