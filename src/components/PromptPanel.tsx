import Markdown from 'react-markdown'
import './PromptPanel.css'

interface PromptPanelProps {
  title: string
  prompt: string
  difficultyLabel: string
  maxScore: number
  timeLimitMinutes: number
}

export function PromptPanel({
  title,
  prompt,
  difficultyLabel,
  maxScore,
  timeLimitMinutes,
}: PromptPanelProps) {
  return (
    <aside className="prompt-panel">
      <div className="prompt-header">
        <p className="prompt-kicker">
          {difficultyLabel} · {maxScore} pts · {timeLimitMinutes} min
        </p>
        <h1>{title}</h1>
      </div>
      <div className="prompt-body">
        <Markdown>{prompt}</Markdown>
      </div>
    </aside>
  )
}
