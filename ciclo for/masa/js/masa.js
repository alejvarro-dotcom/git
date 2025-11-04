function calcularFuerzas() {
    let totalForces = parseInt(prompt("numero de fuerzas"));
    
    for(let i = 1; i <= totalForces; i++) {
        let mass = parseFloat(prompt("ingresa la masa " + i));
        let acceleration = parseFloat(prompt("ingresa la aceleracion " + i));
        let force = mass * acceleration;
        console.log("la fuerza " + i + " es: " + force + "N");
    }
}

calcularFuerzas();