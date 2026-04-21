//criando uma função
function somaValor(){
    let resp, num1, num2
    num1 = 10
    num2= 20
    resp = num1+num2
    console.log(`O resultado de ${num1} + ${num2} é ${resp}`)
}

//executando ou chamando a função
somaValor()

//________________________________________________________________

//soma com parametro e retorno
function somaRetorno(valor1, valor2) {
    let respp = valor1 + valor2
    return (valor1 + valor2)
}
let resposta = somaRetorno(80,90)
console.log(resposta)
//executando ou chamando a função
console.log(somaRetorno(20,40))

//somando duas funções
let somarFuncoes = somaRetorno(10,20) + somaRetorno (20,70)
console.log("A soma das funções: = ", somarFuncoes)

