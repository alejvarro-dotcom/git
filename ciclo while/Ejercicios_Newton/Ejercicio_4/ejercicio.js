function simularMovimiento() {
  let v = 0;
  let d = 0;
  
  const repeticiones = parseInt(prompt("Cuantos segundos de simulacion desea realizar?"));

  let t = 0;

  while (t < repeticiones) {
    let F = parseFloat(prompt("Ingrese la fuerza (N):"));
    let m = parseFloat(prompt("Ingrese la masa (kg):"));
    
    let a = F / m;
    v += a;
    d += v;
    
    // El caracter especial ² se reemplaza por ^2
    console.log(`Segundo ${t + 1}: a=${a.toFixed(2)} m/s^2, v=${v.toFixed(2)} m/s, d=${d.toFixed(2)} m`);
    
    t++;
  }

  console.log(`\nDistancia total recorrida: ${d.toFixed(2)} m`);
}

simularMovimiento();