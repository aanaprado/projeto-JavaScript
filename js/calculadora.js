//criar uma estrutura de decisao para acessar o tipo de calculo (switch case)
//funcoes para resolver os calculos - soma, subtracao, multiplicacao e divisao

let resp, num1, num2, Op, Opnome
console.log( "Escolha a operação desejada")
console.log("1-Soma\n2-Subtração\n3-Multiplicação\n4-Divisão")
console.log("Insira os números para realizar a operação")

op = 4
num1= 10
num2= 0

//template string
console.log(`Operação escolhida; ${op}\nnúmeros digitados; ${num1} e ${num2}`)

function soma(num1, num2) {
    let resp = num1 + num2
    return (num1 + num2)
}
function sub(num1, num2) {
    let resp = num1 - num2
    return (num1 - num2)
}
function mul(num1, num2) {
    let resp = num1 * num2
    return (num1 * num2)
}
function divi(num1, num2) {
    if(num2 == 0){
        return 'Impossivel de dividir'
    } else {
        return(num1/num2)
    }
}

switch(op){
  case 1: resp = soma(num1, num2)
  Opnome = "Soma"
    break

  case 2: resp= sub(num1, num2)
  Opnome = "Subtração"
    break

    case 3: resp=  mul(num1, num2)
  Opnome = "Multiplicação"
    break

case 4: resp= divi(num1, num2)
  Opnome = "Divisão"
    break
}
console.log(`A ${Opnome} de ${num1} e ${num2} é ${resp}`)


