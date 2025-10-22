let nota
let sumatoria = 0
for(let i=1 ; i <= 5; i++){
    while(true){
        nota = parseFloat(prompt("Ingresar la nota Nro"+i))
        if (nota >= 0 && nota <= 20) {
            console.log("Nota valida.")
            sumatoria += nota
            break
        }
        else {
            console.log("Nota ingresada no valida\nPorfavor ingresar denuevo")
        }
    }
}
promedio = sumatoria/5
console.log("Su promedio es de "+promedio)
