function agregarAlCarrito(nombre, precio) {
  const producto = { nombre, precio };
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.push(producto);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert(`"${nombre}" fue agregado al carrito.`);
}

function mostrarCarrito() {
  const contenedor = document.getElementById("carrito-contenido");
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (!contenedor) return;

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
    return;
  }

  let html = "<ul>";
  let total = 0;
  carrito.forEach((item, index) => {
    total += item.precio;
    html += `
      <li>
        ${item.nombre} - S/. ${item.precio.toFixed(2)}
        <button onclick="eliminarItem(${index})">❌</button>
      </li>
    `;
  });
  html += "</ul>";
  html += `<h3>Total: S/. ${total.toFixed(2)}</h3>`;
  html += `<button onclick="finalizarCompra()">Finalizar compra</button>`;
  contenedor.innerHTML = html;
}

function eliminarItem(index) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function finalizarCompra() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  let mensaje = "Hola, quiero realizar una compra:%0A%0A";
  let total = 0;

  carrito.forEach((item, index) => {
    mensaje += `🛒 ${index + 1}. ${item.nombre} - S/. ${item.precio.toFixed(2)}%0A`;
    total += item.precio;
  });

  mensaje += `%0A💰 Total: S/. ${total.toFixed(2)}%0A`;
  mensaje += `%0A¿Podrías confirmarme la disponibilidad, por favor?`;

  const numero = "51987654321"; // <-- cambia esto por tu número real
  const url = `https://wa.me/${numero}?text=${mensaje}`;

  localStorage.removeItem("carrito");
  window.location.href = url;
}

// Ejecuta al cargar carrito.html
if (document.getElementById("carrito-contenido")) {
  mostrarCarrito();
}

function mostrarCarrito() {
  const contenedor = document.getElementById("carrito-contenido");
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (!contenedor) return;

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
    return;
  }

  let html = "<ul>";
  let total = 0;

  carrito.forEach((item, index) => {
    total += item.precio;
    html += `
      <li>${item.nombre} - S/. ${item.precio.toFixed(2)}
      <button onclick="eliminarItem(${index})">Eliminar</button></li>
    `;
  });

  html += "</ul>";
  html += `<h3>Total: S/. ${total.toFixed(2)}</h3>`;
  html += `<button onclick="finalizarCompra()">Finalizar compra</button>`;

  contenedor.innerHTML = html;
}

function eliminarItem(index) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function finalizarCompra() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  let mensaje = "Hola, quiero realizar una compra:%0A%0A";
  let total = 0;

  carrito.forEach((item, index) => {
    mensaje += `🛒 ${index + 1}. ${item.nombre} - S/. ${item.precio.toFixed(2)}%0A`;
    total += item.precio;
  });

  mensaje += `%0A💰 Total: S/. ${total.toFixed(2)}%0A¿Podrías confirmarme la disponibilidad?`;

  const numero = "51987654321"; // Tu número de WhatsApp
  const url = `https://wa.me/${numero}?text=${mensaje}`;

  localStorage.removeItem("carrito");
  window.location.href = url;
}

// Mostrar carrito si está en carrito.html
if (document.getElementById("carrito-contenido")) {
  mostrarCarrito();
}

