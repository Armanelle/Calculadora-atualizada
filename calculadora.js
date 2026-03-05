let visor = document.getElementById("visor")

function digitar(valor){

if(visor.value === "0"){
visor.value = valor
}
else{
visor.value += valor
}

}

function limpar(){

visor.value = "0"

}

function apagar(){

visor.value = visor.value.slice(0,-1)

if(visor.value === ""){
visor.value = "0"
}

}

function calcular(){

try{

let resultado = eval(visor.value)

if(!isFinite(resultado)){
visor.value = "Erro"
return
}

visor.value = resultado

}

catch{

visor.value = "Erro"

}

}

function raiz(){

try{

let valor = eval(visor.value)
visor.value = Math.sqrt(valor)

}
catch{

visor.value = "Erro"

}

}

function potencia(){

try{

let valor = eval(visor.value)
visor.value = Math.pow(valor,2)

}
catch{

visor.value = "Erro"

}

}

function pi(){

if(visor.value === "0"){

visor.value = Math.PI.toFixed(6)

}
else{

visor.value += Math.PI.toFixed(6)

}

}

document.addEventListener("keydown",function(event){

let tecla = event.key

if("0123456789".includes(tecla)){
digitar(tecla)
}

if(["+","-","*","/","."].includes(tecla)){
digitar(tecla)
}

if(tecla === "Enter"){
calcular()
}

if(tecla === "Backspace"){
apagar()
}

if(tecla === "Escape"){
limpar()
}

})