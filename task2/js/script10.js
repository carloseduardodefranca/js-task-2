let numero1 = Number(prompt("digite um numero"))
let numero2 = Number(prompt("digite um segundo"))
let numero3 = Number(prompt("digite um terceiro"))

let numeros = [numero1,numero2, numero3]
numeros.sort(function(a, b) {
  return a - b;})

  console.log(numeros)