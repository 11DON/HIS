import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function FamilyFaqDialog({ open, onClose }) {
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
      aria-labelledby="family-faq-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="modal-heading">
        <div>
          <h2 id="family-faq-heading">How can we help?</h2>
          <p>Jana Mohamed Ismail · GKC-00428 · Design preview</p>
        </div>
        <button type="button" className="icon-button" aria-label="Close FAQs" onClick={onClose}>
          <X className="icon" />
        </button>
      </div>
      <div className="modal-body">
        <details open>
          <summary>How can I contact the clinic?</summary>
          <p style={{ marginTop: '12px' }}>
            Use your verified care-team message center or the clinic’s official contact channels.
          </p>
        </details>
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
