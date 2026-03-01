/**
 * MÓDULO 4 - Clases y Objetos (POO en JS)
 * Idea clave:
 * - Una CLASE es como un "molde" (plano).
 * - Un OBJETO es una "instancia" (algo creado con ese molde).
 */

/* =========================
   1) CLASE ALUMNO
   ========================= */
class Alumno {
  /**
   * constructor: se ejecuta al hacer new Alumno(...)
   * Aquí definimos los atributos básicos del alumno.
   */
  constructor(nombre, edad, carrera, institucion) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.institucion = institucion; // "entre otros" (atributo extra)
  }

  /**
   * Método que muestra ordenadamente los atributos.
   * Retornamos un string para usarlo tanto en pantalla como en consola.
   */
  mostrarInfo() {
    return [
      "📚 ALUMNO",
      `Nombre: ${this.nombre}`,
      `Edad: ${this.edad}`,
      `Carrera: ${this.carrera}`,
      `Institución: ${this.institucion}`,
    ].join("\n");
  }
}

/* =========================
   2) CLASE BANDA MUSICAL
   ========================= */
class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes; // puede ser número o lista; aquí usaremos lista
    this.discos = discos; // Array
  }

  mostrarInfo() {
    // Si integrantes es un array, lo mostramos separado por coma
    const integrantesTexto = Array.isArray(this.integrantes)
      ? this.integrantes.join(", ")
      : String(this.integrantes);

    return [
      "🎸 BANDA MUSICAL",
      `Nombre: ${this.nombre}`,
      `Género: ${this.genero}`,
      `Integrantes: ${integrantesTexto}`,
      `Cantidad de discos: ${this.discos.length}`,
    ].join("\n");
  }

  listarDiscos() {
    // join une elementos del array con un separador
    return [
      "💿 DISCOS PUBLICADOS",
      this.discos.length > 0 ? this.discos.join("\n") : "No hay discos registrados.",
    ].join("\n");
  }
}

/* =========================
   3) CLASE PERRO
   ========================= */
class Perro {
  constructor(nombre, raza, edad, color) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
    this.color = color; // atributo extra
  }

  mostrarInfo() {
    return [
      "🐶 PERRO",
      `Nombre: ${this.nombre}`,
      `Raza: ${this.raza}`,
      `Edad: ${this.edad}`,
      `Color: ${this.color}`,
    ].join("\n");
  }

  ladrar() {
    return `🐾 ${this.nombre} dice: ¡Guau guau!`;
  }
}

/* =========================
   INSTANCIAS (OBJETOS)
   =========================
   Aquí creamos objetos concretos usando las clases.
*/
const alumno1 = new Alumno("Camila", 20, "Ingeniería en Informática", "Posiciona Bootcamp");

// Puedes cambiar por tu banda favorita
const bandaFav = new BandaMusical(
  "Linkin Park",
  "Rock / Nu Metal",
  ["Chester Bennington", "Mike Shinoda", "Brad Delson", "Joe Hahn", "Rob Bourdon"],
  ["Hybrid Theory (2000)", "Meteora (2003)", "Minutes to Midnight (2007)"]
);

// Perro famoso: "Lipigas" como ejemplo (puedes personalizar)
const perro1 = new Perro("Lipigas", "Quiltro", 5, "Café");

/* =========================
   UI: imprimir en pantalla
   ========================= */
const output = document.querySelector("#output");

/**
 * Imprime texto en el <pre> y también en consola.
 * Esto ayuda a que el estudiante vea el resultado de 2 formas:
 * - en la página
 * - en la consola (como en los comandos guía del enunciado)
 */
function imprimir(texto) {
  output.textContent = texto;
  console.log(texto);
}

/* =========================
   Eventos de botones
   ========================= */
document.querySelector("#btnAlumno").addEventListener("click", () => {
  imprimir(alumno1.mostrarInfo());
});

document.querySelector("#btnBandaInfo").addEventListener("click", () => {
  imprimir(bandaFav.mostrarInfo());
});

document.querySelector("#btnBandaDiscos").addEventListener("click", () => {
  imprimir(bandaFav.listarDiscos());
});

document.querySelector("#btnPerroInfo").addEventListener("click", () => {
  imprimir(perro1.mostrarInfo());
});

document.querySelector("#btnPerroLadrar").addEventListener("click", () => {
  imprimir(perro1.ladrar());
});

document.querySelector("#btnLimpiar").addEventListener("click", () => {
  output.textContent = "Presiona un botón para ver resultados...";
  console.clear();
});