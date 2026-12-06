import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ChartColumn,
  ChevronRight,
  FileText,
  MessageCircle,
  Search,
  Target,
  UserRoundPlus,
} from 'lucide-react'
import MetricCard from '../../components/MetricCard'

const metrics = [
  { label: 'Today’s appointments', value: '8', note: '2 completed · 6 scheduled', icon: CalendarDays },
  { label: 'Waiting for evaluation', value: '3', note: 'Assigned to your care team', icon: UserRoundPlus },
  { label: 'Draft notes', value: '2', note: 'Review before sharing', icon: FileText },
  { label: 'Family check-ins', value: '4', note: 'Received this week', icon: MessageCircle },
]

const sessions = [
  {
    name: 'Jana Mohamed Ismail',
    detail: 'Physiotherapy · Session 09 · Room 02',
    action: 'Open',
    icon: CalendarDays,
  },
  {
    name: 'Ahmed Mostafa Nagy',
    detail: 'Assessment requested · Occupational therapy',
    action: 'Assess',
    icon: Target,
  },
  {
    name: 'Omar Ali Abo Elkheir',
    detail: 'Plan schedule · Awaiting family review',
    action: 'Review',
    icon: CalendarDays,
  },
]

const activity = [
  ['Session 08 completed', '28 Nov 2026 · Amro Mahmoud · PT'],
  ['Family observation received', '27 Nov 2026 · Awaiting clinician review'],
  ['Home plan shared', '25 Nov 2026 · Revision 02'],
  ['Care plan approved', '15 Nov 2026 · Clinical team'],
]

export default function TherapistDashboard() {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Therapist workspace</span>
          <h1>A clear view of your day.</h1>
          <p className="subheading">Tuesday, 1 December 2026 · Green Kiddie Care</p>
        </div>
        <div className="heading-actions">
          <Link className="btn" to="/clinical-patients">
            <Search className="icon" /> Find a patient
          </Link>
        </div>
      </div>

      <div className="banner dark">
        <span className="card-icon"><CalendarDays className="icon" /></span>
        <div>
          <h3>Your next session starts at 10:30 AM</h3>
          <p>Jana Mohamed Ismail · Physiotherapy · Room 02</p>
        </div>
        <Link className="btn secondary" to="/clinical-patients/GKC-00428/evaluate">
          <ChevronRight className="icon" /> Open session
        </Link>
      </div>

      <div className="grid four metrics">
        {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </div>

      <div className="grid asymmetric">
        <section className="card" aria-labelledby="therapist-session-list-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="therapist-session-list-heading">Your session list</h2>
            </div>
            <Link className="link-button" to="/clinical-scheduling">View all</Link>
          </div>
          {sessions.map(({ name, detail, action, icon: Icon }, index) => (
            <div className="list-row" key={name}>
              {index === 0
                ? <span className="date-tile">10<small>30 AM</small></span>
                : <span className="card-icon"><Icon className="icon" /></span>}
              <div className="row-content">
                <h3>{name}</h3>
                <p>{detail}</p>
              </div>
              <Link className="btn secondary small" to={`/clinical-patients/GKC-00428/evaluate`}>
                {action}
              </Link>
            </div>
          ))}
        </section>

        <section className="card" aria-labelledby="therapist-care-activity-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><ChartColumn className="icon" /></span>
              <h2 id="therapist-care-activity-heading">Care activity</h2>
            </div>
          </div>
          <div className="timeline">
            {activity.map(([title, detail]) => (
              <div className="timeline-item" key={title}>
                <span className="timeline-dot" />
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="support-grid">
        <Link className="support-link" to="/clinical-patients">
          <UserRoundPlus className="icon" /> Patient directory
        </Link>
        <Link className="support-link" to="/clinical-plans-goals">
          <Target className="icon" /> Assessments &amp; care plans
        </Link>
        <Link className="support-link" to="/family-messages">
          <MessageCircle className="icon" /> Family communication
        </Link>
      </div>
    </>
  )
}
