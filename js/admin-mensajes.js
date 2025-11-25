document.addEventListener("DOMContentLoaded", () => {

    const mensajes = [
        {
            nombre: "Ana García",
            foto: "../assets/users/user1.jpg",
            texto: "Sí, el apartamento sigue disponible...",
            hora: "14:30",
            nuevos: 2,
            chat: [
                { tipo: "recibido", texto: "Hola, ¿aún está disponible?" },
                { tipo: "enviado", texto: "Sí, claro, está disponible." },
                { tipo: "recibido", texto: "Perfecto, ¿puedo visitarlo mañana?" }
            ]
        },
        {
            nombre: "Carlos Ruiz",
            foto: "../assets/users/user2.jpg",
            texto: "Ok, revisaré los documentos y t",
            hora: "Ayer",
            nuevos: 0,
            chat: [
                { tipo: "recibido", texto: "Buenas tardes, ya envié los documentos." },
                { tipo: "enviado", texto: "Gracias, los estaré revisando." }
            ]
        },
        {
            nombre: "Sofía López",
            foto: "../assets/users/user3.jpg",
            texto: "¿Cuál es el precio final del vehículo?",
            hora: "25 Abr",
            nuevos: 1,
            chat: [
                { tipo: "recibido", texto: "Hola, ¿cuál es el precio final?" }
            ]
        }
    ];

    const lista = document.getElementById("listaMensajes");
    const chatPanel = document.getElementById("chatPanel");
    const chatBody = document.getElementById("chatBody");
    const chatNombre = document.getElementById("chatNombre");
    const chatFoto = document.getElementById("chatFoto");

    mensajes.forEach((msj, i) => {
        const badge = msj.nuevos > 0 ? `<span class="mensaje-badge">${msj.nuevos}</span>` : "";

        const card = document.createElement("div");
        card.classList.add("mensaje-card");
        card.innerHTML = `
            <img src="${msj.foto}" class="mensaje-img">

            <div class="mensaje-info">
                <div class="mensaje-nombre">${msj.nombre}</div>
                <div class="mensaje-texto">${msj.texto}</div>
            </div>

            <div class="text-end">
                <div class="mensaje-hora">${msj.hora}</div>
                ${badge}
            </div>
        `;

        // Abrir chat al hacer clic
        card.addEventListener("click", () => {
            abrirChat(msj);
        });

        lista.appendChild(card);
    });

    function abrirChat(msj) {
        chatNombre.textContent = msj.nombre;
        chatFoto.src = msj.foto;
        chatBody.innerHTML = "";

        msj.chat.forEach(c => {
            const div = document.createElement("div");
            div.classList.add(c.tipo === "recibido" ? "mensaje-recibido" : "mensaje-enviado");
            div.textContent = c.texto;
            chatBody.appendChild(div);
        });

        chatPanel.classList.remove("d-none");
    }

    // BOTÓN VOLVER EN MÓVIL
    document.getElementById("volverLista").addEventListener("click", () => {
        chatPanel.classList.add("d-none");
    });

});
