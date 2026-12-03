import { useState } from 'react'
import { FileText, House, Pencil, Plus, Save } from 'lucide-react'
import { Link } from 'react-router-dom'

const serviceDomains = [
  'Physiotherapy (PT)',
  'Occupational therapy',
  'Speech-language pathology',
  'Special educational therapy',
]

const initialSections = [
  {
    id: 'systems-review',
    domain: 'Physiotherapy (PT)',
    title: 'A. Systems Review',
    description: 'Clinical observation section',
    active: true,
  },
  {
    id: 'range-of-motion',
    domain: 'Physiotherapy (PT)',
    title: 'B. Range of Motion (ROM) & Joint Integrity',
    description: 'Clinical observation section',
    active: true,
  },
  {
    id: 'muscle-tone',
    domain: 'Physiotherapy (PT)',
    title: 'C. Muscle Tone & Spasticity',
    description: 'Clinical observation section',
    active: true,
  },
  {
    id: 'postural-control',
    domain: 'Physiotherapy (PT)',
    title: 'D. Postural Control & Balance',
    description: 'Clinical observation section',
    active: true,
  },
]

const emptySection = {
  id: '',
  domain: 'Physiotherapy (PT)',
  title: '',
  description: 'Clinical observation section',
  active: true,
}

export default function AssessmentSections() {
  const [sections, setSections] = useState(initialSections)
  const [selectedDomain, setSelectedDomain] = useState('Physiotherapy (PT)')
  const [draft, setDraft] = useState(emptySection)
  const [formOpen, setFormOpen] = useState(false)
  const [formError, setFormError] = useState('')

  const visibleSections = sections.filter((section) => section.domain === selectedDomain)

  function openAddSection() {
    setDraft({ ...emptySection, domain: selectedDomain })
    setFormError('')
    setFormOpen(true)
  }

  function openEditSection(section) {
    setSelectedDomain(section.domain)
    setDraft({ ...section })
    setFormError('')
    setFormOpen(true)
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function saveSection(event) {
    event.preventDefault()
    if (!draft.title.trim()) {
      setFormError('Enter a section title.')
      return
    }

    if (draft.id) {
      setSections((current) => current.map((section) => section.id === draft.id ? draft : section))
    } else {
      setSections((current) => [...current, { ...draft, id: `section-${Date.now()}` }])
    }
    setSelectedDomain(draft.domain)
    setFormOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>{formOpen ? (draft.id ? 'Edit assessment section' : 'Add assessment section') : 'Assessment sections'}</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <section className="card" aria-labelledby="assessment-sections-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><FileText className="icon" /></span>
            <h2 id="assessment-sections-heading">{formOpen ? 'Assessment section' : 'Assessment sections'}</h2>
          </div>
          {!formOpen && (
            <button type="button" className="link-button" onClick={openAddSection}>
              <Plus className="icon" /> Add section
            </button>
          )}
        </div>

        {formOpen ? (
          <form onSubmit={saveSection}>
            <div className="form-grid">
              <label className="field">
                <span>Section name *</span>
                <input
                  required
                  value={draft.title}
                  onChange={(event) => {
                    updateDraft('title', event.target.value)
                    setFormError('')
                  }}
                />
              </label>
              <label className="field checkbox">
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(event) => updateDraft('active', event.target.checked)}
                />
                <span>Active</span>
              </label>
            </div>
            {formError && <p className="validation" role="alert">{formError}</p>}
            <div className="video-info">
              <small>Changes stay in this open prototype</small>
              <button type="submit" className="btn">
                <Save className="icon" /> Save draft
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="form-grid">
              <label className="field">
                <span>Service domain</span>
                <select value={selectedDomain} onChange={(event) => setSelectedDomain(event.target.value)}>
                  {serviceDomains.map((domain) => <option key={domain}>{domain}</option>)}
                </select>
              </label>
            </div>

            <div className="divider" />
            <div>
              {visibleSections.length ? visibleSections.map((section) => (
                <div className="list-row" key={section.id}>
                  <div className="row-content">
                    <h3>{section.title}</h3>
                    <p>{section.description}</p>
                  </div>
                  <span className={`badge${section.active ? '' : ' neutral'}`}>
                    {section.active ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    type="button"
                    className="btn secondary small"
                    aria-label={`Edit: ${section.title}`}
                    onClick={() => openEditSection(section)}
                  >
                    <Pencil className="icon" /> Edit
                  </button>
                </div>
              )) : (
                <p className="subheading">No assessment sections for this service domain yet.</p>
              )}
            </div>
          </>
        )}
      </section>
    </>
  )
}
