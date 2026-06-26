# Rediseño Portafolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rediseñar el portafolio estático (Express + HTML + Tailwind) para que sea limpio, bilingüe ES/EN y cuente una historia full-stack end-to-end, sin reconstruir el stack.

**Architecture:** Una sola página `public/index.html` reescrita por secciones. Lógica de tema (dark mode) e idioma (i18n) en módulos ES bajo `public/js/`. Las traducciones viven en un módulo importable por el navegador y por un script de validación Node. Tailwind compila de `src/tailwind.css` a `public/style.css`.

**Tech Stack:** HTML5, Tailwind CSS 3, JavaScript (ES modules, sin framework), Express (sin cambios), Vercel (deploy sin cambios). Package manager: **pnpm**.

## Global Constraints

- Package manager: **pnpm** siempre (`pnpm install`, `pnpm exec`, `pnpm dlx`). Nunca `npm`/`npx`/`yarn`.
- No agregar dependencias de runtime nuevas. No React/Vite/Next. No Framer Motion ni librerías de animación (CSS puro).
- `darkMode: 'class'` (ya configurado). Tema e idioma persisten en `localStorage` (claves: `darkMode`, `lang`).
- Bilingüe ES/EN: todo texto visible usa `data-i18n="clave"`; ES es el idioma por defecto.
- Ocultos hasta tener datos: email público, LinkedIn, botón "Descargar CV". Se dejan en el HTML con `hidden` + comentario, listos para activar.
- Capturas de proyectos: usar placeholder hasta tener reales (imágenes existentes `ssPortfolio.PNG`, `ssProyecto2.png` se reutilizan donde aplica; el resto placeholder).
- Idioma del contenido y comentarios: español. Mensajes de commit: formato Conventional Commits.
- No tocar `unknown.md` (README de perfil) ni `index.js` (servidor).
- No hay framework de tests. Verificación = build de Tailwind sin errores + servir y comprobar manualmente + `node scripts/check-i18n.mjs` para paridad de claves i18n.

## File Structure

- `tailwind.config.js` (modificar) — fix glob `content`, fuente Inter, paleta de acento.
- `src/tailwind.css` (modificar) — `@layer components` con clases reutilizables (`btn-primary`, `btn-outline`, `btn-icon`, `pill`, `card`).
- `public/index.html` (reescribir) — estructura nueva por secciones, con `data-i18n`.
- `public/js/i18n.js` (crear) — módulo ES: `export const translations = { es, en }` + `export function applyLang(lang)`.
- `public/js/main.js` (crear) — módulo ES: tema (sol/luna) + wiring de toggles, importa de `i18n.js`.
- `scripts/check-i18n.mjs` (crear) — valida paridad de claves ES vs EN (única prueba automatizada).
- `public/style.css` (generado) — NO editar a mano; se regenera con el build.

**Build de Tailwind (one-off):**
```
pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify
```
**Servir local:** `pnpm start` → http://localhost:3005

---

### Task 1: Fundación — config Tailwind, clases componibles, head/SEO, build

**Files:**
- Modify: `tailwind.config.js`
- Modify: `src/tailwind.css`
- Modify: `public/index.html` (solo `<head>` y atributo `lang`/clase del `<html>`)
- Generated: `public/style.css`

**Interfaces:**
- Produces: clases CSS `btn-primary`, `btn-outline`, `btn-icon`, `pill`, `card` (usadas por tasks 3-7); fuente `Inter` y color `accent` disponibles en Tailwind.

- [ ] **Step 1: Instalar dependencias**

Run: `pnpm install`
Expected: instala `tailwindcss` y `standard` (devDeps existentes), sin errores.

- [ ] **Step 2: Corregir y extender `tailwind.config.js`**

Reemplazar el contenido completo por:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./public/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        accent: {
          DEFAULT: '#6366F1',
          hover: '#4F46E5'
        }
      },
      screens: {
        xs: '350px'
      }
    }
  },
  plugins: [],
  darkMode: 'class'
}
```

(Cambios: glob `{html,js}` sin espacio; fuente Inter; color `accent`; se eliminan `primary/secondary` negros sin uso.)

- [ ] **Step 3: Agregar clases componibles en `src/tailwind.css`**

Reemplazar el contenido completo por:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .btn-primary {
    @apply inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent/50;
  }
  .btn-outline {
    @apply inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-accent hover:text-accent dark:border-slate-700 dark:text-slate-200 dark:hover:border-accent dark:hover:text-accent;
  }
  .btn-icon {
    @apply inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition-colors hover:border-accent hover:text-accent dark:border-slate-700 dark:text-slate-300;
  }
  .pill {
    @apply inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300;
  }
  .card {
    @apply rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900;
  }
}
```

- [ ] **Step 4: Reescribir el `<head>` de `public/index.html` con SEO/OG y fuente Inter**

Reemplazar desde `<html lang="es">` hasta el cierre de `</head>` por:

```html
<!doctype html>
<html lang="es" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Kevin Marin — Ingeniero de Software Full Stack</title>
    <meta
      name="description"
      content="Ingeniero de Software Full Stack. Diseño y construyo aplicaciones de extremo a extremo: de la base de datos al deploy."
    />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Kevin Marin — Ingeniero de Software Full Stack" />
    <meta
      property="og:description"
      content="Aplicaciones full stack de extremo a extremo: base de datos, backend, frontend e infraestructura."
    />
    <meta property="og:image" content="./img/logo.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="./favicon.ico" type="image/x-icon" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
    />
    <link rel="stylesheet" href="./style.css" />
  </head>
```

(Nota: el `<body>` se reescribe en tasks posteriores; por ahora puede quedar el actual.)

- [ ] **Step 5: Compilar Tailwind**

Run: `pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify`
Expected: termina sin errores; `public/style.css` se regenera (contiene las clases `.btn-primary`, `.pill`, etc.).

- [ ] **Step 6: Verificar que sirve**

Run: `pnpm start` (en background o terminal aparte), luego abrir http://localhost:3005
Expected: la página carga, fuente Inter aplicada en el head, sin errores 404 de `style.css` en consola del navegador. Detener el server tras verificar.

- [ ] **Step 7: Commit**

```bash
git add tailwind.config.js src/tailwind.css public/index.html public/style.css
git commit -m "feat: fundación de rediseño (config tailwind, clases base, SEO head)"
```

---

### Task 2: Motor i18n + validación de paridad de claves

**Files:**
- Create: `public/js/i18n.js`
- Create: `scripts/check-i18n.mjs`

**Interfaces:**
- Produces:
  - `export const translations = { es: {...}, en: {...} }` — diccionario; cada sección agrega sus claves en tasks 3-7.
  - `export function applyLang(lang)` — recorre `[data-i18n]`, escribe `el.textContent = translations[lang][key]`; persiste `lang` en `localStorage`; setea `document.documentElement.lang`.
  - `export function initLang()` — lee `localStorage.lang` (default `'es'`) y llama `applyLang`.
- Consumes: nada (primer módulo JS).

- [ ] **Step 1: Escribir el test de paridad (falla primero)**

Create `scripts/check-i18n.mjs`:

```js
import { translations } from '../public/js/i18n.js'

const esKeys = Object.keys(translations.es).sort()
const enKeys = Object.keys(translations.en).sort()

const missingInEn = esKeys.filter((k) => !enKeys.includes(k))
const missingInEs = enKeys.filter((k) => !esKeys.includes(k))

if (missingInEn.length || missingInEs.length) {
  console.error('Desbalance de claves i18n:')
  if (missingInEn.length) console.error('  Faltan en EN:', missingInEn)
  if (missingInEs.length) console.error('  Faltan en ES:', missingInEs)
  process.exit(1)
}

console.log(`OK: ${esKeys.length} claves en ES y EN coinciden.`)
```

- [ ] **Step 2: Ejecutar el test para verque falla**

Run: `node scripts/check-i18n.mjs`
Expected: FALLA con `Cannot find module '../public/js/i18n.js'` (aún no existe).

- [ ] **Step 3: Crear `public/js/i18n.js` con motor y claves del hero**

```js
export const translations = {
  es: {
    'hero.role': 'Ingeniero de Software Full Stack',
    'hero.tagline': 'Diseño y construyo aplicaciones de extremo a extremo: de la base de datos al deploy.',
    'hero.cta': 'Contacto'
  },
  en: {
    'hero.role': 'Full Stack Software Engineer',
    'hero.tagline': 'I design and build applications end to end: from the database to deployment.',
    'hero.cta': 'Contact'
  }
}

export function applyLang(lang) {
  const dict = translations[lang] || translations.es
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (dict[key] !== undefined) el.textContent = dict[key]
  })
  document.documentElement.lang = lang
  localStorage.setItem('lang', lang)
}

export function initLang() {
  const lang = localStorage.getItem('lang') || 'es'
  applyLang(lang)
  return lang
}
```

- [ ] **Step 4: Ejecutar el test para verificar que pasa**

Run: `node scripts/check-i18n.mjs`
Expected: `OK: 3 claves en ES y EN coinciden.`

- [ ] **Step 5: Commit**

```bash
git add public/js/i18n.js scripts/check-i18n.mjs
git commit -m "feat: motor i18n con validacion de paridad de claves"
```

---

### Task 3: Tema (sol/luna) + wiring de toggles + estructura base del `<body>`

**Files:**
- Create: `public/js/main.js`
- Modify: `public/index.html` (`<body>`: shell + barra de controles + sección hero)
- Modify: `public/js/i18n.js` (sin cambios de claves aquí; ya provee hero)
- Generated: `public/style.css` (rebuild)

**Interfaces:**
- Consumes: `applyLang`, `initLang`, `translations` de `i18n.js`.
- Produces: barra superior con `#themeToggle` (icono sol/luna) y `#langToggle` (texto ES/EN); sección `#hero`.

- [ ] **Step 1: Crear `public/js/main.js`**

```js
import { applyLang, initLang } from './i18n.js'

const html = document.documentElement

// --- Tema ---
function setThemeIcon() {
  const isDark = html.classList.contains('dark')
  const icon = document.querySelector('#themeToggle i')
  if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'
}

if (localStorage.getItem('darkMode') === 'true') html.classList.add('dark')

document.querySelector('#themeToggle')?.addEventListener('click', () => {
  html.classList.toggle('dark')
  localStorage.setItem('darkMode', html.classList.contains('dark'))
  setThemeIcon()
})

// --- Idioma ---
let currentLang = initLang()

function setLangLabel() {
  const label = document.querySelector('#langToggle')
  if (label) label.textContent = currentLang === 'es' ? 'EN' : 'ES'
}

document.querySelector('#langToggle')?.addEventListener('click', () => {
  currentLang = currentLang === 'es' ? 'en' : 'es'
  applyLang(currentLang)
  setLangLabel()
})

setThemeIcon()
setLangLabel()
```

(El botón de idioma muestra el idioma al que cambiará: estando en ES muestra "EN".)

- [ ] **Step 2: Reescribir el inicio del `<body>` con shell, controles y hero**

Reemplazar desde `<body ...>` hasta el cierre de `</header>` (la sección actual de header/botones) por:

```html
  <body class="bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <!-- Barra de controles -->
    <div class="mx-auto flex max-w-3xl items-center justify-end gap-2 px-4 pt-5">
      <button id="langToggle" class="btn-icon w-9 text-xs font-semibold" aria-label="Cambiar idioma">EN</button>
      <button id="themeToggle" class="btn-icon" aria-label="Cambiar tema">
        <i class="fa-solid fa-moon"></i>
      </button>
    </div>

    <main class="mx-auto max-w-3xl px-4">
      <!-- HERO -->
      <section id="hero" class="flex flex-col items-center gap-5 py-12 text-center sm:flex-row sm:text-left">
        <img src="./img/logo.png" alt="Kevin Marin" class="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32" />
        <div>
          <h1 class="text-3xl font-bold sm:text-4xl">Kevin Marin</h1>
          <p data-i18n="hero.role" class="mt-1 text-lg font-medium text-accent">Ingeniero de Software Full Stack</p>
          <p data-i18n="hero.tagline" class="mt-3 max-w-xl text-slate-600 dark:text-slate-400">
            Diseño y construyo aplicaciones de extremo a extremo: de la base de datos al deploy.
          </p>
          <div class="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
            <a href="#contacto" data-i18n="hero.cta" class="btn-primary">Contacto</a>
            <!-- CV oculto hasta tener PDF: quitar 'hidden' y poner href al PDF para activar -->
            <a href="#" class="btn-outline" hidden>
              <i class="fas fa-download"></i> CV
            </a>
          </div>
        </div>
      </section>
```

(Importante: el `</main>` de cierre y las secciones siguientes se agregan en tasks 4-7. Dejar el resto del body antiguo temporalmente debajo; se irá reemplazando.)

- [ ] **Step 3: Reemplazar el `<script>` inline por los módulos**

Eliminar el `<script>` inline de dark mode al final del body y reemplazarlo (antes de `</body>`) por:

```html
    <script type="module" src="./js/main.js"></script>
  </body>
</html>
```

- [ ] **Step 4: Rebuild Tailwind**

Run: `pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify`
Expected: sin errores.

- [ ] **Step 5: Verificar comportamiento**

Run: `pnpm start`, abrir http://localhost:3005
Expected:
- Hero se ve centrado en móvil, a la izquierda en ≥640px.
- Botón luna alterna a sol y cambia fondo claro/oscuro; persiste al recargar.
- Botón "EN" cambia rol/tagline/CTA a inglés y la etiqueta pasa a "ES"; persiste al recargar.
- Consola sin errores de módulo.
Detener server.

- [ ] **Step 6: Commit**

```bash
git add public/js/main.js public/index.html public/style.css
git commit -m "feat: tema sol/luna, toggles e2e y seccion hero"
```

---

### Task 4: Sección "Qué hago" (tarjetas de capacidades)

**Files:**
- Modify: `public/index.html` (agregar sección tras el hero)
- Modify: `public/js/i18n.js` (agregar claves)
- Generated: `public/style.css` (rebuild)

**Interfaces:**
- Consumes: clases `.card`, `.pill`; motor i18n.
- Produces: sección `#capacidades`.

- [ ] **Step 1: Agregar claves i18n en `public/js/i18n.js`**

En `translations.es` agregar:

```js
    'cap.title': 'Qué hago',
    'cap.frontend': 'Frontend',
    'cap.backend': 'Backend',
    'cap.db': 'Base de Datos',
    'cap.infra': 'Infra / DevOps',
```

En `translations.en` agregar:

```js
    'cap.title': 'What I do',
    'cap.frontend': 'Frontend',
    'cap.backend': 'Backend',
    'cap.db': 'Database',
    'cap.infra': 'Infra / DevOps',
```

(Los nombres de tecnologías en las pills NO se traducen — son nombres propios — así que no llevan `data-i18n`.)

- [ ] **Step 2: Agregar la sección en `public/index.html`** (después de `</section>` del hero)

```html
      <!-- QUÉ HAGO -->
      <section id="capacidades" class="py-8">
        <h2 data-i18n="cap.title" class="mb-5 text-2xl font-semibold">Qué hago</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="card">
            <h3 data-i18n="cap.frontend" class="mb-3 font-semibold text-accent">Frontend</h3>
            <div class="flex flex-wrap gap-2">
              <span class="pill">React</span><span class="pill">TypeScript</span>
              <span class="pill">Next.js</span><span class="pill">Tailwind</span>
              <span class="pill">Framer Motion</span>
            </div>
          </div>
          <div class="card">
            <h3 data-i18n="cap.backend" class="mb-3 font-semibold text-accent">Backend</h3>
            <div class="flex flex-wrap gap-2">
              <span class="pill">Node.js</span><span class="pill">Express</span>
              <span class="pill">REST APIs</span><span class="pill">JWT / Auth</span>
              <span class="pill">Prisma</span>
            </div>
          </div>
          <div class="card">
            <h3 data-i18n="cap.db" class="mb-3 font-semibold text-accent">Base de Datos</h3>
            <div class="flex flex-wrap gap-2">
              <span class="pill">PostgreSQL</span><span class="pill">Prisma ORM</span>
              <span class="pill">Modelado relacional</span><span class="pill">SQL avanzado</span>
            </div>
          </div>
          <div class="card">
            <h3 data-i18n="cap.infra" class="mb-3 font-semibold text-accent">Infra / DevOps</h3>
            <div class="flex flex-wrap gap-2">
              <span class="pill">Docker</span><span class="pill">VPS Linux</span>
              <span class="pill">Cloudflare</span><span class="pill">Coolify</span>
              <span class="pill">CI/CD</span>
            </div>
          </div>
        </div>
      </section>
```

- [ ] **Step 3: Validar i18n + rebuild**

Run: `node scripts/check-i18n.mjs`
Expected: `OK: 8 claves en ES y EN coinciden.`
Run: `pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify`
Expected: sin errores.

- [ ] **Step 4: Verificar**

Run: `pnpm start`, abrir http://localhost:3005
Expected: 4 tarjetas (2 columnas en ≥640px, 1 en móvil); pills visibles; título cambia ES/EN; hover de tarjeta da sombra. Detener server.

- [ ] **Step 5: Commit**

```bash
git add public/index.html public/js/i18n.js public/style.css
git commit -m "feat: seccion 'que hago' con tarjetas de capacidades"
```

---

### Task 5: Sección Proyectos

**Files:**
- Modify: `public/index.html` (agregar sección)
- Modify: `public/js/i18n.js` (agregar claves)
- Generated: `public/style.css` (rebuild)

**Interfaces:**
- Consumes: `.card`, `.pill`, `.btn-outline`; motor i18n.
- Produces: sección `#proyectos`.

- [ ] **Step 1: Agregar claves i18n**

En `translations.es`:

```js
    'proj.title': 'Proyectos',
    'proj.ecommerce.desc': 'Tienda full stack: frontend React + TypeScript y API en TypeScript.',
    'proj.auth.desc': 'API REST de autenticación con JWT (Clean Architecture) y panel de administración en React.',
    'proj.salon.desc': 'Sitio para cliente real (salón de belleza), desplegado en VPS con Cloudflare.',
    'proj.portfolio.desc': 'Este sitio: portafolio en Node.js + TailwindCSS.',
    'proj.nda': 'Trabajo profesional en Fintech bajo NDA — no público.',
    'proj.code': 'Código',
    'proj.backend': 'Backend',
    'proj.frontend': 'Frontend',
    'proj.live': 'Ver web',
```

En `translations.en`:

```js
    'proj.title': 'Projects',
    'proj.ecommerce.desc': 'Full stack store: React + TypeScript frontend and a TypeScript API.',
    'proj.auth.desc': 'JWT authentication REST API (Clean Architecture) with a React admin panel.',
    'proj.salon.desc': 'Real client site (beauty salon), deployed on a VPS with Cloudflare.',
    'proj.portfolio.desc': 'This site: a portfolio built with Node.js + TailwindCSS.',
    'proj.nda': 'Professional Fintech work under NDA — not public.',
    'proj.code': 'Code',
    'proj.backend': 'Backend',
    'proj.frontend': 'Frontend',
    'proj.live': 'View site',
```

- [ ] **Step 2: Agregar la sección en `public/index.html`** (después de `#capacidades`)

```html
      <!-- PROYECTOS -->
      <section id="proyectos" class="py-8">
        <h2 data-i18n="proj.title" class="mb-5 text-2xl font-semibold">Proyectos</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <!-- Ecommerce -->
          <article class="card flex flex-col">
            <div class="mb-3 aspect-video overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
              <img src="./img/ssProyecto2.png" alt="Ecommerce" loading="lazy" class="h-full w-full object-cover" />
            </div>
            <h3 class="font-semibold">Ecommerce</h3>
            <p data-i18n="proj.ecommerce.desc" class="mt-1 text-sm text-slate-600 dark:text-slate-400">Tienda full stack: frontend React + TypeScript y API en TypeScript.</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="pill">React</span><span class="pill">TypeScript</span><span class="pill">REST API</span>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              <a href="https://github.com/Xpronoob/Ecommerce-React" class="btn-outline"><i class="fa-brands fa-github"></i> <span data-i18n="proj.frontend">Frontend</span></a>
              <a href="https://github.com/Xpronoob/Ecommerce-API" class="btn-outline"><i class="fa-brands fa-github"></i> <span data-i18n="proj.backend">Backend</span></a>
            </div>
          </article>

          <!-- Auth -->
          <article class="card flex flex-col">
            <div class="mb-3 aspect-video overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
              <img src="./img/ssProyecto2.png" alt="Sistema de Autenticación" loading="lazy" class="h-full w-full object-cover" />
            </div>
            <h3 class="font-semibold">Sistema de Autenticación, Usuarios y Roles</h3>
            <p data-i18n="proj.auth.desc" class="mt-1 text-sm text-slate-600 dark:text-slate-400">API REST de autenticación con JWT (Clean Architecture) y panel de administración en React.</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="pill">Node.js</span><span class="pill">TypeScript</span><span class="pill">JWT</span>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              <a href="https://github.com/Xpronoob/ts-authentication-api" class="btn-outline"><i class="fa-brands fa-github"></i> <span data-i18n="proj.backend">Backend</span></a>
              <a href="https://github.com/Xpronoob/react-authentication-router" class="btn-outline"><i class="fa-brands fa-github"></i> <span data-i18n="proj.frontend">Frontend</span></a>
            </div>
          </article>

          <!-- Salón -->
          <article class="card flex flex-col">
            <div class="mb-3 aspect-video overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800"></div>
            <h3 class="font-semibold">Utopía Beauty Salón</h3>
            <p data-i18n="proj.salon.desc" class="mt-1 text-sm text-slate-600 dark:text-slate-400">Sitio para cliente real (salón de belleza), desplegado en VPS con Cloudflare.</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="pill">JavaScript</span><span class="pill">VPS</span><span class="pill">Cloudflare</span>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              <a href="https://github.com/Xpronoob/SalonBellezaWeb" class="btn-outline"><i class="fa-brands fa-github"></i> <span data-i18n="proj.code">Código</span></a>
            </div>
          </article>

          <!-- Portafolio -->
          <article class="card flex flex-col">
            <div class="mb-3 aspect-video overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
              <img src="./img/ssPortfolio.PNG" alt="Portafolio" loading="lazy" class="h-full w-full object-cover" />
            </div>
            <h3 class="font-semibold">Portafolio Web</h3>
            <p data-i18n="proj.portfolio.desc" class="mt-1 text-sm text-slate-600 dark:text-slate-400">Este sitio: portafolio en Node.js + TailwindCSS.</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="pill">Node.js</span><span class="pill">Tailwind</span>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              <a href="https://github.com/Xpronoob/Portafolio" class="btn-outline"><i class="fa-brands fa-github"></i> <span data-i18n="proj.code">Código</span></a>
              <a href="https://portfolio-xpronoobs-projects.vercel.app/" class="btn-outline"><i class="fas fa-eye"></i> <span data-i18n="proj.live">Ver web</span></a>
            </div>
          </article>
        </div>
        <p data-i18n="proj.nda" class="mt-4 text-sm italic text-slate-500 dark:text-slate-400">Trabajo profesional en Fintech bajo NDA — no público.</p>
      </section>
```

(Placeholders: Ecommerce y Auth reutilizan `ssProyecto2.png`; Salón usa un div vacío como placeholder. Reemplazar con capturas reales cuando existan.)

- [ ] **Step 3: Validar i18n + rebuild**

Run: `node scripts/check-i18n.mjs`
Expected: `OK: 18 claves en ES y EN coinciden.`
Run: `pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify`
Expected: sin errores.

- [ ] **Step 4: Verificar**

Run: `pnpm start`, abrir http://localhost:3005
Expected: 4 tarjetas de proyecto en grid; descripciones y labels de botones cambian ES/EN; nota NDA en cursiva; links abren los repos correctos. Detener server.

- [ ] **Step 5: Commit**

```bash
git add public/index.html public/js/i18n.js public/style.css
git commit -m "feat: seccion proyectos con tarjetas y nota NDA"
```

---

### Task 6: Sección Experiencia

**Files:**
- Modify: `public/index.html` (reemplazar bloque de experiencia antiguo)
- Modify: `public/js/i18n.js` (agregar claves)
- Generated: `public/style.css` (rebuild)

**Interfaces:**
- Consumes: `.card`, `.btn-outline`; motor i18n.
- Produces: sección `#experiencia`.

- [ ] **Step 1: Agregar claves i18n**

En `translations.es`:

```js
    'exp.title': 'Experiencia',
    'exp.liceo.role': 'Desarrollador — Liceo de San Antonio de Desamparados',
    'exp.liceo.b1': 'Plataforma de anuncios y contenido con PHP/Laravel y Node.js.',
    'exp.liceo.b2': 'Autenticación, roles y panel administrativo para docentes.',
    'exp.liceo.b3': 'Base de datos MySQL desplegada en VPS Ubuntu con Apache.',
    'exp.liceo.live': 'Ir a la web',
    'exp.fintech': 'Además: experiencia construyendo plataformas administrativas y módulos Fintech (KYC, créditos, préstamos) en entornos profesionales.',
```

En `translations.en`:

```js
    'exp.title': 'Experience',
    'exp.liceo.role': 'Developer — Liceo de San Antonio de Desamparados',
    'exp.liceo.b1': 'Announcements and content platform with PHP/Laravel and Node.js.',
    'exp.liceo.b2': 'Authentication, roles and an admin panel for teachers.',
    'exp.liceo.b3': 'MySQL database deployed on an Ubuntu VPS with Apache.',
    'exp.liceo.live': 'Visit site',
    'exp.fintech': 'Also: experience building admin platforms and Fintech modules (KYC, credit, loans) in professional settings.',
```

- [ ] **Step 2: Reemplazar el bloque de experiencia antiguo en `public/index.html`**

Eliminar el bloque antiguo (`<h3 ...>Experiencia...</h3>` + `<div id="experience" ...>...</div>`, incluyendo el párrafo largo y los comentarios) y poner en su lugar, **antes** de la sección `#proyectos`:

```html
      <!-- EXPERIENCIA -->
      <section id="experiencia" class="py-8">
        <h2 data-i18n="exp.title" class="mb-5 text-2xl font-semibold">Experiencia</h2>
        <div class="card">
          <div class="flex items-baseline justify-between gap-2">
            <h3 data-i18n="exp.liceo.role" class="font-semibold">Desarrollador — Liceo de San Antonio de Desamparados</h3>
            <span class="text-sm text-slate-500">2023–2024</span>
          </div>
          <ul class="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-400">
            <li data-i18n="exp.liceo.b1">Plataforma de anuncios y contenido con PHP/Laravel y Node.js.</li>
            <li data-i18n="exp.liceo.b2">Autenticación, roles y panel administrativo para docentes.</li>
            <li data-i18n="exp.liceo.b3">Base de datos MySQL desplegada en VPS Ubuntu con Apache.</li>
          </ul>
          <a href="https://liceo-san-antonio.com" class="btn-outline mt-4"><i class="fas fa-eye"></i> <span data-i18n="exp.liceo.live">Ir a la web</span></a>
        </div>
        <p data-i18n="exp.fintech" class="mt-4 text-sm text-slate-600 dark:text-slate-400">
          Además: experiencia construyendo plataformas administrativas y módulos Fintech (KYC, créditos, préstamos) en entornos profesionales.
        </p>
      </section>
```

(Orden final de secciones: hero → capacidades → experiencia → proyectos → contacto.)

- [ ] **Step 3: Validar i18n + rebuild**

Run: `node scripts/check-i18n.mjs`
Expected: `OK: 25 claves en ES y EN coinciden.`
Run: `pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify`
Expected: sin errores.

- [ ] **Step 4: Verificar**

Run: `pnpm start`, abrir http://localhost:3005
Expected: experiencia como tarjeta con 3 bullets + año a la derecha; botón "Ir a la web"; texto cambia ES/EN. Detener server.

- [ ] **Step 5: Commit**

```bash
git add public/index.html public/js/i18n.js public/style.css
git commit -m "feat: seccion experiencia condensada (liceo + nota fintech)"
```

---

### Task 7: Contacto/footer + limpieza final + verificación responsive

**Files:**
- Modify: `public/index.html` (sección contacto + cerrar `<main>`; quitar cualquier markup viejo sobrante)
- Modify: `public/js/i18n.js` (claves de contacto)
- Generated: `public/style.css` (rebuild)

**Interfaces:**
- Consumes: `.btn-outline`; motor i18n.
- Produces: sección `#contacto` (target del CTA del hero) + footer.

- [ ] **Step 1: Agregar claves i18n**

En `translations.es`:

```js
    'contact.title': 'Contacto',
    'contact.subtitle': '¿Tienes un proyecto o reto técnico? Hablemos.',
    'footer.note': 'Construido de extremo a extremo · Desplegado en producción',
```

En `translations.en`:

```js
    'contact.title': 'Contact',
    'contact.subtitle': 'Got a project or a technical challenge? Let’s talk.',
    'footer.note': 'Built end to end · Deployed in production',
```

- [ ] **Step 2: Agregar contacto + cerrar main + footer en `public/index.html`**

Después de `#proyectos`, antes de cerrar `</main>`:

```html
      <!-- CONTACTO -->
      <section id="contacto" class="py-8 text-center">
        <h2 data-i18n="contact.title" class="mb-2 text-2xl font-semibold">Contacto</h2>
        <p data-i18n="contact.subtitle" class="mb-5 text-slate-600 dark:text-slate-400">¿Tienes un proyecto o reto técnico? Hablemos.</p>
        <div class="flex flex-wrap justify-center gap-2">
          <a href="https://github.com/xpronoob" class="btn-outline"><i class="fa-brands fa-github"></i> GitHub</a>
          <a href="https://wa.me/50683777700" class="btn-outline"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
          <a href="https://t.me/xpronoob" class="btn-outline"><i class="fa-brands fa-telegram"></i> Telegram</a>
          <!-- Ocultos hasta tener datos: quitar 'hidden' y poner href real para activar -->
          <a href="#" class="btn-outline" hidden><i class="fa-solid fa-envelope"></i> Email</a>
          <a href="#" class="btn-outline" hidden><i class="fa-brands fa-linkedin"></i> LinkedIn</a>
        </div>
      </section>
    </main>

    <footer class="mx-auto max-w-3xl px-4 py-8 text-center text-sm text-slate-500">
      <p data-i18n="footer.note">Construido de extremo a extremo · Desplegado en producción</p>
    </footer>
```

- [ ] **Step 3: Limpieza — verificar que no quedó markup antiguo**

Run: `node scripts/check-i18n.mjs`
Expected: `OK: 28 claves en ES y EN coinciden.`

Revisar `public/index.html` y confirmar que:
- No quedan bloques del diseño viejo (botón engranaje `#darkModeButton`, header viejo, `<div id="experience">`, `id="proyects"` duplicados, párrafo largo del liceo).
- Hay exactamente un `<main>` abierto y cerrado, un `<footer>`, y el `</body></html>` final con el `<script type="module" src="./js/main.js">`.

Run: `pnpm exec tailwindcss -i ./src/tailwind.css -o ./public/style.css --minify`
Expected: sin errores.

- [ ] **Step 4: Verificación final (funcional + responsive)**

Run: `pnpm start`, abrir http://localhost:3005
Expected:
- Orden: hero → qué hago → experiencia → proyectos → contacto → footer.
- CTA "Contacto" del hero hace scroll suave a `#contacto`.
- Toggle ES/EN traduce TODO el texto visible (ninguna sección queda en el otro idioma); persiste al recargar.
- Toggle tema sol/luna funciona en todas las secciones; persiste.
- Probar anchos: 350px (móvil), 768px (tablet), 1024px+ (desktop) con DevTools — sin desbordes horizontales; grids colapsan a 1 columna en móvil.
- Email/LinkedIn/CV NO visibles.
- Consola del navegador sin errores.
Detener server.

- [ ] **Step 5: Commit**

```bash
git add public/index.html public/js/i18n.js public/style.css
git commit -m "feat: seccion contacto, footer y limpieza final del rediseño"
```

---

## Self-Review

**1. Spec coverage:**
- Hero (rol, tagline, CTA, toggles tema+idioma) → Task 3. ✔
- Qué hago (4 tarjetas) → Task 4. ✔
- Proyectos (Ecommerce, Auth, Salón, Portafolio + nota NDA, placeholders) → Task 5. ✔
- Experiencia (liceo condensado + nota Fintech) → Task 6. ✔
- Contacto/footer (GitHub/WhatsApp/Telegram; email/LinkedIn ocultos) → Task 7. ✔
- Mejoras visuales (Inter, espaciado, acento, jerarquía botones, dark sol/luna, pills, responsive, SEO/OG) → Tasks 1, 3, 7. ✔
- i18n sin framework (data-i18n + dict + localStorage) → Tasks 2-7. ✔
- CV oculto → Task 3. ✔
- Mantener Express/Vercel → no se tocan (constraint global). ✔
- pnpm, sin deps nuevas → constraint global + Task 1. ✔

**2. Placeholder scan:** sin "TBD/TODO" en pasos; los placeholders de imagen son una decisión de diseño explícita (constraint), no huecos del plan. ✔

**3. Type/clave consistency:** claves i18n acumulativas (3→8→18→25→28); IDs (`#themeToggle`, `#langToggle`, `#hero`, `#capacidades`, `#experiencia`, `#proyectos`, `#contacto`) consistentes entre `main.js` y el HTML; clases `.btn-primary/.btn-outline/.btn-icon/.pill/.card` definidas en Task 1 y usadas después. ✔

Conteo de claves por idioma: hero 3 + cap 5 + proj 10 + exp 7 + contact/footer 3 = 28. Coincide con el check final. ✔
