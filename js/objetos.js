const pessoa = {
    nome: "senac",
    email: "sac@sp.senac.sp",
    telefone: 373738999
}
console.log(pessoa)
console.log(`Seu nome é ${pessoa.nome}, seu email ${pessoa.email} 
    e seu telefone é ${pessoa.telefone}.`)

const usuario = {
    nome: "Ana Prado Sena",
    idade: 18,
    email: "ana.prado@gmail",
    ativo: true
}
console.log(`Olá usuário ${usuario.nome}, seu email ${usuario.email} 
sua conta está ${usuario.ativo}.`)


const carro = {
    marca : "Toyota",
    modelo: "Corola",
    buzinar: function(){
        return "Beep beep"
    }
}
console.log(`O carro ${carro.marca} - ${carro.buzinar()}`)



const produto = { nome: "notebook", preco: 2500}

//adicionar nova caracteristica
produto.estoque = 10
console.log(`Produto:${produto.nome}\nPreço:${produto.preco}\nQuantidade no estoque: ${produto.estoque}`)

//apagar propriedade
delete produto.estoque
console.log(`Produto:${produto.nome}\nPreço:${produto.preco}\nQuantidade no estoque: ${produto.estoque}`)

//Array de objetos

const carrinho = [
    {produto: "livro", preco: 50},
    {produto: "Caneta", preco: 2},
    {produto: "caderno", preco: 15}
]

//vai identificar oq tem dentro do carrinho
carrinho.forEach((item)=> console.log(`Nome do produto ${item.produto},
    seu preço é ${item.preco}`))