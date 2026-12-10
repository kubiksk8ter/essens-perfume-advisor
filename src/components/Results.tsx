import { useTranslation } from 'react-i18next'
import { products } from '../data/products/products'
import type { Answers } from '../data/questions/questions'
import { useFocusOnMount } from '../hooks/useFocusOnMount'
import { recommend } from '../utils/recommend'
import ProductCard from './ProductCard'

type ResultsProps = {
  answers: Answers
  onRestart: () => void
}

function Results({ answers, onRestart }: ResultsProps) {
  const { t } = useTranslation()
  const titleRef = useFocusOnMount<HTMLHeadingElement>()

  const recommended = recommend(answers, products)

  return (
    <section className="flex w-full max-w-4xl flex-col items-center gap-8 text-center">
      <div className="flex flex-col items-center gap-3">
        <h2 ref={titleRef} tabIndex={-1} className="subtitle">
          {t('results.title')}
        </h2>
        <p className="text">{t('results.description')}</p>
      </div>
      <ul className="flex flex-wrap justify-center gap-4">
        {recommended.map((product) => (
          <li key={product.id} className="w-full max-w-56">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <button type="button" onClick={onRestart} className="btn-secondary">
        {t('results.restart')}
      </button>
    </section>
  )
}

export default Results
