import { formatTimer } from '../lib/format'
import './Timer.css'

interface TimerProps {
  remainingSeconds: number
}

export function Timer({ remainingSeconds }: TimerProps) {
  const urgent = remainingSeconds <= 60
  return (
    <div className={`timer ${urgent ? 'timer--urgent' : ''}`} aria-live="polite">
      {formatTimer(remainingSeconds)}
    </div>
  )
}
