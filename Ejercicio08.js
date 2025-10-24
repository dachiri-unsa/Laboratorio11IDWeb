let esPrimo
let confirmacion
while (true){
    let rango = parseInt(prompt("Ingresar hasta que numero mostrar primos."))
    for (let i = 2 ; i <= rango ; i++) {
        esPrimo = true
        for (let j = 2 ; j< i ; j++){
            if (i%j === 0 ) {
                esPrimo = false
                break
            }
        }
        if (esPrimo === true) {
            console.log(i)
        }
    }
    confirmacion = prompt("¿Desea ingresar otro numero? (s/n)")
    if (confirmacion === "n" || confirmacion === "N") {
        console.log("Gracias por usar el programa")
        break
    }
}
