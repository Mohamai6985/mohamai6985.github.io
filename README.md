# Portafolio — Eduardo Fleitas

Sitio de una página, HTML + CSS + un poco de JS. Sin build, sin dependencias:
se abre `index.html` y anda.

## Estructura

```
index.html    contenido y secciones
styles.css    sistema de diseño (tokens en :root)
app.js        filtros de proyectos, aparición al hacer scroll, año del pie
assets/       capturas reales del trabajo (Alto Repuestos, Astra Music) y avatar
```

## Publicarlo

Como sitio de usuario de GitHub (`https://eduardofleitass.github.io`) hace falta un
repositorio llamado exactamente `eduardofleitass.github.io` con estos archivos en la raíz
y Pages apuntando a la rama `main` (raíz, no `/docs`).

```bash
git init -b main
git add -A
git commit -m "Portafolio inicial"
git remote add origin https://github.com/eduardofleitass/eduardofleitass.github.io.git
git push -u origin main
```

Después, en el repo: Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.

## Cambiar contenido

- Un proyecto de la grilla: bloque `<article class="card" data-cat="...">` en `index.html`.
  `data-cat` acepta `web`, `tienda`, `api`, `desktop`, `juego` (uno o varios, separados por espacio).
  Si agregás una categoría nueva, sumá su chip en el bloque `.filters`.
- Un destacado: bloque `<article class="feature">`; con `feature--flip` la imagen pasa a la derecha.
- Colores y tipografía: tokens al principio de `styles.css`.
