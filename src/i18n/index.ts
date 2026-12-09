import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import cs from '../locales/cs.json'

export const resources = {
  cs: { translation: cs },
} as const

i18n.use(initReactI18next).init({
  resources,
  lng: 'cs',
  fallbackLng: 'cs',
  interpolation: { escapeValue: false }, // React already escapes values
})

export default i18n
