document.addEventListener("DOMContentLoaded", () => {

    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const contenedor = document.querySelector(".ad-grid");

    if (!usuario) {
        alert("Inicia sesión para ver tus anuncios");
        location.href = "login.html";
        return;
    }

    document.getElementById("welcomeUser").textContent =
        `¡Bienvenido, ${usuario.nombre}!`;

    // -----------------------------
    //  LEER ANUNCIOS APROBADOS
    // -----------------------------
    const publicados = JSON.parse(localStorage.getItem("anunciosPublicados")) || [];

    // -----------------------------
    //  LEER SOLICITUDES (PENDIENTES / RECHAZADAS)
    // -----------------------------
    const solicitudes = JSON.parse(localStorage.getItem("solicitudes")) || [];

    // -----------------------------
    //  FILTRAR ANUNCIOS DEL USUARIO
    // -----------------------------
    const misPublicados = publicados.filter(a => a.usuario === usuario.email);
    const misSolicitudes = solicitudes.filter(a => a.usuario === usuario.email);

    // -----------------------------
    //  LIMPIAR GRID
    // -----------------------------
    contenedor.innerHTML = "";

    // -----------------------------
    //  FUNCIÓN PARA CREAR CARD
    // -----------------------------
    function crearCard(a, estado) {

        const estadoClases = {
            aprobado: "status-aprobado",
            pendiente: "status-pendiente",
            rechazado: "status-rechazado",
            expirado: "status-expirado"
        };

        return `
        <div class="ad-card">
            <img src="${a.imagenes?.[0] || 'https://via.placeholder.com/400'}"
                 class="ad-img" alt="Anuncio" />

            <div class="p-3">
                <h6 class="fw-bold m-0">${a.titulo}</h6>
                <p class="m-0 text-secondary">${a.ubicacion}</p>

                <div class="mt-2">
                    <span class="status-badge ${estadoClases[estado]}">
                        ${estado.charAt(0).toUpperCase() + estado.slice(1)}
                    </span>
                </div>

                <div class="d-flex justify-content-between mt-3">
                    <button class="edit-btn"><i class="fa-solid fa-pen"></i> Editar</button>
                    <button class="view-btn"><i class="fa-solid fa-eye"></i> Ver</button>
                    <button class="stats-btn"><i class="fa-solid fa-chart-column"></i></button>
                </div>
            </div>
        </div>`;
    }

    // -----------------------------
    //  INSERTAR ANUNCIOS APROBADOS
    // -----------------------------
    misPublicados.forEach(a => {
        contenedor.innerHTML += crearCard(a, "aprobado");
    });

    // -----------------------------
    //  INSERTAR SOLICITUDES PENDIENTES Y RECHAZADAS
    // -----------------------------
    misSolicitudes.forEach(a => {
        contenedor.innerHTML += crearCard(a, a.estado);
    });

});
