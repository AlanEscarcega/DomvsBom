// Arreglo con 5 ciudades
let ciudades = ["Tijuana", "Puebla", "Cdmx", "Monterrey", "Tecate"];

// Imprimir cada ciudad en la consola
ciudades.forEach(function(ciudad) {
    console.log(ciudad);
});

// Obtener el boton y la lista
let boton = document.getElementById("btnMostrar");
let lista = document.getElementById("listaCiudades");

// Al presionar el boton, mostrar la lista de ciudades
boton.addEventListener("click", function() {

    // Limpiar la lista antes de mostrarla
    lista.innerHTML = "";

    ciudades.forEach(function(ciudad) {
        let li = document.createElement("li");
        li.textContent = ciudad;
        lista.appendChild(li);
    });
});
