import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './AppShell.css'

interface AppShellProps {
  children: ReactNode
  dense?: boolean
}

export function AppShell({ children, dense = false }: AppShellProps) {
  return (
    <div className={`app-shell ${dense ? 'app-shell--dense' : ''}`}>
      <header className="app-header">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden />
          LocalSignal
        </Link>
        <nav className="app-nav" aria-label="Primary">
          <Link to="/">Practice</Link>
          <Link to="/packs">Packs</Link>
        </nav>
      </header>
      <main className="app-main">{children}</main>
    </div>
  )
}
