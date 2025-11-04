function calcularFuerza() {
  const mass = parseFloat(prompt("Ingrese la masa (en kg):"));
  const aceleration = parseFloat(prompt("Ingrese la aceleracion (en m/s2):"));
  
  const appliedForce = mass * aceleration;

  // Usa un condicional para verificar si la entrada es valida (positiva)
  if (mass > 0 && aceleration > 0) {
    console.log("--- RESULTADO ---");
    console.log("MASA: " + mass.toFixed(2) + " kg");
    console.log("ACELERACION: " + aceleration.toFixed(2) + " m/s2");
    console.log("APPLIEDFORCE: " + appliedForce.toFixed(2) + " N");
  } else {
    console.log("Error: Ambas entradas deben ser valores numericos positivos para calcular la fuerza.");
  }
}

calcularFuerza();