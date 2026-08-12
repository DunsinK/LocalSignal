import type { Pack } from '../types/question'

const pack: Pack = {
  id: 'gca-practice-1',
  title: 'GCA Practice Set 1',
  description: 'Timed four-task style assessment warm-up. Scoring is practice-only.',
  mode: 'assessment',
  totalTimeMinutes: 70,
  tasks: [
    { questionId: 'two-sum', maxScore: 100, difficulty: 1 },
    { questionId: 'first-duplicate', maxScore: 100, difficulty: 1 },
    { questionId: 'rotate-image', maxScore: 100, difficulty: 2 },
  ],
}

export default pack
