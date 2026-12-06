import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CalendarDays, Target } from 'lucide-react'
import MainData from './MainData'
import Guardians from './Guardians'
import PatientHistory from './PatientHistory'
import MedicalHistory from './MedicalHistory'
import IepAvailability from './IepAvailability'
import AssessmentWorkspace from './AssessmentWorkspace'
import {
  initialMainData,
  initialGuardians,
  initialPatientHistory,
  initialMedicalConditions,
  initialSurgeries,
  initialAssociatedDisorders,
  initialLabs,
  initialIepAvailability,
} from './AddPatientWizard'

const tabs = [
  'Main data',
  'Guardians',
  'Patient history',
  'Medical history',
  'IEP availability',
  'Evaluation',
  'Assessment',
]

const evaluationServices = [
  { id: 'physiotherapy', label: 'Physiotherapy (PT)' },
  { id: 'occupational-therapy', label: 'Occupational therapy (OT)' },
  { id: 'speech-language', label: 'Speech-language pathology (SLP)' },
  { id: 'special-education', label: 'Special educational therapy' },
  { id: 'behavioral', label: 'Behavioral, emotional & social-adaptive' },
  { id: 'assistive-technology', label: 'Assistive technology & environmental module' },
]

export default function EvaluatePatient({
  initialTab = 'Main data',
  initialWorkspaceMode = 'Full workspace',
}) {
  const { patientId } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState(initialTab)
  const [mainData, setMainData] = useState({ ...initialMainData })
  const [guardians, setGuardians] = useState(initialGuardians.map((guardian) => ({ ...guardian })))
  const [patientHistory, setPatientHistory] = useState({ ...initialPatientHistory })
  const [medicalConditions, setMedicalConditions] = useState({ ...initialMedicalConditions })
  const [surgeries, setSurgeries] = useState(initialSurgeries.map((surgery) => ({ ...surgery })))
  const [associatedDisorders, setAssociatedDisorders] = useState({
    ...initialAssociatedDisorders,
    otherDisorders: [...initialAssociatedDisorders.otherDisorders],
  })
  const [labs, setLabs] = useState({ ...initialLabs })
  const [iepAvailability, setIepAvailability] = useState(
    Object.fromEntries(Object.entries(initialIepAvailability).map(([day, availability]) => [
      day,
      { ...availability },
    ]))
  )
  const [selectedServices, setSelectedServices] = useState({
    physiotherapy: true,
    'occupational-therapy': true,
    'speech-language': false,
    'special-education': false,
    behavioral: false,
    'assistive-technology': false,
  })
  const [referralComment, setReferralComment] = useState('')

  function updateMainData(field, value) {
    setMainData((current) => ({ ...current, [field]: value }))
  }

  function updateGuardian(index, field, value) {
    setGuardians((current) => current.map((guardian, guardianIndex) =>
      guardianIndex === index ? { ...guardian, [field]: value } : guardian
    ))
  }

  function addGuardian() {
    setGuardians((current) => [
      ...current,
      {
        englishName: '',
        arabicName: '',
        nationality: 'Egypt',
        nationalId: '',
        birthDate: '',
        relationship: 'Mother',
        phone: '',
        email: '',
        canAccess: false,
      },
    ])
  }

  function updatePatientHistory(field, value) {
    setPatientHistory((current) => ({ ...current, [field]: value }))
  }

  function updateSurgery(index, field, value) {
    setSurgeries((current) => current.map((surgery, surgeryIndex) =>
      surgeryIndex === index ? { ...surgery, [field]: value } : surgery
    ))
  }

  function updateIepDay(day, field, value) {
    setIepAvailability((current) => ({
      ...current,
      [day]: { ...current[day], [field]: value },
    }))
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinical workspace</span>
          <h1>
            {activeTab === 'Assessment'
              ? initialWorkspaceMode === 'Manage tasks' ? 'Manage care tasks' : 'Assessment workspace'
              : 'Evaluate patient'}
          </h1>
          <p className="subheading">
            {activeTab === 'Assessment'
              ? 'Physiotherapy · Observations, measures, and the next care plan.'
              : 'Review intake information and refer to the appropriate services.'}
          </p>
        </div>
        <div className="heading-actions">
          <button
            type="button"
            className="btn secondary"
            onClick={() => {
              if (activeTab === 'Assessment') {
                navigate('/clinical-scheduling')
              } else {
                setActiveTab('Assessment')
              }
            }}
          >
            {activeTab === 'Assessment'
              ? <CalendarDays className="icon" />
              : <Target className="icon" />}
            {activeTab === 'Assessment' ? 'Review schedule' : 'Open assessment'}
          </button>
        </div>
      </div>

      <section className="patient-header">
        <span className="patient-avatar">J</span>
        <div>
          <h2 className="patient-name">Jana Mohamed Ismail</h2>
          <div className="patient-detail">
            <span>{patientId || 'GKC-00428'}</span>
            <span>12/05/2023 · 3y 6m</span>
            <span>Female</span>
            <span className="badge">Active</span>
          </div>
        </div>
        <span className="arabic-name" style={{ marginInlineStart: 'auto' }}>جنا محمد إسماعيل</span>
      </section>

      <nav className="patient-tabs" aria-label="Evaluation sections">
        {tabs.map((tab) => (
          <button
            type="button"
            className={activeTab === tab ? 'active' : ''}
            onClick={() => {
              setActiveTab(tab)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            key={tab}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === 'Main data' && (
        <MainData data={mainData} onChange={updateMainData} />
      )}
      {activeTab === 'Guardians' && (
        <Guardians guardians={guardians} onChange={updateGuardian} onAdd={addGuardian} />
      )}
      {activeTab === 'Patient history' && (
        <PatientHistory data={patientHistory} onChange={updatePatientHistory} />
      )}
      {activeTab === 'Medical history' && (
        <MedicalHistory
          conditions={medicalConditions}
          onConditionChange={(field, value) => setMedicalConditions((current) => ({ ...current, [field]: value }))}
          surgeries={surgeries}
          onSurgeryChange={updateSurgery}
          onAddSurgery={() => setSurgeries((current) => [...current, { name: '', reason: '' }])}
          disorders={associatedDisorders}
          onDisorderChange={(field, value) => setAssociatedDisorders((current) => ({ ...current, [field]: value }))}
          labs={labs}
          onLabChange={(field, value) => setLabs((current) => ({ ...current, [field]: value }))}
        />
      )}
      {activeTab === 'IEP availability' && (
        <IepAvailability availability={iepAvailability} onChange={updateIepDay} />
      )}
      {activeTab === 'Evaluation' && (
        <section className="card">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Target className="icon" /></span>
              <h2>Choose services for assessment</h2>
            </div>
          </div>
          <div className="form-grid">
            {evaluationServices.map(({ id, label }) => (
              <label className="field checkbox" key={id}>
                <input
                  type="checkbox"
                  checked={selectedServices[id]}
                  onChange={(event) => setSelectedServices((current) => ({
                    ...current,
                    [id]: event.target.checked,
                  }))}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className="divider" />
          <label className="field">
            <span>Referral comment</span>
            <textarea
              value={referralComment}
              onChange={(event) => setReferralComment(event.target.value)}
            />
          </label>
        </section>
      )}
      {activeTab === 'Assessment' && (
        <AssessmentWorkspace initialWorkspaceMode={initialWorkspaceMode} />
      )}

      {activeTab !== 'Assessment' && (
        <div className="modal-footer">
          <small>Changes stay in this open prototype</small>
          <div className="actions">
            <button type="button" className="btn secondary">Submit referral</button>
            <button type="button" className="btn">Save draft</button>
          </div>
        </div>
      )}
    </>
  )
}
