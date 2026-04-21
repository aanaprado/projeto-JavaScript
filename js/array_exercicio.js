/*Uma escola tem 10 alunos, deseja-se saber o nome de cada aluno, 
a nota 1, nota 2, nota 3 e sua média (soma das notas/ pela quantidade de nota) */

const alunos = ['Ana', 'Beatriz', 'Campos', 'Prado', 'Sena', 'Lima']
const nota1 = [10, 9, 8, 7, 3, 5]
const nota2 = [10, 9.5, 5, 5, 8, 9]
const nota3 = [10, 9, 7, 6, 4, 8]
console.log(alunos)
console.log(nota1)
console.log(nota2)
console.log(nota3)

for(let i= 0; i< alunos.length ; i++){
    console.log(`O aluno ${alunos[i]} teve as seguintes notas; ${nota1[i]}, ${nota2[i]}, ${nota3[i]}.
    Portanto sua média será de ${media = (nota1[i] + nota2[i] + nota3[i]) / 3}.`)
    
    if(media > 5){ 
    console.log(`O aluno passou de ano!`)
}
    else{

    console.log(`O aluno não passou...`)
}
}

