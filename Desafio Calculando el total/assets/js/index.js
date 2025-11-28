let precio = 400000;
let cantidad = 0;

const precioSpan = document.querySelector(".precio-inicial");

const spancantidad = document.querySelector(".cantidad");

const spanTotal = document.querySelector(".valor-total");

const botones = document.querySelectorAll(".card button");

const botonaumentar = botones[0];

const botonDisminuir = botones[1];

function actualizartotal() {
    const total = precio * cantidad;
    precioSpan.innerHTML = precio.toLocaleString("es-CL");
    spancantidad.innerHTML = cantidad;
    spanTotal.innerHTML = total.toLocaleString("es-CL");
};

function aumentarCantidad() {
    cantidad++;
    actualizartotal();
}

function disminuirCantidad() { 
    if (cantidad > 0) {
        cantidad--;
        actualizartotal();
    } }       

botonaumentar.addEventListener("click", aumentarCantidad); 

botonDisminuir.addEventListener("click", disminuirCantidad);


actualizartotal();
