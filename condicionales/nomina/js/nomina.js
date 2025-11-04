function calcularNomina() {
    let salarioMinimo = 1300000;
    let subsidioTransporte = 114000;
    
    let salarioBase = parseFloat(prompt("Ingresar salario base:"));
    
    let salarioTotal = salarioBase;
    let tieneSubsidio = false;
    
    if(salarioBase < (salarioMinimo * 2)) {
        salarioTotal = salarioTotal + subsidioTransporte;
        tieneSubsidio = true;
    }
    
    let salud = salarioBase * 0.12;
    let pension = salarioBase * 0.16;
    let arl = salarioBase * 0.052;
    
    let retencion = 0;
    if(salarioBase > (salarioMinimo * 4)) {
        retencion = salarioBase * 0.04;
    }
    
    let totalDescuentos = salud + pension + arl + retencion;
    let totalPagar = salarioTotal - totalDescuentos;
    
    console.log("Salario base: $" + salarioBase);
    console.log("Subsidio transporte: $" + (tieneSubsidio ? subsidioTransporte : 0));
    console.log("Descuento salud: $" + salud);
    console.log("Descuento pension: $" + pension);
    console.log("Descuento ARL: $" + arl);
    console.log("Retencion: $" + retencion);
    console.log("Total descuentos: $" + totalDescuentos);
    console.log("Total a pagar: $" + totalPagar);
}

calcularNomina();