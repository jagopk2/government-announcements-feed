import { BrowserRouter, Link, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import { AnnouncementDetail } from './pages/AnnouncementDetail'
import { AnnouncementsPage } from './pages/AnnouncementsPage'
import { BookmarksPage } from './pages/BookmarksPage'
import { NotFound } from './pages/NotFound'
import './App.css'

function AppLayout() {
  const { bookmarkCount } = useApp()

  return (
    <div className="app-container">
      <header className="app-header">
        <Link className="logo-container" to="/announcements" aria-label="Announcements">
          <span className="logo-avatar" aria-hidden="true">
            GA
          </span>
          <span>
            <strong>Announcements</strong>
            <small>Official updates</small>
          </span>
        </Link>

        <nav className="nav-items" aria-label="Primary navigation">
          <NavLink to="/announcements" className={({ isActive }) => isActive ? 'is-active' : ''}>Feed</NavLink>
          <NavLink to="/bookmarks" className={({ isActive }) => isActive ? 'is-active' : ''}>
            Bookmarks {!!bookmarkCount && <span className="badge-count">{bookmarkCount}</span>}
          </NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/announcements" replace />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/announcements/:id" element={<AnnouncementDetail />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export function AppRoutes() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
