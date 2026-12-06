import {
  CalendarDays,
  ChartColumn,
  ChevronRight,
  FileText,
  MessageCircle,
  Search,
  Target,
  Users,
  UserRoundCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import MetricCard from '../../components/MetricCard'

export default function ClinicalTeamDashboard() {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinical workspace</span>
          <h1>Good morning, Amro.</h1>
          <p className="subheading">Tuesday, 1 December 2026 · Green Kiddie Care</p>
        </div>
        <div className="heading-actions">
          <button type="button" className="btn">
            <Search className="icon" />
            Find a patient
          </button>
        </div>
      </div>

      <Link className="banner dark" to="/clinical-task-inbox">
        <span className="card-icon"><CalendarDays className="icon" /></span>
        <span>
          <h3>Small steps. Coordinated care.</h3>
          <p>See what needs attention and move the care journey forward.</p>
        </span>
        <span className="btn">
          <ChevronRight className="icon" />
          Open task inbox
        </span>
      </Link>

      <div className="grid four metrics">
        <Link to="/clinical-scheduling">
          <MetricCard
            label="Today's appointments"
            value="8"
            note="2 completed · 6 scheduled"
            icon={CalendarDays}
          />
        </Link>
        <Link to="/clinical-assessments">
          <MetricCard
            label="Waiting for evaluation"
            value="3"
            note="Assigned to your care team"
            icon={UserRoundCheck}
          />
        </Link>
        <Link to="/clinical-task-inbox">
          <MetricCard
            label="Draft notes"
            value="2"
            note="Review before sharing"
            icon={FileText}
          />
        </Link>
        <Link to="/family-portal">
          <MetricCard
            label="Family check-ins"
            value="4"
            note="Received this week"
            icon={MessageCircle}
          />
        </Link>
      </div>

      <div className="grid asymmetric" style={{ marginTop: '24px' }}>
        <section className="card" aria-labelledby="priority-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="priority-heading">Your priority queue</h2>
            </div>
            <Link className="link-button" to="/clinical-task-inbox">View all</Link>
          </div>

          <div className="list-row">
            <span className="card-icon">
              <span>
                <strong>10</strong>
                <small>30 AM</small>
              </span>
            </span>
            <div className="row-content">
              <h3>Jana Mohamed Ismail</h3>
              <p>Physiotherapy · Session 09 · Room 02</p>
            </div>
            <button type="button" className="btn secondary small">Open</button>
          </div>

          <div className="list-row">
            <span className="card-icon"><Target className="icon" /></span>
            <div className="row-content">
              <h3>Ahmed Mostafa Nagy</h3>
              <p>Assessment requested · Occupational therapy</p>
            </div>
            <button type="button" className="btn secondary small">Assess</button>
          </div>

          <div className="list-row">
            <span className="card-icon"><CalendarDays className="icon" /></span>
            <div className="row-content">
              <h3>Omar Ali Abo Elkheir</h3>
              <p>Plan schedule · Awaiting family review</p>
            </div>
            <button type="button" className="btn secondary small">Review</button>
          </div>
        </section>

        <section className="card" aria-labelledby="activity-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><ChartColumn className="icon" /></span>
              <h2 id="activity-heading">Care activity</h2>
            </div>
          </div>

          <div className="list-row">
            <span className="card-icon"><ChevronRight className="icon" /></span>
            <div className="row-content">
              <h3>Session 08 completed</h3>
              <p>28 Nov 2026 · Amro Mahmoud · PT</p>
            </div>
          </div>
          <div className="list-row">
            <span className="card-icon"><ChevronRight className="icon" /></span>
            <div className="row-content">
              <h3>Family observation received</h3>
              <p>27 Nov 2026 · Awaiting clinician review</p>
            </div>
          </div>
          <div className="list-row">
            <span className="card-icon"><ChevronRight className="icon" /></span>
            <div className="row-content">
              <h3>Home plan shared</h3>
              <p>25 Nov 2026 · Revision 02</p>
            </div>
          </div>
          <div className="list-row">
            <span className="card-icon"><ChevronRight className="icon" /></span>
            <div className="row-content">
              <h3>Care plan approved</h3>
              <p>15 Nov 2026 · Clinical team</p>
            </div>
          </div>
        </section>
      </div>

      <div className="support-grid" style={{ marginTop: '24px' }}>
        <Link className="support-link" to="/clinical-patients">
          <span className="card-icon"><Users className="icon" /></span>
          <h3>Patient directory</h3>
        </Link>
        <Link className="support-link" to="/clinical-assessments">
          <span className="card-icon"><Target className="icon" /></span>
          <h3>Assessments &amp; care plans</h3>
        </Link>
        <Link className="support-link" to="/family-portal">
          <span className="card-icon"><MessageCircle className="icon" /></span>
          <h3>Family communication</h3>
        </Link>
      </div>
    </>
  )
}
