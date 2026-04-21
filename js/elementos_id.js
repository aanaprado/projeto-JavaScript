//acesso aos elementos pelo id
const escrevendoID = document.getElementById("demo")

console.log(escrevendoID)

const tituloID = document.getElementById("titulo")

console.log(tituloID)

//Modificar o conteudo do elemento selecionado pelo ID

escrevendoID.innerHTML= "Neste sentido, a adoção de políticas descentralizadoras assume importantes posições no estabelecimento de todos os recursos funcionais envolvidos."
tituloID.innerHTML= "Trabalhando com elementos de ID."

//acesso aos elementos pela tag
const textos = document.getElementsByTagName('h3')

//modificando o conteudo pela tag
for(let i = 0; i < textos.length; i++){
    textos[i].innerHTML= "Alterado pelo java script."}

if (textos[0] > 0){
    textos[0].innerHTML = "Colocar texto"
}

//acessando elemntos pela class
const  elementos = document.getElementsByClassName("subTitulo")

for (let i=0; i < elementos.length; i++){
    elementos[i].innerHTML = "Textos modificados"
}