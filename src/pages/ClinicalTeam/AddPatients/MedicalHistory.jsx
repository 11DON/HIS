import { FileText, Plus, Search, UserRound } from 'lucide-react'

export default function MedicalHistory({
  conditions,
  onConditionChange,
  surgeries,
  onSurgeryChange,
  onAddSurgery,
  disorders,
  onDisorderChange,
  labs,
  onLabChange,
}) {
  const conditionFields = [
    ['frequentColds', 'Frequent colds / respiratory illnesses / lung conditions'],
    ['frequentStrep', 'Frequent strep throat / sore throat / tonsil or adenoid removal'],
    ['hormonalProblem', 'Hormonal problem'],
    ['frequentEarInfections', 'Frequent ear infections / hearing loss / ear disorder'],
    ['allergiesAsthma', 'Allergies or asthma'],
    ['heartCondition', 'Heart condition'],
    ['anemia', 'Anemia / blood disorder'],
    ['musculoskeletal', 'Musculoskeletal disorders (muscles, joint or bone)'],
    ['skinDisorder', 'Skin disorder / eczema'],
    ['stomachPain', 'Stomach pain / vomiting / constipation'],
    ['communicableDiseases', 'Communicable diseases (CMV, MRSA, HIV, etc)'],
    ['headInjuries', 'Head injuries or concussions'],
    ['kidneyProblems', 'Kidney / urinary problems or infections'],
    ['childhoodIllness', 'Major childhood illness (pox, croup, measles, mumps, meningitis, etc.)'],
  ]
  const labFields = [
    ['xRay', 'X-ray'], ['ctScan', 'CT scan'], ['eeg', 'EEG'], ['vep', 'VEP'],
    ['cbc', 'CBC'], ['fecalAnalysis', 'Fecal analysis'], ['mri', 'MRI'],
    ['emgNcv', 'EMG/NCV'], ['ctScaneogram', 'CT-scaneogram'], ['abr', 'ABR'],
    ['erg', 'ERG'], ['geneticInvestigations', 'Genetic investigations'],
    ['urineAnalysis', 'Urine analysis'],
  ]

  return (
    <>
      <section className="card" id="patient-intake" aria-labelledby="medical-conditions-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><FileText className="icon" /></span>
            <h2 id="medical-conditions-heading">Medical conditions</h2>
          </div>
        </div>
        <div className="form-grid">
          {conditionFields.map(([field, label]) => (
            <label className="field checkbox" key={field}>
              <input type="checkbox" checked={conditions[field]} onChange={(event) => onConditionChange(field, event.target.checked)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="card" aria-labelledby="surgical-history-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><Plus className="icon" /></span>
            <h2 id="surgical-history-heading">Surgical history</h2>
          </div>
        </div>
        {surgeries.map((surgery, index) => (
          <div className="form-grid" key={index} style={{ marginBottom: index === surgeries.length - 1 ? 0 : '18px' }}>
            <label className="field">
              <span>Surgery name</span>
              <input value={surgery.name} onChange={(event) => onSurgeryChange(index, 'name', event.target.value)} />
            </label>
            <label className="field">
              <span>Reason for surgery</span>
              <input value={surgery.reason} onChange={(event) => onSurgeryChange(index, 'reason', event.target.value)} />
            </label>
          </div>
        ))}
        <div className="actions" style={{ justifyContent: 'flex-end', marginTop: '16px' }}>
          <button type="button" className="btn secondary" onClick={onAddSurgery}>
            <Plus className="icon" /> Add another surgery
          </button>
        </div>
      </section>

      <section className="card" aria-labelledby="associated-disorders-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><UserRound className="icon" /></span>
            <h2 id="associated-disorders-heading">Associated disorders</h2>
          </div>
        </div>
        <div className="form-grid">
          <label className="field checkbox">
            <input
              type="checkbox"
              checked={disorders.intellectualDisability}
              onChange={(event) => onDisorderChange('intellectualDisability', event.target.checked)}
            />
            <span>Intellectual disability (source: mental retardation)</span>
          </label>
          <label className="field">
            <span>Other associated disorders</span>
            <select
              multiple
              size="5"
              value={disorders.otherDisorders}
              onChange={(event) => onDisorderChange(
                'otherDisorders',
                Array.from(event.target.selectedOptions, (option) => option.value)
              )}
            >
              <option>Vision</option><option>Hearing</option><option>Speech</option>
              <option>Cerebral palsy</option><option>Autism spectrum disorder</option>
            </select>
          </label>
        </div>
      </section>

      <section className="card" aria-labelledby="labs-investigations-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><Search className="icon" /></span>
            <h2 id="labs-investigations-heading">Labs &amp; investigations</h2>
          </div>
        </div>
        <div className="form-grid">
          {labFields.map(([field, label]) => (
            <label className="field checkbox" key={field}>
              <input type="checkbox" checked={labs[field]} onChange={(event) => onLabChange(field, event.target.checked)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </section>
    </>
  )
}
