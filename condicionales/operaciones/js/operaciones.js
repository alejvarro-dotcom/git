function calculateOperations() {
  const numberOne = parseFloat(prompt("Ingrese el primer numero:"));
  const numberTwo = parseFloat(prompt("Ingrese el segundo numero:"));

  const add = numberOne + numberTwo;
  const subtraction = numberOne - numberTwo;
  const multiplication = numberOne * numberTwo;
  
  let division;
  if (numberTwo === 0) {
    division = "Indefinida (Division por cero)";
  } else {
    division = numberOne / numberTwo;
  }

  console.log("--- Operaciones con " + numberOne + " y " + numberTwo + " ---");
  console.log("ADD: " + add.toFixed(2));
  console.log("SUB: " + subtraction.toFixed(2));
  console.log("MULT: " + multiplication.toFixed(2));
  console.log("DIV: " + division);
}

calculateOperations();