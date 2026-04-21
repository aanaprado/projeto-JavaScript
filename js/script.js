const atv = document.getElementById("paragrafo")
const atvv = document.getElementById("param")

//Modificando

atv.innerHTML = "Ana"
atvv.innerHTML = "Beatriz"

const  elementos = document.getElementsByClassName("titulo")

for (let i=0; i < elementos.length; i++){
    elementos[i].innerHTML = "oii"
    elementos[i].style.color = "#efb7fcff"
    elementos[i].style.fontWeiht = "bold"
    elementos[i].style.fontSize = "24px"
    elementos[i].style.font.family = "Helvetica, sans-serif"
}