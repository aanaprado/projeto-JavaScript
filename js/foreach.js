const frutas = ['Banana', 'Uva', 'Jiló', 'Morango', 'Melância']

function imprimir (item, index){
    console.log(item, index),
    console.log(`Sua fruta é ${item}`)
    console.log(`Sua fruta é ${item} - ${index}`)
}
frutas.forEach(imprimir);
