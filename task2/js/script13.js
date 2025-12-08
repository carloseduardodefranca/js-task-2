alert(`saiba se voçê pode se aposentar ou não`)

let sexo = prompt(`informe seu sexo (digite F ou M)`)
let idade = Number(prompt(`informe sua idade`))

if(sexo = "F" && idade >= 60){
    alert(`pode aposentar`)
}else if(sexo = "F" && idade < 60){
    alert(`não pode aposentar`)
}else if(sexo = "M" && idade >= 65){
    alert(`ta podendo`)

}else if(sexo = "M" && idade < 65){
    alert(`não ta podendo`)
}
