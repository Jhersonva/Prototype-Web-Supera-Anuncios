document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    // Seleccionar el menú inferior del usuario normal
    const bottomNavUser = document.querySelector(".bottom-nav");

    // Si NO ES ADMIN → dejar menú normal del usuario
    if (!usuario || usuario.rol !== "admin") {
        return;
    }

    // Si ES ADMIN → reemplazar menú inferior por el menú de admin
    bottomNavUser.innerHTML = `
        <a id="navInicio" href="index.html" class="text-center nav-item-active">
            <i class="fas fa-house"></i><br>Inicio
        </a>

        <a href="admin/admin-solicitudes.html" class="text-center">
            <i class="fa-solid fa-table-cells-large"></i><br>Solicitudes
        </a>

        <a href="admin/admin-publicaciones.html" class="text-center">
            <i class="fa-solid fa-bullhorn"></i><br>Publicaciones
        </a>

        <a href="admin/admin-mensajes.html" class="text-center">
            <i class="fa-regular fa-message"></i><br />Mensajes
        </a>

        <a id="navRecargar" href="admin/admin-recargas.html" class="text-center">
            <i class="fa-solid fa-dollar-sign"></i><br>Solicitud Recarga
        </a>  

        <a href="admin/admin-usuarios.html" class="text-center">
            <i class="fa-solid fa-users"></i><br>Usuarios
        </a>

        <a href="perfil.html" class="text-center">
            <i class="fa-solid fa-user"></i><br>Perfil
        </a>
    `;
});
