function esPar() {
    let numero = Number(document.getElementById("num1").value);

    if (numero % 2 === 0) {
        document.getElementById("res1").innerHTML = "Es PAR";
    } else {
        document.getElementById("res1").innerHTML = "Es IMPAR";
    }
}
let calcularFactorial = function() {
    let numero = Number(document.getElementById("num2").value);
    let factorial = 1;

    if (numero === 0) {
        factorial = 1;
    } else {
        for (let i = 1; i <= numero; i++) {
            factorial *= i;
        }
    }

    document.getElementById("res2").innerHTML = "Factorial: " + factorial;
}
let cuadradoArrow = () => {
    let numero = Number(document.getElementById("num3").value);
    let resultado = numero * numero;

    document.getElementById("res3").innerHTML = "Cuadrado: " + resultado;
}

function cuadradoTradicional(n) {
    return n * n;
}

let cuadradoAnonima = function(n) {
    return n * n;
}

let cuadradoFlecha = (n) => n * n;

function comparacion() {
    let numero = Number(document.getElementById("num4").value);

    document.getElementById("res4").innerHTML =
        "Tradicional: " + cuadradoTradicional(numero) + "<br>" +
        "Anónima: " + cuadradoAnonima(numero) + "<br>" +
        "Arrow: " + cuadradoFlecha(numero);
}
function funcionPrincipal() {
    funcionAnonima();
}

let funcionAnonima = function() {
    funcionArrow();
}
let funcionArrow = () => {
    let numero = Number(document.getElementById("num5").value);
    document.getElementById("res5").innerHTML =
        "Resultado final: " + (numero * numero);
}

let numA = 8;
let numB = 8;


function verificarNumero(numero) {
    if (numero > 0) return "Positivo";
    if (numero < 0) return "Negativo";
    return "Cero";
}


let operacionesBasicas = function(a, b) {
    return "Suma: " + (a + b) + "<br>" +
           "Resta: " + (a - b);
}

let multiplicacion = (a, b) => a * b;
function calculadoraPrincipal() {

    let resultadoFinal =
        "Número A es: " + verificarNumero(numA) + "<br>" +
        "Número B es: " + verificarNumero(numB) + "<br><br>" +
        operacionesBasicas(numA, numB) + "<br>" +
        "Multiplicación: " + multiplicacion(numA, numB);

    document.getElementById("reto").innerHTML = resultadoFinal;
}