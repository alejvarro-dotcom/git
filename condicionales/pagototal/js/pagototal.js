function calculateNetSalary() {
  const daysWorked = parseFloat(prompt("Ingrese la cantidad de dias trabajados:"));
  const dayValue = parseFloat(prompt("Ingrese el valor del dia:"));

  if (daysWorked < 0 || dayValue < 0) {
    console.log("Error: Ingrese valores numericos y positivos.");
    return;
  }

  const salary = daysWorked * dayValue;
  
  const health = salary * 0.12;
  const pension = salary * 0.16;
  const arl = salary * 0.052;
  
  const totalDeductions = health + pension + arl;
  const netSalary = salary - totalDeductions;

  console.log("SALARY: " + salary.toFixed(2));
  console.log("HEALTH (12%): " + health.toFixed(2));
  console.log("PENSION (16%): " + pension.toFixed(2));
  console.log("ARL (5.2%): " + arl.toFixed(2));
  console.log("TOTAL DEDUCTIONS: " + totalDeductions.toFixed(2));
  console.log("NET SALARY: " + netSalary.toFixed(2));
}

calculateNetSalary();