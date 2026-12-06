import { UserRound } from 'lucide-react'

export default function MainData({ data, onChange }) {
  return (
    <section className="card" id="patient-intake" aria-labelledby="main-data-heading">
      <div className="card-head">
        <div className="card-head-title">
          <span className="card-icon"><UserRound className="icon" /></span>
          <h2 id="main-data-heading">1 · Main data</h2>
        </div>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Patient name (English) *</span>
          <input value={data.patientName} onChange={(event) => onChange('patientName', event.target.value)} />
        </label>
        <label className="field" dir="rtl">
          <span>اسم المريض بالعربي *</span>
          <input value={data.arabicName} onChange={(event) => onChange('arabicName', event.target.value)} />
        </label>
        <label className="field">
          <span>Nationality</span>
          <select value={data.nationality} onChange={(event) => onChange('nationality', event.target.value)}>
            <option>Egypt</option><option>Jordan</option><option>Saudi Arabia</option><option>United Arab Emirates</option>
          </select>
        </label>
        <label className="field">
          <span>National / passport ID</span>
          <input value={data.nationalId} onChange={(event) => onChange('nationalId', event.target.value)} />
        </label>
        <label className="field">
          <span>Birth date *</span>
          <input type="date" value={data.birthDate} onChange={(event) => onChange('birthDate', event.target.value)} />
        </label>
        <label className="field">
          <span>Gender</span>
          <select value={data.gender} onChange={(event) => onChange('gender', event.target.value)}>
            <option>Female</option><option>Male</option><option>Other</option>
          </select>
        </label>
        <label className="field">
          <span>Country</span>
          <select value={data.country} onChange={(event) => onChange('country', event.target.value)}>
            <option>Egypt</option><option>Jordan</option><option>Saudi Arabia</option><option>United Arab Emirates</option>
          </select>
        </label>
        <label className="field">
          <span>Governorate</span>
          <select value={data.governorate} onChange={(event) => onChange('governorate', event.target.value)}>
            <option>Alexandria</option><option>Cairo</option><option>Giza</option>
          </select>
        </label>
        <label className="field">
          <span>Area</span>
          <input value={data.area} onChange={(event) => onChange('area', event.target.value)} />
        </label>
        <label className="field">
          <span>Address</span>
          <textarea value={data.address} onChange={(event) => onChange('address', event.target.value)} />
        </label>
        <label className="field">
          <span>Onboarding date</span>
          <input type="date" value={data.onboardingDate} onChange={(event) => onChange('onboardingDate', event.target.value)} />
        </label>
        <label className="field">
          <span>School name</span>
          <input value={data.schoolName} onChange={(event) => onChange('schoolName', event.target.value)} />
        </label>
        <label className="field">
          <span>Grade</span>
          <input value={data.grade} onChange={(event) => onChange('grade', event.target.value)} />
        </label>
      </div>
    </section>
  )
}
