const contenedorAuto = document.getElementById('contenedor-auto');
const autoImagen = document.getElementById('auto');
const btnArriba = document.getElementById('btn-arriba');
const btnAbajo = document.getElementById('btn-abajo');
const btnIzquierda = document.getElementById('btn-izquierda');
const btnDerecha = document.getElementById('btn-derecha');

// --- COORDENADAS CENTRADAS ---
const Y_TOP = 60;   // Jr. Ayaviri
const Y_MID = 315;  // Carabaya
const Y_BOT = 560;  // Cahuide

const X_IZQ_CALLE = 260;
const X_DER_CALLE = 540;

const X_BLD_1 = 120; // Pharmacy/Park
const X_BLD_2 = 400; // Coffee/Super
const X_BLD_3 = 680; // Rest/Hospital

// --- MAPA LÓGICO ---
const mapa = {
    // === CALLE DE ABAJO (Cahuide) ===
    "esquina_abajo_izq": { 
        x: 20, y: Y_BOT, 
        derecha: "cruce_abajo_1" 
    },
    "cruce_abajo_1": { 
        x: X_IZQ_CALLE, y: Y_BOT,
        izquierda: "esquina_abajo_izq", derecha: "cruce_abajo_2", arriba: "cruce_medio_1"
    },
    "cruce_abajo_2": { 
        x: X_DER_CALLE, y: Y_BOT,
        izquierda: "cruce_abajo_1", derecha: "puerta_hospital", arriba: "cruce_medio_2"
    },
    "puerta_hospital": { // Mira abajo (Cahuide)
        x: X_BLD_3, y: Y_BOT,
        izquierda: "cruce_abajo_2" 
    },

    // === CALLE DEL MEDIO (Carabaya) ===
    "puerta_pharmacy": { // Mira abajo (Carabaya)
        x: X_BLD_1, y: Y_MID,
        derecha: "cruce_medio_1"
    },
    "cruce_medio_1": {
        x: X_IZQ_CALLE, y: Y_MID,
        izquierda: "puerta_pharmacy", derecha: "puerta_super", abajo: "cruce_abajo_1", arriba: "cruce_arriba_1"
    },
    // CENTRAL PARK (Puerta compartida o cercana a farmacia, entra por Carabaya)
    "puerta_park": {
         x: X_BLD_1, y: Y_MID,
         derecha: "cruce_medio_1"
    },
    // Corrección para que funcione el nodo izquierdo
    "puerta_zona_1": { 
         x: X_BLD_1, y: Y_MID,
         derecha: "cruce_medio_1"
    },

    "puerta_super": { // Mira arriba
        x: X_BLD_2, y: Y_MID,
        izquierda: "cruce_medio_1", derecha: "cruce_medio_2"
    },
    "cruce_medio_2": {
        x: X_DER_CALLE, y: Y_MID,
        izquierda: "puerta_super", derecha: "puerta_rest", abajo: "cruce_abajo_2", arriba: "cruce_arriba_2"
    },
    // RESTAURANTE (Mira abajo -> Entra por Carabaya)
    "puerta_rest": { 
        x: X_BLD_3, y: Y_MID,
        izquierda: "cruce_medio_2"
    },

    // === CALLE DE ARRIBA (Jr. Ayaviri) ===
    "esquina_arriba_izq": { 
        x: 20, y: Y_TOP,
        derecha: "cruce_arriba_1"
    },
    "cruce_arriba_1": { 
        x: X_IZQ_CALLE, y: Y_TOP, 
        izquierda: "esquina_arriba_izq", derecha: "puerta_coffee", abajo: "cruce_medio_1" 
    },
    "puerta_coffee": { // Mira arriba
        x: X_BLD_2, y: Y_TOP, 
        izquierda: "cruce_arriba_1", derecha: "cruce_arriba_2" 
    },
    "cruce_arriba_2": { 
        x: X_DER_CALLE, y: Y_TOP, 
        izquierda: "puerta_coffee", derecha: "esquina_arriba_der", abajo: "cruce_medio_2" 
    },
    "esquina_arriba_der": { // Esquina ciega
        x: X_BLD_3, y: Y_TOP, 
        izquierda: "cruce_arriba_2" 
    }
};

// --- ESTADO INICIAL ---
let lugarActual = "esquina_abajo_izq"; 
let rotacionActual = 0;

function mover(direccion) {
    const nodo = mapa[lugarActual];
    if (nodo && nodo[direccion]) {
        lugarActual = nodo[direccion];
        
        if (direccion === 'derecha') rotacionActual = 0;
        if (direccion === 'abajo') rotacionActual = 90;
        if (direccion === 'izquierda') rotacionActual = 180;
        if (direccion === 'arriba') rotacionActual = -90;

        actualizarAuto();
    }
}

function actualizarAuto() {
    const datos = mapa[lugarActual];
    
    // Mover contenedor
    contenedorAuto.style.transform = `translate(${datos.x}px, ${datos.y}px)`;
    
    // Rotar auto
    autoImagen.style.transform = `rotate(${rotacionActual}deg)`;

    crearFuego();

    toggleFlecha(btnArriba, datos.arriba);
    toggleFlecha(btnAbajo, datos.abajo);
    toggleFlecha(btnIzquierda, datos.izquierda);
    toggleFlecha(btnDerecha, datos.derecha);
}

function crearFuego() {
    for(let i=0; i<5; i++) {
        setTimeout(() => {
            const particula = document.createElement('div');
            particula.classList.add('particula');
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            particula.style.left = randomX + 'px';
            particula.style.top = randomY + 'px';
            contenedorAuto.appendChild(particula);
            setTimeout(() => particula.remove(), 500);
        }, i * 50);
    }
}

function toggleFlecha(boton, destino) {
    if (destino) {
        boton.style.opacity = "1";
        boton.style.pointerEvents = "auto";
    } else {
        boton.style.opacity = "0.2";
        boton.style.pointerEvents = "none";
    }
}

btnArriba.onclick = () => mover('arriba');
btnAbajo.onclick = () => mover('abajo');
btnIzquierda.onclick = () => mover('izquierda');
btnDerecha.onclick = () => mover('derecha');

function ajustarPantalla() {
    const tablero = document.getElementById('tablero-juego');
    const controles = document.getElementById('controles');
    const anchoVentana = window.innerWidth;
    const anchoJuego = 800;
    const altoJuego = 600;

    if (anchoVentana < 850) {
        const escala = (anchoVentana - 40) / anchoJuego;
        tablero.style.transform = `scale(${escala})`;
        const alturaNueva = altoJuego * escala;
        const espacioSobrante = altoJuego - alturaNueva;
        controles.style.marginTop = `-${espacioSobrante - 20}px`; 
    } else {
        tablero.style.transform = 'scale(1)';
        controles.style.marginTop = '0';
    }
}
window.addEventListener('load', ajustarPantalla);
window.addEventListener('resize', ajustarPantalla);

setTimeout(actualizarAuto, 100);