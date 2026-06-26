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
