import { useEffect, useId, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import OptionCard from './OptionCard'

type Option = {
  value: string
  label: string
}

type QuestionStepProps = {
  title: string
  name: string
  options: Option[]
  value: string | undefined
  step: number
  totalSteps: number
  isLast: boolean
  onChange: (value: string) => void
  onNext: () => void
  onBack?: () => void
}

function QuestionStep({
  title,
  name,
  options,
  value,
  step,
  totalSteps,
  isLast,
  onChange,
  onNext,
  onBack,
}: QuestionStepProps) {
  const { t } = useTranslation()
  const titleId = useId()
  const errorId = useId()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [submitted, setSubmitted] = useState(false)

  const showError = submitted && value === undefined

  // Move focus to the question so screen reader users hear the new step
  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    if (value !== undefined) onNext()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-md flex-col gap-6">
      <p className="text">{t('quiz.step', { current: step, total: totalSteps })}</p>
      <h2 id={titleId} ref={titleRef} tabIndex={-1} className="subtitle">
        {title}
      </h2>
      <fieldset
        aria-labelledby={titleId}
        aria-describedby={showError ? errorId : undefined}
        className="grid gap-3"
      >
        {options.map((option) => (
          <OptionCard
            key={option.value}
            name={name}
            value={option.value}
            label={option.label}
            checked={value === option.value}
            onChange={onChange}
          />
        ))}
      </fieldset>
      {showError && (
        <p id={errorId} role="alert" className="error">
          {t('quiz.required')}
        </p>
      )}
      <div className="flex justify-between gap-3">
        {onBack ? (
          <button type="button" onClick={onBack} className="btn-secondary">
            {t('quiz.back')}
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="btn-primary">
          {isLast ? t('quiz.finish') : t('quiz.next')}
        </button>
      </div>
    </form>
  )
}

export default QuestionStep
