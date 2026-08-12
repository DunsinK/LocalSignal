import { Link } from 'react-router-dom'
import { packs } from '../packs'
import { getQuestion } from '../questions'
import { formatMinutes } from '../lib/format'
import './PacksPage.css'

export function PacksPage() {
  return (
    <div className="packs-page">
      <section className="home-intro">
        <p className="eyebrow">Sets & assessments</p>
        <h1>Packs</h1>
        <p className="lede">
          Interview topic lists and timed assessment-style runs. Difficulty climbs
          inside each pack the way a real CodeSignal session does.
        </p>
      </section>

      <div className="pack-list">
        {packs.map((pack) => (
          <article key={pack.id} className="pack-card">
            <div className="pack-card-top">
              <span className="mode-pill">{pack.mode}</span>
              {pack.totalTimeMinutes ? (
                <span className="question-meta">
                  {formatMinutes(pack.totalTimeMinutes)} total
                </span>
              ) : null}
            </div>
            <h2>{pack.title}</h2>
            <p>{pack.description}</p>
            <ol className="pack-tasks">
              {pack.tasks.map((task, index) => {
                const question = getQuestion(task.questionId)
                return (
                  <li key={task.questionId}>
                    <Link to={`/practice/${task.questionId}`}>
                      <span className="task-index">{index + 1}</span>
                      <span className="task-title">
                        {question?.title ?? task.questionId}
                      </span>
                      <span className="task-score">
                        L{task.difficulty} · {task.maxScore} pts
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </article>
        ))}
      </div>
    </div>
  )
}
