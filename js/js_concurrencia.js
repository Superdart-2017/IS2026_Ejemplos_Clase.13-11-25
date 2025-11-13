const out = document.getElementById("output");
const sec = document.getElementById("sec");
const con = document.getElementById("con");

function log(msg) {
  out.textContent += msg + "\n";
}

function tarea(nombre, tiempo) {
  return new Promise((res) => {
    log(`El alumno ${nombre} inicia su tarea`);
    setTimeout(() => {
      log(`El alumno ${nombre} termina su tarea en ${tiempo / 1000}s`);
      res();
    }, tiempo);
  });
}

sec.onclick = async () => {
  out.textContent = "";
  log("Ejemplo secuencial");
  const inicio = performance.now();
  await tarea("Enrique", 3000);
  await tarea("Juan", 2000);

  log(
    `Tiempo de ejecución: ${((performance.now() - inicio) / 1000).toFixed(2)}s`
  );
};

// concurrente

con.onclick = async () => {
  out.textContent = "";
  log("Ejemplo concurrente");
  const inicio = performance.now();

  await Promise.all([tarea("Denise", 3000), tarea("Natalia", 2000)]);

  log(
    `Tiempo de ejecución: ${((performance.now() - inicio) / 1000).toFixed(2)}s`
  );
};
