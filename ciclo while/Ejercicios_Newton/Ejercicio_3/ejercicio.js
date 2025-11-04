function calcularAccionReaccion() {
  let totalFuerzas = 0;
  
  const repeticiones = parseInt(prompt("Cuantos calculos desea realizar?"));

  let i = 0;

  while (i < repeticiones) {
    let F = parseFloat(prompt("Ingrese la fuerza aplicada (N):"));
    let Freaccion = -F;
    
    totalFuerzas += (F < 0 ? -F : F);
    
    console.log(`Calculo ${i + 1}: Reaccion = ${Freaccion} N`);
    
    i++;
  }

  console.log(`\nTotal de fuerzas aplicadas: ${totalFuerzas.toFixed(2)} N`);
}

calcularAccionReaccion();