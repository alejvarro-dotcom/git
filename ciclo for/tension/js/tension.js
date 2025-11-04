function calcularTensiones() {
    let g = 9.8;
    let numberCalculations = parseInt(prompt("numero de tensiones a calcular"));
    
    for(let i = 1; i <= numberCalculations; i++) {
        let mass = parseFloat(prompt("Ingresa la masa " + i));
        let tension = mass * g;
        console.log("tension de la cuerda " + i + ": " + tension + "N");
    }
}

calcularTensiones(); 