/*Crie uma função ehMaiorDeIdade(idade) que retorne true ou false. No programa principal, leia a
idade digitada e use o retorno da função em um if para exibir "Maior de idade" ou "Menor de idade".
<b>Pratique:</b> retorno booleano; usar o valor devolvido pela função dentro de uma decisão.*/

function ehMaiorDeIdade(idade){
    if (idade >= 18 ){
        return true
    } else { 
        return false}
}
console.log(ehMaiorDeIdade(12))//false
console.log(ehMaiorDeIdade(18))//true
console.log(ehMaiorDeIdade(13))//false
console.log(ehMaiorDeIdade(23))//true