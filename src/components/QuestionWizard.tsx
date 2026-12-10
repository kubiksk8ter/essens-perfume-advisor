import { Navigate, useNavigate, useParams } from 'react-router'
import { questions } from '../data/questions/questions'
import type { Answers, OptionValue, QuestionId } from '../data/questions/questions'
import { useLanguage } from '../hooks/useLanguage'
import QuestionStep from './QuestionStep'

type QuestionWizardProps = {
  answers: Answers
  onAnswer: (questionId: QuestionId, value: OptionValue) => void
}

function QuestionWizard({ answers, onAnswer }: QuestionWizardProps) {
  const language = useLanguage()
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

  function handleNext() {
    navigate(isLast ? '/result' : `/quiz/${questions[stepIndex + 1].id}`)
  }

  return (
    // key remounts the step, so its validation state and focus reset for every question
    <QuestionStep
      key={currentQuestion.id}
      title={currentQuestion.label[language]}
      name={currentQuestion.id}
      options={currentQuestion.options.map((option) => ({
        value: option.value,
        label: option.label[language],
      }))}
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
