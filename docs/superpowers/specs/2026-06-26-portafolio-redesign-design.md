# Rediseño Portafolio — Design Doc

**Fecha:** 2026-06-26
**Autor:** Kevin Marin (Xpronoob)
**Estado:** Aprobado

## Objetivo

Mejorar el portafolio web existente para que sea **destacado, limpio y rápido**, contando una historia **full stack end-to-end** (de la base de datos al deploy) sin saturar con datos técnicos. Curar, no volcar: el perfil real es muy amplio; el sitio muestra lo justo para impresionar y motivar el contacto.

## Restricciones / Decisiones

- **Stack:** se mantiene el actual — Express sirviendo HTML estático + Tailwind compilado. Deploy en Vercel sin cambios. NO se reconstruye en React/Next.
- **Idioma:** bilingüe ES/EN con toggle (selector de idioma persistido en `localStorage`).
- **Enfoque del mensaje:** full stack end-to-end (generalista potente: DB → backend → frontend → infra/deploy).
- **Proyectos:** solo públicos relevantes + mención genérica del trabajo Fintech privado (bajo NDA), sin links.
- **Sin assets aún:** email público, LinkedIn y botón "Descargar CV" quedan **ocultos** (no eliminados del todo — comentados/condicionados para activarlos luego). Capturas de proyectos usan **placeholder** hasta tener reales.

## Alcance (qué se construye)

Una sola página (`public/index.html`) reescrita, con estas secciones en orden:

### 1. Hero
- Logo/avatar + nombre **Kevin Marin**.
- Rol: "Ingeniero de Software Full Stack".
- Tagline corto: *de la base de datos al deploy, end-to-end*.
- CTA: botón **Contacto** (primario). Botón "Descargar CV" presente pero **oculto** hasta tener el PDF.
- Controles arriba: toggle de tema 🌙/☀️ (reemplaza el icono de engranaje actual, que es confuso) + toggle de idioma **ES/EN**.

### 2. Qué hago
- 4 tarjetas compactas: **Frontend · Backend · Base de Datos · Infra/DevOps**.
- Cada tarjeta: título + 4-5 tecnologías clave como *pills* (no la lista completa del perfil).
  - Frontend: React, TypeScript, Next.js, Tailwind, Framer Motion.
  - Backend: Node.js, Express, REST APIs, JWT/Auth, Prisma.
  - Base de Datos: PostgreSQL, Prisma ORM, modelado relacional, SQL avanzado.
  - Infra/DevOps: Docker, VPS Linux, Cloudflare, Coolify, CI/CD.
- Objetivo: transmitir cobertura full-stack de un vistazo, sin abrumar.

### 3. Proyectos
Tarjetas con captura (placeholder por ahora), título, 1 línea de descripción, *pills* de tech, y links:
- **Ecommerce** — full stack (React + TypeScript / API TypeScript). Mejor demo de capacidad full-stack. Links: frontend + backend.
- **Sistema de Autenticación, Usuarios y Roles** — API REST JWT (Clean Architecture, Node/Express/TS) + panel React. Links: backend + frontend.
- **SalonBellezaWeb (Utopía Beauty Salón)** — cliente real desplegado (VPS / Cloudflare). Link: repo.
- **Portafolio Web** — este sitio (Node.js + TailwindCSS). Links: repo + web.
- Nota breve al final de la sección: *"Trabajo profesional en Fintech bajo NDA — no público."*

### 4. Experiencia
- **Liceo de San Antonio de Desamparados (2023-2024)** — condensar el párrafo largo actual a 2-3 bullets (plataforma de anuncios/contenido; auth + roles + panel admin; DB MySQL desplegada en VPS Ubuntu/Apache). Mantener link "Ir a la Web".
- Mención genérica de experiencia construyendo plataformas administrativas y Fintech.

### 5. Contacto / Footer
- Botones: **GitHub, WhatsApp, Telegram** (visibles).
- Email y LinkedIn: marcados/comentados, **ocultos** hasta tener datos públicos.

## Mejoras visuales (el "destacado")

- **Tipografía:** fuente Inter (o similar) en lugar de la del sistema; jerarquía clara de tamaños.
- **Espaciado:** sistema consistente (escala Tailwind), no márgenes arbitrarios como `mr-40`.
- **Color de acento:** un solo color coherente (no azul genérico disperso); buen contraste en light y dark.
- **Botones con jerarquía:** primario relleno / secundario outline / icon-buttons. Hoy todos son outline idénticos.
- **Dark mode:** toggle sol/luna con transición suave; persistido en `localStorage` (ya existe la base).
- **Pills de tech:** estilo reutilizable y consistente, con hover sutil (CSS puro — sin Framer Motion, el sitio es estático).
- **Responsive:** pulir breakpoints; layout limpio en móvil, tablet y desktop.
- **SEO / social:** `<title>`, `<meta name="description">`, Open Graph tags (para previews al compartir el link y para reclutadores).

## Implementación técnica (mínimo)

- Reescribir `public/index.html` con la nueva estructura y clases Tailwind.
- Ajustar `tailwind.config.js` si hace falta (fuente, colores de acento, `darkMode: 'class'`).
- Regenerar `public/style.css` con el build de Tailwind existente (`pnpm dev:tailwind` / build).
- **i18n sin framework:** atributos `data-i18n="clave"` en los elementos de texto + un diccionario JS pequeño (`{ es: {...}, en: {...} }`) + función que recorre el DOM, reemplaza texto y persiste el idioma en `localStorage`. Mismo patrón que el dark mode actual. Ligero, sin dependencias nuevas.
- Mantener Express (`index.js`) y el deploy de Vercel sin cambios.

## Fuera de alcance (YAGNI)

- No reconstruir en React/Vite/Next.
- No agregar Framer Motion ni librerías de animación (CSS basta).
- No backend dinámico, formularios de contacto con envío, ni CMS.
- No incluir proyectos ruido (Unity, cursos, PasswordChecker, etc.).
- No tocar el README de perfil (`unknown.md`) en este alcance.

## Pendientes del usuario (no bloquean el rediseño)

- Email público + URL de LinkedIn → activar cuando estén.
- CV en PDF → activar botón "Descargar CV" cuando exista.
- Capturas reales de Ecommerce y SalonBellezaWeb → reemplazar placeholders.

## Criterios de éxito

- Una página, carga rápida, sin dependencias nuevas pesadas.
- Historia full-stack clara en los primeros 5 segundos.
- Toggle ES/EN y dark mode funcionando y persistidos.
- Visualmente coherente (tipografía, espaciado, color, botones) en light/dark y responsive.
- Proyectos públicos presentados con tech y links; Fintech mencionado sin exponer NDA.
- Elementos sin datos (email, LinkedIn, CV) ocultos limpiamente, listos para activar.
