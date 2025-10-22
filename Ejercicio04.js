let edad = parseInt(prompt("Ingresar su edad"))
if (edad < 0) {
    console.log("Dato ingresado no valido, No puede haber edad menor a 0")
}
else if (edad < 12) {
    console.log("Usted es un niño")
}
else if (edad < 18) {
    console.log("Usted es un adolecente")
}
else if ( edad < 59) {
    console.log("Usted es un adulto")
}
else {
    console.log("Usted es un adulto mayor")
}
