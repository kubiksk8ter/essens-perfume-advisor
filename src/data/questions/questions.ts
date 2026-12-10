import type { Localized } from '../../i18n'
import questionsData from './questions.json'

// Option values of each question. They must be unique across all questions.
type OptionValues = {
  gender: 'women' | 'men'
  scent: 'floral' | 'fruity' | 'fresh' | 'woody' | 'oriental'
  occasion: 'everyday' | 'work' | 'evening' | 'special'
  intensity: '1' | '2' | '3' // 1 = light, 2 = medium, 3 = strong
}

export type QuestionId = keyof OptionValues
export type OptionValue = OptionValues[QuestionId]

// Option values of a single question, e.g. OptionOf<'scent'> = 'floral' | 'fruity' | ...
export type OptionOf<Id extends QuestionId> = OptionValues[Id]

export type Question = {
  id: QuestionId
  label: Localized<string>
  options: { value: OptionValue; label: Localized<string> }[]
}

export type Answers = Partial<Record<QuestionId, OptionValue>>

// JSON imports are typed loosely (plain strings), so the exact shape is asserted here
export const questions = questionsData as Question[]
