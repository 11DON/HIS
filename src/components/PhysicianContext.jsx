import { UserPlus } from 'lucide-react'

export default function PhysicianContext({ physician }) {
  return (
    <section className="card" aria-labelledby="physician-context-heading">
      <div className="card-head">
        <div className="card-head-title">
          <span className="card-icon"><UserPlus className="icon" /></span>
          <h2 id="physician-context-heading">Physician context</h2>
        </div>
      </div>
      <div className="key-values">
        <div className="key-value">
          <small>Physician</small>
          <b>{physician.name}{physician.arabicName ? ` · ${physician.arabicName}` : ''}</b>
        </div>
        <div className="key-value">
          <small>Employment</small>
          <b>{physician.employment}</b>
        </div>
        <div className="key-value">
          <small>Phone</small>
          <b>{physician.phone || 'Not provided'}</b>
        </div>
        <div className="key-value">
          <small>Status</small>
          <b>{physician.active ? 'Active' : 'Inactive'}</b>
        </div>
      </div>
    </section>
  )
}
