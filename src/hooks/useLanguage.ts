import { useTranslation } from 'react-i18next'
import type { Language } from '../i18n'

// Current language, always one of the languages we have resources for
export function useLanguage() {
  const { i18n } = useTranslation()
  return i18n.resolvedLanguage as Language
}
