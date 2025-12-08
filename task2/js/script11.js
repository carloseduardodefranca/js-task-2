alert(`saiba se voçê foi reprovado por faltas`)

let materia = prompt("qual materia desejada?")

let faltas = Number(prompt("informe suas faltas aqui"))

if(faltas > 15 ){
  alert(`reprovado`)
}else{
  alert(`tudo nos conformes`)
}