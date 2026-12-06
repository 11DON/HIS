import { useEffect, useRef, useState } from 'react'
import {
  ChartColumn,
  Check,
  CircleDot,
  FileText,
  Home,
  Info,
  LockKeyhole,
  Pencil,
  Play,
  Plus,
  Save,
  Target,
  X,
} from 'lucide-react'
import AddLongTermGoalDialog from './AddLongTermGoalDialog'
import HomeActivityDialog from '../../../components/HomeActivityDialog'
import AssignTasksDialog from './AssignTasksDialog'

const scales = [
  {
    status: 'Draft entry',
    name: 'Modified Ashworth Scale (MAS)',
    description: 'Source sample values are kept separate from finalized clinical results.',
  },
  {
    status: 'Partial example',
    name: 'Gross Motor Function Measure-66 (GMFM-66)',
    description: '12 source example items. No full instrument total is calculated.',
  },
  {
    status: 'Draft entry',
    name: 'Pediatric Range of Motion (ROM) Assessment Checklist',
    description: 'Source sample values are kept separate from finalized clinical results.',
  },
]

const observations = [
  {
    title: 'A. Systems Review',
    description: 'Neuromuscular: hypertonicity present in bilateral lower extremities. Musculoskeletal: decreased range of motion in bilateral ankles.',
  },
  {
    title: 'B. Range of Motion (ROM) & Joint Integrity',
    description: 'Ankle dorsiflexion: right -5° with knee extended, 5° with knee flexed; left -5° with knee extended, 5° with knee flexed.',
  },
  {
    title: 'C. Muscle Tone & Spasticity',
    description: 'Hip adductors: right 1+, left 1+. Knee flexors: right 2, left 2. Ankle plantarflexors: right 2, left 2.',
  },
]

const instruments = [
  {
    id: 'mas',
    name: 'Modified Ashworth Scale (MAS)',
    description: 'Muscle tone and spasticity entry',
    useLabel: 'Use Modified Ashworth Scale (MAS)',
    parentLabel: 'Parent questionnaire Modified Ashworth Scale (MAS)',
    use: true,
    parent: false,
  },
  {
    id: 'gmfm',
    name: 'Gross Motor Function Measure-66 (GMFM-66)',
    description: 'Gross motor function · Partial item example',
    useLabel: 'Use Gross Motor Function Measure-66 (GMFM-66)',
    parentLabel: 'Parent questionnaire Gross Motor Function Measure-66 (GMFM-66)',
    use: true,
    parent: false,
  },
  {
    id: 'rom',
    name: 'Pediatric Range of Motion (ROM) Assessment Checklist',
    description: 'Joint mobility measurements',
    useLabel: 'Use Pediatric Range of Motion (ROM) Assessment Checklist',
    parentLabel: 'Parent questionnaire Pediatric Range of Motion (ROM) Assessment Checklist',
    use: true,
    parent: false,
  },
  {
    id: 'pdms',
    name: 'Peabody Developmental Motor Scales (PDMS-2)',
    description: 'Developmental motor assessment',
    useLabel: 'Use Peabody Developmental Motor Scales (PDMS-2)',
    parentLabel: 'Parent questionnaire Peabody Developmental Motor Scales (PDMS-2)',
    use: false,
    parent: false,
  },
  {
    id: 'conners',
    name: 'Conners’ Parent Rating Scale',
    description: 'Parent-reported behavioral questionnaire',
    useLabel: 'Use Conners’ Parent Rating Scale',
    parentLabel: 'Parent questionnaire Conners’ Parent Rating Scale',
    use: true,
    parent: true,
  },
]

const romSections = [
  {
    title: 'Cervical spine',
    fields: [
      ['neckFlexion', 'Neck flexion (°)', '45'],
      ['neckExtension', 'Neck extension (°)', '50'],
      ['neckLateralLeft', 'Neck lateral flexion (left) (°)', '40'],
      ['neckLateralRight', 'Neck lateral flexion (right) (°)', '42'],
    ],
  },
  {
    title: 'Upper extremities',
    fields: [
      ['shoulderFlexionLeft', 'Shoulder flexion (left) (°)', '170'],
      ['shoulderFlexionRight', 'Shoulder flexion (right) (°)', '160'],
      ['shoulderExtensionLeft', 'Shoulder extension (left) (°)', '50'],
      ['shoulderExtensionRight', 'Shoulder extension (right) (°)', '50'],
    ],
  },
  {
    title: 'Lower extremities',
    fields: [
      ['hipFlexionLeft', 'Hip flexion (left) (°)', '125'],
      ['hipFlexionRight', 'Hip flexion (right) (°)', '125'],
      ['hipExtensionLeft', 'Hip extension (left) (°)', '15'],
      ['hipExtensionRight', 'Hip extension (right) (°)', '15'],
    ],
  },
]

const gmfmDimensions = [
  {
    title: 'Dimension A: Lying and Rolling',
    items: [
      ['1', 'SUPINE: Turns head with limbs symmetrical'],
      ['2', 'SUPINE: Brings hands to midline, fingers interlocked'],
      ['3', 'SUPINE: Lifts head 45°'],
      ['4', 'SUPINE: Flexes right hip and knee through full range of motion'],
    ],
  },
  {
    title: 'Dimension B: Sitting',
    items: [
      ['18', 'SUPINE: Hands pulled by therapist to sit, maintains head control'],
      ['19', 'SUPINE: Rolls to right side, transitions into sitting position'],
      ['20', 'SUPINE: Rolls to left side, transitions into sitting position'],
      ['21', 'SITTING ON MAT: Supported by therapist at thorax, holds head upright for 3 seconds'],
    ],
  },
  {
    title: 'Dimension C: Crawling and Kneeling',
    items: [
      ['38', 'PRONE: Creeps forward 1.8 meters (6 feet) on stomach'],
      ['39', 'FOUR-POINT STANCE: Weight bears on hands and knees for 5 seconds'],
      ['40', 'FOUR-POINT STANCE: Transitions to sitting on mat without hand support'],
      ['41', 'PRONE: Transitions into four-point stance, weight bears on hands and knees'],
    ],
  },
]

export default function AssessmentWorkspace({ initialWorkspaceMode = 'Full workspace' }) {
  const [workspaceMode, setWorkspaceMode] = useState(initialWorkspaceMode)
  const [goalDialogOpen, setGoalDialogOpen] = useState(false)
  const [assignTasksGoal, setAssignTasksGoal] = useState(null)
  const [assignedTasksByGoal, setAssignedTasksByGoal] = useState({
    'STG 1.1 · Ankle flexibility · 4 weeks': ['Animal Walks', 'Incline Board Play'],
    'STG 1.2 · Static standing balance · 8 weeks': ['Balloon Tap', 'High-Low Toy Sorting'],
    'STG 2.1 · Transitional strength': ['Knight’s Treasure Hunt', 'Bench Push-to-Stand'],
  })
  const [homeActivities, setHomeActivities] = useState([
    { id: 1, name: 'Frog Jumps & Duck Walks', frequency: '1', period: 'Day', duration: '20', dosage: '', reminders: '' },
    { id: 2, name: 'Incline Marble Run', frequency: '1', period: 'Day', duration: '20', dosage: '', reminders: '' },
    { id: 3, name: 'Balloon Tap Play', frequency: '1', period: 'Day', duration: '20', dosage: '', reminders: '' },
  ])
  const [homeActivityDialogOpen, setHomeActivityDialogOpen] = useState(false)
  const [selectedHomeActivity, setSelectedHomeActivity] = useState(null)
  const [clinicalObservations, setClinicalObservations] = useState(observations)
  const [assessmentSummary, setAssessmentSummary] = useState(
    'Bilateral lower-extremity hypertonicity and reduced passive ankle dorsiflexion are recorded in this draft. Functional gait and standing-balance observations are available for clinician review.'
  )
  const [observationDialogOpen, setObservationDialogOpen] = useState(false)
  const [observationDialogMode, setObservationDialogMode] = useState('add')
  const [observationDraft, setObservationDraft] = useState({
    section: 'D. Postural Control & Balance',
    date: '2026-12-01',
    observation: '',
    summary: '',
  })
  const observationDialogRef = useRef(null)
  const [addScaleOpen, setAddScaleOpen] = useState(false)
  const [scalePreferences, setScalePreferences] = useState(() => Object.fromEntries(
    instruments.map(({ id, use, parent }) => [id, { use, parent }])
  ))
  const scaleDialogRef = useRef(null)
  const [romDialogOpen, setRomDialogOpen] = useState(false)
  const [romMeasurements, setRomMeasurements] = useState(() => Object.fromEntries(
    romSections.flatMap(({ fields }) => fields.map(([id, , value]) => [id, value]))
  ))
  const [romComment, setRomComment] = useState('')
  const romDialogRef = useRef(null)
  const [gmfmDialogOpen, setGmfmDialogOpen] = useState(false)
  const [gmfmResponses, setGmfmResponses] = useState(() => Object.fromEntries(
    gmfmDimensions.flatMap(({ items }) => items.map(([id]) => [id, 'Not assessed']))
  ))
  const [gmfmComment, setGmfmComment] = useState('')
  const gmfmDialogRef = useRef(null)
  const [editPlanOpen, setEditPlanOpen] = useState(false)
  const [plan, setPlan] = useState({
    frequency: '2',
    frequencyPeriod: 'Week',
    duration: '12',
    durationUnit: 'Weeks',
    diagnosis: 'Spastic diplegic cerebral palsy (G80.1)',
    interventions: '',
    cptCode: '',
  })
  const [planDraft, setPlanDraft] = useState(plan)
  const planDialogRef = useRef(null)

  useEffect(() => {
    const dialog = observationDialogRef.current
    if (!dialog) return

    if (observationDialogOpen && !dialog.open) dialog.showModal()
    if (!observationDialogOpen && dialog.open) dialog.close()
  }, [observationDialogOpen])

  useEffect(() => {
    const dialog = scaleDialogRef.current
    if (!dialog) return

    if (addScaleOpen && !dialog.open) dialog.showModal()
    if (!addScaleOpen && dialog.open) dialog.close()
  }, [addScaleOpen])

  useEffect(() => {
    const dialog = romDialogRef.current
    if (!dialog) return

    if (romDialogOpen && !dialog.open) dialog.showModal()
    if (!romDialogOpen && dialog.open) dialog.close()
  }, [romDialogOpen])

  useEffect(() => {
    const dialog = gmfmDialogRef.current
    if (!dialog) return

    if (gmfmDialogOpen && !dialog.open) dialog.showModal()
    if (!gmfmDialogOpen && dialog.open) dialog.close()
  }, [gmfmDialogOpen])

  useEffect(() => {
    const dialog = planDialogRef.current
    if (!dialog) return

    if (editPlanOpen && !dialog.open) dialog.showModal()
    if (!editPlanOpen && dialog.open) dialog.close()
  }, [editPlanOpen])

  function closeScaleDialog() {
    setAddScaleOpen(false)
  }

  function closeRomDialog() {
    setRomDialogOpen(false)
  }

  function closeGmfmDialog() {
    setGmfmDialogOpen(false)
  }

  function closePlanDialog() {
    setEditPlanOpen(false)
  }

  function closeObservationDialog() {
    setObservationDialogOpen(false)
  }

  function openHomeActivityDialog(activity = null) {
    setSelectedHomeActivity(activity)
    setHomeActivityDialogOpen(true)
  }

  function saveHomeActivity(activity) {
    if (activity.id === null) {
      setHomeActivities((current) => [...current, { ...activity, id: Date.now() }])
    } else {
      setHomeActivities((current) => current.map((item) => item.id === activity.id ? activity : item))
    }
    setHomeActivityDialogOpen(false)
  }

  function saveAssignedTasks(tasks) {
    if (!assignTasksGoal) return
    setAssignedTasksByGoal((current) => ({ ...current, [assignTasksGoal]: tasks }))
    setAssignTasksGoal(null)
  }

  function renderAssignedTasks(goalLabel) {
    return (
      <>
        {assignedTasksByGoal[goalLabel].map((task) => (
          <div className="tree-leaf" key={task}><Check className="icon" /> {task}</div>
        ))}
        <button type="button" className="link-button" onClick={() => setAssignTasksGoal(goalLabel)}>
          <Plus className="icon" /> Assign tasks
        </button>
      </>
    )
  }

  function openAddObservation() {
    setObservationDialogMode('add')
    setObservationDraft({
      section: 'D. Postural Control & Balance',
      date: '2026-12-01',
      observation: '',
      summary: '',
    })
    setObservationDialogOpen(true)
  }

  function openEditSummary() {
    setObservationDialogMode('edit')
    setObservationDraft({
      section: 'D. Postural Control & Balance',
      date: '2026-12-01',
      observation: '',
      summary: assessmentSummary,
    })
    setObservationDialogOpen(true)
  }

  function saveObservation(event) {
    event.preventDefault()
    if (observationDialogMode === 'edit') {
      setAssessmentSummary(observationDraft.summary.trim())
    } else {
      setClinicalObservations((current) => [
        ...current,
        {
          title: observationDraft.section,
          description: [
            observationDraft.observation.trim(),
            observationDraft.summary.trim(),
            new Date(`${observationDraft.date}T00:00:00`).toLocaleDateString(),
          ].filter(Boolean).join(' · '),
        },
      ])
    }
    setObservationDraft((current) => ({ ...current, observation: '', summary: '' }))
    closeObservationDialog()
  }

  return (
    <>
      <nav className="tabs-small" aria-label="Assessment workspace view">
        {['Full workspace', 'Focused workspace', 'Manage tasks'].map((mode) => (
          <button
            type="button"
            className={workspaceMode === mode ? 'active' : ''}
            onClick={() => setWorkspaceMode(mode)}
            key={mode}
          >
            {mode}
          </button>
        ))}
      </nav>

      <section className="card" aria-labelledby="assessment-scales-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><ChartColumn className="icon" /></span>
            <h2 id="assessment-scales-heading">Assessment scales</h2>
          </div>
          <button type="button" className="link-button" onClick={() => setAddScaleOpen(true)}>
            <Plus className="icon" /> Add scale
          </button>
        </div>
        <div className="grid three">
          {scales.map((scale) => (
            <article className="scale-card" key={scale.name}>
              <span className="badge amber">{scale.status}</span>
              <h3>{scale.name}</h3>
              <p>{scale.description}</p>
              <div className="actions">
                <small>Not finalized</small>
                <button
                  type="button"
                  className="btn secondary small"
                  onClick={() => {
                    if (scale.name.startsWith('Pediatric Range of Motion')) setRomDialogOpen(true)
                    if (scale.name.startsWith('Gross Motor Function Measure')) setGmfmDialogOpen(true)
                  }}
                >
                  <Pencil className="icon" /> Open
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="grid assessment-layout">
        <section className="card" aria-labelledby="clinical-observations-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><FileText className="icon" /></span>
              <h2 id="clinical-observations-heading">Clinical observations</h2>
            </div>
            <button type="button" className="link-button" onClick={openAddObservation}>
              <Plus className="icon" /> Add observation
            </button>
          </div>
          <div className="tree">
            {clinicalObservations.map((observation, index) => (
              <div
                className="tree-leaf"
                key={`${observation.title}-${index}`}
                style={{
                  display: 'block',
                  background: '#f7faf5',
                  borderInlineStart: '2px solid #b8d88a',
                }}
              >
                <b>{observation.title}</b>
                <p style={{ marginTop: '5px' }}>{observation.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card" aria-labelledby="assessment-care-plan-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Target className="icon" /></span>
              <h2 id="assessment-care-plan-heading">Care plan</h2>
            </div>
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setPlanDraft({ ...plan })
                setEditPlanOpen(true)
              }}
            >
              <Pencil className="icon" /> Edit plan
            </button>
          </div>
          <div className="key-values">
            <div className="key-value"><small>Frequency</small><b>{plan.frequency} sessions per {plan.frequencyPeriod.toLowerCase()}</b></div>
            <div className="key-value"><small>Duration</small><b>{plan.duration} {plan.durationUnit.toLowerCase()}</b></div>
            <div className="key-value"><small>Service domain</small><b>Physiotherapy (PT)</b></div>
            <div className="key-value"><small>Revision</small><b>02 · Draft example</b></div>
            <div className="key-value"><small>Diagnosis (draft)</small><b>{plan.diagnosis.replace(' (', ' · ').replace(')', '')}</b></div>
            <div className="key-value"><small>Owner</small><b>Amro Mahmoud</b></div>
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
                {plan.interventions || 'Functional gait training, dynamic balance activities, therapeutic stretching, and caregiver training for the home exercise program. Draft plan awaiting clinical review.'}
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="grid assessment-layout">
        <div>
          <section className="card" aria-labelledby="assessment-summary-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><FileText className="icon" /></span>
                <h2 id="assessment-summary-heading">Summary</h2>
              </div>
              <button type="button" className="link-button" onClick={openEditSummary}>
                <Pencil className="icon" /> Edit summary
              </button>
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
                {assessmentSummary}
              </div>
            </div>
          </section>

          <section className="card" aria-labelledby="assessment-goals-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><Target className="icon" /></span>
                <h2 id="assessment-goals-heading">Goals &amp; tasks</h2>
              </div>
              <button type="button" className="link-button" onClick={() => setGoalDialogOpen(true)}>
                <Plus className="icon" /> Add goal
              </button>
            </div>
            <div className="tree">
              <details open>
                <summary>
                  LTG 1 · Independent mobility <span className="badge neutral">12 weeks</span>
                </summary>
                <details open>
                  <summary>STG 1.1 · Ankle flexibility · 4 weeks</summary>
                  {renderAssignedTasks('STG 1.1 · Ankle flexibility · 4 weeks')}
                </details>
                <details open>
                  <summary>STG 1.2 · Static standing balance · 8 weeks</summary>
                  {renderAssignedTasks('STG 1.2 · Static standing balance · 8 weeks')}
                </details>
              </details>
              <details open>
                <summary>LTG 2 · Floor-to-stand transitions · 6 weeks</summary>
                <details open>
                  <summary>STG 2.1 · Transitional strength</summary>
                  {renderAssignedTasks('STG 2.1 · Transitional strength')}
                </details>
              </details>
            </div>
          </section>
        </div>

        <div>
          <section className="card" aria-labelledby="home-program-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><Home className="icon" /></span>
                <h2 id="home-program-heading">Home program</h2>
              </div>
              <button type="button" className="link-button" onClick={() => openHomeActivityDialog()}>
                <Plus className="icon" /> Add activity
              </button>
            </div>
            {homeActivities.map((activity) => (
              <div className="list-row" key={activity.id}>
                <span className="card-icon"><Play className="icon" /></span>
                <div className="row-content">
                  <h3>{activity.name}</h3>
                  <p>Linked to a clinician-selected goal · {activity.frequency}× per {activity.period.toLowerCase()}, {activity.duration} min</p>
                </div>
                <button type="button" className="link-button" onClick={() => openHomeActivityDialog(activity)}>Edit</button>
              </div>
            ))}
          </section>

          <section className="card" aria-labelledby="review-sharing-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><LockKeyhole className="icon" /></span>
                <h2 id="review-sharing-heading">Review &amp; sharing</h2>
              </div>
            </div>
            <p className="subheading">
              Drafts stay with the clinical team until reviewed. Submitting here demonstrates the workflow only.
            </p>
            <div className="actions" style={{ justifyContent: 'space-between', marginTop: '18px' }}>
              <small>Changes stay in this open prototype</small>
              <div className="actions">
                <button type="button" className="btn">
                  <Check className="icon" /> Mark ready for review
                </button>
                <button type="button" className="btn secondary">
                  <FileText className="icon" /> Save draft
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <dialog
        ref={scaleDialogRef}
        aria-labelledby="add-assessment-scales-heading"
        onClose={() => setAddScaleOpen(false)}
        onClick={(event) => {
          if (event.target === scaleDialogRef.current) closeScaleDialog()
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="add-assessment-scales-heading">Add assessment scales</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button type="button" className="icon-button" aria-label="Close" onClick={closeScaleDialog}>
            <X className="icon" />
          </button>
        </div>
        <div className="modal-body">
          <div className="info-note">
            <Info className="icon" />
            <span>Choose instruments and indicate which questionnaire is intended for the verified guardian. No questionnaire is sent from this prototype.</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Use</th>
                  <th>Instrument</th>
                  <th>For parent</th>
                </tr>
              </thead>
              <tbody>
                {instruments.map((instrument) => (
                  <tr key={instrument.id}>
                    <td>
                      <label className="field checkbox">
                        <input
                          type="checkbox"
                          checked={scalePreferences[instrument.id].use}
                          onChange={(event) => setScalePreferences((current) => ({
                            ...current,
                            [instrument.id]: {
                              ...current[instrument.id],
                              use: event.target.checked,
                            },
                          }))}
                        />
                        <span>{instrument.useLabel}</span>
                      </label>
                    </td>
                    <td>
                      <strong>{instrument.name}</strong>
                      <p>{instrument.description}</p>
                    </td>
                    <td>
                      <label className="field checkbox">
                        <input
                          type="checkbox"
                          checked={scalePreferences[instrument.id].parent}
                          onChange={(event) => setScalePreferences((current) => ({
                            ...current,
                            [instrument.id]: {
                              ...current[instrument.id],
                              parent: event.target.checked,
                            },
                          }))}
                        />
                        <span>{instrument.parentLabel}</span>
                      </label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={closeScaleDialog}>Cancel</button>
            <button type="button" className="btn" onClick={closeScaleDialog}>
              <Save className="icon" /> Save draft
            </button>
          </div>
        </div>
      </dialog>

      <dialog
        ref={romDialogRef}
        aria-labelledby="rom-measurements-heading"
        onClose={() => setRomDialogOpen(false)}
        onClick={(event) => {
          if (event.target === romDialogRef.current) closeRomDialog()
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="rom-measurements-heading">Range of motion measurements</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button type="button" className="icon-button" aria-label="Close" onClick={closeRomDialog}>
            <X className="icon" />
          </button>
        </div>
        <div className="modal-body">
          {romSections.map(({ title, fields }) => (
            <section key={title}>
              <div className="tree">
                <div className="tree-leaf"><strong>{title}</strong></div>
              </div>
              <div className="form-grid">
                {fields.map(([id, label]) => (
                  <label className="field" key={id}>
                    <span>{label}</span>
                    <input
                      type="number"
                      value={romMeasurements[id]}
                      onChange={(event) => setRomMeasurements((current) => ({
                        ...current,
                        [id]: event.target.value,
                      }))}
                    />
                  </label>
                ))}
              </div>
            </section>
          ))}
          <label className="field">
            <span>Measurement context and comment</span>
            <textarea value={romComment} onChange={(event) => setRomComment(event.target.value)} />
          </label>
        </div>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={closeRomDialog}>Cancel</button>
            <button type="button" className="btn" onClick={closeRomDialog}>
              <Save className="icon" /> Save draft
            </button>
          </div>
        </div>
      </dialog>

      <dialog
        ref={gmfmDialogRef}
        aria-labelledby="gmfm-source-items-heading"
        onClose={() => setGmfmDialogOpen(false)}
        onClick={(event) => {
          if (event.target === gmfmDialogRef.current) closeGmfmDialog()
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="gmfm-source-items-heading">GMFM-66 · Source example items</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button type="button" className="icon-button" aria-label="Close" onClick={closeGmfmDialog}>
            <X className="icon" />
          </button>
        </div>
        <div className="modal-body">
          {gmfmDimensions.map(({ title, items }) => (
            <section key={title}>
              <div className="tree">
                <div className="tree-leaf"><strong>{title}</strong></div>
              </div>
              {items.map(([id, description]) => (
                <div className="list-row" key={id}>
                  <div className="row-content">
                    <p>{id}. {description}</p>
                  </div>
                  <label className="field" style={{ flex: 1, margin: 0 }}>
                    <span>Response · {id}. {description}</span>
                    <select
                      value={gmfmResponses[id]}
                      onChange={(event) => setGmfmResponses((current) => ({
                        ...current,
                        [id]: event.target.value,
                      }))}
                    >
                      <option>Not assessed</option>
                      <option>0</option>
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                      <option>Not tested</option>
                    </select>
                  </label>
                </div>
              ))}
            </section>
          ))}
          <label className="field">
            <span>Comment</span>
            <textarea value={gmfmComment} onChange={(event) => setGmfmComment(event.target.value)} />
          </label>
        </div>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={closeGmfmDialog}>Cancel</button>
            <button type="button" className="btn" onClick={closeGmfmDialog}>
              <Save className="icon" /> Save draft
            </button>
          </div>
        </div>
      </dialog>

      <dialog
        ref={planDialogRef}
        aria-labelledby="edit-care-plan-heading"
        onClose={() => setEditPlanOpen(false)}
        onClick={(event) => {
          if (event.target === planDialogRef.current) closePlanDialog()
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="edit-care-plan-heading">Edit care plan</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button type="button" className="icon-button" aria-label="Close" onClick={closePlanDialog}>
            <X className="icon" />
          </button>
        </div>
        <div className="modal-body">
          <div className="form-grid">
            <label className="field">
              <span>Frequency (sessions)</span>
              <input
                type="number"
                min="1"
                value={planDraft.frequency}
                onChange={(event) => setPlanDraft((current) => ({ ...current, frequency: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>Frequency period</span>
              <select
                value={planDraft.frequencyPeriod}
                onChange={(event) => setPlanDraft((current) => ({ ...current, frequencyPeriod: event.target.value }))}
              >
                <option>Day</option><option>Week</option><option>Month</option>
              </select>
            </label>
            <label className="field">
              <span>Duration</span>
              <input
                type="number"
                min="1"
                value={planDraft.duration}
                onChange={(event) => setPlanDraft((current) => ({ ...current, duration: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>Duration unit</span>
              <select
                value={planDraft.durationUnit}
                onChange={(event) => setPlanDraft((current) => ({ ...current, durationUnit: event.target.value }))}
              >
                <option>Days</option><option>Weeks</option><option>Months</option>
              </select>
            </label>
            <label className="field wide">
              <span>Diagnosis</span>
              <input
                value={planDraft.diagnosis}
                onChange={(event) => setPlanDraft((current) => ({ ...current, diagnosis: event.target.value }))}
              />
            </label>
            <label className="field wide">
              <span>Interventions</span>
              <textarea
                value={planDraft.interventions}
                onChange={(event) => setPlanDraft((current) => ({ ...current, interventions: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>CPT code</span>
              <input
                value={planDraft.cptCode}
                onChange={(event) => setPlanDraft((current) => ({ ...current, cptCode: event.target.value }))}
              />
            </label>
          </div>
        </div>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={closePlanDialog}>Cancel</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setPlan({ ...planDraft })
                closePlanDialog()
              }}
            >
              <Save className="icon" /> Save draft
            </button>
          </div>
        </div>
      </dialog>

      <dialog
        ref={observationDialogRef}
        aria-labelledby="clinical-observation-dialog-heading"
        onClose={() => setObservationDialogOpen(false)}
        onClick={(event) => {
          if (event.target === observationDialogRef.current) closeObservationDialog()
        }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="clinical-observation-dialog-heading">Clinical observation &amp; summary</h2>
            <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
          </div>
          <button type="button" className="icon-button" aria-label="Close" onClick={closeObservationDialog}>
            <X className="icon" />
          </button>
        </div>
        <form id="clinical-observation-form" className="modal-body" onSubmit={saveObservation}>
          <div className="form-grid">
            <label className="field">
              <span>Section</span>
              <select
                value={observationDraft.section}
                onChange={(event) => setObservationDraft((current) => ({ ...current, section: event.target.value }))}
              >
                <option>A. Systems Review</option>
                <option>B. Range of Motion (ROM) &amp; Joint Integrity</option>
                <option>C. Muscle Tone &amp; Spasticity</option>
                <option>D. Postural Control &amp; Balance</option>
              </select>
            </label>
            <label className="field">
              <span>Assessment date</span>
              <input
                type="date"
                value={observationDraft.date}
                onChange={(event) => setObservationDraft((current) => ({ ...current, date: event.target.value }))}
              />
            </label>
            <label className="field wide">
              <span>Clinical observation {observationDialogMode === 'add' ? '*' : ''}</span>
              <textarea
                required={observationDialogMode === 'add'}
                value={observationDraft.observation}
                onChange={(event) => setObservationDraft((current) => ({ ...current, observation: event.target.value }))}
              />
            </label>
            <label className="field wide">
              <span>Summary</span>
              <textarea
                value={observationDraft.summary}
                onChange={(event) => setObservationDraft((current) => ({ ...current, summary: event.target.value }))}
              />
            </label>
          </div>
        </form>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={closeObservationDialog}>Cancel</button>
            <button type="submit" className="btn" form="clinical-observation-form">
              <Save className="icon" /> Save draft
            </button>
          </div>
        </div>
      </dialog>

      <AddLongTermGoalDialog
        open={goalDialogOpen}
        onClose={() => setGoalDialogOpen(false)}
        onSave={() => setGoalDialogOpen(false)}
      />
      <HomeActivityDialog
        open={homeActivityDialogOpen}
        activity={selectedHomeActivity}
        onClose={() => setHomeActivityDialogOpen(false)}
        onSave={saveHomeActivity}
      />
      <AssignTasksDialog
        open={Boolean(assignTasksGoal)}
        goalLabel={assignTasksGoal}
        initialTasks={assignedTasksByGoal[assignTasksGoal] || []}
        onClose={() => setAssignTasksGoal(null)}
        onSave={saveAssignedTasks}
      />
    </>
  )
}
