import { FileText } from 'lucide-react'

export default function IepAvailability({ availability, onChange }) {
  return (
    <section className="card" id="patient-intake">
      <div className="card-head">
        <div className="card-head-title">
          <span className="card-icon"><FileText className="icon" /></span>
          <h2>5 · IEP availability</h2>
        </div>
      </div>
      <table className="schedule-table" aria-label="Weekly IEP availability">
        <thead>
          <tr><th>Available day</th><th>From</th><th>To</th></tr>
        </thead>
        <tbody>
          {Object.keys(availability).map((day) => {
            const value = availability[day]
            return (
              <tr key={day}>
                <td>
                  <label className="field checkbox">
                    <input type="checkbox" checked={value.enabled} onChange={(event) => onChange(day, 'enabled', event.target.checked)} />
                    <span>{day}</span>
                  </label>
                </td>
                <td>
                  <label className="sr-only" htmlFor={`iep-${day}-from`}>{day} from</label>
                  <input id={`iep-${day}-from`} type="time" value={value.from} disabled={!value.enabled} onChange={(event) => onChange(day, 'from', event.target.value)} />
                </td>
                <td>
                  <label className="sr-only" htmlFor={`iep-${day}-to`}>{day} to</label>
                  <input id={`iep-${day}-to`} type="time" value={value.to} disabled={!value.enabled} onChange={(event) => onChange(day, 'to', event.target.value)} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p style={{ marginTop: '16px', fontSize: '11px', color: 'var(--muted)' }}>
        Weekly availability · Africa/Cairo · Gregorian calendar
      </p>
    </section>
  )
}
