function calcularFuerzaNeta() {
    let totalFuerzas = parseInt(prompt("numero de fuerzas"));
    let fuerzaNeta = 0;
    
    for(let i = 1; i <= totalFuerzas; i++) {
        let fuerza = parseFloat(prompt("Ingresa la fuerza " + i));
        console.log("Fuerza " + i + ": " + fuerza + "N");
        fuerzaNeta += fuerza;
    }
    
    console.log("La fuerza neta es: " + fuerzaNeta + "N");
}

calcularFuerzaNeta();