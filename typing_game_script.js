const FRASES_AGUA = [
    "Cerrar la llave al cepillarse",
    "Duchas cortas ahorran litros",
    "Gota a gota, el agua se agota",
    "Usa un balde para lavar el carro",
    "Reutilizar agua de la lluvia",
    "La mejor herencia es el agua limpia",
    "Cerrar la llave es abrir la conciencia",
    "El agua es vida. ¡Cuídala!",
    "Reduce el consumo diario",
    "El agua es un recurso finito",
    "Revisar goteras del grifo",
    "Cada gota cuenta",
    "Sin agua, no hay futuro",
    "Ahorra agua hoy, asegura el mañana",
    "Un pequeño cambio, un gran impacto",
    "Nunca tirar aceite al desagüe"
];

// --- Referencias del DOM ---
const fraseAscribirEl = document.getElementById('frase-a-escribir');
const areaEscrituraEl = document.getElementById('area-escritura');
const puntuacionEl = document.getElementById('puntuacion');
const tiempoEl = document.getElementById('tiempo');
const iniciarJuegoBtn = document.getElementById('iniciar-juego');
const verificarBtn = document.getElementById('verificar-btn'); // NUEVO
const feedbackEl = document.getElementById('feedback');
const resultadoEl = document.getElementById('resultado');
const resultadoMensajeEl = document.getElementById('resultado-mensaje');

// --- Variables del Juego ---
let puntuacion = 0;
let tiempoRestante = 15; // ¡CORREGIDO: 15 segundos!
let timerInterval;
let fraseActual = '';
let juegoActivo = false;

// --- Funciones de Lógica ---

function seleccionarFrase() {
    // Selecciona una frase al azar
    const indice = Math.floor(Math.random() * FRASES_AGUA.length);
    fraseActual = FRASES_AGUA[indice];
    fraseAscribirEl.textContent = fraseActual;
    areaEscrituraEl.value = '';
    feedbackEl.textContent = 'Escribe la frase y presiona VERIFICAR o Enter.';
}

function iniciarTemporizador() {
    tiempoEl.textContent = `${tiempoRestante}s`;
    
    timerInterval = setInterval(() => {
        tiempoRestante--;
        tiempoEl.textContent = `${tiempoRestante}s`;

        if (tiempoRestante <= 0) {
            clearInterval(timerInterval);
            terminarJuego();
        }
    }, 1000);
}

// Función que da feedback de color mientras se escribe
function actualizarFeedbackVisual() {
    if (!juegoActivo) return;

    const textoEscrito = areaEscrituraEl.value;
    const fraseCompleta = fraseActual;
    let contenidoHTML = '';

    for (let i = 0; i < fraseCompleta.length; i++) {
        let spanClase = '';
        if (i < textoEscrito.length) {
            if (textoEscrito[i] === fraseCompleta[i]) {
                spanClase = 'correcto';
            } else {
                spanClase = 'incorrecto';
            }
        }
        contenidoHTML += `<span class="${spanClase}">${fraseCompleta[i]}</span>`;
    }
    fraseAscribirEl.innerHTML = contenidoHTML;
}

// Función vinculada al botón VERIFICAR
function verificarFraseCompleta() {
    if (!juegoActivo) return;
    
    const textoEscrito = areaEscrituraEl.value.trim();
    const fraseCompleta = fraseActual;

    if (textoEscrito === fraseCompleta) {
        puntuacion += 10;
        puntuacionEl.textContent = puntuacion;
        feedbackEl.className = 'feedback-ok';
        feedbackEl.textContent = '¡Perfecto! Frase completada. Siguiente...';
        
        // Deshabilita temporalmente y carga la siguiente frase
        areaEscrituraEl.disabled = true;
        verificarBtn.disabled = true;
        setTimeout(() => {
            seleccionarFrase();
            areaEscrituraEl.disabled = false;
            verificarBtn.disabled = false;
            areaEscrituraEl.focus();
        }, 500);
    } else {
        feedbackEl.className = 'feedback-error';
        feedbackEl.textContent = '❌ Frase incorrecta. ¡Intenta de nuevo o corrígela!';
    }
}


function iniciarJuego() {
    // Limpiar temporizador anterior si existe
    clearInterval(timerInterval);
    
    // Resetear variables y DOM
    puntuacion = 0;
    tiempoRestante = 15; // ¡15 segundos!
    puntuacionEl.textContent = 0;
    tiempoEl.textContent = `${tiempoRestante}s`;
    
    juegoActivo = true;
    
    iniciarJuegoBtn.textContent = 'Jugar de Nuevo';
    resultadoEl.style.display = 'none';
    areaEscrituraEl.disabled = false;
    verificarBtn.disabled = false;
    
    seleccionarFrase();
    areaEscrituraEl.focus();
    iniciarTemporizador();
}

function terminarJuego() {
    juegoActivo = false;
    areaEscrituraEl.disabled = true;
    verificarBtn.disabled = true;
    
    // Mostrar el resultado final
    resultadoEl.style.display = 'block';
    resultadoMensajeEl.textContent = `¡Tiempo agotado! Tu puntuación final es: ${puntuacion}.`;
}

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    iniciarJuegoBtn.onclick = iniciarJuego;
    verificarBtn.onclick = verificarFraseCompleta; // NUEVO: Vinculamos el botón

    // Vinculamos la tecla ENTER para que funcione como el botón VERIFICAR
    areaEscrituraEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && juegoActivo) {
            verificarFraseCompleta();
        }
    });

    // Vinculamos la actualización visual a la escritura
    areaEscrituraEl.addEventListener('input', actualizarFeedbackVisual);
    
    // Agregar estilos CSS para el feedback de color en el texto
    const style = document.createElement('style');
    style.textContent = `
        .correcto { color: #28a745; font-weight: bold; }
        .incorrecto { color: #dc3545; text-decoration: underline; }
    `;
    document.head.appendChild(style);
});