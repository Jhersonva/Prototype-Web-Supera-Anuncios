document.addEventListener("DOMContentLoaded", () => {

    const usuarios = [
        {
            foto: "../assets/users/user1.jpg",
            nombre: "Ana María García López",
            dni: "72456321",
            celular: "987654321",
            correo: "ana.garcia@gmail.com",
            direccion: "Av. Los Alisos 145 - Lima",
            tipo: "Personal"
        },
        {
            foto: "../assets/users/user2.jpg",
            nombre: "Comercial Los Andes S.A.C.",
            dni: "20587412589",
            celular: "934112233",
            correo: "contacto@losandes.com",
            direccion: "Jr. Las Flores 880 - Santa Anita",
            tipo: "Empresa"
        },
        {
            foto: "../assets/users/user3.jpg",
            nombre: "Carlos Eduardo Ruiz",
            dni: "70322451",
            celular: "912334455",
            correo: "carlos.ruiz@hotmail.com",
            direccion: "Mz. B Lt. 12 - San Juan de Lurigancho",
            tipo: "Personal"
        },
        {
            foto: "../assets/users/user4.jpg",
            nombre: "Servicios Torres S.R.L.",
            dni: "20653214578",
            celular: "900112233",
            correo: "contacto@serviciostorres.com",
            direccion: "Av. Colonial 5500 - Callao",
            tipo: "Empresa"
        }
    ];

    const contenedor = document.getElementById("listaUsuarios");

    usuarios.forEach(u => {
        const tipoClass = u.tipo === "Empresa" ? "tipo-empresa" : "tipo-personal";

        contenedor.innerHTML += `
            <div class="usuario-card">
                <img src="${u.foto}" class="usuario-img">

                <div class="usuario-info">
                    <div class="usuario-nombre">${u.nombre}</div>
                    
                    <div class="usuario-item"><strong>DNI:</strong> ${u.dni}</div>
                    <div class="usuario-item"><strong>Celular:</strong> ${u.celular}</div>
                    <div class="usuario-item"><strong>Correo:</strong> ${u.correo}</div>
                    <div class="usuario-item"><strong>Dirección:</strong> ${u.direccion}</div>

                    <span class="usuario-tipo ${tipoClass}">
                        ${u.tipo}
                    </span>
                </div>
            </div>
        `;
    });

});
