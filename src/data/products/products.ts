import type { Localized } from '../../i18n'
import type { OptionOf } from '../questions/questions'
import productsData from './products.json'

export type Product = {
  id: string
  label: Localized<string>
  description: Localized<string>
  gender: OptionOf<'gender'>
  scents: OptionOf<'scent'>[]
  occasions: OptionOf<'occasion'>[]
  intensity: 1 | 2 | 3
  price: Localized<number> // in the currency of the language, see `productCard.price` in locales
  image: string
}

// JSON imports are typed loosely (plain strings), so the exact shape is asserted here
export const products = productsData as Product[]
