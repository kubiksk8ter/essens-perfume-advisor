import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, Route, Routes, useNavigate } from 'react-router'
import Intro from './components/Intro'
import QuestionWizard from './components/QuestionWizard'
import { questions } from './data/questions'
import type { Answers, OptionValue, QuestionId } from './data/questions'

function App() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [answers, setAnswers] = useState<Answers>({})

  useEffect(() => {
    document.title = t('app.title')
    document.documentElement.lang = i18n.language
  }, [t, i18n.language])

  function handleAnswer(questionId: QuestionId, value: OptionValue) {
    setAnswers((current) => ({ ...current, [questionId]: value }))
  }

  return (
    <main className="page">
      <Routes>
        <Route path="/" element={<Intro onStart={() => navigate(`/quiz/${questions[0].id}`)} />} />
        <Route
          path="/quiz/:questionId"
          element={<QuestionWizard answers={answers} onAnswer={handleAnswer} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  )
}

export default App
