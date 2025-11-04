function calcularEnergiaPotencial() {
  const g = 9.81;
  let totalEnergia = 0;
  
  const repeticiones = parseInt(prompt("Cuantos calculos desea realizar?"));

  let i = 0;

  while (i < repeticiones) {
    let m = parseFloat(prompt("Ingrese la masa (kg):"));
    let h = parseFloat(prompt("Ingrese la altura (m):"));
    
    let Epg = m * g * h;
    totalEnergia += Epg;
    
    console.log(`Calculo ${i + 1}: Energia potencial = ${Epg.toFixed(2)} J`);
    
    i++;
  }

  console.log(`\nTotal de energia potencial acumulada: ${totalEnergia.toFixed(2)} J`);
}

calcularEnergiaPotencial();