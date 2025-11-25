// js/app.js
document.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("userNav");
    if (!nav) return;

    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let saldo = 0;

    if (usuario) {
        // Buscar datos reales del usuario
        const userData = usuarios.find(u => u.email === usuario.email);

        if (userData) {
            saldo = userData.saldo || 0;
        }

        nav.innerHTML = `
            <div class="d-flex align-items-center gap-3">
                
                <i class="fa-solid fa-circle-user"></i> ${usuario.nombre}

                <button class="btn btn-danger btn-sm" onclick="cerrarSesion()">
                    <i class="fa-solid fa-right-to-bracket me-2"></i> Salir
                </button>
            </div>
        `;
    } else {
        nav.innerHTML = `
            <button class="btn btn-primary btn-sm" onclick="location.href='login.html'">
                <i class="fa-solid fa-right-to-bracket me-2"></i>Ingresar
            </button>
        `;
    }
});

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const pass = document.getElementById("loginPass").value.trim();

        const validEmail = "usuario@gmail.com";
        const validPass = "123";

        if (email === validEmail && pass === validPass) {
            const userData = { nombre: "Jherson", email: validEmail };
            localStorage.setItem("usuario", JSON.stringify(userData));
            window.location.href = "mis-anuncios.html";
        } else {
            alert("Correo o contraseña incorrectos");
        }
    });
}

// CERRAR SESIÓN
function cerrarSesion() {
    localStorage.removeItem("usuario");
    window.location.href = "index.html";
}

// Oculto de Links
document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    const btnMisAnuncios = document.getElementById("navMisAnuncios");
    const btnMensajes = document.getElementById("navMensajes");
    const btnRecargar = document.getElementById("navRecargar");

    // Si no está logueado → ocultar botoncitos
    if (!usuario) {
        btnMisAnuncios.style.display = "none";
        btnMensajes.style.display = "none";
        btnRecargar.style.display = "none";
    } else {
        // Si está logueado → mostrar todo
        btnMisAnuncios.style.display = "block";
        btnMensajes.style.display = "block";
        btnRecargar.style.display = "block";
    }
});

