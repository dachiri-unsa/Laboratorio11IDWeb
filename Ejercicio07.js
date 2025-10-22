let monto_retirar
let cantidad100, cantidad50, cantidad20, cantidad10, cantidad1
let confirmacion
while(true){
    monto_retirar = parseInt(prompt("Ingrese la cantidad de dinero que quiera retirar."))
    cantidad100 = parseInt(monto_retirar/100)
    cantidad50 = parseInt((monto_retirar - 100*cantidad100)/50)
    cantidad20 = parseInt((monto_retirar - 100*cantidad100 - 50*cantidad50)/20)
    cantidad10 = parseInt((monto_retirar - 100*cantidad100 - 50*cantidad50 - 20*cantidad20)/ 10)
    cantidad1 = monto_retirar - 100*cantidad100 - 50*cantidad50 - 20*cantidad20 - 10*cantidad10
    console.log("Monto a retirar: "+monto_retirar)
    console.log("Usted recibira:")
    console.log(cantidad100+" billetes de 100")
    console.log(cantidad50+" billetes de 50")
    console.log(cantidad20+" billetes de 20")
    console.log(cantidad10+" billetes de 10")
    console.log(cantidad1+" monedas de 1")

    confirmacion = prompt("Desea volver a retirar una cantidad de dinero (s/n)")
    if (confirmacion === "n" || confirmacion === "N") {
        break
    }
}
