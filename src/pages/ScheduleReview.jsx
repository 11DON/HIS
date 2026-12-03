import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Check, ChevronLeft, ChevronRight, Save, X } from 'lucide-react'

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const appointmentDays = new Set([3, 7, 10, 14, 17, 21, 24, 28])

function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function ScheduleReview() {
  const [month, setMonth] = useState(() => new Date(2026, 11, 1))
  const [selectedDate, setSelectedDate] = useState('2026-12-31')
  const [feedback, setFeedback] = useState('')
  const [changeDialogOpen, setChangeDialogOpen] = useState(false)
  const [changeReason, setChangeReason] = useState('')
  const [reasonError, setReasonError] = useState('')
  const changeDialogRef = useRef(null)

  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const firstWeekday = new Date(year, monthIndex, 1).getDay()
  const monthLabel = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const appointmentDate = new Date(`${selectedDate}T12:00:00`)
  const appointmentDateLabel = appointmentDate.toLocaleDateString('en-GB', {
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

  useEffect(() => {
    const dialog = changeDialogRef.current
    if (!dialog) return

    if (changeDialogOpen && !dialog.open) dialog.showModal()
    if (!changeDialogOpen && dialog.open) dialog.close()
  }, [changeDialogOpen])

  function moveMonth(offset) {
    const nextMonth = new Date(year, monthIndex + offset, 1)
    setMonth(nextMonth)
    setSelectedDate(toDateKey(nextMonth))
  }

  function saveChangeRequest(event) {
    event.preventDefault()
    if (!changeReason.trim()) {
      setReasonError('Enter a reason for the schedule change.')
      return
    }

    setReasonError('')
    setFeedback('Change request saved as a local draft.')
    setChangeDialogOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Your appointments</h1>
          <p className="subheading">Review the time and location before confirming.</p>
        </div>
      </div>

      <section className="patient-header" aria-label="Patient information">
        <div className="patient-avatar" aria-hidden="true">J</div>
        <div>
          <div className="patient-name">Jana Mohamed Ismail</div>
          <div className="patient-detail">
            <span>GKC-00428</span>
            <span>12/05/2023 · 3y 6m</span>
            <span>Female</span>
            <span className="badge">Active</span>
          </div>
        </div>
        <div className="patient-ar" lang="ar">جنى محمد إسماعيل</div>
      </section>

      <div className="grid asymmetric">
        <section className="card" aria-labelledby="appointment-details-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="appointment-details-heading">Appointment details</h2>
            </div>
          </div>

          <div className="key-values">
            <div className="key-value">
              <small>Date</small>
              <b>{appointmentDateLabel}</b>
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
              <b><span className="badge neutral">Awaiting review</span></b>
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

          <div className="actions" style={{ justifyContent: 'flex-end', marginTop: 22 }}>
            <button
              type="button"
              className="btn secondary"
              onClick={() => setChangeDialogOpen(true)}
            >
              Request a change
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => setFeedback('Schedule approved in this local preview.')}
            >
              <Check className="icon" />
              Approve schedule
            </button>
          </div>
          {feedback && <small role="status">{feedback}</small>}
        </section>

        <section className="card" aria-labelledby="appointment-calendar-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="appointment-calendar-heading">Calendar</h2>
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
              const isSelected = dateKey === selectedDate
              const hasAppointment = year === 2026 && monthIndex === 11 && appointmentDays.has(cell.day)
              const className = [
                hasAppointment ? 'has-event' : '',
                isSelected ? 'selected' : '',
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
                  aria-pressed={isSelected}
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

      <dialog
        ref={changeDialogRef}
        aria-labelledby="change-request-heading"
        onClose={() => setChangeDialogOpen(false)}
        onClick={(event) => {
          if (event.target === changeDialogRef.current) setChangeDialogOpen(false)
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="change-request-heading">Request a schedule change</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Close change request"
            onClick={() => setChangeDialogOpen(false)}
          >
            <X className="icon" />
          </button>
        </div>
        <form id="schedule-change-form" onSubmit={saveChangeRequest}>
          <div className="modal-body">
            <label className="field wide">
              <span>Reason for change *</span>
              <textarea
                rows={4}
                required
                value={changeReason}
                onChange={(event) => {
                  setChangeReason(event.target.value)
                  setReasonError('')
                }}
              />
            </label>
            {reasonError && <small role="alert">{reasonError}</small>}
          </div>
        </form>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={() => setChangeDialogOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="schedule-change-form" className="btn">
              <Save className="icon" /> Save draft
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
