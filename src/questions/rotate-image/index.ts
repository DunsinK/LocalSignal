import type { Question } from '../../types/question'
import meta from './meta.json'
import prompt from './prompt.md?raw'
import pythonStarter from './starter/python.py?raw'
import javascriptStarter from './starter/javascript.js?raw'
import publicTests from './tests/public.json'
import hiddenTests from './tests/hidden.json'

const question: Question = {
  ...(meta as Omit<Question, 'prompt' | 'starters' | 'publicTests' | 'hiddenTests'>),
  prompt,
  starters: {
    python: pythonStarter,
    javascript: javascriptStarter,
  },
  publicTests,
  hiddenTests,
}

export default question
