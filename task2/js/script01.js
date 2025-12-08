alert("informe seu nome e idade")

let nome = prompt("qual é o seu nome?")
let idade = Number(prompt("qual e a sua idade"))

if(idade > "18"){

    alert(`${nome} você é maior de idade`)
}else if(idade < "18"){

    alert(`${nome} mete o pé daqui pia`)
}