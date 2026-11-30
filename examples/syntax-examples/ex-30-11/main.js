// exemplo de HOF

function criarSaudador(saudacao) {
    return function(nome) {
        return `${saudacao}, ${nome}!`;
    }
}

const saudador = criarSaudador("Bom dia"); // saudador retorna uma função.
console.log(saudador("Lucas"));

const saudador2 = criarSaudador("Bem-vindo");
console.log(saudador2("Lucas"));


// Exemplo 2: Uma função que aplica impostos impostos específicos.
// Valor específico: 'taxa', isso deve ser passado na HOF.

function aplicarImposto(taxa) {
    return function(valor) {
        return valor * (taxa) / 100;
    }
}

const ipva = aplicarImposto(5)
console.log("valor imposto: " + ipva(100));

const iptu = aplicarImposto(10);
console.log("valor imposto: " + iptu(300));

const icms = aplicarImposto(17);
console.log("valor imposto: " + icms(120));

// Exemplo 3: Uma função para multiplicar dois valores

function createMultiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = createMultiplier(2);
console.log(double(11));

// Exemplo 4: HOF que aceita função como argumento

function filterArray(array, condition) {
    return array.filter(condition);
}

const numbers = [1, 2, 3, 4, 5];
const evenNumbers = filterArray(numbers, num => num % 2 === 0);
console.log(evenNumbers);

// Problema discutido: como criar um contador

function criarContador() {      // closure function
    let contador = 0;

    return function(contador) { // conceito léxico, existe um espaço na memória onde a funcção é definida
        contador += 1;          // a variável é armazenada no contexto léxico, a variável interna está mantida na memória e cada chamada faz incremento
        return contador;
    };
}

let contador = criarContador();
print(contador());

// Aplicações das Closure Functions
// Encapsulamento de dados, simula variáveis privadas, protegendo o estado de modificações externas.
// Criação de funções com estado, como no exemplo do contador, a closure mantém o estado entre chamadas.
// Currying e Partial Application
