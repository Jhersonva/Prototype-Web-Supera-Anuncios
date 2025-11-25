// recargas.js

const datosPago = {
    yape: {
        nombre: "Jherson Valdez",
        numero: "987 654 321",
        qr: "assets/pagos/qr-yape.png"
    },
    plin: {
        nombre: "Jherson Valdez",
        numero: "987 654 321",
        qr: "assets/pagos/qr-plin.png"
    },
    bcp: {
        nombre: "Jherson Valdez",
        numero: "987 654 321",
        cuenta: "123-45678901-0-12",
        cci: "00212345678901234567"
    },
    interbank: {
        nombre: "Jherson Valdez",
        numero: "987 654 321",
        cuenta: "123-4567890123",
        cci: "00312345678901234567"
    }
};

// Promos
const promociones = [
    { id: 1, monto: 10, bonus: 2 },
    { id: 2, monto: 20, bonus: 5 },
    { id: 3, monto: 50, bonus: 15 },
    { id: 4, monto: 100, bonus: 40 }
];

// Referencias
const seccionPromos = document.getElementById("seccionPromos");
const seccionLibre = document.getElementById("seccionLibre");
const promoContainer = document.getElementById("promoContainer");

const btnShowPromos = document.getElementById("btnShowPromos");
const btnShowLibre = document.getElementById("btnShowLibre");

// Mostrar sección promociones
btnShowPromos.addEventListener("click", () => {
    seccionPromos.style.display = "block";
    seccionLibre.style.display = "none";

    btnShowPromos.classList.add("btn-danger");
    btnShowPromos.classList.remove("btn-outline-danger");

    btnShowLibre.classList.add("btn-outline-danger");
    btnShowLibre.classList.remove("btn-danger");
});

// Mostrar sección libre
btnShowLibre.addEventListener("click", () => {
    seccionPromos.style.display = "none";
    seccionLibre.style.display = "block";

    btnShowLibre.classList.add("btn-danger");
    btnShowLibre.classList.remove("btn-outline-danger");

    btnShowPromos.classList.add("btn-outline-danger");
    btnShowPromos.classList.remove("btn-danger");
});

// Render promociones
promociones.forEach(promo => {
    promoContainer.innerHTML += `
        <div class="col-6 col-md-3">
            <div class="promo-card text-center" data-promo="${promo.id}">
                <h5 class="fw-bold">S/. ${promo.monto}</h5>
                <p class="text-success small">+ S/. ${promo.bonus} extra</p>
            </div>
        </div>
    `;
});

// Selección de promo
let promoSeleccionada = null;

document.addEventListener("click", (e) => {
    if (e.target.closest(".promo-card")) {
        document.querySelectorAll(".promo-card").forEach(c => c.classList.remove("selected"));

        const card = e.target.closest(".promo-card");
        card.classList.add("selected");

        promoSeleccionada = card.dataset.promo;

        document.getElementById("montoLibre").value = "";
    }
});

// Selección de método de pago
let metodoPago = null;

document.querySelectorAll(".pago-opcion").forEach(btn => {
    btn.addEventListener("click", () => {

        document.querySelectorAll(".pago-opcion").forEach(i => i.classList.remove("selected"));
        btn.classList.add("selected");

        metodoPago = btn.dataset.metodo;

        mostrarDatosPago(metodoPago);
    });
});

// Enviar solicitud
document.getElementById("btnRecargar").addEventListener("click", () => {

    const montoLibre = document.getElementById("montoLibre").value;
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
        alert("Debes iniciar sesión para enviar una recarga.");
        return;
    }

    if (!promoSeleccionada && (!montoLibre || montoLibre <= 0)) {
        alert("Debes elegir una promoción o ingresar un monto.");
        return;
    }

    if (!metodoPago) {
        alert("Debes elegir un método de pago.");
        return;
    }

    let montoFinal = 0;

    if (promoSeleccionada) {
        const promo = promociones.find(p => p.id == promoSeleccionada);
        montoFinal = promo.monto;
    } else {
        montoFinal = parseFloat(montoLibre);
    }

    // Crear nueva solicitud
    const nuevaSolicitud = {
        id: Date.now(),
        usuarioEmail: usuario.email,
        monto: montoFinal,
        pago: metodoPago,
        promo: promoSeleccionada,
        estado: "pendiente"
    };

    // Guardar en array
    let solicitudes = JSON.parse(localStorage.getItem("recargas")) || [];
    solicitudes.push(nuevaSolicitud);
    localStorage.setItem("recargas", JSON.stringify(solicitudes));

    alert("Solicitud enviada. Un administrador la revisará.");
});

function mostrarDatosPago(metodo) {
    const info = datosPago[metodo];
    const cont = document.getElementById("infoPago");

    if (!info) return;

    let html = `
        <div class="card p-3 shadow-sm">
            <h5 class="fw-bold text-danger text-center text-capitalize">${metodo}</h5>
            <p><strong>Nombre:</strong> ${info.nombre}</p>
    `;

    if (info.numero) {
        html += `<p><strong>Número:</strong> ${info.numero}</p>`;
    }

    if (info.cuenta) {
        html += `<p><strong>Cuenta:</strong> ${info.cuenta}</p>`;
    }

    if (info.cci) {
        html += `<p><strong>CCI:</strong> ${info.cci}</p>`;
    }

    if (info.qr) {
        html += `
            <div class="text-center mt-2">
                <img src="${info.qr}" width="160" class="img-fluid rounded shadow">
                <p class="mt-2 text-muted small">Escanéalo para pagar más rápido</p>
            </div>
        `;
    }

    html += `</div>`;

    cont.innerHTML = html;
    cont.style.display = "block";
}
