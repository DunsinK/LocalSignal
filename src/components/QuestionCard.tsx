import { Link } from 'react-router-dom'
import type { Question } from '../types/question'
import { DIFFICULTY_LABELS, formatMinutes } from '../lib/format'
import './QuestionCard.css'

interface QuestionCardProps {
  question: Question
}

export function QuestionCard({ question }: QuestionCardProps) {
  return (
    <Link to={`/practice/${question.id}`} className="question-card">
      <div className="question-card-top">
        <span className={`diff diff-${question.difficulty}`}>
          {DIFFICULTY_LABELS[question.difficulty]}
        </span>
        <span className="question-meta">
          {formatMinutes(question.estimatedMinutes)} · {question.maxScore} pts
        </span>
      </div>
      <h3>{question.title}</h3>
      <div className="topic-row">
        {question.topics.map((topic) => (
          <span key={topic} className="topic-chip">
            {topic}
          </span>
        ))}
      </div>
    </Link>
  )
}
