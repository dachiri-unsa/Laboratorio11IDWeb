let coste_total = 0
let producto, coste_individual, cantidad
let eleccion
let total_pagar
const presupuesto = parseFloat(prompt("Ingrese el presupuesto con el que cuenta."))
console.log("Su presupuesto es de "+presupuesto)
while (true) {
    producto = prompt("Ingresar el nombre del producto.")
    console.log("El producto es "+producto)
    coste_individual = parseFloat(prompt("Ingresar el presio individual"))
    console.log("El costo individual del producto es "+coste_individual)
    cantidad = parseInt(prompt("Ingrese la cantidad de ese producto que desee comprar."))
    console.log("La cantidad de este producto es "+cantidad)
    coste_total += coste_individual*cantidad

    if (coste_total > presupuesto) {
        console.log("¡Se paso de su presupuesto! No contaremos la compra de "+producto)
        coste_total -= coste_individual*cantidad
        break
    }

    eleccion = prompt("¿Desea agregar otro producto a su compra?")
    if (eleccion === "n" || eleccion === "N") {
        console.log("No se agregaran mas productos.")
        break
    }
}
if (coste_total < 50) {
    console.log("No aplica descuento.")
    total_pagar = coste_total
}
else if (coste_total < 100) {
    console.log("Gana un cupón de 5%")
    total_pagar = coste_total*(95/100)
}
else {
    console.log("Tiene un descuento del 10%")
    total_pagar = coste_total*(9/10)
}
console.log("El total a pagar por su compra es de : "+total_pagar)
