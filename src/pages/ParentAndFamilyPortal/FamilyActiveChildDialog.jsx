import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

const children = [
  { initial: 'J', name: 'Jana Mohamed Ismail', id: 'GKC-00428' },
  { initial: 'A', name: 'Ahmed Mostafa Nagy', id: 'GKC-00429' },
  { initial: 'O', name: 'Omar Ali Abo Elkheir', id: 'GKC-00430' },
]

export default function FamilyActiveChildDialog({ open, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="selected-child-heading"
      style={{ width: 'min(840px, 94vw)' }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="modal-heading">
        <div>
          <h2 id="selected-child-heading">Selected child</h2>
          <p>Jana Mohamed Ismail · GKC-00428 · Design preview</p>
        </div>
        <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
          <X className="icon" />
        </button>
      </div>
      <div className="modal-body">
        {children.map((child) => (
          <div className="list-row" key={child.id}>
            <span className="patient-avatar" aria-hidden="true">{child.initial}</span>
            <div className="row-content">
              <h3>{child.name}</h3>
              <p>{child.id}</p>
            </div>
            <button type="button" className="btn secondary small" onClick={onClose}>
              Select demo child
            </button>
          </div>
        ))}
      </div>
      <div className="modal-footer">
        <small>No information is sent to a server.</small>
        <div className="actions">
          <button type="button" className="btn secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </dialog>
  )
}
