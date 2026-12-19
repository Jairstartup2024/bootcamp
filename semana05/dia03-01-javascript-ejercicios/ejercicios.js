// TODO: Resolver los siguientes 30 ejercicios para el lunes y compartir conmigo su repositorio con las soluciones en el canal Frontend - Retos #semana-05.

// Ejercicio 1: Contar vocales
// Descripción: Retorna cuántas vocales contiene un texto dado, sin importar mayúsculas.

function contarVocales(texto) {
  const vocales = 'aeiouáéíóú'
  let contador = 0

  for (let i = 0; i < texto.length; i++) {
    const letra = texto[i].toLowerCase()

    if (vocales.includes(letra)) {
      contador = contador + 1
    }
  }

  return contador
}

// function contarVocales(texto) {
//   return [...texto.toLowerCase()].filter(c => 'aeiou'.includes(c)).length;
// }

console.log("Ejercicios 1: Contar vocales")
console.log(contarVocales("Hola Mundo")) // -> 4
console.log(contarVocales("AEIOU")) // 5 
console.log(contarVocales("xyz")) //0
console.log(contarVocales("Programación")) // -> 5 


// Ejercicio 2: Eliminar duplicados
// Descripción: Elimina elementos duplicados de un array manteniendo el orden.

function eliminarDuplicados(arr = []) {
  // return [...new Set(arr)]

  const resultado =[]

  for(let i = 0; i < arr.length; i++){
    if(!resultado.includes(arr[i])){
        resultado.push(arr[i])
    }
  }
  return resultado
}

console.log('Ejercicio 2: Eliminar duplicados')
console.log(eliminarDuplicados([1,2,2,3])) // → [1,2,3]
console.log(eliminarDuplicados(['a', 'b', 'a'])) // → ['a','b']
console.log(eliminarDuplicados([])) // → []
console.log(eliminarDuplicados([true, false, true])) // → [true, false]