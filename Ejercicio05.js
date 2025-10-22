let pares = 0
let impares = 0
let numero_evaluado
for (let i = 1 ; i <= 10 ; i++) {
    numero_evaluado = parseInt(prompt("Ingresar el numero Nro"+i))
    if (numero_evaluado%2 === 0) {
        pares++
        console.log("Numero ingresado par.")
    }
    else {
        impares++
        console.log("Numero ingreado impar.")
    }
}
console.log("Cantidad de numeros ingresados:")
console.log("Pares: "+pares)
console.log("Impares: "+impares)
