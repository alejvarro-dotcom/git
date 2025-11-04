function compareTwoNumbers() {
  const numberOne = parseFloat(prompt("Ingrese el primer numero:"));
  const numberTwo = parseFloat(prompt("Ingrese el segundo numero:"));

  let description;

  if(numberOne === numberTwo){
    description = "number equals";
  }
  else if(numberOne > numberTwo){
    description = "numberOne is greater";
  }
  else if(numberTwo > numberOne) {
    description = "numberTwo is greater";
  }
  else{
    description = "Entrada invalida";
  }

  // Se imprime la descripción y los números ingresados
  console.log(`Numero 1: ${numberOne}`);
  console.log(`Numero 2: ${numberTwo}`);
  console.log(`Resultado: ${description}`);
}

compareTwoNumbers();