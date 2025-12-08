alert(`saiba seu IMC aqui`)

let altura = Number(prompt("infome sua altura"))
let peso = Number(prompt("infome seu pes"))

let calculo = peso/ (altura * altura)

alert(`${calculo.toFixed(2)} esse é seu imc`)