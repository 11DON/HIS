import { useNavigate } from 'react-router-dom'
import {
  CalendarDays,
  FileText,
  Home,
  MessageCircle,
  Play,
} from 'lucide-react'

export default function FamilyPortalHome() {
  const navigate = useNavigate()

  return (
    <>
      <section className="family-hero">
        <div>
          <span className="eyebrow">Your family companion</span>
          <h1>Hello, Jana’s family.</h1>
          <p>One manageable next step, whenever you’re ready.</p>
        </div>
        <div className="family-completion">
          <div className="ring"><span>2/3</span></div>
          <div>
            <b>Today’s activities</b>
            <small>Participation, not a clinical recovery score</small>
          </div>
        </div>
      </section>

      <section className="patient-header" aria-label="Active child">
        <span className="patient-avatar" aria-hidden="true">J</span>
        <div>
          <h2 className="patient-name">Jana Mohamed Ismail</h2>
          <div className="patient-detail">
            <span>GKC-00428</span>
            <span>12/05/2023 · 3y 6m</span>
            <span>Female</span>
            <span className="badge">Active</span>
          </div>
        </div>
        <span className="arabic-name" lang="ar">جنا محمد إسماعيل</span>
      </section>

      <div className="family-grid">
        <section className="card" aria-labelledby="next-activity-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Home className="icon" /></span>
              <h2 id="next-activity-heading">Your next activity</h2>
            </div>
          </div>
          <div className="video-placeholder">
            <button
              type="button"
              className="play"
              aria-label="Open activity guide"
              onClick={() => navigate('/family-home-activities')}
            >
              <Play className="icon" />
            </button>
            <p>Therapist-approved guide placeholder</p>
          </div>
          <div className="video-info">
            <div>
              <h3>Frog Jumps &amp; Duck Walks</h3>
              <small>From the assigned home plan · Revision 02</small>
            </div>
            <span className="badge">Assigned</span>
          </div>
          <div className="actions" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn" onClick={() => navigate('/family-home-activities')}>
              <Play className="icon" /> Open activity
            </button>
            <button type="button" className="btn secondary" onClick={() => navigate('/family-messages')}>
              <MessageCircle className="icon" /> Need help?
            </button>
          </div>
        </section>

        <section className="card" aria-labelledby="coming-up-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="coming-up-heading">Coming up</h2>
            </div>
          </div>
          <div className="list-row">
            <span className="date-tile">3<small>DEC</small></span>
            <div className="row-content">
              <h3>Physiotherapy with Amro</h3>
              <p>Thursday · 4:00 PM · Room 3</p>
            </div>
          </div>
          <div className="divider" />
          <h3>Your care team needs your input</h3>
          <p className="subheading" style={{ marginTop: '7px' }}>
            A questionnaire and a proposed schedule are ready to review.
          </p>
          <div className="actions" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn secondary" onClick={() => navigate('/family-questionnaire')}>
              <FileText className="icon" /> Questionnaire
            </button>
            <button type="button" className="btn" onClick={() => navigate('/schedule-review')}>
              <CalendarDays className="icon" /> Review schedule
            </button>
          </div>
          <div className="divider" />
          <small>Questions about the plan? Contact your assigned care team.</small>
        </section>
      </div>
    </>
  )
}
