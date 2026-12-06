import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Check, ChevronLeft, ChevronRight, CircleDot, Plus, Save, Target, Trash2, X } from 'lucide-react'

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const appointmentDays = new Set([3, 7, 10, 14, 17, 21, 24, 28])

function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function PlanScheduling() {
  const [serviceDomain, setServiceDomain] = useState('Physiotherapy (PT)')
  const [therapist, setTherapist] = useState('Amro Mahmoud')
  const [startDate, setStartDate] = useState('2026-11-15')
  const [startAt, setStartAt] = useState('Week 1')
  const [sessionDetailsOpen, setSessionDetailsOpen] = useState(false)
  const [changeDateOpen, setChangeDateOpen] = useState(false)
  const [sessionDate, setSessionDate] = useState('2026-12-03')
  const [changeDateDraft, setChangeDateDraft] = useState('2026-12-03')
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(2026, 11, 1))
  const sessionDetailsDialogRef = useRef(null)
  const changeDateDialogRef = useRef(null)
  const calendarYear = calendarMonth.getFullYear()
  const calendarMonthIndex = calendarMonth.getMonth()
  const daysInMonth = new Date(calendarYear, calendarMonthIndex + 1, 0).getDate()
  const firstWeekday = new Date(calendarYear, calendarMonthIndex, 1).getDay()
  const monthLabel = calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const calendarCells = [
    ...Array.from({ length: firstWeekday }, (_, index) => ({ key: `empty-${index}` })),
    ...Array.from({ length: daysInMonth }, (_, index) => ({
      date: new Date(calendarYear, calendarMonthIndex, index + 1),
      day: index + 1,
    })),
  ]
  const sessionDateLabel = new Date(`${sessionDate}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  useEffect(() => {
    const dialog = sessionDetailsDialogRef.current
    if (!dialog) return

    if (sessionDetailsOpen && !dialog.open) dialog.showModal()
    if (!sessionDetailsOpen && dialog.open) dialog.close()
  }, [sessionDetailsOpen])

  useEffect(() => {
    const dialog = changeDateDialogRef.current
    if (!dialog) return

    if (changeDateOpen && !dialog.open) dialog.showModal()
    if (!changeDateOpen && dialog.open) dialog.close()
  }, [changeDateOpen])

  function openSessionDetails() {
    setChangeDateDraft(sessionDate)
    setSessionDetailsOpen(true)
  }

  function openChangeDate() {
    setChangeDateDraft(sessionDate)
    setChangeDateOpen(true)
  }

  function applyDateChange() {
    setSessionDate(changeDateDraft)
    const date = new Date(`${changeDateDraft}T12:00:00`)
    setCalendarMonth(new Date(date.getFullYear(), date.getMonth(), 1))
    setSessionDetailsOpen(false)
    setChangeDateOpen(false)
  }

  function moveCalendarMonth(offset) {
    const nextMonth = new Date(calendarYear, calendarMonthIndex + offset, 1)
    setCalendarMonth(nextMonth)
    const nextDate = toDateKey(nextMonth)
    setSessionDate(nextDate)
    setChangeDateDraft(nextDate)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinical workspace</span>
          <h1>Plan scheduling</h1>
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

      <section className="card" aria-labelledby="schedule-care-plan-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><Target className="icon" /></span>
            <h2 id="schedule-care-plan-heading">Schedule the care plan</h2>
          </div>
        </div>

        <div className="key-values">
          <div className="key-value">
            <small>Frequency</small>
            <b>2 sessions per week</b>
          </div>
          <div className="key-value">
            <small>Duration</small>
            <b>12 weeks</b>
          </div>
          <div className="key-value">
            <small>Service domain</small>
            <b>Physiotherapy (PT)</b>
          </div>
          <div className="key-value">
            <small>Revision</small>
            <b>02 · Draft example</b>
          </div>
          <div className="key-value">
            <small>Diagnosis (draft)</small>
            <b>Spastic diplegic cerebral palsy · G80.1</b>
          </div>
          <div className="key-value">
            <small>Owner</small>
            <b>Amro Mahmoud</b>
          </div>
        </div>

        <div
          style={{
            marginTop: '18px',
            padding: '13px',
            background: '#f7faf5',
            borderInlineStart: '2px solid #b8d88a',
            fontSize: '12px',
          }}
        >
          <strong>Interventions</strong>
          <p style={{ marginTop: '6px' }}>
            Functional gait training, dynamic balance activities, therapeutic stretching, and caregiver training for the home exercise program. Draft plan awaiting clinical review.
          </p>
        </div>

        <div className="divider" />

        <div className="form-grid">
          <label className="field">
            <span>Service domain</span>
            <select value={serviceDomain} onChange={(event) => setServiceDomain(event.target.value)}>
              <option>Physiotherapy (PT)</option>
              <option>Occupational therapy (OT)</option>
              <option>Speech-language pathology (SLP)</option>
            </select>
          </label>
          <label className="field">
            <span>Therapist</span>
            <select value={therapist} onChange={(event) => setTherapist(event.target.value)}>
              <option>Amro Mahmoud</option>
              <option>Salma Hassan</option>
              <option>Mariam Adel</option>
            </select>
          </label>
          <label className="field">
            <span>Start date</span>
            <input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
          </label>
          <label className="field">
            <span>Start at</span>
            <select value={startAt} onChange={(event) => setStartAt(event.target.value)}>
              <option>Week 1</option>
              <option>Week 2</option>
              <option>Week 3</option>
              <option>Week 4</option>
            </select>
          </label>
        </div>

        <div className="actions" style={{ justifyContent: 'flex-end', marginTop: '20px' }}>
          <button type="button" className="btn secondary">
            <Plus className="icon" /> Add goal to schedule
          </button>
          <button type="button" className="btn secondary">
            <Trash2 className="icon" /> Remove allocation
          </button>
          <button type="button" className="btn" onClick={openSessionDetails}>
            <CalendarDays className="icon" /> View session details
          </button>
        </div>
      </section>

      <section className="card" aria-labelledby="schedule-goals-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><Target className="icon" /></span>
            <h2 id="schedule-goals-heading">Goals</h2>
          </div>
        </div>
        <div className="tree">
          <details open>
            <summary>
              LTG 1 · Independent mobility <span className="badge neutral">12 weeks</span>
            </summary>
            <details open>
              <summary>STG 1.1 · Ankle flexibility · 4 weeks</summary>
              <div className="tree-leaf"><Check className="icon" /> Animal Walks</div>
              <div className="tree-leaf"><Check className="icon" /> Incline Board Play</div>
            </details>
            <details open>
              <summary>STG 1.2 · Static standing balance · 8 weeks</summary>
              <div className="tree-leaf"><CircleDot className="icon" /> Balloon Tap</div>
              <div className="tree-leaf"><CircleDot className="icon" /> High-Low Toy Sorting</div>
            </details>
          </details>
          <details>
            <summary>LTG 2 · Floor-to-stand transitions · 6 weeks</summary>
            <details open>
              <summary>STG 2.1 · Transitional strength</summary>
              <div className="tree-leaf"><CircleDot className="icon" /> Knight&apos;s Treasure Hunt</div>
              <div className="tree-leaf"><CircleDot className="icon" /> Bench Push-to-Stand</div>
            </details>
          </details>
        </div>
      </section>

      <section className="card" aria-labelledby="overall-schedule-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><CalendarDays className="icon" /></span>
            <h2 id="overall-schedule-heading">Overall schedule</h2>
          </div>
        </div>
        <div
          style={{
            border: '1px dashed #d5e2d5',
            borderRadius: '9px',
            padding: '15px',
            color: 'var(--muted)',
            fontSize: '12px',
          }}
        >
          No goal allocation in the current draft. Add a goal to preview the schedule.
        </div>
      </section>

      <div className="grid asymmetric">
        <section className="card" aria-labelledby="session-details-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="session-details-heading">Session details</h2>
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
              <b>{therapist}</b>
            </div>
            <div className="key-value">
              <small>Location</small>
              <b>Room 3 · Heliopolis clinic</b>
            </div>
            <div className="key-value">
              <small>Status</small>
              <b>Awaiting review</b>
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
            <button type="button" className="btn secondary" onClick={openChangeDate}>Change date</button>
          </div>
        </section>

        <section className="card" aria-labelledby="schedule-calendar-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><CalendarDays className="icon" /></span>
              <h2 id="schedule-calendar-heading">Calendar</h2>
            </div>
          </div>
          <div className="calendar-heading">
            <button type="button" aria-label="Previous month" onClick={() => moveCalendarMonth(-1)}>
              <ChevronLeft className="icon" />
            </button>
            <b>{monthLabel}</b>
            <button type="button" aria-label="Next month" onClick={() => moveCalendarMonth(1)}>
              <ChevronRight className="icon" />
            </button>
          </div>
          <div className="calendar">
            {weekdays.map((day, index) => (
              <span className="weekday" key={`${day}-${index}`} aria-hidden="true">{day}</span>
            ))}
            {calendarCells.map((cell) => {
              if (!cell.date) return <span key={cell.key} aria-hidden="true" />

              const dateKey = toDateKey(cell.date)
              const selected = dateKey === sessionDate
              const hasAppointment = calendarYear === 2026
                && calendarMonthIndex === 11
                && appointmentDays.has(cell.day)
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
                  onClick={() => {
                    setSessionDate(dateKey)
                    setChangeDateDraft(dateKey)
                  }}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>
          <small>Selected date changes the session preview only.</small>
        </section>
      </div>

      <div className="actions" style={{ justifyContent: 'space-between', marginTop: '20px' }}>
        <small>Changes stay in this open prototype</small>
        <div className="actions">
          <button type="button" className="btn">
            <Check className="icon" /> Send schedule for review
          </button>
          <button type="button" className="btn secondary">
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>

      <dialog
        ref={sessionDetailsDialogRef}
        aria-labelledby="session-schedule-details-heading"
        onClose={() => setSessionDetailsOpen(false)}
        onClick={(event) => {
          if (event.target === sessionDetailsDialogRef.current) setSessionDetailsOpen(false)
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="session-schedule-details-heading">Session schedule details</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Close session schedule details"
            onClick={() => setSessionDetailsOpen(false)}
          >
            <X className="icon" />
          </button>
        </div>
        <div className="modal-body">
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
              <b>{therapist}</b>
            </div>
            <div className="key-value">
              <small>Location</small>
              <b>Room 3 · Heliopolis clinic</b>
            </div>
            <div className="key-value">
              <small>Status</small>
              <b>Awaiting review</b>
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
          <div className="divider" />
          <label className="field">
            <span>Change date</span>
            <input
              type="date"
              value={changeDateDraft}
              onChange={(event) => setChangeDateDraft(event.target.value)}
            />
          </label>
        </div>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={() => setSessionDetailsOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn" onClick={applyDateChange}>
              <Save className="icon" /> Apply date change
            </button>
          </div>
        </div>
      </dialog>

      <dialog
        ref={changeDateDialogRef}
        aria-labelledby="change-session-date-heading"
        onClose={() => setChangeDateOpen(false)}
        onClick={(event) => {
          if (event.target === changeDateDialogRef.current) setChangeDateOpen(false)
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="change-session-date-heading">Change session date</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Close change session date"
            onClick={() => setChangeDateOpen(false)}
          >
            <X className="icon" />
          </button>
        </div>
        <form id="change-session-date-form" onSubmit={(event) => {
          event.preventDefault()
          applyDateChange()
        }}>
          <div className="modal-body">
            <label className="field">
              <span>New session date *</span>
              <input
                type="date"
                required
                value={changeDateDraft}
                onChange={(event) => setChangeDateDraft(event.target.value)}
              />
            </label>
          </div>
        </form>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={() => setChangeDateOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn" form="change-session-date-form">
              <Save className="icon" /> Apply date change
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
