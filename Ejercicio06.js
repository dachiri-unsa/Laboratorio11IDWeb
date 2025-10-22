let numero
let confirmacion
while (true) {
    numero = parseFloat(prompt("Ingresa el numero que desea multiplicar hasta el 12"))
    for (let i = 1 ; i <= 12 ; i++){
        console.log(numero+"*"+i+" = "+(numero*i))
    }
    confirmacion = prompt("¿Desea ingresar otro numero? (s/n)")
    if (confirmacion === "n" || confirmacion === "N") {
        break
    }
}
