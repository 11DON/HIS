import { Plus, UserRound } from 'lucide-react'

export default function Guardians({ guardians, onChange, onAdd }) {
  return (
    <>
      {guardians.map((guardian, index) => (
        <section className="card" id="patient-intake" aria-labelledby={`guardian-heading-${index}`} key={index}>
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><UserRound className="icon" /></span>
              <h2 id={`guardian-heading-${index}`}>Guardian {index + 1}</h2>
            </div>
          </div>
          <div className="form-grid">
            <label className="field">
              <span>Guardian name (English) *</span>
              <input value={guardian.englishName} onChange={(event) => onChange(index, 'englishName', event.target.value)} />
            </label>
            <label className="field" dir="rtl">
              <span>اسم ولي الأمر (العربي)</span>
              <input value={guardian.arabicName} onChange={(event) => onChange(index, 'arabicName', event.target.value)} />
            </label>
            <label className="field">
              <span>Nationality</span>
              <select value={guardian.nationality} onChange={(event) => onChange(index, 'nationality', event.target.value)}>
                <option>Egypt</option><option>Jordan</option><option>Saudi Arabia</option><option>United Arab Emirates</option>
              </select>
            </label>
            <label className="field">
              <span>National / passport ID</span>
              <input value={guardian.nationalId} onChange={(event) => onChange(index, 'nationalId', event.target.value)} />
            </label>
            <label className="field">
              <span>Birth date</span>
              <input type="date" value={guardian.birthDate} onChange={(event) => onChange(index, 'birthDate', event.target.value)} />
            </label>
            <label className="field">
              <span>Relationship</span>
              <select value={guardian.relationship} onChange={(event) => onChange(index, 'relationship', event.target.value)}>
                <option>Father</option><option>Mother</option><option>Sibling</option><option>Grandparent</option><option>Other</option>
              </select>
            </label>
            <label className="field">
              <span>Phone</span>
              <input type="tel" value={guardian.phone} onChange={(event) => onChange(index, 'phone', event.target.value)} />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" value={guardian.email} onChange={(event) => onChange(index, 'email', event.target.value)} />
            </label>
            <label className="field checkbox">
              <input type="checkbox" checked={guardian.canAccess} onChange={(event) => onChange(index, 'canAccess', event.target.checked)} />
              <span>Can access system</span>
            </label>
          </div>
        </section>
      ))}
      <div className="actions" style={{ justifyContent: 'flex-end', marginTop: '16px', marginBottom: '16px' }}>
        <button type="button" className="btn secondary" onClick={onAdd}>
          <Plus className="icon" />
          Add another guardian
        </button>
      </div>
    </>
  )
}
