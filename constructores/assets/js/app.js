/* =========================
   CLASE CRONÓMETRO
   ========================= */
class Cronometro {
  constructor() {
    // Momento en que se crea el objeto (parte en 00:00 desde aquí)
    this.inicio = Date.now();
  }

  reiniciar() {
    this.inicio = Date.now();
  }

  obtenerTiempoFormateado() {
    const diffMs = Date.now() - this.inicio;
    const totalSegundos = Math.floor(diffMs / 1000);

    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;

    const mm = String(minutos).padStart(2, "0");
    const ss = String(segundos).padStart(2, "0");

    return `${mm}:${ss}`;
  }
}

/* =========================
   CLASE SUMATORIA
   ========================= */
class Sumatoria {
  constructor(base, onOutput) {
    this.base = base;
    this.total = base;      // Total inicial = base
    this.siguiente = 1;     // Próximo incremento: +1, +2, +3, ...
    this.contador = 0;      // Para #1, #2, #3...
    this.onOutput = onOutput;

    // ✅ Según el recurso visual: 1 línea desde el constructor
    this.onOutput(`Constructor -> Base: ${this.base}, Total inicial: ${this.total}`);
  }

  sumar() {
    this.contador += 1;

    // Sumamos el siguiente incremento
    const inc = this.siguiente;
    this.total += inc;

    // ✅ Según el recurso visual: 1 línea por click
    this.onOutput(`Sumar #${this.contador} (+${inc}) -> Total: ${this.total}`);

    // Preparamos el próximo incremento (+2, luego +3, etc.)
    this.siguiente += 1;
  }
}

/* =========================
   UI helpers
   ========================= */
const clockEl = document.querySelector("#clock");
const btnMostrarTiempo = document.querySelector("#btnMostrarTiempo");
const btnReiniciarTiempo = document.querySelector("#btnReiniciarTiempo");

const baseInput = document.querySelector("#baseInput");
const btnSumar = document.querySelector("#btnSumar");
const historial = document.querySelector("#historial");

function agregarLinea(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  historial.appendChild(li);
}

/* =========================
   Instancias
   ========================= */
const cronometro = new Cronometro();
clockEl.textContent = "00:00";

// Base aleatoria 1..10 (como indica el recurso visual)
const baseAleatoria = Math.floor(Math.random() * 10) + 1;
baseInput.value = baseAleatoria;

const sumatoria = new Sumatoria(baseAleatoria, agregarLinea);

/* =========================
   Eventos
   ========================= */
btnMostrarTiempo.addEventListener("click", () => {
  clockEl.textContent = cronometro.obtenerTiempoFormateado();
});

btnReiniciarTiempo.addEventListener("click", () => {
  cronometro.reiniciar();
  clockEl.textContent = "00:00";
});

btnSumar.addEventListener("click", () => {
  sumatoria.sumar();
});