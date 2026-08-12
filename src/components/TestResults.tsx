import './TestResults.css'

export interface ResultRow {
  id: string | number
  passed?: boolean
  hidden?: boolean
  message?: string
}

interface TestResultsProps {
  rows: ResultRow[]
  score?: { earned: number; max: number } | null
  statusMessage: string
}

export function TestResults({ rows, score, statusMessage }: TestResultsProps) {
  return (
    <section className="test-results">
      <div className="test-results-header">
        <h2>Results</h2>
        {score ? (
          <span className="score-pill">
            {score.earned} / {score.max}
          </span>
        ) : null}
      </div>
      <p className="status-message">{statusMessage}</p>
      {rows.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Case</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={String(row.id)}>
                <td>{row.hidden ? `Hidden ${row.id}` : `Test ${row.id}`}</td>
                <td>
                  <span
                    className={
                      row.passed == null
                        ? 'badge'
                        : row.passed
                          ? 'badge badge-pass'
                          : 'badge badge-fail'
                    }
                  >
                    {row.passed == null ? '—' : row.passed ? 'Passed' : 'Failed'}
                  </span>
                </td>
                <td>{row.message ?? (row.hidden ? 'Hidden case' : '')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </section>
  )
}
