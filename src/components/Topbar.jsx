import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, CalendarDays, FileText, Menu, X } from 'lucide-react'
import { navItems } from '../navItems'

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isFamilyPortal = pathname.startsWith('/family-') || pathname === '/schedule-review'
  const isTherapistPortal = pathname.startsWith('/therapist-')
  const isExternalPhysicianPortal = pathname.startsWith('/external-physician-')
  const isClinicalPortal = pathname === '/clinical-team'
    || pathname.startsWith('/clinical-')
  const current = navItems.find((item) => item.path === pathname)
  const clinicalPageNames = {
    '/clinical-team': 'Clinical team dashboard',
    '/clinical-patients': 'Clinical team · Patients',
    '/clinical-task-inbox': 'Clinical team · Task inbox',
    '/clinical-assessments': 'Clinical team · Assessments',
    '/clinical-plans-goals': 'Clinical team · Manage care tasks',
    '/clinical-scheduling': 'Clinical team · Scheduling',
  }
  const familyPageNames = {
    '/family-portal': 'Your family home',
    '/family-home-activities': 'Parent · Home exercise program',
    '/family-messages': 'Parent · Messages',
    '/family-progress': 'Parent · Your child’s progress',
    '/family-milestones': 'Parent · Milestones',
    '/family-add-child': 'Parent · Add a child',
    '/family-faqs': 'Parent · FAQs',
    '/schedule-review': 'Parent · Your appointments',
    '/family-questionnaire': 'Parent · Requested questionnaire',
  }
  const therapistPageNames = {
    '/therapist-portal': 'My clinical day',
    '/therapist-patients': 'Therapist · Patients',
    '/therapist-session-calendar': 'Therapist · Session calendar',
    '/therapist-record-measures': 'Therapist · Record measures',
    '/therapist-care-plans': 'Therapist · Care plans',
    '/therapist-messages': 'Therapist · Messages',
  }
  const externalPhysicianPageNames = {
    '/external-physician-referral': 'Physician · New referral',
    '/external-physician-medication-records': 'Physician · Medication records',
  }
  const pageName = isFamilyPortal
    ? familyPageNames[pathname] || 'Parent · Family portal'
    : isTherapistPortal
      ? therapistPageNames[pathname] || 'Therapist workspace'
      : isExternalPhysicianPortal
        ? externalPhysicianPageNames[pathname] || 'Physician workspace'
        : clinicalPageNames[pathname] || (current ? current.title || current.label : '')
  const [workspace, setWorkspace] = useState(
    isFamilyPortal
      ? 'Parent & family'
      : isTherapistPortal
        ? 'Therapist'
        : isExternalPhysicianPortal
          ? 'External physician'
          : isClinicalPortal ? 'Clinical team' : 'Administration'
  )
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notificationsRef = useRef(null)

  useEffect(() => {
    const dialog = notificationsRef.current
    if (!dialog) return

    if (notificationsOpen && !dialog.open) dialog.showModal()
    if (!notificationsOpen && dialog.open) dialog.close()
  }, [notificationsOpen])

  useEffect(() => {
    setWorkspace(
      isFamilyPortal
        ? 'Parent & family'
        : isTherapistPortal
          ? 'Therapist'
          : isExternalPhysicianPortal
            ? 'External physician'
            : isClinicalPortal ? 'Clinical team' : 'Administration'
    )
  }, [isFamilyPortal, isTherapistPortal, isExternalPhysicianPortal, isClinicalPortal])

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
            <select
              value={workspace}
              onChange={(event) => {
                const nextWorkspace = event.target.value
                setWorkspace(nextWorkspace)
                if (nextWorkspace === 'Clinical team') navigate('/clinical-team')
                if (nextWorkspace === 'Administration') navigate('/')
                if (nextWorkspace === 'Parent & family') navigate('/family-portal')
                if (nextWorkspace === 'Therapist') navigate('/therapist-portal')
                if (nextWorkspace === 'External physician') navigate('/external-physician-referral')
              }}
            >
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
          <div className="user-avatar">
            {isFamilyPortal ? 'JM' : isTherapistPortal ? 'AM' : isExternalPhysicianPortal ? 'EP' : 'AD'}
          </div>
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
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                setNotificationsOpen(false)
                navigate('/family-questionnaire')
              }}
            >
              Open
            </button>
          </div>
          <div className="list-row">
            <span className="card-icon" aria-hidden="true"><CalendarDays className="icon" /></span>
            <div className="row-content">
              <h3>Schedule ready for review</h3>
              <p>Proposed physiotherapy sessions</p>
            </div>
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                setNotificationsOpen(false)
                navigate('/schedule-review')
              }}
            >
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