// js/auth.js

// Mostrar/ocultar contraseña
document.querySelectorAll(".toggle-pass").forEach(btn => {
    btn.addEventListener("click", () => {
        const input = btn.parentElement.querySelector("input");
        input.type = input.type === "password" ? "text" : "password";

        btn.querySelector("i").classList.toggle("fa-eye");
        btn.querySelector("i").classList.toggle("fa-eye-slash");
    });
});

// ======================
// REGISTRO DE USUARIOS
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const user = {
            nombre: document.getElementById("regName").value.trim(),
            dni: document.getElementById("regDni").value.trim(),
            celular: document.getElementById("regPhone").value.trim(),
            localidad: document.getElementById("regLocalidad").value.trim(),
            email: document.getElementById("regEmail").value.trim(),
            password: document.getElementById("regPass").value.trim(),
            rol: "usuario"
        };

        // Validación básica
        if (user.password.length < 8) {
            alert("La contraseña debe tener mínimo 8 caracteres.");
            return;
        }

        // Leer usuarios existentes
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // Verificar si el correo ya está registrado
        if (usuarios.some(u => u.email === user.email)) {
            alert("Este correo ya está registrado.");
            return;
        }

        // Guardar nuevo usuario
        usuarios.push(user);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Cuenta creada exitosamente.");
        window.location.href = "login.html";
    });
}

// ======================
// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const pass = document.getElementById("loginPass").value.trim();

        // ADMIN FIJO
        if (email === "admin@admin.com" && pass === "123") {
            const adminUser = {
                nombre: "Administrador",
                email: email,
                rol: "admin"
            };
            localStorage.setItem("usuario", JSON.stringify(adminUser));
            window.location.href = "../admin/admin-solicitudes.html";
            return;
        }

        // Buscar usuario registrado
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const user = usuarios.find(u => u.email === email && u.password === pass);

        if (user) {
            localStorage.setItem("usuario", JSON.stringify(user));
            window.location.href = "mis-anuncios.html";
        } else {
            alert("Correo o contraseña incorrectos");
        }
    });
}

// ======================
// CERRAR SESIÓN
function cerrarSesion() {
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
}
