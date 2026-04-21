//Acessando os elementos do HTML por ID

const input = document.getElementById("inputarefas")
const btn = document.getElementById("btnAdicionar")
const listaTarefas = document.getElementById("listaTarefas")
const btnLimpar = document.getElementById("btnLimpar")

console.log(input)
console.log(btn)
console.log(listaTarefas)

//função no botão adicionar 
btn.addEventListener("click", adicionarTarefas)
btnLimpar.addEventListener("click", function(){alert ("Eita")})

function adicionarTarefas() {
    const vTarefa = input.value
    if (vTarefa === "") {
        alert("Digite uma tarefa")
        return
    }
    const li = document.createElement("li") //cria elementos no html
    li.innerText = vTarefa

    //marcar como concluida
    li.addEventListener("click", () => {
        li.classList.toggle("Concluída")
    })

    //remover itens da lista
    li.addEventListener("dblclick", ()=> {
        li.remove()
    })

    //adiciona itens na lista
    listaTarefas.appendChild(li)

    input.value = ""
}


//dbclick -> dois clicks