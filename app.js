// Este programa es realizado por María Rosa González

// Array para almacenar los nombres
let amigos = [];

// Función para agregar amigo
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingrese un nombre válido");
        return;
    }

    // Agregar al array
    amigos.push(nombre);

    // Actualizar lista
    actualizarLista();

    // Limpiar input
    input.value = "";
}

// Función para actualizar la lista en el DOM
function actualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpiar lista antes de volver a renderizar

    amigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para sortear amigo
function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpiar resultado previo

    if (amigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    }

    // Elegir un amigo al azar
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    // Mostrar resultado
    const li = document.createElement("li");
    li.textContent = `El amigo secreto sorteado es: ${amigoSecreto}`;
    resultado.appendChild(li);

    // Limpiar lista de amigos
    amigos = [];
    document.getElementById("listaAmigos").innerHTML = "";
}
