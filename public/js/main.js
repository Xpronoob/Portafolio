import { applyLang, initLang } from './i18n.js'

const html = document.documentElement

// --- Tema ---
function setThemeIcon() {
  const isDark = html.classList.contains('dark')
  const icon = document.querySelector('#themeToggle i')
  if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'
}

try { if (localStorage.getItem('darkMode') === 'true') html.classList.add('dark') } catch {}

document.querySelector('#themeToggle')?.addEventListener('click', () => {
  html.classList.toggle('dark')
  try { localStorage.setItem('darkMode', html.classList.contains('dark')) } catch {}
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
