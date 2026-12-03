import { useLocation } from 'react-router-dom'
import { Bell, Menu } from 'lucide-react'
import { navItems } from '../navItems'

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const current = navItems.find((item) => item.path === pathname)
  const pageName = current ? current.title || current.label : ''

  return (
    <header className="topbar">
      <button className="icon-button menu-toggle" onClick={onMenuClick} aria-label="Open menu">
        <Menu className="icon" />
      </button>

      <div id="breadcrumbs">
        GKC / <b>{pageName}</b>
      </div>

      <div className="top-controls">
        <label className="role-control">
          Workspace
          <select defaultValue="Administration">
            <option>Administration</option>
          </select>
        </label>
        <button className="icon-button" aria-label="Notifications">
          <Bell className="icon" />
        </button>
        <div className="user-avatar">AD</div>
      </div>
    </header>
  )
}