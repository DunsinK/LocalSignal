import type { Pack } from '../types/question'
import interviewArrays from './interview-arrays'
import gcaPractice1 from './gca-practice-1'

export const packs: Pack[] = [interviewArrays, gcaPractice1]

export function getPack(id: string): Pack | undefined {
  return packs.find((pack) => pack.id === id)
}
