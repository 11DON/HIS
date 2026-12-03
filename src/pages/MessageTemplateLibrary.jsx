import { useEffect, useRef, useState } from 'react'
import { FileText, House, Mail, Pencil, Plus, Save, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const templateTypes = ['Verification', 'Schedule', 'Appointment', 'General']

const emptyTemplate = {
  id: '',
  name: '',
  description: '',
  type: 'Verification',
  body: '',
  enabled: true,
}

const previewValues = {
  GUARDIAN_NAME: 'Sarah Ahmed',
  PATIENT_NAME: 'Laila Ahmed',
  DATE: 'December 10, 2026',
  EMAIL: 'guardian@example.test',
  PHONE: '+201000000000',
  USERNAME: 'sarah.ahmed',
}

export default function MessageTemplateLibrary({ channel, initialTemplates, placeholders }) {
  const [templates, setTemplates] = useState(initialTemplates)
  const [draft, setDraft] = useState(emptyTemplate)
  const [formOpen, setFormOpen] = useState(false)
  const [formError, setFormError] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)
  const bodyRef = useRef(null)
  const previewRef = useRef(null)
  const listTitle = `${channel} templates`
  const formChannel = channel === 'Email' ? 'email' : channel

  useEffect(() => {
    const dialog = previewRef.current
    if (!dialog) return

    if (previewOpen && !dialog.open) dialog.showModal()
    if (!previewOpen && dialog.open) dialog.close()
  }, [previewOpen])

  function openAddTemplate() {
    setDraft({ ...emptyTemplate })
    setFormError('')
    setFormOpen(true)
  }

  function openEditTemplate(template) {
    setDraft({ ...template })
    setFormError('')
    setFormOpen(true)
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function insertPlaceholder(placeholder) {
    const field = bodyRef.current
    const start = field ? field.selectionStart : draft.body.length
    const end = field ? field.selectionEnd : draft.body.length
    const token = `[${placeholder}]`
    const body = `${draft.body.slice(0, start)}${token}${draft.body.slice(end)}`

    updateDraft('body', body)
    window.requestAnimationFrame(() => {
      if (!field) return
      field.focus()
      field.setSelectionRange(start + token.length, start + token.length)
    })
  }

  function getPreviewBody() {
    return draft.body.replace(/\[([A-Z_]+)\]/g, (token, name) => previewValues[name] || token)
  }

  function saveTemplate(event) {
    event.preventDefault()
    if (!draft.name.trim()) {
      setFormError('Enter a title.')
      return
    }

    if (draft.id) {
      setTemplates((current) => current.map((template) =>
        template.id === draft.id ? { ...draft, summary: draft.description } : template
      ))
    } else {
      setTemplates((current) => [...current, {
        ...draft,
        id: `${channel.toLowerCase()}-${Date.now()}`,
        summary: draft.description,
      }])
    }
    setFormOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>{formOpen ? `${draft.id ? 'Edit' : 'Add'} ${formChannel} template` : listTitle}</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      {formOpen ? (
        <section className="card" aria-labelledby="message-template-editor-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Mail className="icon" /></span>
              <h2 id="message-template-editor-heading">Template editor</h2>
            </div>
          </div>
          <form onSubmit={saveTemplate}>
            <div className="form-grid">
              <label className="field">
                <span>Title *</span>
                <input
                  required
                  value={draft.name}
                  onChange={(event) => {
                    updateDraft('name', event.target.value)
                    setFormError('')
                  }}
                />
              </label>
              <label className="field">
                <span>Template type</span>
                <select value={draft.type} onChange={(event) => updateDraft('type', event.target.value)}>
                  {templateTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </label>
              <label className="field wide">
                <span>Description</span>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(event) => updateDraft('description', event.target.value)}
                />
              </label>
              <label className="field wide">
                <span>Template</span>
                <textarea
                  ref={bodyRef}
                  rows={6}
                  value={draft.body}
                  onChange={(event) => updateDraft('body', event.target.value)}
                />
              </label>
              <label className="field checkbox">
                <input
                  type="checkbox"
                  checked={draft.enabled}
                  onChange={(event) => updateDraft('enabled', event.target.checked)}
                />
                <span>Enabled</span>
              </label>
            </div>
            {formError && <p className="validation" role="alert">{formError}</p>}
            <p className="subheading">Click a placeholder to insert it into the draft.</p>
            <div className="template-tags">
              {placeholders.map((placeholder) => (
                <button
                  key={placeholder}
                  type="button"
                  onClick={() => insertPlaceholder(placeholder)}
                >
                  [{placeholder}]
                </button>
              ))}
            </div>
            <div className="actions">
              <button type="button" className="btn secondary" onClick={() => setPreviewOpen(true)}>
                <FileText className="icon" /> Preview template
              </button>
            </div>
            <div className="video-info">
              <small>Changes stay in this open prototype</small>
              <button type="submit" className="btn">
                <Save className="icon" /> Save draft
              </button>
            </div>
          </form>

          <dialog
            ref={previewRef}
            aria-labelledby="message-template-preview-heading"
            onClose={() => setPreviewOpen(false)}
          >
            <div className="modal-heading">
              <div className="card-head-title">
                <span className="card-icon"><FileText className="icon" /></span>
                <h2 id="message-template-preview-heading">Preview template</h2>
              </div>
              <button type="button" className="icon-button" aria-label="Close preview" onClick={() => setPreviewOpen(false)}>
                <X className="icon" />
              </button>
            </div>
            <div className="template-preview">{getPreviewBody()}</div>
            <div className="modal-footer">
              <div className="actions">
                <button type="button" className="btn secondary" onClick={() => setPreviewOpen(false)}>Close</button>
              </div>
            </div>
          </dialog>
        </section>
      ) : (
        <section className="card" aria-labelledby="message-template-list-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Mail className="icon" /></span>
              <h2 id="message-template-list-heading">{listTitle}</h2>
            </div>
            <button type="button" className="link-button" onClick={openAddTemplate}>
              <Plus className="icon" /> Add template
            </button>
          </div>

          {templates.map((template) => (
            <div className="list-row" key={template.id}>
              <span className="card-icon" aria-hidden="true"><Mail className="icon" /></span>
              <div className="row-content">
                <h3>{template.name}</h3>
                <p>{template.summary || template.description}</p>
                <p>Type: {template.type}</p>
              </div>
              <span className={`badge${template.enabled ? '' : ' neutral'}`}>
                {template.enabled ? 'Enabled' : 'Disabled'}
              </span>
              <button
                type="button"
                className="btn secondary small"
                aria-label={`Edit: ${template.name}`}
                onClick={() => openEditTemplate(template)}
              >
                <Pencil className="icon" /> Edit
              </button>
            </div>
          ))}
        </section>
      )}
    </>
  )
}
