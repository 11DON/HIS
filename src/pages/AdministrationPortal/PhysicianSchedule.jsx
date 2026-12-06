import { useState } from 'react'
import { Calendar, House, Save } from 'lucide-react'
import { Link } from 'react-router-dom'
import PhysicianContext from '../../components/PhysicianContext'

const clinicOptions = ['6th October', 'Heliopolis', 'Green Kiddie Care']
const roleOptions = ['Therapist', 'Senior therapist', 'Clinic administrator']

export default function PhysicianSchedule({
  physician,
  roleAssignment,
  onSave,
  onCancel,
  returnLabel,
}) {
  const [clinic, setClinic] = useState(roleAssignment.clinic)
  const [role, setRole] = useState(roleAssignment.role)
  const [active, setActive] = useState(roleAssignment.active)
  const [schedule, setSchedule] = useState(() =>
    roleAssignment.schedule.map((day) => ({ ...day }))
  )
  const [scheduleVisible, setScheduleVisible] = useState(true)

  const invalidDays = schedule.filter((day) => day.available && day.from >= day.to)

  function updateDay(dayName, field, value) {
    setSchedule((current) => current.map((day) =>
      day.day === dayName ? { ...day, [field]: value } : day
    ))
  }

  function save(event) {
    event.preventDefault()
    if (invalidDays.length) return

    onSave({
      ...roleAssignment,
      clinic,
      role,
      active,
      schedule,
    })
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>Physician schedule</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <button type="button" className="btn secondary" onClick={onCancel}>{returnLabel}</button>
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <PhysicianContext physician={physician} />

      <form onSubmit={save}>
        <section className="card" style={{ marginTop: 20 }} aria-labelledby="clinic-roles-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Calendar className="icon" /></span>
              <h2 id="clinic-roles-heading">Clinic roles</h2>
            </div>
          </div>

          <div className="form-grid">
            <label className="field">
              <span>Clinic</span>
              <select value={clinic} onChange={(event) => setClinic(event.target.value)}>
                {clinicOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Role</span>
              <select value={role} onChange={(event) => setRole(event.target.value)}>
                {roleOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          </div>

          <label className="field checkbox" style={{ marginTop: 12 }}>
            <input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} />
            <span>Active</span>
          </label>

          <div className="actions" style={{ marginTop: 24 }}>
            <button
              type="button"
              className="btn secondary small"
              aria-expanded={scheduleVisible}
              onClick={() => setScheduleVisible((current) => !current)}
            >
              <Calendar className="icon" /> Weekly schedule
            </button>
          </div>

          {scheduleVisible && (
            <div className="table-wrap" style={{ marginTop: 18 }}>
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Available day</th>
                    <th>From</th>
                    <th>To</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((day) => (
                    <tr key={day.day}>
                      <td>
                        <label className="schedule-day">
                          <input
                            type="checkbox"
                            checked={day.available}
                            onChange={(event) => updateDay(day.day, 'available', event.target.checked)}
                          />
                          <span>{day.day}</span>
                        </label>
                      </td>
                      <td>
                        <label className="field">
                          <span>{day.day} from</span>
                          <input
                            type="time"
                            required={day.available}
                            disabled={!day.available}
                            value={day.from}
                            onChange={(event) => updateDay(day.day, 'from', event.target.value)}
                          />
                        </label>
                      </td>
                      <td>
                        <label className="field">
                          <span>{day.day} to</span>
                          <input
                            type="time"
                            required={day.available}
                            disabled={!day.available}
                            value={day.to}
                            onChange={(event) => updateDay(day.day, 'to', event.target.value)}
                          />
                        </label>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {invalidDays.length > 0 && (
            <p className="validation" role="alert">
              End time must be after start time for each available day.
            </p>
          )}

          <div className="card-head" style={{ margin: '22px 0 0' }}>
            <small>Changes stay in this open prototype</small>
            <div className="actions" style={{ marginTop: 0 }}>
              <button type="button" className="btn secondary" onClick={onCancel}>Cancel</button>
              <button type="submit" className="btn" disabled={invalidDays.length > 0}>
                <Save className="icon" /> Save draft
              </button>
            </div>
          </div>
        </section>
      </form>
    </>
  )
}
