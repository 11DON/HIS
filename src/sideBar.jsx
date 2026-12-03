import { NavLink } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { navItems } from '../navItems'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark">g</div>
        <div className="logo-text">
          GKC
          <small>GREEN KIDDIE CARE</small>
        </div>
      </div>

      <div>
        <p className="nav-group-label">CLINIC OPERATIONS</p>
        <nav className="side-nav">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink key={path} to={path} end={path === '/'}>
              <Icon className="icon" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="side-bottom">
        <b>Clinic administrator</b>
        <p><Lock className="icon" size={16} /> Role preview</p>
        <p>Heliopolis · Cairo</p>
      </div>
    </aside>
  )
}