import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, ChevronLeft, ChevronRight, Pencil } from 'lucide-react'

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const appointmentDays = new Set([3, 7, 10, 14, 17, 21, 24, 28])

function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function SessionCalendar() {
  const [month, setMonth] = useState(() => new Date(2026, 11, 1))
  const [selectedDate, setSelectedDate] = useState('2026-12-03')
  const [sessionStatus, setSessionStatus] = useState('Awaiting review')
  const [feedback, setFeedback] = useState('')

  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const firstWeekday = new Date(year, monthIndex, 1).getDay()
  const monthLabel = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const sessionDateLabel = new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const cells = [
    ...Array.from({ length: firstWeekday }, (_, index) => ({ key: `empty-${index}` })),
    ...Array.from({ length: daysInMonth }, (_, index) => ({
      date: new Date(year, monthIndex, index + 1),
      day: index + 1,
    })),
  ]

  function moveMonth(offset) {
    const nextMonth = new Date(year, monthIndex + offset, 1)
    setMonth(nextMonth)
    setSelectedDate(toDateKey(nextMonth))
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Therapist workspace</span>
          <h1>Session calendar</h1>
          <p className="subheading">Coordinate the plan, therapist, room, and weekly allocation.</p>
        </div>
      </div>

      <section className="patient-header" aria-label="Patient information">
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

      <div className="grid asymmetric">
        <section className="card" aria-labelledby="therapist-session-details-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="therapist-session-details-heading">Session details</h2>
            </div>
          </div>

          <div className="key-values">
            <div className="key-value">
              <small>Date</small>
              <b>{sessionDateLabel}</b>
            </div>
            <div className="key-value">
              <small>Session</small>
              <b>09 · Physiotherapy</b>
            </div>
            <div className="key-value">
              <small>Time</small>
              <b>10:00–10:30 AM · Africa/Cairo</b>
            </div>
            <div className="key-value">
              <small>Therapist</small>
              <b>Amro Mahmoud</b>
            </div>
            <div className="key-value">
              <small>Location</small>
              <b>Room 3 · Heliopolis clinic</b>
            </div>
            <div className="key-value">
              <small>Status</small>
              <b>{sessionStatus}</b>
            </div>
          </div>

          <div className="divider" />

          <div className="key-values">
            <div className="key-value">
              <small>Long-term goal</small>
              <b>Independent mobility</b>
              <div className="heading-actions">
                <span className="badge neutral">Animal Walks</span>
                <span className="badge neutral">Incline Board Play</span>
              </div>
            </div>
            <div className="key-value">
              <small>Short-term goal</small>
              <b>Ankle flexibility</b>
            </div>
          </div>

          <div className="actions" style={{ justifyContent: 'flex-end', marginTop: '22px' }}>
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setSessionStatus('No show')
                setFeedback('Session marked as no-show in this local preview.')
              }}
            >
              No show
            </button>
            <Link className="btn" to="/therapist-record-measures">
              <Pencil className="icon" /> Record session
            </Link>
          </div>
          {feedback && <small role="status">{feedback}</small>}
        </section>

        <section className="card" aria-labelledby="therapist-calendar-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="therapist-calendar-heading">Calendar</h2>
            </div>
          </div>

          <div className="calendar-heading">
            <button type="button" aria-label="Previous month" onClick={() => moveMonth(-1)}>
              <ChevronLeft className="icon" />
            </button>
            <b>{monthLabel}</b>
            <button type="button" aria-label="Next month" onClick={() => moveMonth(1)}>
              <ChevronRight className="icon" />
            </button>
          </div>

          <div className="calendar">
            {weekdays.map((day, index) => (
              <span className="weekday" key={`${day}-${index}`} aria-hidden="true">{day}</span>
            ))}
            {cells.map((cell) => {
              if (!cell.date) return <span key={cell.key} aria-hidden="true" />

              const dateKey = toDateKey(cell.date)
              const selected = dateKey === selectedDate
              const hasAppointment = year === 2026 && monthIndex === 11 && appointmentDays.has(cell.day)
              const className = [
                hasAppointment ? 'has-event' : '',
                selected ? 'selected' : '',
              ].filter(Boolean).join(' ')

              return (
                <button
                  type="button"
                  key={dateKey}
                  className={className}
                  aria-label={cell.date.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                  aria-pressed={selected}
                  onClick={() => setSelectedDate(dateKey)}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>
          <small>Selected date changes the appointment preview only.</small>
        </section>
      </div>
    </>
  )
}
