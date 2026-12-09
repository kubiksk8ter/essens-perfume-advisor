// Single source of truth for the quiz. Texts live in src/locales/cs.json:
// question title -> `questions.<id>`, option label -> `options.<value>`,
// so option values must be unique across all questions.
export const questions = [
  { id: 'gender', options: ['women', 'men'] },
  { id: 'scent', options: ['floral', 'fruity', 'fresh', 'woody', 'oriental'] },
  { id: 'occasion', options: ['everyday', 'work', 'evening', 'special'] },
  { id: 'intensity', options: ['1', '2', '3'] }, // 1 = light, 2 = medium, 3 = strong
] as const

export type QuestionId = (typeof questions)[number]['id']
export type OptionValue = (typeof questions)[number]['options'][number]

export type Answers = Partial<Record<QuestionId, OptionValue>>
