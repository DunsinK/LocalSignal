import type { Pack } from '../types/question'

const pack: Pack = {
  id: 'interview-arrays',
  title: 'Interview Practice — Arrays',
  description: 'Classic array drills ordered from easier warm-ups to mid-tier matrix work.',
  mode: 'interview',
  tasks: [
    { questionId: 'two-sum', maxScore: 100, difficulty: 1 },
    { questionId: 'first-duplicate', maxScore: 100, difficulty: 1 },
    { questionId: 'rotate-image', maxScore: 100, difficulty: 2 },
  ],
}

export default pack
