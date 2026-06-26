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
    'proj.auth.title': 'Sistema de Autenticación, Usuarios y Roles',
    'proj.salon.desc': 'Sitio para cliente real (salón de belleza), desplegado en VPS con Cloudflare.',
    'proj.portfolio.desc': 'Este sitio: portafolio en Node.js + TailwindCSS.',
    'proj.portfolio.title': 'Portafolio Web',
    'proj.nda': 'Trabajo profesional en Fintech bajo NDA — no público.',
    'proj.code': 'Código',
    'proj.backend': 'Backend',
    'proj.frontend': 'Frontend',
    'proj.live': 'Ver web',
    'exp.title': 'Experiencia',
    'exp.liceo.role': 'Desarrollador — Liceo de San Antonio de Desamparados',
    'exp.liceo.b1': 'Plataforma de anuncios y contenido con PHP/Laravel y Node.js.',
    'exp.liceo.b2': 'Autenticación, roles y panel administrativo para docentes.',
    'exp.liceo.b3': 'Base de datos MySQL desplegada en VPS Ubuntu con Apache.',
    'exp.liceo.live': 'Ir a la web',
    'exp.fintech': 'Además: experiencia construyendo plataformas administrativas y módulos Fintech (KYC, créditos, préstamos) en entornos profesionales.',
    'contact.title': 'Contacto',
    'contact.subtitle': '¿Tienes un proyecto o reto técnico? Hablemos.',
    'footer.note': 'Construido de extremo a extremo · Desplegado en producción',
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
    'proj.auth.title': 'Authentication, Users & Roles System',
    'proj.salon.desc': 'Real client site (beauty salon), deployed on a VPS with Cloudflare.',
    'proj.portfolio.desc': 'This site: a portfolio built with Node.js + TailwindCSS.',
    'proj.portfolio.title': 'Web Portfolio',
    'proj.nda': 'Professional Fintech work under NDA — not public.',
    'proj.code': 'Code',
    'proj.backend': 'Backend',
    'proj.frontend': 'Frontend',
    'proj.live': 'View site',
    'exp.title': 'Experience',
    'exp.liceo.role': 'Developer — Liceo de San Antonio de Desamparados',
    'exp.liceo.b1': 'Announcements and content platform with PHP/Laravel and Node.js.',
    'exp.liceo.b2': 'Authentication, roles and an admin panel for teachers.',
    'exp.liceo.b3': 'MySQL database deployed on an Ubuntu VPS with Apache.',
    'exp.liceo.live': 'Visit site',
    'exp.fintech': 'Also: experience building admin platforms and Fintech modules (KYC, credit, loans) in professional settings.',
    'contact.title': 'Contact',
    'contact.subtitle': 'Got a project or a technical challenge? Let’s talk.',
    'footer.note': 'Built end to end · Deployed in production',
  }
}

export function applyLang(lang) {
  const resolved = translations[lang] ? lang : 'es'
  const dict = translations[resolved]
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (dict[key] !== undefined) el.textContent = dict[key]
  })
  document.documentElement.lang = resolved
  localStorage.setItem('lang', resolved)
}

export function initLang() {
  const lang = localStorage.getItem('lang') || 'es'
  applyLang(lang)
  return lang
}
