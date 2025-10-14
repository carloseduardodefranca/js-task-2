let aluno = prompt("qual é seu nome")

alert("agora digite suas três notas")
 
let nota1 = Number(prompt("primeira nota"))
let nota2 = Number(prompt("segunda nota"))
let nota3 = Number(prompt("terceira nota"))

let media = (nota1 + nota2 + nota3) / 3

if(media >= "7"){
    alert(`${aluno} sua media é ${media.toFixed(1)}, você está aprovado`)
}else{
     alert(`${aluno} sua media é ${media}, você está reprovado`)
}