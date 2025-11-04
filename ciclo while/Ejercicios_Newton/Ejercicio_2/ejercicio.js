function calcularPesoPlanetas() {
  let totalPeso = 0;
  
  const repeticiones = parseInt(prompt("Cuantos calculos desea realizar?"));

  let i = 0;

  const mensajeOpciones = "Seleccione planeta (ingrese el numero):\n1. Tierra (9.81)\n2. Marte (3.71)\n3. Jupiter (24.79)";

  while (i < repeticiones) {
    let m = parseFloat(prompt("Ingrese la masa (kg):"));
    
    let opcion = parseInt(prompt(mensajeOpciones)); 
    
    let g = opcion === 1 ? 9.81 : opcion === 2 ? 3.71 : 24.79;

    let W = m * g;
    totalPeso += W;
    
    console.log(`Calculo ${i + 1}: Peso = ${W.toFixed(2)} N`);
    
    i++;
  }

  console.log(`\nTotal de pesos acumulados: ${totalPeso.toFixed(2)} N`);
}

calcularPesoPlanetas();