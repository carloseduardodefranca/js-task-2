alert("informe seus nomes e suas idades")

let nome1 = prompt("qual é o seu nome")
let idade1 = Number(prompt("qual é a sua idade"))

alert(" agora a segunda pessoa")

let nome2 = prompt("qual é o seu nome")
let idade2 = Number(prompt("qual é a sua idade"))

if(idade1 > idade2){

    alert(`${nome1} é mais velho que ${nome2}`)
}else if(idade2 > idade1){

    alert(`${nome2} é mais velho que ${nome1}`)
} else if( idade1 == idade2){

  alert(`vocês dois tem a mesma idade`)

}

  
