import { useTranslation } from 'react-i18next'
import type { Product } from '../data/products/products'
import { useLanguage } from '../hooks/useLanguage'

type ProductCardProps = {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation()
  const language = useLanguage()

  return (
    <article className="flex h-full flex-col border border-essens-border bg-white text-center">
      <h3 className="p-3 text-sm font-bold text-essens-blue">{product.label[language]}</h3>
      <img
        src={product.image}
        alt={product.label[language]}
        className="mx-auto aspect-4/5 w-3/4 object-cover"
      />
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="text text-sm">{product.description[language]}</p>
        <p className="mt-auto pt-1 font-semibold text-essens-blue">
          {t('productCard.price', { price: product.price[language] })}
        </p>
      </div>
    </article>
  )
}

export default ProductCard
