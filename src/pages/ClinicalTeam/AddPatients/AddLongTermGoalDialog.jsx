import { useEffect, useRef, useState } from 'react'
import { Save, X } from 'lucide-react'

const initialGoal = {
  therapyArea: 'Physiotherapy (PT)',
  functionalCategory: 'Gait & ambulation',
  title: 'Independent mobility',
  functionalSkill: 'Independent indoor walking',
  parentGoal: 'Long-term goal',
  assistanceLevel: 'Independently',
  surfaceType: 'Level indoor',
  distanceValue: '36',
  distanceUnit: 'Feet',
  gaitPattern: 'Normalized heel-strike pattern',
  safetyCriteria: 'No falls',
  successRate: '3 consecutive sessions',
  timeframe: '12 weeks',
}

const template = 'In [TIMEFRAME], the child will ambulate [ASSISTANCE_LEVEL] on [SURFACE_TYPE] surfaces for [DISTANCE_VALUE] [DISTANCE_UNIT] with [GAIT_PATTERN] and [SAFETY_CRITERIA] in [SUCCESS_RATE] sessions.'

const parameterTokens = {
  '[TIMEFRAME]': 'timeframe',
  '[ASSISTANCE_LEVEL]': 'assistanceLevel',
  '[SURFACE_TYPE]': 'surfaceType',
  '[DISTANCE_VALUE]': 'distanceValue',
  '[DISTANCE_UNIT]': 'distanceUnit',
  '[GAIT_PATTERN]': 'gaitPattern',
  '[SAFETY_CRITERIA]': 'safetyCriteria',
  '[SUCCESS_RATE]': 'successRate',
}

export default function AddLongTermGoalDialog({ open, onClose, onSave }) {
  const [goal, setGoal] = useState(initialGoal)
  const [selectedParameters, setSelectedParameters] = useState(() => new Set())
  const dialogRef = useRef(null)
  const preview = Object.entries(parameterTokens).reduce(
    (text, [token, field]) => selectedParameters.has(field)
      ? text.replaceAll(token, goal[field])
      : text,
    template
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function update(field, value) {
    setGoal((current) => ({ ...current, [field]: value }))
    if (Object.values(parameterTokens).includes(field)) {
      setSelectedParameters((current) => new Set(current).add(field))
    }
  }

  function submitGoal(event) {
    event.preventDefault()
    onSave({ ...goal, template: preview })
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="add-long-term-goal-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="modal-heading">
        <div>
          <h2 id="add-long-term-goal-heading">Add long-term goal</h2>
          <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
        </div>
        <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
          <X className="icon" />
        </button>
      </div>
      <form id="add-long-term-goal-form" className="modal-body" onSubmit={submitGoal}>
        <div className="form-grid">
          <label className="field">
            <span>Therapy area</span>
            <select value={goal.therapyArea} onChange={(event) => update('therapyArea', event.target.value)}>
              <option>Physiotherapy (PT)</option>
              <option>Occupational therapy (OT)</option>
              <option>Speech-language pathology (SLP)</option>
            </select>
          </label>
          <label className="field">
            <span>Functional category</span>
            <input value={goal.functionalCategory} onChange={(event) => update('functionalCategory', event.target.value)} />
          </label>
          <label className="field">
            <span>Goal title *</span>
            <input required value={goal.title} onChange={(event) => update('title', event.target.value)} />
          </label>
          <label className="field">
            <span>Functional skill</span>
            <input value={goal.functionalSkill} onChange={(event) => update('functionalSkill', event.target.value)} />
          </label>
          <label className="field">
            <span>Parent goal</span>
            <select value={goal.parentGoal} onChange={(event) => update('parentGoal', event.target.value)}>
              <option>Long-term goal</option>
              <option>Independent mobility</option>
              <option>Floor-to-stand transitions</option>
            </select>
          </label>
        </div>

        <div className="divider" />
        <section>
          <h3>Goal template</h3>
          <div className="template-preview" aria-live="polite">{preview}</div>
        </section>

        <section style={{ marginTop: '22px' }}>
          <h3>Parameters</h3>
          <div className="form-grid" style={{ marginTop: '14px' }}>
            <label className="field">
              <span>Assistance level</span>
              <input value={goal.assistanceLevel} onChange={(event) => update('assistanceLevel', event.target.value)} />
            </label>
            <label className="field">
              <span>Surface type</span>
              <input value={goal.surfaceType} onChange={(event) => update('surfaceType', event.target.value)} />
            </label>
            <label className="field">
              <span>Distance value</span>
              <input type="number" min="0" value={goal.distanceValue} onChange={(event) => update('distanceValue', event.target.value)} />
            </label>
            <label className="field">
              <span>Distance unit</span>
              <input value={goal.distanceUnit} onChange={(event) => update('distanceUnit', event.target.value)} />
            </label>
            <label className="field">
              <span>Gait pattern</span>
              <input value={goal.gaitPattern} onChange={(event) => update('gaitPattern', event.target.value)} />
            </label>
            <label className="field">
              <span>Safety criteria</span>
              <input value={goal.safetyCriteria} onChange={(event) => update('safetyCriteria', event.target.value)} />
            </label>
            <label className="field">
              <span>Success rate</span>
              <input value={goal.successRate} onChange={(event) => update('successRate', event.target.value)} />
            </label>
            <label className="field">
              <span>Timeframe</span>
              <input value={goal.timeframe} onChange={(event) => update('timeframe', event.target.value)} />
            </label>
          </div>
        </section>
      </form>
      <div className="modal-footer">
        <small>No information is sent to a server.</small>
        <div className="actions">
          <button type="button" className="btn secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn" form="add-long-term-goal-form">
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>
    </dialog>
  )
}
