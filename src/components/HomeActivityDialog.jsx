import { useEffect, useRef, useState } from 'react'
import { Save, X } from 'lucide-react'

const suggestedActivities = [
  'Frog Jumps & Duck Walks',
  'Incline Marble Run',
  'Balloon Tap Play',
]

const emptyActivity = {
  id: null,
  name: suggestedActivities[0],
  frequency: '1',
  period: 'Day',
  duration: '20',
  dosage: '',
  reminders: '',
}

export default function HomeActivityDialog({ open, activity, onClose, onSave }) {
  const [draft, setDraft] = useState(emptyActivity)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      setDraft(activity ? { ...emptyActivity, ...activity } : emptyActivity)
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open, activity])

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function submitActivity(event) {
    event.preventDefault()
    onSave(draft)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="home-activity-dialog-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="modal-heading">
        <div>
          <h2 id="home-activity-dialog-heading">Add home activity</h2>
          <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
        </div>
        <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
          <X className="icon" />
        </button>
      </div>
      <form id="home-activity-form" className="modal-body" onSubmit={submitActivity}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '18px', alignItems: 'start' }}>
          <section>
            <h3>Suggested activities</h3>
            <div style={{ display: 'grid', gap: '8px', marginTop: '14px' }}>
              {suggestedActivities.map((name) => (
                <label
                  key={name}
                  className="field"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    border: '1px solid #d5e2d5',
                    borderRadius: '9px',
                    padding: '12px',
                    minWidth: 0,
                  }}
                >
                  <input
                    type="radio"
                    name="home-activity"
                    value={name}
                    checked={draft.name === name}
                    onChange={() => update('name', name)}
                    style={{ width: '18px', height: '18px', flex: '0 0 18px', margin: 0 }}
                  />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <strong>{name}</strong>
                    <small style={{ display: 'block', marginTop: '4px' }}>Activity from the approved content library</small>
                  </span>
                </label>
              ))}
            </div>
          </section>
          <div className="form-grid" style={{ alignContent: 'start' }}>
            <label className="field">
              <span>Frequency</span>
              <input type="number" min="1" value={draft.frequency} onChange={(event) => update('frequency', event.target.value)} />
            </label>
            <label className="field">
              <span>Period</span>
              <select value={draft.period} onChange={(event) => update('period', event.target.value)}>
                <option>Day</option>
                <option>Week</option>
                <option>Month</option>
              </select>
            </label>
            <label className="field">
              <span>Duration (minutes)</span>
              <input type="number" min="1" value={draft.duration} onChange={(event) => update('duration', event.target.value)} />
            </label>
            <label className="field wide">
              <span>Clinician-entered dosage</span>
              <textarea value={draft.dosage} onChange={(event) => update('dosage', event.target.value)} />
            </label>
            <label className="field wide">
              <span>Safety reminders</span>
              <textarea value={draft.reminders} onChange={(event) => update('reminders', event.target.value)} />
            </label>
          </div>
        </div>
      </form>
      <div className="modal-footer">
        <small>No information is sent to a server.</small>
        <div className="actions">
          <button type="button" className="btn secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn" form="home-activity-form">
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>
    </dialog>
  )
}
