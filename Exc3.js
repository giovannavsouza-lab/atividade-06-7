/*Crie uma função calcular(a, b, operacao) que receba dois números e uma string ("soma",
"subtracao", "multiplicacao" ou "divisao") e retorne o resultado da operação correspondente.
Teste chamando a função com valores diferentes.
<b>Pratique:</b> múltiplos parâmetros; tomar a decisão dentro da função e retornar o resultado.
(Dica:aqui já dá para usar um switch dentro da função.)*/

function calcular(a , b , operacao){
    if(operacao=="divisão"){
        return a/b
    }else if(operacao=="multiplicação"){
        return a*b
    }else if(operacao=="subtração"){
        return a-b
    }else if(operacao=="soma"){
        return a+b
    }
}

console.log(calcular(1,2,"divisão"))
console.log(calcular(1,2, "multiplicação"))
console.log(calcular(1,2,"subtração"))
console.log(calcular(1,2,"soma"))
