# Módulo 4 - Ejercicio Práctico: Clases y Objetos (JavaScript)

Proyecto web simple (HTML + CSS + JS) para practicar Programación Orientada a Objetos (POO) en JavaScript.

## 🎯 Objetivo

- Definir clases usando `class`.
- Crear objetos usando `new`.
- Usar atributos (`this.algo`) y métodos (funciones dentro de la clase).
- Mostrar información ordenada en pantalla y en consola.

## 🧠 Conceptos clave (en simple)

- **Clase** = molde/plano (como el diseño de un auto)
- **Objeto** = instancia real (un auto específico construido con ese plano)
- **Atributos** = características (color, nombre, edad)
- **Métodos** = acciones/comportamientos (mostrar info, ladrar, listar discos)

## ✅ Qué incluye este proyecto

- Clase `Alumno`: atributos + método `mostrarInfo()`
- Clase `BandaMusical`: atributos + métodos `mostrarInfo()` y `listarDiscos()`
- Clase `Perro`: atributos + métodos `mostrarInfo()` y `ladrar()`
- Interfaz simple con botones para ejecutar cada acción
- Resultados visibles en:
  - Pantalla (`<pre id="output">`)
  - Consola del navegador (F12)

## ▶️ Cómo ejecutar

1. Descarga o clona el proyecto
2. Abre `index.html` en tu navegador (doble click)
3. Presiona los botones y observa la salida

> Tip: abre la consola con F12 → Console para ver los logs.

## 🧪 Actividades sugeridas para practicar

1. Cambia los datos del alumno (nombre, carrera, institución).
2. Agrega un nuevo atributo a `Perro` (ej: `vacunado`) y muéstralo en `mostrarInfo()`.
3. Crea un segundo objeto por clase:
   - `const alumno2 = new Alumno(...)`
   - `const banda2 = new BandaMusical(...)`
   - `const perro2 = new Perro(...)`
4. Modifica `listarDiscos()` para que enumere discos con números:
   - `1) Disco...`
   - `2) Disco...`

## 📁 Estructura

- `index.html`: estructura y botones
- `styles.css`: estilos
- `app.js`: clases, instancias y lógica