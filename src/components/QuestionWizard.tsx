import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate, useParams } from 'react-router'
import { questions } from '../data/questions'
import type { Answers, OptionValue, QuestionId } from '../data/questions'
import QuestionStep from './QuestionStep'

type QuestionWizardProps = {
  answers: Answers
  onAnswer: (questionId: QuestionId, value: OptionValue) => void
}

function QuestionWizard({ answers, onAnswer }: QuestionWizardProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { questionId } = useParams()

  const stepIndex = questions.findIndex((question) => question.id === questionId)
  const previousQuestion = stepIndex > 0 ? questions[stepIndex - 1] : undefined
  const isLast = stepIndex === questions.length - 1

  // Unknown step in the URL
  if (stepIndex === -1) {
    return <Navigate to="/" replace />
  }

  // The previous question must be answered, e.g. a page refresh clears the answers
  if (previousQuestion && answers[previousQuestion.id] === undefined) {
    return <Navigate to={`/quiz/${questions[0].id}`} replace />
  }

  const currentQuestion = questions[stepIndex]
  const options: readonly OptionValue[] = currentQuestion.options

  function handleNext() {
    // The last step has no action yet, the results screen comes later
    if (isLast) return
    navigate(`/quiz/${questions[stepIndex + 1].id}`)
  }

  return (
    // key remounts the step, so its validation state and focus reset for every question
    <QuestionStep
      key={currentQuestion.id}
      title={t(`questions.${currentQuestion.id}`)}
      name={currentQuestion.id}
      options={options.map((value) => ({ value, label: t(`options.${value}`) }))}
      value={answers[currentQuestion.id]}
      step={stepIndex + 1}
      totalSteps={questions.length}
      isLast={isLast}
      onChange={(value) => onAnswer(currentQuestion.id, value as OptionValue)}
      onNext={handleNext}
      onBack={stepIndex > 0 ? () => navigate(`/quiz/${questions[stepIndex - 1].id}`) : undefined}
    />
  )
}

export default QuestionWizard
