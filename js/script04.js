let idade = Number(prompt("informe sua idade"))

if (idade >= "0" && idade <= "14") {

  alert(`você é criança`)
} else if (idade >= "15" && idade <= "24") {

  alert(`você é joven`)
} else if (idade >= "25" && idade <= "64") {

  alert(`você é adulto`)
} else if (idade >= "65") {

  alert(`você é idoso`)
}