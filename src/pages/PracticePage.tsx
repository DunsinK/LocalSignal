import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CodeEditor } from '../components/CodeEditor'
import { PromptPanel } from '../components/PromptPanel'
import { TestResults, type ResultRow } from '../components/TestResults'
import { Timer } from '../components/Timer'
import { getQuestion } from '../questions'
import { DIFFICULTY_LABELS, LANGUAGE_LABELS } from '../lib/format'
import type { Language } from '../types/question'
import './PracticePage.css'

export function PracticePage() {
  const { questionId = '' } = useParams()
  const question = getQuestion(questionId)

  const initialLanguage = question?.languages[0] ?? 'python'
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const [code, setCode] = useState(question?.starters[initialLanguage] ?? '')
  const [remainingSeconds, setRemainingSeconds] = useState(
    (question?.timeLimitMinutes ?? 35) * 60,
  )
  const [locked, setLocked] = useState(false)
  const [rows, setRows] = useState<ResultRow[]>([])
  const [score, setScore] = useState<{ earned: number; max: number } | null>(
    null,
  )
  const [statusMessage, setStatusMessage] = useState(
    'Runner not wired yet — Run / Submit will judge against public and hidden tests next.',
  )

  useEffect(() => {
    if (!question) return
    const lang = question.languages[0]
    setLanguage(lang)
    setCode(question.starters[lang])
    setRemainingSeconds(question.timeLimitMinutes * 60)
    setLocked(false)
    setRows([])
    setScore(null)
    setStatusMessage(
      'Runner not wired yet — Run / Submit will judge against public and hidden tests next.',
    )
  }, [question])

  useEffect(() => {
    if (!question || locked) return
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id)
          setLocked(true)
          setStatusMessage('Time is up. Editor locked — submit wiring comes next.')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [question, locked, questionId])

  const publicPreviewRows = useMemo<ResultRow[]>(() => {
    if (!question) return []
    return question.publicTests.cases.map((c) => ({
      id: c.id,
      message: 'Public sample case',
    }))
  }, [question])

  if (!question) {
    return (
      <div className="practice-missing">
        <h1>Question not found</h1>
        <p>No question registered for id “{questionId}”.</p>
        <Link to="/">Back to practice</Link>
      </div>
    )
  }

  function handleLanguageChange(next: Language) {
    setLanguage(next)
    setCode(question!.starters[next])
  }

  function handleRun() {
    setScore(null)
    setRows(publicPreviewRows)
    setStatusMessage(
      `Run (skeleton): would execute ${question!.publicTests.cases.length} public test(s) for ${LANGUAGE_LABELS[language]}.`,
    )
  }

  function handleSubmit() {
    const allCases = [
      ...question!.publicTests.cases.map((c) => ({ ...c, hidden: false })),
      ...question!.hiddenTests.cases.map((c) => ({ ...c, hidden: true })),
    ]
    setRows(
      allCases.map((c) => ({
        id: c.id,
        hidden: c.hidden,
        message: c.hidden ? 'Hidden case' : 'Public case',
      })),
    )
    setScore({ earned: 0, max: question!.maxScore })
    setStatusMessage(
      `Submit (skeleton): would score ${allCases.length} case(s) out of ${question!.maxScore} pts.`,
    )
  }

  return (
    <div className="practice-page">
      <div className="practice-toolbar">
        <div className="toolbar-left">
          <Link to="/" className="back-link">
            ← Practice
          </Link>
          <label className="lang-select">
            Language
            <select
              value={language}
              disabled={locked}
              onChange={(e) => handleLanguageChange(e.target.value as Language)}
            >
              {question.languages.map((lang) => (
                <option key={lang} value={lang}>
                  {LANGUAGE_LABELS[lang]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="toolbar-right">
          <Timer remainingSeconds={remainingSeconds} />
          <button type="button" className="btn btn-ghost" onClick={handleRun} disabled={locked}>
            Run
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSubmit} disabled={locked}>
            Submit
          </button>
        </div>
      </div>

      <div className="practice-layout">
        <PromptPanel
          title={question.title}
          prompt={question.prompt}
          difficultyLabel={DIFFICULTY_LABELS[question.difficulty]}
          maxScore={question.maxScore}
          timeLimitMinutes={question.timeLimitMinutes}
        />
        <div className="editor-column">
          <CodeEditor
            language={language}
            value={code}
            onChange={setCode}
            readOnly={locked}
          />
          <TestResults rows={rows} score={score} statusMessage={statusMessage} />
        </div>
      </div>
    </div>
  )
}
