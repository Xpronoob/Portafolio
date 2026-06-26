export const translations = {
  es: {
    'hero.role': 'Ingeniero de Software Full Stack',
    'hero.tagline': 'Diseño y construyo aplicaciones de extremo a extremo: de la base de datos al deploy.',
    'hero.cta': 'Contacto',
    'cap.title': 'Qué hago',
    'cap.frontend': 'Frontend',
    'cap.backend': 'Backend',
    'cap.db': 'Base de Datos',
    'cap.infra': 'Infra / DevOps',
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
  },
  en: {
    'hero.role': 'Full Stack Software Engineer',
    'hero.tagline': 'I design and build applications end to end: from the database to deployment.',
    'hero.cta': 'Contact',
    'cap.title': 'What I do',
    'cap.frontend': 'Frontend',
    'cap.backend': 'Backend',
    'cap.db': 'Database',
    'cap.infra': 'Infra / DevOps',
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
