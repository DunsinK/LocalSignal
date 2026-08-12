import Editor from '@monaco-editor/react'
import type { Language } from '../types/question'
import './CodeEditor.css'

interface CodeEditorProps {
  language: Language
  value: string
  onChange: (value: string) => void
  readOnly?: boolean
}

const monacoLanguage: Record<Language, string> = {
  python: 'python',
  javascript: 'javascript',
}

export function CodeEditor({
  language,
  value,
  onChange,
  readOnly = false,
}: CodeEditorProps) {
  return (
    <div className="code-editor">
      <Editor
        height="100%"
        language={monacoLanguage[language]}
        value={value}
        theme="vs-dark"
        onChange={(next) => onChange(next ?? '')}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: 'IBM Plex Mono, ui-monospace, monospace',
          lineHeight: 22,
          padding: { top: 12 },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          renderLineHighlight: 'line',
        }}
      />
    </div>
  )
}
