let num1 = prompt('Digite um número para verificar se é positivo ou negativo : ');
if (num1 > 0) {
    console.log(num1, ' é positivo');
} else if (num1 < 0) {
    console.log(num1, ' é negativo');
} else {
    console.log(num1, ' é zero');
}


let num2 = prompt('Digite um número para verificar se é par ou ímpar: ');
if (num2 % 2 === 0) {
    console.log(num2, ' é par');   
} else {
    console.log(num2, ' é ímpar');
}

let num3 = prompt('Digite um número para verificar se é múltiplo de 5: ');
if(num3 % 5 === 0) {
    console.log(num3, ' é múltiplo de 5');
} else {
    console.log(num3, ' não é múltiplo de 5');
}


let n1 = Number(prompt('Vamos calcular a média das suas notas e descobrir se você foi aprovado! Digite a nota do 1º bimestre: '));
let n2 = Number(prompt('Digite a nota do 2º bimestre: '));
let n3 = Number(prompt('Digite a nota do 3º bimestre: '));
let media = (n1 + n2 + n3)/3

console.log('A média das suas notas foi de ', media)

if (media >= 6) {
    console.log('Média: ', media, ' - Aprovado');
} else {
    console.log('Média: ', media, ' - Reprovado');
}

//triângulo
let a = Number(prompt('Digite o lado A do triângulo: '));
let b = Number(prompt('Digite o lado B do triângulo: '));
let c = Number(prompt('Digite o lado C do triângulo: '));

if (a < b + c && b < a + c && c < a + b) {
    if (a === b && b === c) {
    console.log('Triângulo Equilátero');
} else if (a === b || a === c || b === c) {
    console.log('Triângulo Isóceles');
} else {
    console.log('Triângulo Escaleno');
}

}else {
    console.log('Os valores não formam um triângulo');
}