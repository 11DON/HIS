import { NavLink } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { clinicalNavItems, externalPhysicianNavItems, familyNavItems, navItems, therapistNavItems } from '../navItems'
import FamilyActiveChildDialog from '../pages/ParentAndFamilyPortal/FamilyActiveChildDialog'
import FamilyFaqDialog from '../pages/ParentAndFamilyPortal/FamilyFaqDialog'

export default function Sidebar({ open = false, onNavigate }) {
  const { pathname } = useLocation()
  const [activeChildDialogOpen, setActiveChildDialogOpen] = useState(false)
  const [familyFaqOpen, setFamilyFaqOpen] = useState(false)
  const isFamilyPortal = pathname.startsWith('/family-') || pathname === '/schedule-review'
  const isTherapistPortal = pathname.startsWith('/therapist-')
  const isExternalPhysicianPortal = pathname.startsWith('/external-physician-')
  const isClinical = pathname === '/clinical-team'
    || pathname.startsWith('/clinical-')
  const items = isFamilyPortal
    ? familyNavItems
    : isTherapistPortal
      ? therapistNavItems
      : isExternalPhysicianPortal
        ? externalPhysicianNavItems
        : isClinical ? clinicalNavItems : navItems

  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="logo">
        <div className="logo-mark">g</div>
        <div className="logo-text">
          GKC
          <small>GREEN KIDDIE CARE</small>
        </div>
      </div>

      <div>
        <p className="nav-group-label">
          {isFamilyPortal
            ? 'YOUR FAMILY'
            : isTherapistPortal
              ? 'MY WORKSPACE'
              : isExternalPhysicianPortal
                ? 'PHYSICIAN PORTAL'
                : isClinical ? 'CARE WORKSPACE' : 'CLINIC OPERATIONS'}
        </p>
        <nav className="side-nav">
          {items.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/' || path === '/clinical-team'}
              onClick={(event) => {
                if (path === '/family-active-child') {
                  event.preventDefault()
                  setActiveChildDialogOpen(true)
                }
                if (path === '/family-faqs') {
                  event.preventDefault()
                  setFamilyFaqOpen(true)
                }
                onNavigate?.()
              }}
            >
              <Icon className="icon" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="side-bottom">
        <b>
          {isFamilyPortal
            ? 'Verified guardian'
            : isTherapistPortal ? 'Amro Mahmoud' : isExternalPhysicianPortal ? 'Referring physician' : 'Clinic administrator'}
        </b>
        <p>
          <Lock className="icon" size={16} />
          {isFamilyPortal || isTherapistPortal || isExternalPhysicianPortal
            ? 'Role preview · Fictional data'
            : 'Role preview'}
        </p>
        <p>Heliopolis · Cairo</p>
      </div>
      <FamilyActiveChildDialog
        open={activeChildDialogOpen}
        onClose={() => setActiveChildDialogOpen(false)}
      />
      <FamilyFaqDialog open={familyFaqOpen} onClose={() => setFamilyFaqOpen(false)} />
    </aside>
  )
}