import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { PacksPage } from './pages/PacksPage'
import { PracticePage } from './pages/PracticePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AppShell>
              <HomePage />
            </AppShell>
          }
        />
        <Route
          path="/packs"
          element={
            <AppShell>
              <PacksPage />
            </AppShell>
          }
        />
        <Route
          path="/practice/:questionId"
          element={
            <AppShell dense>
              <PracticePage />
            </AppShell>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
