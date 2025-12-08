
let salario = Number(prompt("infome seu salario"))


if(salario > "2000"){
let bonus = salario * 1.10
    alert(`seu bônus foi de 10%, de ${salario} para ${bonus}`)
}else{
  let bonus = salario * 1.05
    alert(`seu bônus foi de 5%, de ${salario} para ${bonus}`)  
}