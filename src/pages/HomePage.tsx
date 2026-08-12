import { useMemo, useState } from 'react'
import { QuestionCard } from '../components/QuestionCard'
import { allTopics, listQuestions } from '../questions'
import type { Difficulty } from '../types/question'
import { DIFFICULTY_LABELS } from '../lib/format'
import './HomePage.css'

const DIFFICULTIES: Array<Difficulty | 'all'> = ['all', 1, 2, 3, 4]

export function HomePage() {
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const [topic, setTopic] = useState<string>('all')
  const topics = useMemo(() => allTopics(), [])

  const questions = useMemo(
    () =>
      listQuestions({
        difficulty: difficulty === 'all' ? undefined : difficulty,
        topic: topic === 'all' ? undefined : topic,
      }),
    [difficulty, topic],
  )

  return (
    <div className="home-page">
      <section className="home-intro">
        <p className="eyebrow">Local interview gym</p>
        <h1>Practice like CodeSignal</h1>
        <p className="lede">
          Timed stubs, public vs hidden tests, and scored submits — all in the
          browser.
        </p>
      </section>

      <section className="filters" aria-label="Filters">
        <label>
          Difficulty
          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(
                e.target.value === 'all'
                  ? 'all'
                  : (Number(e.target.value) as Difficulty),
              )
            }
          >
            {DIFFICULTIES.map((d) => (
              <option key={String(d)} value={d}>
                {d === 'all' ? 'All levels' : DIFFICULTY_LABELS[d]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Topic
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="all">All topics</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="question-grid" aria-label="Questions">
        {questions.map((q) => (
          <QuestionCard key={q.id} question={q} />
        ))}
        {questions.length === 0 ? (
          <p className="empty">No questions match these filters.</p>
        ) : null}
      </section>
    </div>
  )
}
