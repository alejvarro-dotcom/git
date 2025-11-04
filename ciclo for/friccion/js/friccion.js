let g = 9.8;

function calcularFriccion() {
    let calculos = parseInt(prompt("numero de calculos"));
    
    for(let i = 1; i <= calculos; i++) {
        let masa = parseFloat(prompt("Masa " + i));
        let coeficiente = parseFloat(prompt("coeficiente de friccion " + i));
        let normal = masa * g;
        let friccion = coeficiente * normal;
        
        console.log("calculo " + i + ": Masa: " + masa + "kg, Coeficiente: " + coeficiente + ", Normal: " + normal + "N, friccion: " + friccion + "N");
    }
}

calcularFriccion();