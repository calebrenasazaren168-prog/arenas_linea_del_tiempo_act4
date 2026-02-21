const elementos = document.querySelectorAll('.carrusel .elemento');
const btnAnterior = document.getElementById('ir-anterior');
const btnSiguiente = document.getElementById('ir-siguiente');
let indiceActual = 0;
let intervaloGiroAutomatico;
let modalAbierta = false; 
function actualizarCarrusel() {
    elementos.forEach((elemento, indice) => {
        elemento.classList.remove('activo', 'anterior', 'siguiente');
        if (indice === indiceActual) {
            elemento.classList.add('activo');
        } else if (indice === (indiceActual - 1 + elementos.length) % elementos.length) {
            elemento.classList.add('anterior');
        } else if (indice === (indiceActual + 1) % elementos.length) {
            elemento.classList.add('siguiente');
        }
    });
}

function siguienteElemento() {
    if (modalAbierta) return;
    indiceActual = (indiceActual + 1) % elementos.length;
    actualizarCarrusel();
}

function elementoAnterior() {
    if (modalAbierta) return; 
    indiceActual = (indiceActual - 1 + elementos.length) % elementos.length;
    actualizarCarrusel();
}

function iniciarGiroAutomatico() {
    detenerGiroAutomatico();
    if (!modalAbierta) { 
        intervaloGiroAutomatico = setInterval(siguienteElemento, 3000);
    }
}

function detenerGiroAutomatico() {
    clearInterval(intervaloGiroAutomatico);
}
if (btnAnterior) {
    btnAnterior.addEventListener('click', (evento) => {
        evento.stopPropagation();
        elementoAnterior();
        iniciarGiroAutomatico();
    });
}

if (btnSiguiente) {
    btnSiguiente.addEventListener('click', (evento) => {
        evento.stopPropagation();
        siguienteElemento();
        iniciarGiroAutomatico();
    });
}

const contenedorCarrusel = document.querySelector('.contenedor');
if (contenedorCarrusel) {
    contenedorCarrusel.addEventListener('mouseenter', () => {
        if (!modalAbierta) detenerGiroAutomatico();
    });
    contenedorCarrusel.addEventListener('mouseleave', () => {
        if (!modalAbierta) iniciarGiroAutomatico();
    });
}
actualizarCarrusel();
iniciarGiroAutomatico();

/*ventana */
const ventanaModal = document.getElementById("modal-info");
const tituloModal = document.getElementById("titulo-modal");
const cuerpoModal = document.getElementById("cuerpo-modal");
const btnCerrar = document.querySelector(".btn-cerrar");
const botonesLeerMas = document.querySelectorAll(".btn-leer-mas");

if (ventanaModal) {
    botonesLeerMas.forEach(boton => {
        boton.addEventListener("click", (evento) => {
            evento.stopPropagation();
            modalAbierta = true; 
            detenerGiroAutomatico();

            tituloModal.textContent = boton.getAttribute("data-titulo");
            cuerpoModal.textContent = boton.getAttribute("data-cuerpo");
            ventanaModal.style.display = "flex";
        });
    });

    const cerrarModal = () => {
        ventanaModal.style.display = "none";
        modalAbierta = false;
        iniciarGiroAutomatico();
    };

    if (btnCerrar) btnCerrar.addEventListener("click", cerrarModal);
    
    window.addEventListener("click", (evento) => {
        if (evento.target === ventanaModal) cerrarModal();
    });
}
const contenedorPila = document.getElementById('pila-fotos');
if (contenedorPila) {
    contenedorPila.addEventListener('click', function() {
        const fotosActivas = this.querySelectorAll('.elemento-pila:not(.salida)');
        if (fotosActivas.length > 0) {
            const fotoSuperior = fotosActivas[fotosActivas.length - 1];
            fotoSuperior.classList.add('salida');
            if (fotoSuperior.hasAttribute('data-ultimo')) {
                setTimeout(() => { window.location.href = "indexa.html"; }, 600);
            }
        }
    });
}
const enlaceAlien = document.getElementById('enlace-alien');

if (enlaceAlien) {
    enlaceAlien.addEventListener('click', () => {
        console.log("¡Alien atrapado! Redirigiendo a Android...");
        window.location.href = "index.html"; 
    });
}