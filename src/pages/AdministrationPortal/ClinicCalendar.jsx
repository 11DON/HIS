import { useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight, House, Plus, Save } from 'lucide-react'
import { Link } from 'react-router-dom'

const initialHolidays = [
  '2026-01-01',
  '2026-01-07',
  '2026-01-25',
  '2026-02-17',
  '2026-03-21',
  '2026-03-22',
  '2026-03-23',
].map((date) => ({ date, description: 'Organization closure · Example' }))

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function ClinicCalendar() {
  const [month, setMonth] = useState(() => new Date(2026, 11, 1))
  const [selectedDate, setSelectedDate] = useState(() => toDateKey(new Date(2026, 11, 3)))
  const [holidays, setHolidays] = useState(initialHolidays)
  const [saved, setSaved] = useState(false)

  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const firstWeekday = new Date(year, monthIndex, 1).getDay()
  const monthLabel = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const holidayDates = new Set(holidays.map(({ date }) => date))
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
    setSaved(false)
  }

  function addSelectedDate() {
    if (holidayDates.has(selectedDate)) return

    setHolidays((current) => [...current, {
      date: selectedDate,
      description: 'Organization closure · Example',
    }].sort((a, b) => a.date.localeCompare(b.date)))
    setSaved(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>Organization calendar</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <div className="grid two">
        <section className="card" aria-labelledby="clinic-calendar-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Calendar className="icon" /></span>
              <h2 id="clinic-calendar-heading">Clinic calendar</h2>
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
              <span className="weekday" key={`${day}-${index}`} aria-hidden="true">
                {day}
              </span>
            ))}
            {cells.map((cell) => {
              if (!cell.date) return <span key={cell.key} aria-hidden="true" />

              const dateKey = toDateKey(cell.date)
              const isSelected = dateKey === selectedDate
              const isRegularClosure = [1, 4].includes(cell.date.getDay())
              const hasHoliday = holidayDates.has(dateKey)
              const className = [
                isRegularClosure || hasHoliday ? 'has-event' : '',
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
                  onClick={() => {
                    setSelectedDate(dateKey)
                    setSaved(false)
                  }}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>

          <div className="actions" style={{ justifyContent: 'flex-end', marginTop: 20 }}>
            <button
              type="button"
              className="btn secondary"
              onClick={addSelectedDate}
              disabled={holidayDates.has(selectedDate)}
            >
              <Plus className="icon" />
              {holidayDates.has(selectedDate) ? 'Date is already a holiday' : 'Add selected date as holiday'}
            </button>
          </div>
        </section>

        <section className="card" aria-labelledby="holiday-dates-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Calendar className="icon" /></span>
              <h2 id="holiday-dates-heading">Holiday dates</h2>
            </div>
          </div>

          <div>
            {holidays.map((holiday) => (
              <div className="list-row" key={holiday.date}>
                <div className="row-content">
                  <h3>{holiday.date}</h3>
                  <p>{holiday.description}</p>
                </div>
                <span className="badge neutral">Closed</span>
              </div>
            ))}
          </div>

          <div className="card-head" style={{ margin: '22px 0 0' }}>
            <small>{saved ? 'Draft saved in this open prototype' : 'Changes stay in this open prototype'}</small>
            <button type="button" className="btn" onClick={() => setSaved(true)}>
              <Save className="icon" /> Save draft
            </button>
          </div>
        </section>
      </div>
    </>
  )
}
