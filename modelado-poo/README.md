# Módulo 4 - Modelado de Clases en JavaScript (POO)

Proyecto web (HTML + CSS + JS) para practicar:
- Modelado orientado a objetos
- Herencia (extends) y constructores (super)
- Jerarquías padre/hijas
- Métodos para mostrar información
- Clase Sumatoria con base aleatoria y salidas según enunciado

## 📌 Escenarios

### 1) Taxis Urbanos
Se modelan:
- Taxi Tradicional (techo amarillo, licencia A1)
- Taxi Particular (licencia B) dividido en:
  - Taxi Express (autos típicos)
  - Taxi Premium (autos de mayor categoría)
- Taxi Cargo (transporta carga en vez de personas)

Se crea una jerarquía con clases padre/hijas usando herencia.

### 2) Catálogo Sony Chile
Se modela un catálogo con categorías (Televisores, Cámaras, Audio, Consolas, Accesorios).
Hay una clase base Producto + subclases por categoría y un “Catálogo” que permite listar y filtrar.

> Nota: Los productos y precios son ejemplos; el objetivo es practicar el modelado POO.

### 3) Sumatoria
- El constructor recibe un número base (aleatorio 1..10).
- La primera línea de salida la genera el constructor.
- Cada ejecución de sumar() genera líneas de salida en parejas (2 líneas por click).

## ▶️ Cómo ejecutar
1. Abrir `index.html` en el navegador
2. Presionar los botones:
   - Demo Taxis (revisar consola)
   - Demo Sony (revisar consola)
   - Sumatoria (ver salida en pantalla)

## 🧠 Tips para aprender
- Clase = “molde”
- Objeto = “algo construido con ese molde”
- Herencia = “especialización” (hija hereda lo común y agrega lo propio)
- super() = “llamar al constructor del padre”