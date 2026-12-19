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


// Operadores Lógicos (AND, OR, NEGACIÓN)
console.log(true && false) // false
console.log(true && true) // true

console.log(false|| true) // true
console.log(false || false) // false

console.log(!true) // Flase
console.log(!false) // true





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


// do while

// TODO: investiguen la diferencia con while

// EJERCICIOS

// 1. Dado un número, mostrar "par y mayor a 10", "par y menor o igual a 10", "Impar"

// 2. Dado un número entero, escribe un programa que:
// - Muestre "fizzbuzz" si el número es divisible entre 3 y 5.
// - Muestre "fizz" si el número es divisible solo entre 3.
// - Muestre "buzz" si el número es divisible solo entre 5.
// - En cualquier otro caso, debe mostrar el mismo número.

// 10. Funciones

console.log("FUNCIUONES------------")
// Una función es un bloque de código reutilizable que hace una tarea. 

// ENTRADA -> [Lógica] -> SALIDA CON EL RESULTADO

function saludar (){
    // LÓGICAA DE LA FUNCIÓN
    console.log("Hola a las funciones!")
}

console.log("Hola")

saludar() // Ejecutar la función
saludar() // Ejecutar la función
saludar() // Ejecutar la función

// Funciones con parámetros

function saludarConNombre(nombre) {
  console.log('Hola ' + nombre)
}

saludarConNombre('Victor')
saludarConNombre()

// Funciones que retornan valores

function sumar(a,b){
    // return a + b // devuelve solo el resultado de lo que se opere
    const suma= a + b
    return suma
}

console.log (sumar(2,3)) //5

function esPar(numero){
    return numero % 2 === 0
}

console.log (esPar(4))
console.log (esPar(7))

// TODO: Ejercicios

// 1. Crear una función que reciba un número y devuelva el doble de ese número por consola

function doble(numero){
    return numero * 2
}
console.log(doble(8))
console.log(doble(389))

// 2. Crear una función que reciba dos números y devuelva el mayor por consola

function encontrarElMayor(numero1, numero2) {
  if (numero1 > numero2) {
    return numero1
  } else if (numero2 > numero1) {
    return numero2
  } else {
    return "Los números son iguales"
  }
}

console.log(encontrarElMayor(10,20)) //20
console.log(encontrarElMayor(78,8)) //78
console.log(encontrarElMayor(66,66)) // Los Números son iguales

// 3. Reutilizar el ejercicio de fizzBuzz usando funciones de tal forma que puedan llamarlo de la siguiente manera. Ej. fizzBuzz(15) -> fizzbuzz

function fizzBuzz(numero) {
    if (numero % 3 === 0 && numero % 5 === 0) {
        return "fizzbuzz";
    } else if (numero % 3 === 0) {
        return "fizz";
    } else if (numero % 5 === 0) {
        return "buzz";
    } else {
        return numero;
    }
}

// Así lo llamas y lo ves en la consola:
console.log(fizzBuzz(15)); // Muestra: fizzbuzz

// Métodos de cadenas de texto

// Propiedad .length

console.log("Hola" .length) //4

//Acdeder a caracteres, cada letra tiene una posición (empieza con 0)

let miNombre = "Victor"
console.log(miNombre)
console.log(miNombre[0])
console.log(miNombre[1])
console.log(miNombre[2])

// Metodos importantes de las cadenas de texto

console.log(miNombre.toLowerCase())
console.log(miNombre.toUpperCase())
console.log(miNombre.includes("to")) // true
console.log(miNombre.includes("Hola")) // fin

// TODO: EJERCICIOS

// 1. Dado un string, crear una función llamada evaluarTexto que devuelva: "Largo" si tiene más de 10 caracteres y "Corto" si tiene 10 o menos.

function evaluarTexto(texto) {
  if (texto.length > 10) {
    return "Largo"
  } else {
    return "Corto"
  }
}

console.log(evaluarTexto("Hola mundo")) // corto
console.log(evaluarTexto("Javascript me gusta mucho")) // largo

// 2. Dado un string, crear una función llamada invertirTexto que devuelve el texto invertido. Ej. hola -> aloh

function invertirTexto(texto){
    return texto.split("").reverse().join("")
}

function invertirTextoV2(texto){
    let textoInvertido= ""
    for (let i = texto.length - 1; i>=0; i--){
        textoInvertido = textoInvertido + texto[i]
    }
    return textoInvertido
}

console.log(invertirTextoV2("hola")) //aloh
console.log(invertirTextoV2("RODRIGO")) //aloh

