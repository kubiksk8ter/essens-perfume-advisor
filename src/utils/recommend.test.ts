import { describe, expect, it } from 'vitest'
import type { Product } from '../data/products/products'
import type { Answers } from '../data/questions/questions'
import { recommend } from './recommend'

function product(id: string, overrides: Partial<Product>): Product {
  return {
    id,
    label: { cs: id },
    description: { cs: '' },
    gender: 'women',
    scents: ['floral'],
    occasions: ['everyday'],
    intensity: 1,
    price: { cs: 100 },
    image: '',
    ...overrides,
  }
}

const answers: Answers = { gender: 'women', scent: 'floral', occasion: 'everyday', intensity: '1' }

describe('recommend', () => {
  it('returns only products matching all the answers', () => {
    const exact = product('exact', {})
    const products = [
      exact,
      product('other-gender', { gender: 'men' }),
      product('other-intensity', { intensity: 3 }),
    ]

    expect(recommend(answers, products)).toEqual([exact])
  })

  it('drops the least important answers when nothing matches all of them', () => {
    const sameGenderAndScent = product('close', { occasions: ['evening'], intensity: 3 })
    const products = [sameGenderAndScent, product('wrong-gender', { gender: 'men' })]

    expect(recommend(answers, products)).toEqual([sameGenderAndScent])
  })

  it('returns at most 3 products', () => {
    const products = ['a', 'b', 'c', 'd'].map((id) => product(id, {}))

    expect(recommend(answers, products).map((p) => p.id)).toEqual(['a', 'b', 'c'])
  })
})
