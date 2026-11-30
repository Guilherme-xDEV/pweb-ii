function range(inicio, fim, step=1) {

    let numero_argumentos_fornecidos = arguments.length;
    let arr = [];

    if (numero_argumentos_fornecidos == 1) {

        fim = inicio;   // gambiarra; o primeiro argumento fornecido que antes era o inicio vira o fim.
        inicio = 1;
        
        for (let i = inicio; i <= fim; i+=step) {
            arr.push(i);
        }

        return arr;

    } else if (inicio > fim) {

        for (let i = inicio; i >= fim; i-=step) {
            arr.push(i);
        }

        return arr;

    } else {

        for (let i = inicio; i <= fim; i+=step) {
            arr.push(i);
        }

        return arr;
    }
    
}

console.log(range(10));         // [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]
console.log(range(2, 12, 2))    // [ 2, 4, 6, 8, 10, 12 ]
console.log(range(100, 1, 25))  // [ 100, 75, 50, 25 ]
console.log(range(12, -3, 3))   // [ 12, 9, 6, 3, 0, -3 ]