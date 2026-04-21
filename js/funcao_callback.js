setTimeout(
    function(){
        console.log('Função anonima executando a cada 1 segundo')
    },1000);

const pessoa ={
    nome : "Ana",
    idade: 28,
    cidade: "SP",
    atividades: [
        "Pescar", "Viajar", "Escrever"
    ],
    cargo:[
        "Administrador", "Secretária", "Diretor", "Gerente"
    ],
    estado: "São Paulo"
}
 console.log(`Seu nome é ${pessoa.nome}, de ${pessoa.idade} anos
    Nascido na cidade de ${pessoa.cidade}, hobbys: ${pessoa.atividades[2]} 
    cargos: ${pessoa.cargo}, ${pessoa.estado}`)