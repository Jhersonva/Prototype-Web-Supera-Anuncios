// crear-anuncio.js

// PRECIOS POR CATEGORÍA
const preciosCategoria = {
    autos: 30,
    inmuebles: 40,
    tecnologia: 20,
    servicios: 15
};

document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const saldoSpan = document.getElementById("saldoUsuario");

    if (!usuario) {
        saldoSpan.textContent = "S/. 0";
        return;
    }

    const datosUsuario = usuarios.find(u => u.email === usuario.email);

    saldoSpan.textContent = datosUsuario ? `S/. ${datosUsuario.saldo}` : "S/. 0";
});


// ===============================
// CONFIGURACIÓN DE CATEGORÍAS
// ===============================

const estructuraCategorias = {
    empleos: {
        nombre: "Empleos",
        icon: "fa-briefcase",
        subcategorias: ["Empleo"] // única
    },

    comprar: {
        nombre: "Comprar / Traspaso",
        icon: "fa-cart-shopping",
        subcategorias: [
            "Inmobiliaria",
            "Vehiculos",
            "Casa",
            "Departamento",
            "Oficina",
            "Terreno / Lotes / Chacra",
            "Local Comercial",
            "Puesto",
            "Otros Inmuebles",
        ]
    },

    alquiler: {
        nombre: "Alquileres / Anticresis",
        icon: "fa-key",
        subcategorias: [
            "Inmobiliaria",
            "Vehiculos",
            "Casa",
            "Departamento / Mini",
            "Cuarto / Oficina",
            "Garaje / Estacionamiento",
            "Local Comercial / Puesto",
            "Otros Inmuebles"
        ]
    },

    servicios: {
        nombre: "Servicios",
        icon: "fa-screwdriver-wrench",
        subcategorias: [
            "Oficios",
            "Profesionales",
            "Privados"
        ]
    }
};

// ===============================
// CAMPOS DINÁMICOS POR SUBCATEGORÍA
// ===============================

const camposEmpleos = [
    "Rubro", "Razon Social", "Cargo", "Sueldo",
    "Funciones", "Requisitos", "Beneficios",
    "Direccion", "Distrito", "Provincia", "Departamento"
];

const camposGenericos = {
    "Inmobiliaria": ["Metros Cuadrados", "Baños", "Cuartos", "Antigüedad"],
    "Vehiculos": ["Marca", "Modelo", "Año", "Kilometraje"],
    "Casa": ["Metros Cuadrados", "Habitaciones", "Pisos"],
    "Departamento": ["Metros Cuadrados", "Piso", "Habitaciones"],
    "Departamento / Mini": ["Metros Cuadrados", "Habitaciones", "Piso"],
    "Cuarto / Oficina": ["Metros Cuadrados", "Baño", "Piso"],
    "Terreno / Lotes / Chacra": ["Área Total", "Ubicación"],
    "Local Comercial": ["Área", "Baños"],
    "Local Comercial / Puesto": ["Área", "Ubicación"],
    "Garaje / Estacionamiento": ["Área", "Tipo"],
    "Puesto": ["Área", "Ubicación"],
    "Otros Inmuebles": ["Descripción Detallada"],
    "Oficios": ["Tipo de Servicio", "Experiencia", "Disponibilidad"],
    "Profesionales": ["Profesión", "Especialidad", "Experiencia"],
    "Privados": ["Tipo de Servicio", "Horario"]
};

// ===============================
// RENDER SELECT DE CATEGORÍAS
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    const categoriaSelect = document.getElementById("categoria");
    categoriaSelect.innerHTML = `<option value="">Seleccione una categoría</option>`;

    Object.keys(estructuraCategorias).forEach(cat => {
        categoriaSelect.innerHTML += `
            <option value="${cat}">
                ${estructuraCategorias[cat].nombre}
            </option>`;
    });

    new Choices('#categoria', { searchEnabled: false });

    categoriaSelect.addEventListener("change", cargarSubcategorias);
});

// ===============================
// SUBCATEGORÍAS
// ===============================

function cargarSubcategorias() {
    const categoria = document.getElementById("categoria").value;
    const cardCategoria = document.getElementById("cardCategoria");

    if (!categoria) return;

    const subcats = estructuraCategorias[categoria].subcategorias;

    let html = `
        <label class="fw-semibold mb-2 mt-2">Sub-categoría</label>
        <select id="subcategoria" class="form-select mb-3">
            <option value="">Seleccione</option>
            ${subcats.map(s => `<option value="${s}">${s}</option>`).join("")}
        </select>
        <div id="camposDinamicos"></div>
    `;

    cardCategoria.insertAdjacentHTML("beforeend", html);

    document.getElementById("subcategoria").addEventListener("change", generarCamposSubcategoria);
}

// ===============================
// FORMULARIOS DINÁMICOS SEGÚN SUBCATEGORÍA
// ===============================

function generarCamposSubcategoria() {
    const subcat = document.getElementById("subcategoria").value;
    const contenedor = document.getElementById("camposDinamicos");

    contenedor.innerHTML = "";

    let campos = [];

    if (subcat === "Empleo") {
        campos = camposEmpleos;
    } else {
        campos = camposGenericos[subcat] || ["Descripción Especial"];
    }

    // ===== CAMPOS DINÁMICOS PROPIOS DE SUBCATEGORÍA =====
    campos.forEach(campo => {
        contenedor.innerHTML += `
            <label class="fw-semibold mb-1">${campo}</label>
            <input class="form-control mb-3" data-campo="${campo}">
        `;
    });

    // ===== CAMPOS BASE DEL ANUNCIO =====
    contenedor.innerHTML += `
        <hr class="my-3">

        <label class="fw-semibold mb-1">Título del Anuncio</label>
        <input id="titulo" class="form-control mb-3" placeholder="Ej: Excelente oportunidad">

        <label class="fw-semibold mb-1">Precio</label>
        <input id="precio" type="number" class="form-control mb-3" placeholder="Ej: 1500">

        <label class="fw-semibold mb-1">Ubicación</label>
        <input id="ubicacion" class="form-control mb-3" placeholder="Ej: Lima, Perú">

        <label class="fw-semibold mb-1">Descripción</label>
        <textarea id="descripcion" rows="4" class="form-control mb-3" placeholder="Ingrese detalles del anuncio"></textarea>

        <div class="card p-3 mt-3">
            <div class="d-flex justify-content-between align-items-center mb-2">
                <label class="fw-semibold">Imágenes del Anuncio</label>
                <label class="btn btn-light btn-sm">
                    <i class="fa-solid fa-upload"></i> Subir Imagen
                    <input type="file" id="imageInput" class="d-none" accept="image/*" multiple>
                </label>
            </div>

            <div id="imagePreview" class="d-flex gap-2 flex-wrap"></div>
        </div>
    `;

    // Vuelve a activar el input de imágenes
    activarSubidaImagenes();
}

function activarSubidaImagenes() {
    const imageInput = document.getElementById("imageInput");
    const imagePreview = document.getElementById("imagePreview");

    if (!imageInput) return;

    imageInput.addEventListener("change", () => {
        const files = [...imageInput.files];
        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = e => {
                const div = document.createElement("div");
                div.classList.add("image-wrapper");
                div.innerHTML = `
                    <img src="${e.target.result}">
                    <div class="remove-img"><i class="fa-solid fa-xmark"></i></div>
                `;
                div.querySelector(".remove-img").onclick = () => div.remove();
                imagePreview.appendChild(div);
            };
            reader.readAsDataURL(file);
        });
    });
}

// ===============================
// PUBLICAR ANUNCIO
// ===============================

document.getElementById("btnPublicar").addEventListener("click", () => {

    const categoria = document.getElementById("categoria").value;
    const subcategoria = document.getElementById("subcategoria")?.value;

    if (!categoria) return alert("Seleccione la categoría");
    if (!subcategoria) return alert("Seleccione la sub-categoría");

    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const uIndex = usuarios.findIndex(u => u.email === usuario.email);
    if (uIndex === -1) return alert("Error interno");

    const costo = preciosCategoria[categoria];
    if (usuarios[uIndex].saldo < costo) return alert("Saldo insuficiente");

    usuarios[uIndex].saldo -= costo;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    let camposExtra = {};
    document.querySelectorAll("#camposDinamicos input").forEach(input => {
        camposExtra[input.dataset.campo] = input.value;
    });

    const anuncio = {
        id: Date.now(),
        usuario: usuario.email,
        categoria,
        subcategoria,
        titulo: document.getElementById("titulo").value,
        precio: document.getElementById("precio").value,
        ubicacion: document.getElementById("ubicacion").value,
        descripcion: document.getElementById("descripcion").value,
        camposExtra: camposExtra,
        imagenes: [],
        estado: "pendiente",
        costo
    };

    document.querySelectorAll("#imagePreview img").forEach(img => anuncio.imagenes.push(img.src));

    let solicitudes = JSON.parse(localStorage.getItem("solicitudes")) || [];
    solicitudes.push(anuncio);
    localStorage.setItem("solicitudes", JSON.stringify(solicitudes));

    alert("Solicitud enviada correctamente");
    window.location.href = "mis-anuncios.html";
});
