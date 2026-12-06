import { Link } from 'react-router-dom'
import { Sun, DoorClosed, ChevronRight, Building2, UserPlus, FileText } from 'lucide-react'
import MetricCard from '../../components/MetricCard'
import { navItems } from '../../navItems'
import { dashboardStats, maintenanceNotice } from '../../data/mockData'

const statIcons = {
  branches: Building2,
  physicians: UserPlus,
  spaces: DoorClosed,
  libraries: FileText,
}

export default function Dashboard() {
  const shortcuts = navItems.slice(1) // everything except Dashboard

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>A well-coordinated clinic.</h1>
          <p className="subheading">People, spaces, and content that support every care journey.</p>
        </div>
        <div className="heading-actions">
          <Link className="btn" to="/organization">
            <Sun className="icon" /> Organization settings
          </Link>
        </div>
      </div>

      <div className="grid four metrics">
        {dashboardStats.map((s) => (
          <MetricCard key={s.key} label={s.label} value={s.value} note={s.note} icon={statIcons[s.key]} />
        ))}
      </div>

      <div className="banner">
        <span className="card-icon"><DoorClosed className="icon" /></span>
        <div>
          <h3>{maintenanceNotice.title}</h3>
          <p>{maintenanceNotice.text}</p>
        </div>
        <Link className="btn secondary" to="/rooms">Review room</Link>
      </div>

      <div className="support-grid">
        {shortcuts.map(({ path, label, icon: Icon }) => (
          <Link key={path} className="support-link" to={path}>
            <span className="card-icon"><Icon className="icon" /></span>
            <div>
              <h3>{label}</h3>
              <p>Manage {label.toLowerCase()}</p>
            </div>
            <ChevronRight className="icon" style={{ marginInlineStart: 'auto' }} />
          </Link>
        ))}
      </div>
    </>
  )
}