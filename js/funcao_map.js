// const idade = [10, 19, 26, 11, 14]

// const novaIdade = idade.map((x)=> x*2)
// console.log(`Sua idade nova ${novaIdade}`)

/*Criar um array de nomes e utilizando 
map mapear nos nomes do array e criar um
novo array com seu sobrenome 
 */

const nome = ["Ana", "Beatriz", "Araci", "Marina"]
const sobreNome = [" Campos", " Prado", " Sena", " Lima"]

const novoNome = nome.map((x, indice)=> x + sobreNome[indice]  )
console.log(`O seu novo nome é ${novoNome}`)




