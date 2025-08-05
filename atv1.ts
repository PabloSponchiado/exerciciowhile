/*Escreva um programa que repita a leitura de uma senha até que ela seja válida. Para cada leitura de senha
incorreta informada, escrever a mensagem "Senha Invalida". Quando a senha for informada corretamente deve ser
impressa a mensagem "Acesso Permitido" e o algoritmo encerrado. Considere que a senha correta é o valor 2002.
Nome: Pablo Sponchiado
*/

const teclado = require(`prompt-sync`)();

let senha: number = 2002
let tentativa: number = 0;
while (tentativa != senha) {
    let tentativa: number = parseInt(teclado(`Digite a senha: `));
    if (tentativa != senha) {
        console.log(`Senha Invalida!`);
    }
    else {
        console.log(`Acesso Valida!`);
    }
}