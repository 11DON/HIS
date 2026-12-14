import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ChartColumn, Check, CircleDot, Home, Play, Plus, Target } from 'lucide-react'
import MainData from './MainData'
import Guardians from './Guardians'
import PatientHistory from './PatientHistory'
import MedicalHistory from './MedicalHistory'
import IepAvailability from './IepAvailability'
import InteropPanel from './InteropPanel'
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
  'Timeline',
  'Current status',
]

export default function PatientRecord() {
  const { pathname } = useLocation()
  const { patientId } = useParams()
  const patientBasePath = pathname.startsWith('/therapist-patients') ? '/therapist-patients' : '/clinical-patients'
  const [activeTab, setActiveTab] = useState('Main data')
  const [selectedActivity, setSelectedActivity] = useState('Frog Jumps & Duck Walks')

  const activities = [
    { name: 'Frog Jumps & Duck Walks', goal: 'STG 1.1 · Ankle flexibility' },
    { name: 'Incline Marble Run', goal: 'STG 1.1 · Ankle flexibility' },
    { name: 'Balloon Tap Play', goal: 'STG 1.2 · Static standing balance' },
    { name: 'High-Low Puzzle Sort', goal: 'STG 1.2 · Static standing balance' },
    { name: "The Knight's Treasure Hunt", goal: 'STG 2.1 · Transitional strength' },
  ]

  const currentActivity = activities.find(({ name }) => name === selectedActivity) || activities[0]

  return (
    <>
      <style>{`
        fieldset[disabled] input,
        fieldset[disabled] textarea,
        fieldset[disabled] select {
          background: #eef1eb !important;
          color: #728074 !important;
          border-color: #cbd5c7 !important;
          cursor: not-allowed;
          opacity: 1;
        }
      `}</style>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinical workspace</span>
          <h1>Patient record</h1>
          <p className="subheading">A shared, consistent view of the child&apos;s care.</p>
        </div>
        <div className="heading-actions">
          <Link to={`${patientBasePath}/${patientId}/evaluate`} className="btn">
            <Target className="icon" />
            Evaluate patient
          </Link>
        </div>
      </div>

      <section className="patient-header">
        <span className="patient-avatar">J</span>
        <div>
          <h2 className="patient-name">Jana Mohamed Ismail</h2>
          <div className="patient-detail">
            <span>{patientId}</span>
            <span>12/05/2023 · 3y 6m</span>
            <span>Female</span>
            <span className="badge">Active</span>
          </div>
        </div>
        <span className="arabic-name" style={{ marginInlineStart: 'auto' }}>جنا محمد إسماعيل</span>
      </section>

      <InteropPanel patientId={patientId} />

      <nav className="patient-tabs" aria-label="Patient record sections">
        {tabs.map((tab) => (
          <button
            type="button"
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
            key={tab}
          >
            {tab}
          </button>
        ))}
      </nav>

      <fieldset
        disabled
        style={{
          border: 0,
          margin: 0,
          padding: 0,
          minWidth: 0,
        }}
      >
        {activeTab === 'Main data' && (
          <MainData data={initialMainData} onChange={() => {}} />
        )}
        {activeTab === 'Guardians' && (
          <Guardians guardians={initialGuardians} onChange={() => {}} onAdd={() => {}} />
        )}
        {activeTab === 'Patient history' && (
          <PatientHistory data={initialPatientHistory} onChange={() => {}} />
        )}
        {activeTab === 'Medical history' && (
          <MedicalHistory
            conditions={initialMedicalConditions}
            onConditionChange={() => {}}
            surgeries={initialSurgeries}
            onSurgeryChange={() => {}}
            onAddSurgery={() => {}}
            disorders={initialAssociatedDisorders}
            onDisorderChange={() => {}}
            labs={initialLabs}
            onLabChange={() => {}}
          />
        )}
        {activeTab === 'IEP availability' && (
          <IepAvailability availability={initialIepAvailability} onChange={() => {}} />
        )}
      </fieldset>

      {activeTab === 'Timeline' && (
        <section className="card">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><ChartColumn className="icon" /></span>
              <h2>The care journey</h2>
            </div>
          </div>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div>
              <h3>Session 08 completed</h3>
              <p>28 Nov 2026 · Amro Mahmoud · PT</p>
            </div>
          </div>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div>
              <h3>Family observation received</h3>
              <p>27 Nov 2026 · Awaiting clinician review</p>
            </div>
          </div>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div>
              <h3>Home plan shared</h3>
              <p>25 Nov 2026 · Revision 02</p>
            </div>
          </div>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div>
              <h3>Care plan approved</h3>
              <p>15 Nov 2026 · Clinical team</p>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Current status' && (
        <>
          <section className="card" aria-labelledby="current-plan-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><Target className="icon" /></span>
                <h2 id="current-plan-heading">Current plan</h2>
              </div>
              <button type="button" className="link-button">Open assessment</button>
            </div>
            <div className="key-values">
              <div className="key-value">
                <small>Frequency</small>
                <b>2 sessions per week</b>
              </div>
              <div className="key-value">
                <small>Duration</small>
                <b>12 weeks</b>
              </div>
              <div className="key-value">
                <small>Service domain</small>
                <b>Physiotherapy (PT)</b>
              </div>
              <div className="key-value">
                <small>Revision</small>
                <b>02 · Draft example</b>
              </div>
              <div className="key-value">
                <small>Diagnosis (draft)</small>
                <b>Spastic diplegic cerebral palsy · G80.1</b>
              </div>
              <div className="key-value">
                <small>Owner</small>
                <b>Amro Mahmoud</b>
              </div>
            </div>
            <div className="tree">
              <div
                className="tree-leaf"
                style={{
                  display: 'block',
                  background: '#f7faf5',
                  borderInlineStart: '2px solid #b8d88a',
                }}
              >
                <b>Interventions</b>
                <p style={{ marginTop: '5px' }}>
                  Functional gait training, dynamic balance activities, therapeutic stretching, and caregiver training for the home exercise program. Draft plan awaiting clinical review.
                </p>
              </div>
            </div>
          </section>

          <section className="card" aria-labelledby="goals-tasks-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><Target className="icon" /></span>
                <h2 id="goals-tasks-heading">Goals &amp; tasks</h2>
              </div>
            </div>
            <div className="tree">
              <details open>
                <summary>
                  LTG 1 · Independent mobility <span className="badge neutral">12 weeks</span>
                </summary>
                <details open>
                  <summary>STG 1.1 · Ankle flexibility · 4 weeks</summary>
                  <div className="tree-leaf"><Check className="icon" /> Animal Walks</div>
                  <div className="tree-leaf"><Check className="icon" /> Incline Board Play</div>
                </details>
                <details open>
                  <summary>STG 1.2 · Static standing balance · 8 weeks</summary>
                  <div className="tree-leaf"><CircleDot className="icon" /> Balloon Tap</div>
                  <div className="tree-leaf"><CircleDot className="icon" /> High-Low Toy Sorting</div>
                </details>
              </details>
              <details open>
                <summary>LTG 2 · Floor-to-stand transitions · 6 weeks</summary>
                <details open>
                  <summary>STG 2.1 · Transitional strength</summary>
                  <div className="tree-leaf"><CircleDot className="icon" /> Knight&apos;s Treasure Hunt</div>
                  <div className="tree-leaf"><CircleDot className="icon" /> Bench Push-to-Stand</div>
                </details>
              </details>
            </div>
          </section>

          <div className="grid two">
            <section className="card" aria-labelledby="assigned-activities-heading">
              <div className="card-head">
                <div className="card-head-title">
                  <span className="card-icon"><Home className="icon" /></span>
                  <h2 id="assigned-activities-heading">Assigned activities</h2>
                </div>
                <button type="button" className="link-button">
                  <Plus className="icon" />
                  Add activity
                </button>
              </div>
                <div className="tree">
                  {activities.map(({ name }, index) => (
                <div
                  className="tree-leaf"
                  key={name}
                  style={{ marginTop: index === 0 ? 0 : undefined }}
                >
                  <Play className="icon" />
                  <span>{name}</span>
                  <button
                    type="button"
                    className="link-button"
                    style={{ marginInlineStart: 0 }}
                    onClick={() => setSelectedActivity(name)}
                  >
                    View
                  </button>
                </div>
                ))}
              </div>
            </section>

            <section className="card" aria-labelledby="selected-activity-heading">
              <div className="card-head">
                <div className="card-head-title">
                  <span className="card-icon"><Play className="icon" /></span>
                  <h2 id="selected-activity-heading">Selected activity</h2>
                </div>
              </div>
              <div
                className="video-placeholder"
                aria-label="Therapist-approved video placeholder"
                style={{ minHeight: '145px' }}
              >
                <span className="play"><Play className="icon" /></span>
                <p>Therapist-approved video placeholder</p>
              </div>
              <div className="video-info">
                <div>
                  <h3>{currentActivity.name}</h3>
                  <small>{currentActivity.goal}</small>
                </div>
              </div>
              <div className="tree">
                <div
                  className="tree-leaf"
                  style={{
                    display: 'block',
                    background: '#f7faf5',
                    borderInlineStart: '2px solid #b8d88a',
                  }}
                >
                  Instructions, dosage, safety reminders, and caregiver tips are authored by the care team. This screen demonstrates the layout without prescribing activity.
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </>
  )
}
