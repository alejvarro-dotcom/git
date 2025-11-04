function calcularTrabajo() {
  let totalTrabajo = 0;
  
  const repeticiones = parseInt(prompt("Cuantos calculos desea realizar?"));

  let i = 0;

  while (i < repeticiones) {
    let F = parseFloat(prompt("Ingrese la fuerza (N):"));
    let d = parseFloat(prompt("Ingrese la distancia (m):"));
    
    let W = F * d;
    totalTrabajo += W;
    
    // Se elimina el acento en "Calculo"
    console.log(`Calculo ${i + 1}: Trabajo = ${W.toFixed(2)} J`);
    
    i++;
  }

  console.log(`\nTotal de trabajo acumulado: ${totalTrabajo.toFixed(2)} J`);
}

calcularTrabajo();