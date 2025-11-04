function calcularFuerza() {
  let totalFuerza = 0;
  
  const repeticiones = parseInt(prompt("Cuantos calculos desea realizar?"));

  let i = 0; 
  
  while (i < repeticiones) {
    let m = parseFloat(prompt("Ingrese la masa (kg):"));
    let a = parseFloat(prompt("Ingrese la aceleracion (m/s al cuadrado):"));
    
    let F = m * a;
    totalFuerza += F;
    
    console.log(`Calculo ${i + 1}: F = ${F.toFixed(2)} N`);
    
    i++; 
  }

  console.log(`\nTotal de fuerzas acumuladas: ${totalFuerza.toFixed(2)} N`);
}

calcularFuerza();