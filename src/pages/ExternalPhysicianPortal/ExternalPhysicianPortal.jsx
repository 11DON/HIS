import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FileText, Info, Plus, Save, Search, UserPlus, X } from 'lucide-react'

const referralPath = '/external-physician-referral'
const medicationRecordsPath = '/external-physician-medication-records'

export default function ExternalPhysicianPortal() {
  const { pathname } = useLocation()
  const isMedicationRecords = pathname === medicationRecordsPath
  const [statusMessage, setStatusMessage] = useState('Changes stay in this open prototype')
  const [medicationDialogOpen, setMedicationDialogOpen] = useState(false)
  const [medications, setMedications] = useState([])
  const [medicationName, setMedicationName] = useState('')
  const [medicationDirections, setMedicationDirections] = useState('')
  const [medicationPrescriber, setMedicationPrescriber] = useState('External physician')
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (medicationDialogOpen && !dialog.open) dialog.showModal()
    if (!medicationDialogOpen && dialog.open) dialog.close()
  }, [medicationDialogOpen])

  function closeMedicationDialog() {
    setMedicationDialogOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Referring physician</span>
          <h1>{isMedicationRecords ? 'Medication records' : 'Refer a new patient'}</h1>
          <p className="subheading">Referring-physician workspace · Local demonstration</p>
        </div>
      </div>

      <nav className="tabs-small" aria-label="Physician portal sections">
        <Link className={!isMedicationRecords ? 'active' : ''} to={referralPath}>New referral</Link>
        <Link className={isMedicationRecords ? 'active' : ''} to={medicationRecordsPath}>Medication record</Link>
      </nav>

      {isMedicationRecords ? (
        <>
          <section className="card" aria-labelledby="patient-lookup-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><UserPlus className="icon" /></span>
                <h2 id="patient-lookup-heading">Patient lookup</h2>
              </div>
            </div>
            <div className="form-grid">
              <label className="field">
                <span>Patient name (English) *</span>
                <input defaultValue="Jana Mohamed Ismail" />
              </label>
              <label className="field" dir="rtl">
                <span>اسم المريض (العربي)</span>
                <input defaultValue="جنا محمد إسماعيل" />
              </label>
              <label className="field">
                <span>Nationality</span>
                <select defaultValue="Egypt">
                  <option>Egypt</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="field">
                <span>National / passport ID</span>
                <input defaultValue="1234567890123" />
              </label>
              <label className="field">
                <span>Birth date *</span>
                <input type="date" defaultValue="2023-05-12" />
              </label>
              <label className="field">
                <span>Gender</span>
                <select defaultValue="Female">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="field">
                <span>Country</span>
                <select defaultValue="Egypt">
                  <option>Egypt</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="field">
                <span>Governorate</span>
                <input defaultValue="Alexandria" />
              </label>
              <label className="field">
                <span>Area</span>
                <input defaultValue="Elmontazah" />
              </label>
              <label className="field">
                <span>Address</span>
                <textarea rows={2} />
              </label>
              <label className="field">
                <span>Onboarding date</span>
                <input type="date" defaultValue="2026-12-01" />
              </label>
              <label className="field">
                <span>School name</span>
                <input defaultValue="My School" />
              </label>
              <label className="field">
                <span>Grade</span>
                <input defaultValue="Year 7" />
              </label>
            </div>
            <div className="actions" style={{ justifyContent: 'flex-end', marginTop: '16px' }}>
              <small role="status" style={{ marginInlineEnd: 'auto' }}>{statusMessage}</small>
              <button
                type="button"
                className="btn"
                onClick={() => setStatusMessage('Patient found in this local prototype.')}
              >
                <Search className="icon" /> Find patient
              </button>
              <button type="button" className="btn secondary" onClick={() => setMedicationDialogOpen(true)}>
                <Plus className="icon" /> Add medication record
              </button>
            </div>
          </section>

          <section className="card" aria-labelledby="medication-records-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><FileText className="icon" /></span>
                <h2 id="medication-records-heading">Medication records</h2>
              </div>
            </div>
            {medications.length === 0 ? (
              <p>No medication records added in this session.</p>
            ) : (
              medications.map((medication, index) => (
                <div className="list-row" key={`${medication.name}-${index}`}>
                  <div className="row-content">
                    <h3>{medication.name}</h3>
                    <p>{medication.directions || 'No directions recorded.'}</p>
                    <small>Prescriber: {medication.prescriber}</small>
                  </div>
                  <small>Local draft</small>
                </div>
              ))
            )}
            <div className="info-note" style={{ marginTop: '14px' }}>
              <Info className="icon" />
              <span>Medication name and instructions must be entered by the authorized physician. No default dose is suggested.</span>
            </div>
          </section>

          <dialog
            ref={dialogRef}
            aria-labelledby="external-medication-heading"
            style={{ width: 'min(752px, 94vw)' }}
            onClose={closeMedicationDialog}
            onClick={(event) => {
              if (event.target === dialogRef.current) closeMedicationDialog()
            }}
          >
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setMedications((current) => [
                  ...current,
                  {
                    name: medicationName.trim(),
                    directions: medicationDirections.trim(),
                    prescriber: medicationPrescriber.trim(),
                  },
                ])
                setMedicationName('')
                setMedicationDirections('')
                setMedicationPrescriber('External physician')
                setStatusMessage('Medication record draft saved locally.')
                closeMedicationDialog()
              }}
            >
              <div className="modal-heading">
                <div>
                  <h2 id="external-medication-heading">External medication record</h2>
                  <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
                </div>
                <button type="button" className="icon-button" aria-label="Close medication record" onClick={closeMedicationDialog}>
                  <X className="icon" />
                </button>
              </div>
              <div className="modal-body">
                <div className="form-grid">
                  <label className="field">
                    <span>Medication name *</span>
                    <input
                      required
                      value={medicationName}
                      onChange={(event) => setMedicationName(event.target.value)}
                    />
                  </label>
                  <label className="field">
                    <span>Recorded directions / dosage</span>
                    <textarea
                      rows={3}
                      value={medicationDirections}
                      onChange={(event) => setMedicationDirections(event.target.value)}
                    />
                    <small>Enter the authorized physician&apos;s instructions. No dose is suggested.</small>
                  </label>
                  <label className="field">
                    <span>Prescriber</span>
                    <input
                      value={medicationPrescriber}
                      onChange={(event) => setMedicationPrescriber(event.target.value)}
                    />
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <small>No information is sent to a server.</small>
                <div className="actions">
                  <button type="button" className="btn secondary" onClick={closeMedicationDialog}>Cancel</button>
                  <button type="submit" className="btn">
                    <Save className="icon" /> Save draft
                  </button>
                </div>
              </div>
            </form>
          </dialog>
        </>
      ) : (
        <form
          className="card"
          onSubmit={(event) => {
            event.preventDefault()
            setStatusMessage('Referral draft saved locally.')
          }}
        >
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><UserPlus className="icon" /></span>
              <h2>Patient referral</h2>
            </div>
          </div>

          <div className="form-grid">
            <label className="field">
              <span>Patient name (English) *</span>
              <input defaultValue="Jana Mohamed Ismail" required />
            </label>
            <label className="field" dir="rtl">
              <span>اسم المريض (العربي)</span>
              <input defaultValue="جنا محمد إسماعيل" />
            </label>
            <label className="field">
              <span>Nationality</span>
              <select defaultValue="Egypt">
                <option>Egypt</option>
                <option>Other</option>
              </select>
            </label>
            <label className="field">
              <span>National / passport ID</span>
              <input defaultValue="1234567890123" />
            </label>
            <label className="field">
              <span>Birth date *</span>
              <input type="date" defaultValue="2023-05-12" required />
            </label>
            <label className="field">
              <span>Gender</span>
              <select defaultValue="Female">
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </label>
            <label className="field">
              <span>Country</span>
              <select defaultValue="Egypt">
                <option>Egypt</option>
                <option>Other</option>
              </select>
            </label>
            <label className="field">
              <span>Governorate</span>
              <input defaultValue="Alexandria" />
            </label>
            <label className="field">
              <span>Area</span>
              <input defaultValue="Elmontazah" />
            </label>
            <label className="field">
              <span>Address</span>
              <textarea rows={2} />
            </label>
            <label className="field">
              <span>Onboarding date</span>
              <input type="date" defaultValue="2026-12-01" />
            </label>
            <label className="field">
              <span>School name</span>
              <input defaultValue="My School" />
            </label>
            <label className="field">
              <span>Grade</span>
              <input defaultValue="Year 7" />
            </label>
          </div>

          <div className="divider" />

          <label className="field wide">
            <span>Referral comment</span>
            <textarea rows={3} />
          </label>

          <div className="video-info">
            <small role="status">{statusMessage}</small>
            <button type="submit" className="btn">
              <Save className="icon" /> Save draft
            </button>
          </div>
        </form>
      )}
    </>
  )
}
