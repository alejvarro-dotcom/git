function calculateAndEvaluateGrade() {
  const grade1 = parseFloat(prompt("Ingrese la primera nota (20%):"));
  const grade2 = parseFloat(prompt("Ingrese la segunda nota (35%):"));
  const grade3 = parseFloat(prompt("Ingrese la tercera nota (45%):"));

  if (isNaN(grade1) || isNaN(grade2) || isNaN(grade3)) {
    console.log("Error: Ingrese solo valores numericos.");
    return;
  }

  const finalGrade = (grade1 * 0.20) + (grade2 * 0.35) + (grade3 * 0.45);

  console.log("Final grade: " + finalGrade.toFixed(2));

  if (finalGrade > 4.5) {
    console.log("Superior grade");
  } else if (finalGrade >= 3.5 && finalGrade <= 4.5) {
    console.log("Good grade");
  } else if (finalGrade >= 3 && finalGrade < 3.5) {
    console.log("Average grade");
  } else {
    console.log("Poor grade");
  }
}

calculateAndEvaluateGrade();