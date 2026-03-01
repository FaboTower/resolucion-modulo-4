# Módulo 4 - Constructores (Cronómetro y Sumatoria)

Proyecto web (HTML + CSS + JS) para practicar:
- constructores en clases (`constructor()`)
- creación de objetos (`new`)
- métodos para resolver problemas (tiempo y sumatorias)

## ✅ Requisitos del ejercicio

### Cronómetro
- Clase que modele un cronómetro.
- Método para mostrar minutos y segundos transcurridos desde la creación del objeto.
- Página con 2 botones:
  - Mostrar tiempo transcurrido
  - Reiniciar a cero

### Sumatoria
- Clase `Sumatoria` cuyo constructor recibe un número base.
- Método `sumar()` que calcule y muestre la sumatoria de base, avanzando progresivamente.
- Página con un botón para ejecutar `sumar()`.
- El objeto se crea con un número aleatorio entre 1 y 10.
- La primera salida la genera el constructor; las siguientes salen “en pares” por `sumar()`.

## ▶️ Cómo ejecutar
1. Abre `index.html` en tu navegador (doble click).
2. Usa los botones de Cronómetro y Sumatoria.
3. Observa el display y el historial.

## 🧠 Explicación simple (analogía)
- `constructor()` es como el “momento en que nace” el objeto:
  - Cronómetro: guarda la hora de inicio.
  - Sumatoria: guarda la base y el total inicial y escribe la primera salida.
- Los métodos son acciones:
  - Cronómetro: “dime cuánto ha pasado” / “reiníciate”.
  - Sumatoria: “suma el siguiente número” y aumenta el progreso (+1, +2, +3…).

## 📁 Archivos
- `index.html`: estructura y botones
- `styles.css`: estilos
- `app.js`: clases, instancias y eventos