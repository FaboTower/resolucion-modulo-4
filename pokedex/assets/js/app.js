/**
 * Portafolio M4 — Pokédex
 *
 * Requisitos:
 * - Obtener los primeros 9 Pokémon (IDs 1..9) desde PokeAPI
 * - Renderizar una card Bootstrap por Pokémon con:
 *   nombre, imagen oficial, ID, tipos (badges)
 * - Responsive grid (row + col-md-4 => 3 columnas en md+)
 * - Interactividad: botón "Ver más" abre modal con detalle
 * - Estados UI: skeleton de carga y alert error de red (mockup)
 * - (Opcional) búsqueda por nombre (filtrando en memoria)
 */

// Endpoints
const BASE_POKEMON = "https://pokeapi.co/api/v2/pokemon/";
const BASE_SPECIES = "https://pokeapi.co/api/v2/pokemon-species/";

// IDs 1..9
const ids = Array.from({ length: 9 }, (_, i) => i + 1);

// DOM
const grid = document.querySelector("#grid");
const loader = document.querySelector("#loader");
const alertEl = document.querySelector("#alert");
const skeletonGrid = document.querySelector("#skeletonGrid");
const searchInput = document.querySelector("#searchInput");

// Modal DOM
const modalEl = document.querySelector("#pokeModal");
const modal = new bootstrap.Modal(modalEl);
const modalName = document.querySelector("#modalName");
const modalId = document.querySelector("#modalId");
const modalImg = document.querySelector("#modalImg");
const modalTypes = document.querySelector("#modalTypes");
const modalHeight = document.querySelector("#modalHeight");
const modalWeight = document.querySelector("#modalWeight");
const modalDesc = document.querySelector("#modalDesc");

// Cache (optimización de UI y búsqueda)
let pokedexCache = []; // lista completa de 9 Pokémon (ya transformados)

/* ---------------------------
   Utilidades UI (estados)
---------------------------- */
function mostrarCargando(on) {
  loader.hidden = !on;
  if (on) {
    renderSkeletons();
  } else {
    skeletonGrid.innerHTML = "";
  }
}

function mostrarError(msg) {
  alertEl.textContent = msg;
  alertEl.hidden = false;
}

function ocultarError() {
  alertEl.hidden = true;
}

function renderSkeletons() {
  skeletonGrid.innerHTML = "";
  // 9 skeleton cards para simular el grid 3x3
  for (let i = 0; i < 9; i++) {
    skeletonGrid.insertAdjacentHTML("beforeend", `
      <div class="col-md-4 mb-4">
        <div class="skeleton-card">
          <div class="skeleton-img shimmer"></div>
          <div class="skeleton-line lg shimmer"></div>
          <div class="skeleton-line md shimmer"></div>
          <div class="skeleton-line sm shimmer"></div>
          <div class="p-3 pt-0">
            <div class="skeleton-line md shimmer" style="margin:0;"></div>
          </div>
        </div>
      </div>
    `);
  }
}

/* ---------------------------
   Fetch
---------------------------- */
async function obtenerPokemon(id) {
  const res = await fetch(`${BASE_POKEMON}${id}`);
  if (!res.ok) throw new Error("Error de red al obtener Pokémon");
  return res.json();
}

/**
 * Para el modal se pide “descripción breve”.
 * La PokeAPI lo da en pokemon-species -> flavor_text_entries
 * (Tomamos español si existe, si no inglés como fallback)
 */
async function obtenerDescripcion(id) {
  const res = await fetch(`${BASE_SPECIES}${id}`);
  if (!res.ok) throw new Error("Error de red al obtener descripción");
  const data = await res.json();

  const entries = data.flavor_text_entries || [];
  const es = entries.find(e => e.language?.name === "es");
  const en = entries.find(e => e.language?.name === "en");
  const elegido = es || en;

  if (!elegido) return "Sin descripción disponible.";
  // Limpia saltos raros
  return elegido.flavor_text.replace(/\s+/g, " ").trim();
}

/* ---------------------------
   Transformación de datos
---------------------------- */
function normalizarPokemon(p) {
  const nombre = p.name;
  const id = p.id;
  const idFmt = `#${String(id).padStart(3, "0")}`;

  // imagen oficial (fallback al sprite)
  const img =
    p.sprites?.other?.["official-artwork"]?.front_default ||
    p.sprites?.front_default ||
    "";

  const tipos = p.types.map(t => t.type.name); // ["grass","poison"]

  // altura/peso vienen en decímetros/hectogramos (común convertir)
  const alturaM = (p.height / 10).toFixed(1) + " m";
  const pesoKg = (p.weight / 10).toFixed(1) + " kg";

  return { id, idFmt, nombre, img, tipos, alturaM, pesoKg };
}

/* ---------------------------
   Render Cards
---------------------------- */
function renderCards(lista) {
  grid.innerHTML = "";

  for (const p of lista) {
    grid.insertAdjacentHTML("beforeend", `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm rounded-4">
          <img src="${p.img}" class="card-img-top p-4" alt="${p.nombre}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <h5 class="card-title text-capitalize mb-0">${p.nombre}</h5>
              <span class="text-muted">${p.idFmt}</span>
            </div>

            <div class="mb-3">
              ${p.tipos.map(t => `
                <span class="badge bg-light text-secondary me-2 text-uppercase">${t}</span>
              `).join("")}
            </div>

            <button class="btn btn-primary btn-sm px-3" data-id="${p.id}">
              Ver más
            </button>
          </div>
        </div>
      </div>
    `);
  }

  // Delegación simple: escuchamos clicks del grid y abrimos modal
  grid.querySelectorAll("button[data-id]").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      const id = Number(e.currentTarget.dataset.id);
      await abrirModalDetalle(id);
    });
  });
}

/* ---------------------------
   Modal Detalle
---------------------------- */
async function abrirModalDetalle(id) {
  // Obtenemos del cache el “core” del pokemon
  const base = pokedexCache.find(p => p.id === id);
  if (!base) return;

  // Pintamos lo inmediato
  modalName.textContent = base.nombre;
  modalId.textContent = base.idFmt;
  modalImg.src = base.img;
  modalImg.alt = `Imagen de ${base.nombre}`;
  modalTypes.innerHTML = base.tipos.map(t =>
    `<span class="badge bg-light text-secondary me-2 text-uppercase">${t}</span>`
  ).join("");
  modalHeight.textContent = base.alturaM;
  modalWeight.textContent = base.pesoKg;

  // Cargamos descripción (async) con texto temporal
  modalDesc.textContent = "Cargando descripción...";

  try {
    const desc = await obtenerDescripcion(id);
    modalDesc.textContent = desc;
  } catch (err) {
    modalDesc.textContent = "No se pudo cargar la descripción.";
    console.error(err);
  }

  modal.show();
}

/* ---------------------------
   Cargar Pokédex (Promise.all)
---------------------------- */
async function cargarPokedex() {
  try {
    ocultarError();
    mostrarCargando(true);

    // Fetch paralelo de 9 IDs
    const data = await Promise.all(ids.map(obtenerPokemon));

    // Normalizamos y guardamos en cache
    pokedexCache = data.map(normalizarPokemon);

    renderCards(pokedexCache);
  } catch (e) {
    console.error(e);
    mostrarError("Error de red: no fue posible obtener datos de la PokeAPI. Intenta nuevamente.");
  } finally {
    mostrarCargando(false);
  }
}

/* ---------------------------
   Búsqueda (opcional)
   Filtra en memoria sin volver a llamar a la API
---------------------------- */
searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  const filtrados = pokedexCache.filter(p => p.nombre.toLowerCase().includes(q));
  renderCards(filtrados);
});

/* Init */
document.addEventListener("DOMContentLoaded", cargarPokedex);