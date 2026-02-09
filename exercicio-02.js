// Escopo (Global, Função e Bloco)

//Objetivo: Entender "onde" as variáveis vivem e evitar que o código se comporte de forma imprevisível.

// Exercício 1: O Cupom de Desconto
// Situação: Um sistema de mercado aplica um desconto se o valor for alto.

// Tarefa: Analise o código abaixo e responda:
// O console vai conseguir mostrar o valor do desconto? Por quê?

//Modelo errado:
// if (true) {
//     let desconto = 10;
//}
//console.log(desconto);


// O código acima irá gerar um erro, pois a variável "desconto" foi declarada com "let" dentro do bloco do "if", 
// o que significa que ela só existe dentro desse bloco. Ao tentar acessar "desconto" fora do bloco, o JavaScript não 
// consegue encontrá-la, resultando em um erro de referência.

// Modelo correto:
let desconto;
if (true) {
    desconto = 10;
}
console.log(desconto);

// Exercício 2: Escopo de Função vs. Global
// Situação: Você tem uma variável que armazena o nome da cidade da unidade SENAI.

// Tarefa:
// 1. Crie uma variável global unidade = "São Paulo".
// 2. Crie uma função chamada alterarUnidade.
// 3. Dentro da função, crie uma nova variável com o mesmo nome (unidade = "SBC") usando let.
// 4. Execute a função e, depois, dê um console.log na variável global.
// O valor global mudou? Explique o resultado.

let unidade = "São Paulo";

function alterarUnidade() {
    let unidade = "SBC";
    console.log("Dentro da função:", unidade);
}
alterarUnidade();
console.log("Fora da função:", unidade);

// Exercício 3: O Erro do Sensor de Temperatura
// Situação: Um sensor industrial lê a temperatura e você precisa criar um alerta.
// Tarefa: Corrija o código abaixo para que ele funcione sem erros:

// Modelo errado:
// function verificarClima(temp) {
// if (temp > 30) {
// let mensagem = "Alerta: Temperatura Alta!";
// } else {
// let mensagem = "Temperatura Normal.";
// }
// console.log(mensagem); // Erro aqui!
// }
// verificarClima(32);

// Modelo corrigido:
let mensagem;
function verificarClima(temp) {
    if (temp > 30) {
         mensagem = "Alerta: Temperatura Alta!";
    } else {
         mensagem = "Temperatura Normal.";
    }
    console.log(mensagem);  
}
verificarClima(32);

// Exercício 4: Vazamento de Memória
// Situação: Um programador iniciante esqueceu de declarar uma variável dentro de um loop.
// Tarefa: No código abaixo, a variável i "vaza" para fora do loop?
// Como você alteraria o código para garantir que o contador i só exista dentro do laço for?

// for (var i = 0; i < 5; i++) {
    // processando...
// }
// console.log("O valor final de i é: " + i);

// Modelo corrigido:
let i;
for (i = 0; i < 5; i++) {
  // processando...
}
console.log("O valor final de i é: " + i);

// Exercício 5: O Desafio do Hoisting
// Situação: Em uma entrevista técnica, pediram para você prever o comportamento deste código:
// Tarefa: Sem rodar no navegador primeiro, escreva o que aparecerá no console em cada linha e o porquê:

// Modelo errado:

// console.log(setor);
// var setor = "Manutenção";
// console.log(maquina);
// let maquina = "Torno CNC";

// Modelo corrigido:
console.log('setor antes da declaração:', setor);
var setor = "Manutenção";
console.log('setor depois da declaração:', setor);

let maquina = "Torno CNC";
console.log('maquina:', maquina);