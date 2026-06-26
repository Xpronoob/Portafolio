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
