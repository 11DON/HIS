import { useEffect, useRef, useState } from 'react'
import { Check, Save, X } from 'lucide-react'

const availableTasks = [
  'Animal Walks',
  'Incline Board Play',
  'Balloon Tap',
  'High-Low Toy Sorting',
  'Knight’s Treasure Hunt',
  'Bench Push-to-Stand',
]

export default function AssignTasksDialog({ open, goalLabel, initialTasks, onClose, onSave }) {
  const [selectedTasks, setSelectedTasks] = useState(initialTasks)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      setSelectedTasks(initialTasks)
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open, initialTasks])

  function toggleTask(task) {
    setSelectedTasks((current) => current.includes(task)
      ? current.filter((item) => item !== task)
      : [...current, task])
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="assign-tasks-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="modal-heading">
        <div>
          <h2 id="assign-tasks-heading">Assign tasks to goals</h2>
          <p>Jana Mohamed Ismail · GKC-00428 · Local draft</p>
        </div>
        <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
          <X className="icon" />
        </button>
      </div>
      <div className="modal-body">
        <p style={{ marginBottom: '20px', fontSize: '12px' }}>
          {goalLabel} · Choose tasks to include in the draft plan.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '14px' }}>
          <section>
            <h3>Available tasks</h3>
            <div style={{ display: 'grid', gap: '8px', marginTop: '14px' }}>
              {availableTasks.map((task) => (
                <label
                  className="field"
                  key={task}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    border: '1px solid #d5e2d5',
                    borderRadius: '9px',
                    padding: '12px',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedTasks.includes(task)}
                    onChange={() => toggleTask(task)}
                    style={{ width: '18px', height: '18px', flex: '0 0 18px', margin: 0 }}
                  />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <strong>{task}</strong>
                    <small style={{ display: 'block', marginTop: '4px' }}>Reusable task from the service library</small>
                  </span>
                </label>
              ))}
            </div>
          </section>
          <section>
            <h3>Selected tasks</h3>
            <div style={{ display: 'grid', gap: '8px', marginTop: '14px' }}>
              {selectedTasks.map((task) => (
                <div
                  key={task}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: '#edf4e7',
                    fontSize: '12px',
                  }}
                >
                  <Check className="icon" /> {task}
                </div>
              ))}
              {selectedTasks.length === 0 && <p className="subheading">No tasks selected.</p>}
            </div>
          </section>
        </div>
      </div>
      <div className="modal-footer">
        <small>No information is sent to a server.</small>
        <div className="actions">
          <button type="button" className="btn secondary" onClick={onClose}>Cancel</button>
          <button type="button" className="btn" onClick={() => onSave(selectedTasks)}>
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>
    </dialog>
  )
}
