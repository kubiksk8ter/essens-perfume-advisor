import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, Route, Routes, useNavigate } from 'react-router'
import Intro from './components/Intro'
import QuestionWizard from './components/QuestionWizard'
import Results from './components/Results'
import { questions } from './data/questions/questions'
import type { Answers, OptionValue, QuestionId } from './data/questions/questions'

function App() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [answers, setAnswers] = useState<Answers>({})

  const isComplete = questions.every((question) => answers[question.id] !== undefined)

  useEffect(() => {
    document.title = t('app.title')
    document.documentElement.lang = i18n.language
  }, [t, i18n.language])

  function handleAnswer(questionId: QuestionId, value: OptionValue) {
    setAnswers((current) => ({ ...current, [questionId]: value }))
  }

  function handleRestart() {
    setAnswers({})
    navigate('/')
  }

  return (
    <main className="page">
      <Routes>
        <Route path="/" element={<Intro onStart={() => navigate(`/quiz/${questions[0].id}`)} />} />
        <Route
          path="/quiz/:questionId"
          element={<QuestionWizard answers={answers} onAnswer={handleAnswer} />}
        />
        <Route
          path="/result"
          element={
            isComplete ? (
              <Results answers={answers} onRestart={handleRestart} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  )
}

export default App
