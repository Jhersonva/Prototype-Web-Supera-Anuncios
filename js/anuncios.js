// js/anuncios.js

// Cargar anuncios publicados reales

// ===============================
// CATEGORIAS CON IMÁGENES
// ===============================

const categoriasVisuales = {
    empleos: {
        nombre: "Empleos",
        imagen: "https://cdn-icons-png.flaticon.com/512/3135/3135679.png",
        subcategorias: {
            "Empleo": "https://cdn-icons-png.flaticon.com/512/3595/3595455.png"
        }
    },

    comprar: {
        nombre: "Comprar / Traspaso",
        imagen: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
        subcategorias: {
            "Inmobiliaria": "https://cdn-icons-png.flaticon.com/512/619/619153.png",
            "Vehiculos": "https://cdn-icons-png.flaticon.com/512/743/743131.png",
            "Casa": "https://cdn-icons-png.flaticon.com/512/1040/1040228.png",
            "Departamento": "https://cdn-icons-png.flaticon.com/512/3643/3643037.png",
            "Oficina": "https://cdn-icons-png.flaticon.com/512/1995/1995526.png",
            "Terreno / Lotes / Chacra": "https://cdn-icons-png.flaticon.com/512/854/854929.png",
            "Local Comercial": "https://cdn-icons-png.flaticon.com/512/2438/2438078.png",
            "Puesto": "https://cdn-icons-png.flaticon.com/512/3577/3577429.png",
            "Otros Inmuebles": "https://cdn-icons-png.flaticon.com/512/2983/2983788.png"
        }
    },

    alquiler: {
        nombre: "Alquileres / Anticresis",
        imagen: "https://cdn-icons-png.flaticon.com/512/235/235861.png",
        subcategorias: {
            "Inmobiliaria": "https://cdn-icons-png.flaticon.com/512/619/619153.png",
            "Vehiculos": "https://cdn-icons-png.flaticon.com/512/743/743131.png",
            "Casa": "https://cdn-icons-png.flaticon.com/512/1040/1040228.png",
            "Departamento / Mini": "https://cdn-icons-png.flaticon.com/512/3643/3643037.png",
            "Cuarto / Oficina": "https://cdn-icons-png.flaticon.com/512/1995/1995526.png",
            "Garaje / Estacionamiento": "https://cdn-icons-png.flaticon.com/512/483/483361.png",
            "Local Comercial / Puesto": "https://cdn-icons-png.flaticon.com/512/2438/2438078.png",
            "Otros Inmuebles": "https://cdn-icons-png.flaticon.com/512/2983/2983788.png"
        }
    },

    servicios: {
        nombre: "Servicios",
        imagen: "https://cdn-icons-png.flaticon.com/512/1077/1077114.png",
        subcategorias: {
            "Oficios": "https://cdn-icons-png.flaticon.com/512/3388/3388605.png",
            "Profesionales": "https://cdn-icons-png.flaticon.com/512/2995/2995620.png",
            "Privados": "https://cdn-icons-png.flaticon.com/512/906/906377.png"
        }
    }
};


// ===============================
// CARGAR ANUNCIOS GUARDADOS
// ===============================
const anunciosPublicados = JSON.parse(localStorage.getItem("anunciosPublicados")) || [];

// Adaptar anuncios creados al formato estándar
const publicadosAdaptados = anunciosPublicados.map(a => ({
    titulo: a.titulo,
    precio: a.precio,
    ciudad: a.ubicacion || "",
    categoria: a.categoria,
    subcategoria: a.subcategoria || "",
    imagen: a.imagenes?.[0] || "https://via.placeholder.com/300"
}));

// ===============================
// ANUNCIOS ESTÁTICOS (DEMO)
// ===============================
const anunciosEstaticos = [
    {
        titulo: "Empleos: Se busca asistente",
        precio: "S/. 1800",
        ciudad: "Lima",
        categoria: "empleos",
        subcategoria: "Empleo",
        imagen: "https://universidadeuropea.com/resources/media/images/diferencias-publicidad-marketing-1200x630.original.jpg"
    },
    {
        titulo: "Departamento en alquiler",
        precio: "S/. 1500",
        ciudad: "Arequipa",
        categoria: "alquiler",
        subcategoria: "Departamento / Mini",
        imagen: "https://mailrelay.com/wp-content/uploads/2017/02/estrategia-de-email-marketing.png"
    },
    {
        titulo: "Vendo terreno grande",
        precio: "S/. 95000",
        ciudad: "Cusco",
        categoria: "comprar",
        subcategoria: "Terreno / Lotes / Chacra",
        imagen: "https://www.autoplusdigital.com.ar/wp-content/uploads/2023/04/autos-2.jpg"
    }
];

// Unir todo
const anunciosTotales = [...publicadosAdaptados, ...anunciosEstaticos];


// ===============================
// RENDERIZAR ANUNCIOS (CARDS)
// ===============================
function renderAnuncios(lista) {
    const contenedor = document.getElementById("listaAnuncios");
    contenedor.innerHTML = "";

    if (!lista.length) {
        contenedor.innerHTML = `<p class="text-center text-muted">No se encontraron anuncios.</p>`;
        return;
    }

    lista.forEach((a, index) => {
        contenedor.innerHTML += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card card-anuncio shadow-sm">
                <img src="${a.imagen}" class="card-img-top" />
                <div class="card-body p-2">
                    <h6 class="fw-bold small">${a.titulo}</h6>
                    <p class="text-danger small mb-1">${a.precio}</p>
                    <p class="text-muted small">${a.ciudad}</p>

                    <small class="badge text-bg-light">
                        ${a.categoria} → ${a.subcategoria}
                    </small>

                    <div class="d-flex gap-1 mt-2">
                        <button class="btn btn-sm btn-outline-success w-50" onclick="verAnuncio(${index})">Ver</button>
                        <button class="btn btn-sm btn-danger w-50" onclick="contactar(${index})">Contactar</button>
                    </div>

                    <button class="btn btn-sm btn-secondary w-100 mt-2" onclick="abrirCompartir(${index})">
                        <i class="fa-solid fa-share-nodes me-1"></i> Compartir
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}

// ===============================
// CONTROL DE NAVEGACIÓN
// ===============================
let nivelActual = "categorias"; 
let categoriaActual = null;
let subcategoriaActual = null;

function actualizarBotonVolver() {
    const btn = document.getElementById("btnVolver");

    if (nivelActual === "categorias") {
        btn.classList.add("d-none");
    } else {
        btn.classList.remove("d-none");
    }
}

function volverNavegacion() {
    if (nivelActual === "anuncios") {
        mostrarSubcategorias(categoriaActual);
        nivelActual = "subcategorias";
    } 
    else if (nivelActual === "subcategorias") {
        mostrarCategorias();
        nivelActual = "categorias";
    }

    actualizarBotonVolver();
}

// ===============================
// VISTA 1: CATEGORÍAS
// ===============================
function mostrarCategorias() {
    const cont = document.getElementById("listaAnuncios");
    cont.innerHTML = "";
    nivelActual = "categorias";
    categoriaActual = null;
    subcategoriaActual = null;

    Object.entries(categoriasVisuales).forEach(([key, cat]) => {
        cont.innerHTML += `
            <div class="col-6 col-md-3">
                <div class="card shadow-sm text-center p-2"
                    onclick="mostrarSubcategorias('${key}')">
                    <img src="${cat.imagen}" class="img-fluid mb-2" 
                         style="height:80px; object-fit:contain;">
                    <strong>${cat.nombre}</strong>
                </div>
            </div>
        `;
    });

    actualizarBotonVolver();
}


// ===============================
// VISTA 2: SUBCATEGORÍAS
// ===============================
function mostrarSubcategorias(categoria) {
    const cont = document.getElementById("listaAnuncios");
    cont.innerHTML = "";

    nivelActual = "subcategorias";
    categoriaActual = categoria;

    const data = categoriasVisuales[categoria];

    Object.entries(data.subcategorias).forEach(([sub, img]) => {
        cont.innerHTML += `
            <div class="col-6 col-md-3">
                <div class="card shadow-sm text-center p-2"
                    onclick="mostrarAnunciosPorSubcategoria('${categoria}', '${sub}')">
                    <img src="${img}" class="img-fluid mb-2"
                         style="height:80px; object-fit:contain;">
                    <strong>${sub}</strong>
                </div>
            </div>
        `;
    });

    actualizarBotonVolver();
}


// ===============================
// VISTA 3: ANUNCIOS POR SUBCATEGORÍA
// ===============================
function mostrarAnunciosPorSubcategoria(categoria, subcategoria) {
    const filtrados = anunciosTotales.filter(a =>
        a.categoria === categoria && a.subcategoria === subcategoria
    );

    nivelActual = "anuncios";
    subcategoriaActual = subcategoria;

    renderAnuncios(filtrados);
    actualizarBotonVolver();
}


mostrarCategorias();

// ===============================
// COMPARTIR
// ===============================
function abrirCompartir(id) {
    const anuncio = anunciosTotales[id];

    const url = `${location.origin}/detalle-anuncio.html?titulo=${encodeURIComponent(anuncio.titulo)}`;
    document.getElementById("linkCompartir").value = url;

    document.getElementById("shareWhatsapp").href =
        `https://api.whatsapp.com/send?text=Mira este anuncio: ${encodeURIComponent(url)}`;

    document.getElementById("shareFacebook").href =
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

    document.getElementById("shareMessenger").href =
        `https://www.facebook.com/dialog/send?link=${encodeURIComponent(url)}&app_id=123456&redirect_uri=${encodeURIComponent(url)}`;

    document.getElementById("shareTelegram").href =
        `https://t.me/share/url?url=${encodeURIComponent(url)}`;

    document.getElementById("shareTikTok").href = url;
    document.getElementById("shareInstagram").href = url;

    const modal = new bootstrap.Modal(document.getElementById("modalCompartir"));
    modal.show();
}

function copiarLink() {
    const input = document.getElementById("linkCompartir");
    navigator.clipboard.writeText(input.value);
    alert("¡Enlace copiado!");
}


// ===============================
// ACCIONES
// ===============================
function contactar(id) {
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
        window.location.href = "registro.html";
        return;
    }

    localStorage.setItem("anuncioContacto", JSON.stringify(anunciosTotales[id]));
    window.location.href = "chat.html";
}

function verAnuncio(id) {
    localStorage.setItem("anuncioDetalle", JSON.stringify(anunciosTotales[id]));
    window.location.href = "detalle-anuncio.html";
}



// ===============================
// BUSCADOR GLOBAL
// ===============================
document.getElementById("buscarInput").addEventListener("input", e => {
    const texto = e.target.value.toLowerCase();

    const filtrados = anunciosTotales.filter(a =>
        a.titulo.toLowerCase().includes(texto) ||
        a.categoria.toLowerCase().includes(texto) ||
        a.subcategoria.toLowerCase().includes(texto)
    );

    renderAnuncios(filtrados);
});


// ===============================
// FILTRO POR CATEGORÍA REAL
// ===============================

// llenar select con estructuraCategorias
document.getElementById("categoriaFiltro").innerHTML = `
    <option value="">Categoría</option>
    ${Object.entries(estructuraCategorias)
        .map(([key, c]) => `<option value="${key}">${c.nombre}</option>`)
        .join("")}
`;

document.getElementById("categoriaFiltro").addEventListener("change", e => {
    const cat = e.target.value;

    if (!cat) {
        renderAnuncios(anunciosTotales);
        return;
    }

    const filtrados = anunciosTotales.filter(a => a.categoria === cat);
    renderAnuncios(filtrados);
});
