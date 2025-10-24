let numeroArmstrong
let digitos
let sumatoria
while(true){
    sumatoria = 0
    numeroArmstrong = prompt("Ingresar numero a verificar si es Armstrong.")
    digitos = numeroArmstrong.length
    for (let i = 0 ; i < digitos ; i++){
        sumatoria += parseInt(numeroArmstrong[i])**digitos
    }
    if (sumatoria == numeroArmstrong) {
        console.log(numeroArmstrong+" Si es un numero de Armstrong.")
    }
    else {
        console.log(numeroArmstrong+" No es un numero de Armstrong.")
    }

    confirmacion = prompt("¿Desea ingresar otro numero? (s/n)")
    if (confirmacion === "N" || confirmacion === "n"){
        console.log("Gracias por usar este programa")
        break
    }
}
