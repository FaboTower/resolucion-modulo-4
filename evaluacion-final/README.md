# Evaluación Final Módulo 4 — Clase UsersService (XHR + POO)

## Descripción
Aplicación web (HTML/CSS/JS) que consume el endpoint:
https://jsonplaceholder.typicode.com/users

Se implementa una clase `UsersService` cuyo **constructor obtiene los datos usando XMLHttpRequest**
y los almacena internamente para uso posterior (requisito del enunciado).

## Requisitos cumplidos
- ✅ Constructor hace la petición por **XMLHttpRequest** y guarda `this.users`
- ✅ Métodos:
  1) Listar nombres de todos los usuarios
  2) Pedir nombre por prompt y mostrar info básica (username + email)
  3) Pedir nombre por prompt y mostrar dirección completa (todos los campos)
  4) Pedir nombre por prompt y mostrar info avanzada (teléfono, web y compañía completa)
  5) Listar compañías + catchPhrase
  6) Listar nombres ordenados A–Z
- ✅ Un botón HTML por cada método

## Tecnologías
- HTML + CSS
- JavaScript ES6+
- XMLHttpRequest (XHR)

## Cómo ejecutar
1. Abrir `index.html` en el navegador.
2. Abrir consola (F12 → Console) para ver `console.table()` y salidas requeridas.
3. Usar los botones para ejecutar cada método.

## Nota técnica importante (para entender el constructor)
El constructor no puede ser `async`, por eso se usa `this.ready`:
- `this.ready` es una Promesa que se resuelve cuando termina el XHR.
- Cada método hace `await this.ready` antes de usar `this.users`.