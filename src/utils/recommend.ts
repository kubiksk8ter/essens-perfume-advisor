import type { Product } from '../data/products/products'
import type { Answers } from '../data/questions/questions'

const MAX_RESULTS = 3

// Criteria in order of importance, the least important one is dropped first
const criteria: ((product: Product, answers: Answers) => boolean)[] = [
  (product, answers) => product.gender === answers.gender,
  (product, answers) => product.scents.some((scent) => scent === answers.scent),
  (product, answers) => product.occasions.some((occasion) => occasion === answers.occasion),
  (product, answers) => product.intensity === Number(answers.intensity),
]

// Returns the 1-3 products that best match the answers. If nothing matches all the answers,
// the least important answers are ignored one by one until something matches.
export function recommend(answers: Answers, products: Product[]): Product[] {
  const used = [...criteria]

  while (used.length > 0) {
    const matches = products.filter((product) => used.every((matches) => matches(product, answers)))

    if (matches.length > 0) return matches.slice(0, MAX_RESULTS)

    used.pop() // drop the least important criterion
  }

  return []
}
