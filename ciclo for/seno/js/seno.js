function calcularFuerzaPlano() {
    let g = 9.8;
    let mass = parseFloat(prompt("Ingresa la masa del objeto"));
    let repetitions = parseInt(prompt("numero de calculos"));
    
    for(let i = 1; i <= repetitions; i++) {
        let sine = parseFloat(prompt("Valor del seno " + i));
        let force = mass * g * sine;
        console.log("la fuerza del plano " + i + " es: " + force + "N");
    }
}

calcularFuerzaPlano();