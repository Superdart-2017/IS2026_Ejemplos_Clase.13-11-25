const form = document.getElementById("form");
const nombre = document.getElementById("nombre");
const msg = document.getElementById("mensaje");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    if (nombre.value.trim() === "") {
      throw new Error("El nombre es obligatorio");
    }
    msg.textContent = `Bienvenido usuario ${nombre.value} a tu sistema de inscripcion`;
    msg.style.color = "green";
  } catch (error) {
    msg.textContent = `Ocurrio un error: ${error.message}`;
    msg.style.color = "red";
  }
});
