let cont = 0
do{
    console.log("Executei o código pelo menos " + cont, "vez" )
    cont++
}while( cont <= 10)

//

let impar = 1
do{
    console.log(`Número impar: ${impar}`)
    impar+=2
    //impar = impar + 2

}while(impar < 10)

//Simulação de tentativa de conexão

let conectado = false
let tentativas = 0 

do{
    tentativas++
    console.log(`Tentativas de acesso: ${tentativas}`)
}while(!conectado && tentativas < 10)
    console.log(`Número total de tentativas: ${tentativas}`)



//gerar número aleatório até sair um número alto

let num2 

do{
    num2 = Math.random() //random gera número entre 0 e 1.
    console.log(`Número escolhido ${num2}`)
}while(num2 <= 0.8)