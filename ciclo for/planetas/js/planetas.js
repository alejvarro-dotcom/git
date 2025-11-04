function calcularPesoPlanetas() {
    let masa = parseFloat(prompt("Ingresa la masa del objeto en kg"));
    
    let gravedades = [
        { planeta: "Tierra", g: 9.8 },
        { planeta: "Marte", g: 3.7 },
        { planeta: "jupiter", g: 24.8 },
        { planeta: "Luna", g: 1.6 }
    ];
    
    console.log("Masa del objeto: " + masa + " kg");
    console.log("Peso en diferentes planetas:");
    
    for(let i = 0; i < gravedades.length; i++) {
        let peso = masa * gravedades[i].g;
        console.log(gravedades[i].planeta + ": " + peso + " N");
    }
}

calcularPesoPlanetas();