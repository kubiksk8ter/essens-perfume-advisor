import { useTranslation } from 'react-i18next'

type IntroProps = {
  onStart: () => void
}

function Intro({ onStart }: IntroProps) {
  const { t } = useTranslation()

  return (
    <section className="flex flex-col items-center gap-6 text-center">
      <h1 className="title">{t('app.title')}</h1>
      <p className="text">{t('intro.description')}</p>
      <button type="button" onClick={onStart} className="btn-primary">
        {t('intro.start')}
      </button>
    </section>
  )
}

export default Intro
