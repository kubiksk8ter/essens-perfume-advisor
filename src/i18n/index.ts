import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import cs from '../locales/cs.json'

export const resources = {
  cs: { translation: cs },
} as const

// Supported languages, e.g. 'cs'
export type Language = keyof typeof resources

// A value for every supported language, e.g. { cs: 'Dámský parfém W209' }
export type Localized<T> = Record<Language, T>

i18n.use(initReactI18next).init({
  resources,
  lng: 'cs',
  fallbackLng: 'cs',
  interpolation: { escapeValue: false }, // React already escapes values
})

export default i18n
