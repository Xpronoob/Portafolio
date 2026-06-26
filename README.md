# Portafolio

Portafolio personal de Kevin Marin. Sitio estático servido con **Express.js** y estilizado con **TailwindCSS**.

🔗 **Live:** https://portfolio-xpronoobs-projects.vercel.app/

## Características

- Bilingüe **ES / EN** con toggle (persistido en `localStorage`, sin framework).
- **Dark mode** sol/luna, persistido y sin flash (script bloqueante en `<head>`).
- Secciones: hero · qué hago · experiencia · proyectos · contacto.
- Responsive, tipografía Inter, meta tags SEO / Open Graph.
- Sin dependencias de runtime extra (solo Express).

## Stack

Express.js · TailwindCSS 3 · JavaScript (ES modules, sin framework) · deploy en Vercel.

## Requisitos

- Node.js 18+
- pnpm

## Cómo correr en local

Instalar dependencias (una vez):

```bash
pnpm install
```

Compilar CSS y arrancar el servidor:

```bash
pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify
pnpm start
```

Abrir http://localhost:3005

### Modo desarrollo (auto-rebuild)

Dos terminales:

```bash
# Terminal 1 — recompila el CSS al guardar
pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --watch

# Terminal 2 — reinicia el server al guardar
pnpm dev
```

## Scripts

| Script | Qué hace |
| ------ | -------- |
| `pnpm start` | Arranca el servidor Express (puerto 3005). |
| `pnpm dev` | Servidor con `--watch` (reinicio en caliente). |
| `pnpm check-i18n` | Valida que las claves de traducción ES y EN coincidan. |

## Estructura

```
public/
  index.html        # única página
  style.css         # CSS compilado de Tailwind (generado, no editar a mano)
  js/
    i18n.js         # diccionario ES/EN + motor de traducción
    main.js         # tema (dark mode) + wiring de toggles
  img/              # imágenes
src/
  tailwind.css      # entrada de Tailwind (@tailwind + @layer components)
scripts/
  check-i18n.mjs    # validador de paridad de claves i18n
index.js            # servidor Express
tailwind.config.js
```

## i18n

Todo texto visible lleva `data-i18n="clave"`. Las traducciones viven en `public/js/i18n.js` (`translations.es` / `translations.en`). Al agregar texto nuevo, añade la clave en **ambos** idiomas y corre `pnpm check-i18n`.
