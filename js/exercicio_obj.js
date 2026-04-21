/* Criar um objeto pessoa com nome, peso e altura.
adicone um método (função) chamada Calcular IMC dentro desse objeto.
*/

const pessoa = {
    nome: "Ana",
    peso: 55,
    altura: 1.65,
    imc: function (peso, altura) {
        return peso / (altura * altura)
    }

}
console.log(`${pessoa.nome} de altura ${pessoa.altura} e peso ${pessoa.peso}, 
    seu imc é ${pessoa.imc(pessoa.peso, pessoa.altura)}`)

/*Calculadora de área
crie um objeto circulo com a propriedade raio.
adicione metodos para calcular a area pi * r * r e o perimetro
(2 * pi * r) do círculo
 */

const circulo = {
    raio: 4,
    pi: 3.14,
    perimetro: function (raio, pi) {
        return 2 * pi * raio
    },
    area: function (raio,pi) {
        return pi*raio*raio
    }

}
console.log(`O perímetro do circulo de raio ${circulo.raio}
     é ${circulo.perimetro(circulo.raio, circulo.pi)} e area de
${circulo.area(circulo.raio, circulo.pi)} `)