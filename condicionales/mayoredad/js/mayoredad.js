function checkAge() {
  const birthDate = parseFloat(prompt("Ingrese su ano de nacimiento:"));
  const todayYear = parseFloat(prompt("Ingrese el ano actual:"));
  
  let age = todayYear - birthDate;
  let description;

  if (age >= 18) {
    description = "Mayor de edad";
  } else {
    description = "Menor de edad";
  }

  console.log("Ano de nacimiento: " + birthDate);
  console.log("Ano actual: " + todayYear);
  console.log("Edad: " + age + " anos");
  console.log("Estado: " + description);
}

checkAge();