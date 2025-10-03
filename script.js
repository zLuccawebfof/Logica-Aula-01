let body = document.getElementById('body')

let paragrafo = document.createElement('p')


let Lucca = prompt("Digite o valor de Lucca: ")

let Cleitinho = prompt("Digite o valor de Cleitinho: ")


let resultado 

if(Lucca>Cleitinho){
    resultado = Lucca - Cleitinho
    paragrafo.innerText = `O valor de Lucca é maior que Cleitinho e a diferença é de ${resultado}`
    body.appendChild(paragrafo)
}else if( Cleitinho > Lucca){
    resultado = Cleitinho - Lucca
    paragrafo.innerText = `O valor de Lucca é maior que Cleitinho e a diferença é de ${resultado}`
    body.appendChild(paragrafo)
}else{
    paragrafo.innerText = `O valor de Lucca é igual ao valor de Cleitinho`
    body.appendChild(paragrafo)
}