let idade = 20
let resposta = (idade >=18) ? "É maior de 18 anos" : "É menor de 18 anos"

console.log(resposta)

const horas = 14
const mensagem  = horas < 12 ? ' Good morning' : 'Good afternoon'
console.log(mensagem)


//Operador ternário encadeado (if else)
const nota = 60
const resultado = nota >=90 ? "A" : nota >= 70? "B" : "C"
console.log(resultado)

let ativo = (true);
let ação = ativo ? (console.log ('Ativo'), 'on'): (console.log ('Inativo'),'off')
console.log(acao)

//Par ou Impar
let num = 8
let tipo = (num % 2 === 0)? 'par' : 'impar'
console.log(tipo)
