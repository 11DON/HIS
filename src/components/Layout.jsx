import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the menu when Escape is pressed
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div className="app-shell" style={{ minHeight: '100vh' }}>
      <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} />

      {/* Dark layer behind the open menu on small screens; click it to close */}
      {menuOpen && <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)} />}

      <div className="app-column">
        <Topbar onMenuClick={() => setMenuOpen(true)} />
        <main id="app">
          <Outlet />
        </main>
        <footer className="app-footer">
          <span>Design prototype · Fictional records · Session-only changes</span>
          <span>GKC Calm / December 2026</span>
        </footer>
      </div>
    </div>
  )
}