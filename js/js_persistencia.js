let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const carritolista = document.getElementById("carritolista");

if (carrito.length > 0) {
  renderCarrito();
}

function renderCarrito() {
  carritolista.innerHTML = "";
  carrito.forEach((nombre) => {
    const li = document.createElement("li");
    li.textContent = nombre;
    carritolista.appendChild(li);
  });
}

contenedor.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const nombre = e.target.parentElement.querySelector("h3").textContent;
    carrito.push(nombre);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
  }
});
