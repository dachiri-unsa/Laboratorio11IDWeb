let iteractivo = true
while(iteractivo) {
    console.log("1)Calcular estisticas de N notas\n2)Contar numeros pares e impares en un rango\n3)Generar una tabla de multiplicar\n4)Salir")
    opcion1 = prompt("Elija una de las opciones.")
    switch (opcion1) {
        case "1":
            console.log("Elija el tipo de estadistica que desee calcular")
            console.log("1)Promedio\n2)Valor maximo\n3)Valor minimo\n4)Cantidad de pares e impares\n5)Cantidad que esta encima del promedio\n6)Salir")
            opcion2 = prompt("Elija una de las opciones")
            switch (opcion2) {
                case "1":
                    console.log("Calculado el promedio.")
                    break
                case "2":
                    console.log("Calculado el valor maximo.")
                    break
                case "3":
                    console.log("Calculado el valor minimo.")
                    break
                case "4":
                    console.log("Calculado cantidad de pares e impares.")
                    break
                case "5":
                    console.log("Calculado cantidad que esta encima del promedio")
                    break
            }
            break
        case "2":
            console.log("Calculado la cantidad de pares e impares de tal rango.")
            break
        case "3":
            console.log("Generando la tabla de multiplicar")
            break
        case "4":
            console.log("Gracias por usar este programa.")
            iteractivo = false
            break
    }
}
