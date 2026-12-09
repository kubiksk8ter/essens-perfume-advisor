import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Intro from './components/Intro'

function App() {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = t('app.title')
    document.documentElement.lang = i18n.language
  }, [t, i18n.language])

  return (
    <main className="page">
      <Intro />
    </main>
  )
}

export default App
