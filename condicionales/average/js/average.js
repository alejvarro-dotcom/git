function getEvaluation(g) {
  if (g >= 4.5) return "muy buena";
  if (g >= 3.8) return "buena";
  if (g >= 3.0) return "promedio";
  return "mala";
}

function calcularPromedio() {
  let g1, g2, g3;

  // Validación de Nota 1
  do {
    g1 = parseFloat(prompt("Nota 1 (30%). Ingrese valor (0-5):"));
  } while (g1 < 0 || g1 > 5);

  // Validación de Nota 2
  do {
    g2 = parseFloat(prompt("Nota 2 (35%). Ingrese valor (0-5):"));
  } while (g2 < 0 || g2 > 5);

  // Validación de Nota 3
  do {
    g3 = parseFloat(prompt("Nota 3 (40%). Ingrese valor (0-5):"));
  } while (g3 < 0 || g3 > 5);

  // Cálculo del promedio ponderado (suma 105%)
  const weighted = (g1 * 0.30) + (g2 * 0.35) + (g3 * 0.40);

  // Impresión de resultados
  console.log("Nota 1: " + g1 + " (" + getEvaluation(g1) + ")");
  console.log("Nota 2: " + g2 + " (" + getEvaluation(g2) + ")");
  console.log("Nota 3: " + g3 + " (" + getEvaluation(g3) + ")");
  
  console.log("PROMEDIO FINAL: " + weighted.toFixed(2) + " (" + getEvaluation(weighted) + ")");
}

calcularPromedio();