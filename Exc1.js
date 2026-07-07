const prompt = require("prompt-sync")();

function saudacao(nome){
    return  console.log(`Ola,${nome} Bem-vindo(a).`)
} 

let nome = prompt("Digite seu nome:");
saudacao(nome)

