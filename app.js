let usuarios = [];
let editando = null;

const form = document.getElementById("userForm");
const tabla = document.getElementById("tablaUsuarios");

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

    form.reset();
    mostrarUsuarios();
});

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

function editar(index) {
    document.getElementById("nombre").value = usuarios[index].nombre;
    document.getElementById("email").value = usuarios[index].email;
    editando = index;
}

function eliminar(index) {
    usuarios.splice(index, 1);
    mostrarUsuarios();
}