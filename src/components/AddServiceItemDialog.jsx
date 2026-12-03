import { useEffect, useRef } from 'react'
import { CirclePlus, Save, X } from 'lucide-react'

export default function AddServiceItemDialog({
  open,
  parent,
  itemName,
  arabicName,
  itemType,
  active,
  onItemNameChange,
  onArabicNameChange,
  onItemTypeChange,
  onActiveChange,
  onClose,
}) {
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
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="modal-heading">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="card-icon"><CirclePlus className="icon" /></span>
          <h2>Add service item</h2>
        </div>
        <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
          <X className="icon" />
        </button>
      </div>

      <div className="modal-body">
        <p style={{ color: 'var(--muted)', marginBottom: 22 }}>
          Parent: {parent}
        </p>

        <div className="form-grid">
          <label className="field">
            <span>Item name *</span>
            <input
              value={itemName}
              onChange={(event) => onItemNameChange(event.target.value)}
              placeholder="Item name"
            />
          </label>

          <label className="field" dir="rtl">
            <span>إسم البند (العربي)</span>
            <input
              value={arabicName}
              onChange={(event) => onArabicNameChange(event.target.value)}
              placeholder="المشي"
              dir="rtl"
            />
          </label>

          <label className="field">
            <span>Item type</span>
            <select value={itemType} onChange={(event) => onItemTypeChange(event.target.value)}>
              <option>Service domain</option>
              <option>Subdomain</option>
              <option>Skill</option>
              <option>Goal</option>
            </select>
          </label>

          <label className="field checkbox">
            <input
              type="checkbox"
              checked={active}
              onChange={(event) => onActiveChange(event.target.checked)}
            />
            <span>Active</span>
          </label>
        </div>
      </div>

      <div className="modal-footer">
        <small>Changes stay in this open prototype</small>
        <div className="actions">
          <button type="button" className="btn" onClick={onClose}>
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>
    </dialog>
  )
}
