# API REST #2 - Clase GhibliAPI (Studio Ghibli Films)

Actividad para practicar:
- consumo de API REST con fetch + async/await
- encapsulación en clases (POO)
- métodos que transforman datos (map/filter)
- cache en memoria para evitar llamadas repetidas

## Endpoint
- Principal (según enunciado): https://ghibliapi.herokuapp.com/films
- Alternativo espejo: https://ghibliapi.vercel.app/films

## ✅ Funcionalidades solicitadas
La clase `GhibliAPI` expone métodos para:
1) Listar títulos y director (por consola con console.table)
2) Listar título y año (release_date)
3) Pedir un año por prompt y mostrar películas de ese año
4) Listar título y descripción
5) Listar IDs

## Optimización (Cache)
- `getFilms()` guarda la respuesta en `this.cache`.
- Las siguientes llamadas usan cache y no vuelven a hacer fetch.

## ▶️ Cómo ejecutar
1. Abrir `index.html` en el navegador
2. Abrir consola (F12 → Console)
3. Presionar botones y observar:
   - salida en pantalla (<pre>)
   - tablas en consola (console.table)

## 🧠 Tip docente
- `async` + `await` te deja escribir código asíncrono como si fuera “sincrónico”.
- `filter` = elegir elementos que cumplen una condición (ej. por año).
- `map` = transformar elementos (ej. dejar solo title y director).