let confirmacion
let sumatoria
while(true){
    sumatoria = 0
    numero_max = parseInt(prompt("Ingrese hasta que numero desee sumar (sin sumar multiplos de 5)"))
    for (let i = 1 ; i <= numero_max ; i++) {
        if ( i%5 != 0 ) {
            sumatoria+=i
        }
    }
    console.log("La sumatoria es "+sumatoria)
    confirmacion = prompt("¿Desea ingresar otro numero? (s/n)")
    if (confirmacion === "N" || confirmacion === "n"){
        console.log("Gracias por usar este programa")
        break
    }
}
