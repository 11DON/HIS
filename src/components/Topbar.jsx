import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Bell, CalendarDays, FileText, Menu, X } from 'lucide-react'
import { navItems } from '../navItems'

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const current = navItems.find((item) => item.path === pathname)
  const pageName = current ? current.title || current.label : ''
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notificationsRef = useRef(null)

  useEffect(() => {
    const dialog = notificationsRef.current
    if (!dialog) return

    if (notificationsOpen && !dialog.open) dialog.showModal()
    if (!notificationsOpen && dialog.open) dialog.close()
  }, [notificationsOpen])

  return (
    <>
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
              <option>Clinical team</option>
              <option>Therapist</option>
              <option>Parent &amp; family</option>
              <option>External physician</option>
              <option>Administration</option>
            </select>
          </label>
          <button
            type="button"
            className="icon-button"
            aria-label="Notifications"
            onClick={() => setNotificationsOpen(true)}
          >
            <Bell className="icon" />
          </button>
          <div className="user-avatar">AD</div>
        </div>
      </header>

      <dialog
        ref={notificationsRef}
        aria-labelledby="notifications-heading"
        onClose={() => setNotificationsOpen(false)}
      >
        <div className="modal-heading">
          <div>
            <h2 id="notifications-heading">Notifications</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Design preview</p>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Close notifications"
            onClick={() => setNotificationsOpen(false)}
          >
            <X className="icon" />
          </button>
        </div>
        <div className="modal-body">
          <div className="list-row">
            <span className="card-icon" aria-hidden="true"><FileText className="icon" /></span>
            <div className="row-content">
              <h3>Requested questionnaire</h3>
              <p>Guardian input requested</p>
            </div>
            <button type="button" className="btn secondary small" onClick={() => setNotificationsOpen(false)}>
              Open
            </button>
          </div>
          <div className="list-row">
            <span className="card-icon" aria-hidden="true"><CalendarDays className="icon" /></span>
            <div className="row-content">
              <h3>Schedule ready for review</h3>
              <p>Proposed physiotherapy sessions</p>
            </div>
            <button type="button" className="btn secondary small" onClick={() => setNotificationsOpen(false)}>
              Review
            </button>
          </div>
        </div>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={() => setNotificationsOpen(false)}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  )
}