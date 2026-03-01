# Portafolio M4 — Pokédex (Bootstrap 5 + JS + Fetch)

## Descripción
Pokédex simple que consume la **PokeAPI** para obtener los **primeros 9 Pokémon (IDs 1–9)** y renderiza una grilla **responsive 3×3** con **cards de Bootstrap**. Incluye **modal de detalle**, **skeleton de carga** y **alert de error**.

## Requisitos cumplidos
- ✅ Fetch/async–await a PokeAPI
- ✅ 9 Pokémon (ID 1–9)
- ✅ Card por Pokémon con:
  - nombre (capitalize),
  - imagen oficial (official artwork),
  - ID formateado (#001),
  - tipos como badges.
- ✅ Responsive grid con Bootstrap (`row` + `col-md-4`)
- ✅ Interacción: botón **Ver más** abre modal con detalle
- ✅ Estados UI: skeleton loading + alert error de red
- ✅ (Opcional) Búsqueda por nombre (filtra en memoria)

## Tecnologías
- HTML
- CSS + Bootstrap 5 (CDN)
- JavaScript ES6+ (Fetch API, async/await, DOM)

## Estructura
m4-pokedex/
- index.html
- assets/css/styles.css
- js/app.js

## Ejecutar
- Abrir `index.html` en el navegador
- Recomendado: usar Live Server (VSCode) para una experiencia más fluida

## Capturas
Agrega capturas:
- Grid 3×3 de cards
- Modal “Ver más”
- Skeleton de carga y alert de error

## Git/GitHub (recordatorio)
```bash
git init
git add .
git commit -m "feat: pokedex 9 cards (bootstrap + fetch + modal)"
git branch -M main
git remote add origin https://github.com/<usuario>/m4-pokedex.git
git push -u origin main
```