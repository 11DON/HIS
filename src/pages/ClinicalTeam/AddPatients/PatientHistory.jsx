import { FileText, UserRound } from 'lucide-react'

export default function PatientHistory({ data, onChange }) {
  return (
    <>
      <section className="card" id="patient-intake" aria-labelledby="present-history-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><FileText className="icon" /></span>
            <h2 id="present-history-heading">Present history</h2>
          </div>
        </div>
        <div className="form-grid">
          <label className="field">
            <span>Reason for referral</span>
            <textarea value={data.reasonForReferral} onChange={(event) => onChange('reasonForReferral', event.target.value)} />
          </label>
          <label className="field">
            <span>Chief complaint</span>
            <textarea value={data.chiefComplaint} onChange={(event) => onChange('chiefComplaint', event.target.value)} />
          </label>
          <label className="field wide">
            <span>History</span>
            <textarea value={data.history} onChange={(event) => onChange('history', event.target.value)} />
          </label>
        </div>
      </section>

      <section className="card" aria-labelledby="family-history-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><UserRound className="icon" /></span>
            <h2 id="family-history-heading">Family history</h2>
          </div>
        </div>
        <div className="form-grid">
          <label className="field checkbox">
            <input type="checkbox" checked={data.consanguinity} onChange={(event) => onChange('consanguinity', event.target.checked)} />
            <span>Consanguinity</span>
          </label>
          <label className="field checkbox">
            <input type="checkbox" checked={data.similarConditions} onChange={(event) => onChange('similarConditions', event.target.checked)} />
            <span>Similar conditions</span>
          </label>
          <label className="field wide">
            <span>Hereditofamilial disease</span>
            <textarea value={data.hereditaryDisease} onChange={(event) => onChange('hereditaryDisease', event.target.value)} />
          </label>
          <label className="field">
            <span>Number of siblings</span>
            <input type="number" min="0" value={data.numberOfSiblings} onChange={(event) => onChange('numberOfSiblings', event.target.value)} />
          </label>
          <label className="field">
            <span>Order of the patient</span>
            <input type="number" min="1" value={data.orderOfPatient} onChange={(event) => onChange('orderOfPatient', event.target.value)} />
          </label>
        </div>
      </section>

      <section className="card" aria-labelledby="obstetric-history-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><FileText className="icon" /></span>
            <h2 id="obstetric-history-heading">Obstetric history</h2>
          </div>
        </div>
        <div className="form-grid">
          <label className="field">
            <span>Prenatal</span>
            <textarea value={data.prenatal} onChange={(event) => onChange('prenatal', event.target.value)} />
          </label>
          <label className="field">
            <span>Perinatal</span>
            <textarea value={data.perinatal} onChange={(event) => onChange('perinatal', event.target.value)} />
          </label>
          <label className="field checkbox">
            <input type="checkbox" checked={data.cesarean} onChange={(event) => onChange('cesarean', event.target.checked)} />
            <span>Cesarean delivery</span>
          </label>
          <label className="field">
            <span>Assistance</span>
            <select value={data.assistance} onChange={(event) => onChange('assistance', event.target.value)}>
              <option>None</option><option>Instrumental</option><option>Resuscitation</option>
            </select>
          </label>
          <label className="field">
            <span>Presentation</span>
            <select value={data.presentation} onChange={(event) => onChange('presentation', event.target.value)}>
              <option>Head</option><option>Breech</option><option>Transverse</option>
            </select>
          </label>
          <label className="field">
            <span>Reason for cesarean</span>
            <input value={data.cesareanReason} onChange={(event) => onChange('cesareanReason', event.target.value)} />
          </label>
          <label className="field">
            <span>Labor duration (hour)</span>
            <input type="number" min="0" value={data.laborDuration} onChange={(event) => onChange('laborDuration', event.target.value)} />
          </label>
          <label className="field">
            <span>Delivery term</span>
            <select value={data.deliveryTerm} onChange={(event) => onChange('deliveryTerm', event.target.value)}>
              <option>Full term</option><option>Preterm</option><option>Post-term</option>
            </select>
          </label>
          <label className="field">
            <span>Week of delivery</span>
            <input type="number" min="0" value={data.weekOfDelivery} onChange={(event) => onChange('weekOfDelivery', event.target.value)} />
          </label>
          <label className="field">
            <span>Birth weight (kg)</span>
            <input type="number" min="0" step="0.1" value={data.birthWeight} onChange={(event) => onChange('birthWeight', event.target.value)} />
          </label>
        </div>
      </section>

      <section className="card" aria-labelledby="postnatal-history-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><FileText className="icon" /></span>
            <h2 id="postnatal-history-heading">Postnatal history</h2>
          </div>
        </div>
        <div className="form-grid">
          <label className="field checkbox">
            <input type="checkbox" checked={data.hospitalization} onChange={(event) => onChange('hospitalization', event.target.checked)} />
            <span>Hospitalization</span>
          </label>
          <label className="field">
            <span>Duration (days)</span>
            <input type="number" min="0" value={data.hospitalizationDuration} onChange={(event) => onChange('hospitalizationDuration', event.target.value)} />
          </label>
          <label className="field checkbox">
            <input type="checkbox" checked={data.convulsions} onChange={(event) => onChange('convulsions', event.target.checked)} />
            <span>Convulsions</span>
          </label>
          <label className="field checkbox">
            <input type="checkbox" checked={data.convulsionControlled} onChange={(event) => onChange('convulsionControlled', event.target.checked)} />
            <span>Is controlled</span>
          </label>
          <label className="field wide">
            <span>Other conditions / reason for hospitalization</span>
            <textarea value={data.hospitalizationReason} onChange={(event) => onChange('hospitalizationReason', event.target.value)} />
          </label>
        </div>
      </section>
    </>
  )
}
