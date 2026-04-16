// Obtener datos guardados o iniciar vacío
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let editando = null;

const form = document.getElementById("userForm");
const tabla = document.getElementById("tablaUsuarios");

// Guardar en localStorage
function guardarEnLocalStorage() {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// Evento submit
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;

    if (editando !== null) {
        usuarios[editando] = { nombre, email };
        editando = null;
    } else {
        usuarios.push({ nombre, email });
    }

    guardarEnLocalStorage();
    form.reset();
    mostrarUsuarios();
});

// Mostrar usuarios
function mostrarUsuarios() {
    tabla.innerHTML = "";

    usuarios.forEach((user, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${user.nombre}</td>
                <td>${user.email}</td>
                <td>
                    <button class="editar" onclick="editar(${index})">Editar</button>
                    <button class="eliminar" onclick="eliminar(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

// Editar
function editar(index) {
    document.getElementById("nombre").value = usuarios[index].nombre;
    document.getElementById("email").value = usuarios[index].email;
    editando = index;
}

// Eliminar
function eliminar(index) {
    if (confirm("¿Seguro que deseas eliminar este usuario?")) {
        usuarios.splice(index, 1);
        guardarEnLocalStorage();
        mostrarUsuarios();
    }
}

// Cargar datos al iniciar
mostrarUsuarios();