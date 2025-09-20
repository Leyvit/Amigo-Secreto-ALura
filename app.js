//Lista donde se almacenará los nombres de los amigos
const Lista_de_Amigos = [];

function agregarAmigo(){

    const input = document.getElementById("amigo");
    const name = input.value.trim();

    if (name === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;

    }
 
    Lista_de_Amigos.push(name);
    input.value = "";
    console.log(Lista_de_Amigos);
    mostrarAmigos(); 

}

function mostrarAmigos() {
    const lista = document.getElemexntById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < Lista_de_Amigos.length; i++) {
        lista.innerHTML += `<li>${Lista_de_Amigos[i]}</li>`;
    }
}

function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    if (Lista_de_Amigos.length === 0) {
        resultado.innerHTML = "<li>Agrega al menos un amigo para sortear.</li>";
        return;
    }
    const indiceAleatorio = Math.floor(Math.random() * Lista_de_Amigos.length);
    const amigoSorteado = Lista_de_Amigos[indiceAleatorio];
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}





