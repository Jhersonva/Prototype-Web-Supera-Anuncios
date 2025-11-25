// Cargar datos del usuario (de localStorage o API real)
const user = JSON.parse(localStorage.getItem("usuario")) || {
    foto: "assets/profile/default.jpg",
    nombre: "Usuario Ejemplo",
    dni: "00000000",
    celular: "000000000",
    correo: "correo@example.com",
    direccion: "Sin dirección",
    descripcion: "Usuario de la plataforma."
};

// Insertar datos
document.getElementById("perfilFoto").src = user.foto;
document.getElementById("perfilNombre").innerText = user.nombre;
document.getElementById("perfilDni").innerText = user.dni;
document.getElementById("perfilCelular").innerText = user.celular;
document.getElementById("perfilCorreo").innerText = user.correo;
document.getElementById("perfilDireccion").innerText = user.direccion;
document.getElementById("perfilDescripcion").innerText = user.descripcion || "Sin descripción.";

// Esto es opcional, para mostrar avatar en el NAV superior
const userNav = document.getElementById("userNav");
if (userNav) {
    userNav.innerHTML = `
        <img src="${user.foto}" width="32" height="32" class="rounded-circle">
        <span class="fw-semibold">${user.nombre.split(" ")[0]}</span>
    `;
}