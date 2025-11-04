function checkAgesAndAverage() {
  const age1 = parseFloat(prompt("Ingrese la edad de la Persona 1:"));
  const age2 = parseFloat(prompt("Ingrese la edad de la Persona 2:"));
  const age3 = parseFloat(prompt("Ingrese la edad de la Persona 3:"));
  
  if (age1 < 0 || age2 < 0 || age3 < 0) {
    console.log("Error: Ingrese edades numericas validas y positivas.");
    return;
  }

  // Se imprimen las edades ingresadas
  console.log("Edades ingresadas: " + age1 + ", " + age2 + ", " + age3);

  if (age1 >= 18) {
    console.log("Person 1 is an adult");
  } else {
    console.log("Person 1 is a minor");
  }

  if (age2 >= 18) {
    console.log("Person 2 is an adult");
  } else {
    console.log("Person 2 is a minor");
  }

  if (age3 >= 18) {
    console.log("Person 3 is an adult");
  } else {
    console.log("Person 3 is a minor");
  }

  const average = (age1 + age2 + age3) / 3;
  console.log("Average age: " + average.toFixed(2));

  if (average >= 18) {
    console.log("The average is adults");
  } else {
    console.log("The average is minors");
  }
}

checkAgesAndAverage();