# Portafolio — Eduardo Fleitas

Sitio de una página, HTML + CSS + un poco de JS. Sin build, sin dependencias:
se abre `index.html` y anda.

## Estructura

```
index.html    rail de índice, casos de estudio, placas, stack, proceso y contacto
styles.css    sistema de diseño (tokens en :root)
app.js        aparición al hacer scroll y año del pie
assets/       capturas reales del trabajo, en webp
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

- Un caso de estudio: bloque `<article class="case">`. Con `case--flip` la imagen pasa a la
  derecha; con `case__media--contain` la captura se muestra entera en vez de recortada.
- Un proyecto chico: bloque `<article class="plate">` dentro de `.plates` (van de a tres).
- El índice del rail y los números de sección (01–05) están escritos a mano: si agregás o
  sacás una sección, actualizá los dos.
- Colores y tipografía: tokens al principio de `styles.css`. El acento es `--accent`.
- Las capturas van en webp de 1440 px de ancho; `object-position: top left` muestra la
  parte de arriba de cada screenshot.
