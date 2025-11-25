// js/detalle-anuncio.js

const data = JSON.parse(localStorage.getItem("anuncioDetalle"));

if (!data) {
  document.body.innerHTML = "<h3>Error: No hay datos del anuncio.</h3>";
}

// Cargar datos
document.getElementById("titulo").textContent = data.titulo;
document.getElementById("precio").textContent = data.precio;
document.getElementById("ciudad").textContent = data.ciudad;
document.getElementById("categoria").textContent = data.categoria;
document.getElementById("fecha").textContent = "23/10/2023";

document.getElementById("descripcion").textContent =
  "Experimenta la innovación con nuestro nuevo smartphone. Con pantalla OLED 6.7'', cámara 108MP, batería 5000mAh, carga rápida y resistencia IP68.";

// Carrusel
document.getElementById("carouselContent").innerHTML = `
  <div class="carousel-item active">
    <img src="${data.imagen}" class="d-block w-100 detalle-img">
  </div>
  <div class="carousel-item">
    <img src="${data.imagen}" class="d-block w-100 detalle-img">
  </div>
`;

// Características
const caracteristicas = [
  "Pantalla OLED 6.7\"",
  "Cámara 108MP",
  "256GB Almacenamiento",
  "Batería 5000mAh",
  "IP68 Resistente al agua",
  "Carga Rápida"
];

caracteristicas.forEach(c => {
  document.getElementById("caracteristicas").innerHTML += `
    <span class="badge bg-light text-dark border px-3 py-2">${c}</span>
  `;
});

// Similares (falso por ahora)
const similares = [
  { titulo: "Tablet Pro X", precio: "€550", img: data.imagen },
  { titulo: "Auriculares Bluetooth", precio: "€80", img: data.imagen },
];

similares.forEach(s => {
  document.getElementById("similares").innerHTML += `
    <div class="col-6">
      <div class="card rounded-4 shadow-sm">
        <img src="${s.img}" class="rounded-top-4" style="height:120px; object-fit:cover;">
        <div class="p-2">
          <h6 class="small fw-bold">${s.titulo}</h6>
          <p class="small">${s.precio}</p>
          <a class="text-primary small">Ver Detalles →</a>
        </div>
      </div>
    </div>
  `;
});

// Ocultar otros métodos si no hay sesión
document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const otrosMetodos = document.getElementById("otrosMetodos");

    if (!usuario) {
        otrosMetodos.style.display = "none";
    }
});