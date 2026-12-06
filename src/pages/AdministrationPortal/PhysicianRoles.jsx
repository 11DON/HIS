import { Calendar, House, Save } from 'lucide-react'
import { Link } from 'react-router-dom'
import PhysicianContext from '../../components/PhysicianContext'

const clinicOptions = ['6th October', 'Heliopolis', 'Green Kiddie Care']
const roleOptions = ['Therapist', 'Senior therapist', 'Clinic administrator']

export default function PhysicianRoles({
  physician,
  clinicRoles,
  onChange,
  onSave,
  onCancel,
  onOpenSchedule,
}) {

  function updateAssignment(index, field, value) {
    onChange((current) => current.map((assignment, assignmentIndex) =>
      assignmentIndex === index ? { ...assignment, [field]: value } : assignment
    ))
  }

  function save(event) {
    event.preventDefault()
    onSave(clinicRoles)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>Physician roles</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <button type="button" className="btn secondary" onClick={onCancel}>Back to physicians</button>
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

          {clinicRoles.map((assignment, index) => (
            <div key={`${assignment.clinic}-${index}`}>
              {index > 0 && <div className="divider" />}
              <div className="form-grid">
                <label className="field">
                  <span>Clinic</span>
                  <select
                    value={assignment.clinic}
                    onChange={(event) => updateAssignment(index, 'clinic', event.target.value)}
                  >
                    {clinicOptions.map((clinic) => <option key={clinic}>{clinic}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span>Role</span>
                  <select
                    value={assignment.role}
                    onChange={(event) => updateAssignment(index, 'role', event.target.value)}
                  >
                    {roleOptions.map((role) => <option key={role}>{role}</option>)}
                  </select>
                </label>
              </div>
              <label className="field checkbox" style={{ marginTop: 12 }}>
                <input
                  type="checkbox"
                  checked={assignment.active}
                  onChange={(event) => updateAssignment(index, 'active', event.target.checked)}
                />
                <span>Active</span>
              </label>
              <div className="actions" style={{ marginTop: 24 }}>
                <button
                  type="button"
                  className="btn secondary small"
                  onClick={() => onOpenSchedule(index)}
                >
                  <Calendar className="icon" /> Weekly schedule
                </button>
              </div>
            </div>
          ))}

          <div className="card-head" style={{ margin: '22px 0 0' }}>
            <small>Changes stay in this open prototype</small>
            <div className="actions" style={{ marginTop: 0 }}>
              <button type="button" className="btn secondary" onClick={onCancel}>Cancel</button>
              <button type="submit" className="btn">
                <Save className="icon" /> Save draft
              </button>
            </div>
          </div>
        </section>
      </form>
    </>
  )
}
