export type Language = 'python' | 'javascript'

export type Difficulty = 1 | 2 | 3 | 4

export type PackMode = 'interview' | 'arcade' | 'assessment'

export interface TestCase {
  id: string | number
  input: Record<string, unknown>
  output: unknown
  explanation?: string
}

export interface TestSuite {
  cases: TestCase[]
}

export interface QuestionMeta {
  id: string
  title: string
  difficulty: Difficulty
  topics: string[]
  estimatedMinutes: number
  timeLimitMinutes: number
  maxScore: number
  functionName: string
  languages: Language[]
  signatures: Record<Language, string>
}

export interface Question extends QuestionMeta {
  prompt: string
  starters: Record<Language, string>
  publicTests: TestSuite
  hiddenTests: TestSuite
}

export interface PackTask {
  questionId: string
  maxScore: number
  difficulty: Difficulty
}

export interface Pack {
  id: string
  title: string
  description: string
  mode: PackMode
  totalTimeMinutes?: number
  tasks: PackTask[]
}
