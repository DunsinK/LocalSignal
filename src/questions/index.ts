import type { Difficulty, Question } from '../types/question'
import twoSum from './two-sum'
import firstDuplicate from './first-duplicate'
import rotateImage from './rotate-image'

export const questions: Question[] = [twoSum, firstDuplicate, rotateImage]

const byId = new Map(questions.map((q) => [q.id, q]))

export function getQuestion(id: string): Question | undefined {
  return byId.get(id)
}

export function listQuestions(filters?: {
  difficulty?: Difficulty
  topic?: string
}): Question[] {
  return questions.filter((q) => {
    if (filters?.difficulty != null && q.difficulty !== filters.difficulty) {
      return false
    }
    if (filters?.topic && !q.topics.includes(filters.topic)) {
      return false
    }
    return true
  })
}

export function allTopics(): string[] {
  return [...new Set(questions.flatMap((q) => q.topics))].sort()
}
