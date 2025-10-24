let radio, altura, ancho
let iteractivo = true
while(iteractivo){
    eleccion = prompt("Seleccione una de las siguientes opciones:\n1)Calcular area de un circulo\n2)Calcular el area de un rectangulo\n3)Salir")
    switch (eleccion) {
        case "1":
            radio = parseFloat(prompt("Ingresar el radio del circulo."))
            console.log("El radio del circulo es: "+radio)
            console.log("El area del circulo es: "+(Math.PI*radio**2).toFixed(2))
            break
        case "2":
            altura = parseFloat(prompt("Ingresar la altura del rectangulo."))
            console.log("La altura del rectangulo es: "+altura)
            ancho = parseFloat(prompt("Ingresar el ancho del rectangulo."))
            console.log("El ancho del rectangulo es: "+ancho)
            console.log("El area del rectangulo es: "+(altura*ancho))
            break
        case "3":
            iteractivo = false
            console.log("Gracias por usar el programa.")
            break
        default:
            console.log("Eleccion invalida\nPor favor ingrese uno de los numeros disponibles.")
    }
}
