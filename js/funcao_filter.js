// const words =[ 'spray', 'elite', 
//     'exuberant', 'destruction', 'present']

// const resultado = words.filter((word)=> word.length > 4)
// console.log(`Palavras maiores que 6 caracteres: ${resultado}`)

// const numero = [1,2,3,4,5,6,7,8,9,10]
// const numeros = numero.filter(num => num % 2 == 0 )
// console.log(`Os números pares são: ${numeros}`)

// const produtos = [
//     {nome: "Notebook", preco: 1500},
//     {nome: "Mouse", preco: 40},
//     {nome: "Teclado", preco: 150}
// ]
// const valor = produtos.filter(p => p.preco > 50 )
// valor.forEach(p=> {
//     console.log(`Lista dos valores de produtos caros: ${p.nome} ${p.preco}`)
// })

const listaMista = [0, "Olá", null, 5, undefined, "Mundo"]
const listaLimpa = listaMista.filter(Boolean)
console.log(listaLimpa)