let cont= 0

//while-> enquanto
while(cont <= 10) {
    console.log(`Você está repetindo ${cont}`)
    cont++
    //cont= cont + 1
}

//

let i = 0
while(i < 10){
    console.log("Número: " + 1)
    i++
}

//

let contagem = 5
while(contagem >= 0){
    console.log(`Lançamento em: ${contagem}`)
    contagem--
    //contagem= contagem - 1
}

//Encontrar o próximo número primo

let num = 1567
let encontrar = true

while(encontrar){
    num ++
    if(num % 2 !== 0 && num % 3 !== 0){
        console.log(`Próximo primo: ${num}`)
        encontrar = false
    }
}

//
let soma = 0
let num1 = 1

while(soma < 100){
    //soma = soma + 1
    soma += num1
    num1++
    console.log(`Números que entraram na soma: ${soma}`)
}

console.log(`Somatória total: ${soma}`);

