import { useState } from 'react'
import { ChartColumn, FileText, House, Info, Pencil, Plus, Save } from 'lucide-react'
import { Link } from 'react-router-dom'

const serviceDomains = [
  'Physiotherapy (PT)',
  'Occupational therapy',
  'Speech-language pathology',
  'Special educational therapy',
]

const initialItems = [
  { id: 'dimension-a', name: 'Dimension A: Lying and Rolling', kind: 'Separator', category: '', minimumAge: '', maximumAge: '', active: true },
  { id: 'turns-head', name: 'Turns head with limbs symmetrical', kind: 'Item', category: 'SUPINE', minimumAge: '', maximumAge: '', active: true },
  { id: 'lifts-head', name: 'Lifts head 45°', kind: 'Item', category: 'SUPINE', minimumAge: '', maximumAge: '', active: true },
]

const initialScales = [
  {
    id: 'gmfm-66',
    name: 'Gross Motor Function Measure-66 (GMFM-66)',
    domains: ['Physiotherapy (PT)'],
    summary: 'Instrument definition · Categories, items, and response options',
    description: 'Gross motor function instrument definition.',
    minimumAge: '1',
    maximumAge: '24',
    correction: '',
    degree: '3',
    categorized: true,
    categories: 'SUPINE\nPRONE\nSITTING',
    responseOptions: 'Does not initiate\nInitiates\nPartially completes\nFully completes',
    items: initialItems,
    active: true,
  },
  {
    id: 'pediatric-rom',
    name: 'Pediatric Range of Motion (ROM) Assessment Checklist',
    domains: ['Physiotherapy (PT)'],
    summary: 'Instrument definition · Categories, items, and response options',
    description: 'Pediatric range of motion assessment checklist.',
    minimumAge: '',
    maximumAge: '',
    correction: '',
    degree: '',
    categorized: false,
    categories: '',
    responseOptions: '',
    items: [{
      id: 'flexes-hip-knee',
      name: 'Flexes right hip and knee through full range of motion',
      kind: 'Item',
      category: 'SUPINE',
      minimumAge: '',
      maximumAge: '',
      active: true,
    }],
    active: true,
  },
]

const emptyScale = {
  id: '',
  name: '',
  domains: [],
  summary: 'Instrument definition · Categories, items, and response options',
  description: '',
  minimumAge: '',
  maximumAge: '',
  correction: '',
  degree: '',
  categorized: false,
  categories: '',
  responseOptions: '',
  items: [],
  active: true,
}

const emptyScaleItem = {
  id: '',
  name: '',
  kind: 'Item',
  category: 'SUPINE',
  minimumAge: '',
  maximumAge: '',
  active: true,
}

export default function ScaleLibrary() {
  const [scales, setScales] = useState(initialScales)
  const [selectedDomain, setSelectedDomain] = useState('Physiotherapy (PT)')
  const [draft, setDraft] = useState(emptyScale)
  const [itemDraft, setItemDraft] = useState(emptyScaleItem)
  const [formOpen, setFormOpen] = useState(false)
  const [itemFormOpen, setItemFormOpen] = useState(false)
  const [formError, setFormError] = useState('')
  const [itemFormError, setItemFormError] = useState('')

  const visibleScales = scales.filter((scale) => scale.domains.includes(selectedDomain))

  function openAddScale() {
    setDraft({ ...emptyScale, domains: [selectedDomain] })
    setItemFormOpen(false)
    setFormError('')
    setFormOpen(true)
  }

  function openEditScale(scale) {
    if (scale.domains.length) setSelectedDomain(scale.domains[0])
    setDraft({ ...scale, domains: [...scale.domains], items: scale.items.map((item) => ({ ...item })) })
    setItemFormOpen(false)
    setFormError('')
    setFormOpen(true)
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function updateDomain(domain, checked) {
    setDraft((current) => ({
      ...current,
      domains: checked
        ? [...current.domains, domain]
        : current.domains.filter((item) => item !== domain),
    }))
  }

  function openAddItem() {
    const firstCategory = draft.categories.split(/\r?\n/).map((category) => category.trim()).find(Boolean)
    setItemDraft({ ...emptyScaleItem, category: firstCategory || 'SUPINE' })
    setItemFormError('')
    setItemFormOpen(true)
  }

  function openEditItem(item) {
    setItemDraft({ ...item })
    setItemFormError('')
    setItemFormOpen(true)
  }

  function saveItem(event) {
    event.preventDefault()
    if (!itemDraft.name.trim()) {
      setItemFormError('Enter an item name.')
      return
    }

    const savedItem = {
      ...itemDraft,
      name: itemDraft.name.trim(),
      category: itemDraft.kind === 'Item' ? itemDraft.category.trim() : '',
    }
    updateDraft('items', itemDraft.id
      ? draft.items.map((item) => item.id === itemDraft.id ? savedItem : item)
      : [...draft.items, { ...savedItem, id: `scale-item-${Date.now()}` }]
    )
    setItemFormOpen(false)
    setItemFormError('')
  }

  function saveScale(event) {
    event.preventDefault()
    if (!draft.name.trim()) {
      setFormError('Enter a scale name.')
      return
    }
    if (draft.domains.length === 0) {
      setFormError('Select at least one service domain.')
      return
    }

    const savedScale = {
      ...draft,
      name: draft.name.trim(),
      summary: 'Instrument definition · Categories, items, and response options',
    }

    if (draft.id) {
      setScales((current) => current.map((scale) => scale.id === draft.id ? savedScale : scale))
    } else {
      setScales((current) => [...current, { ...savedScale, id: `scale-${Date.now()}` }])
    }
    setSelectedDomain(draft.domains[0])
    setItemFormOpen(false)
    setFormOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>
            {itemFormOpen
              ? `${itemDraft.id ? 'Edit' : 'Add'} scale item`
              : formOpen
                ? 'Scale definition & items'
                : 'Scale library'}
          </h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <section className="card" aria-labelledby="scale-library-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><ChartColumn className="icon" /></span>
            <h2 id="scale-library-heading">
              {itemFormOpen ? 'Scale item' : formOpen ? 'Scale main data' : 'Scale library'}
            </h2>
          </div>
          {!formOpen && (
            <button type="button" className="link-button" onClick={openAddScale}>
              <Plus className="icon" /> Add scale
            </button>
          )}
        </div>

        {itemFormOpen ? (
          <form onSubmit={saveItem}>
            <div className="form-grid">
              <label className="field wide">
                <span>Item name *</span>
                <input
                  required
                  value={itemDraft.name}
                  onChange={(event) => {
                    setItemDraft((current) => ({ ...current, name: event.target.value }))
                    setItemFormError('')
                  }}
                />
              </label>
              <label className="field">
                <span>Item type</span>
                <select
                  value={itemDraft.kind}
                  onChange={(event) => setItemDraft((current) => ({ ...current, kind: event.target.value }))}
                >
                  <option>Item</option>
                  <option>Separator</option>
                </select>
              </label>
              {itemDraft.kind === 'Item' && (
                <label className="field">
                  <span>Category</span>
                  <select
                    value={itemDraft.category}
                    onChange={(event) => setItemDraft((current) => ({ ...current, category: event.target.value }))}
                  >
                    {Array.from(new Set([
                      ...draft.categories.split(/\r?\n/).map((category) => category.trim()).filter(Boolean),
                      itemDraft.category,
                    ].filter(Boolean))).map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </label>
              )}
              <label className="field">
                <span>Minimum age (months)</span>
                <input
                  type="number"
                  value={itemDraft.minimumAge}
                  onChange={(event) => setItemDraft((current) => ({ ...current, minimumAge: event.target.value }))}
                />
              </label>
              <label className="field">
                <span>Maximum age (months)</span>
                <input
                  type="number"
                  value={itemDraft.maximumAge}
                  onChange={(event) => setItemDraft((current) => ({ ...current, maximumAge: event.target.value }))}
                />
              </label>
              <label className="field checkbox">
                <input
                  type="checkbox"
                  checked={itemDraft.active}
                  onChange={(event) => setItemDraft((current) => ({ ...current, active: event.target.checked }))}
                />
                <span>Active</span>
              </label>
            </div>
            {itemFormError && <p className="validation" role="alert">{itemFormError}</p>}
            <div className="video-info">
              <small>Changes stay in this open prototype</small>
              <button type="submit" className="btn">
                <Save className="icon" /> Save draft
              </button>
            </div>
          </form>
        ) : formOpen ? (
          <form onSubmit={saveScale}>
            <div className="form-grid">
              <label className="field">
                <span>Scale name *</span>
                <input
                  required
                  value={draft.name}
                  onChange={(event) => {
                    updateDraft('name', event.target.value)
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
              <label className="field wide">
                <span>Description</span>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(event) => updateDraft('description', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Minimum age (months)</span>
                <input
                  type="number"
                  value={draft.minimumAge}
                  onChange={(event) => updateDraft('minimumAge', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Maximum age (months)</span>
                <input
                  type="number"
                  value={draft.maximumAge}
                  onChange={(event) => updateDraft('maximumAge', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Correction</span>
                <input
                  value={draft.correction}
                  onChange={(event) => updateDraft('correction', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Degree</span>
                <input
                  type="number"
                  value={draft.degree}
                  onChange={(event) => updateDraft('degree', event.target.value)}
                />
              </label>
              <label className="field checkbox">
                <input
                  type="checkbox"
                  checked={draft.categorized}
                  onChange={(event) => updateDraft('categorized', event.target.checked)}
                />
                <span>Categorized</span>
              </label>
              <label className="field">
                <span>Categories</span>
                <textarea
                  rows={4}
                  value={draft.categories}
                  onChange={(event) => updateDraft('categories', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Response options</span>
                <textarea
                  rows={4}
                  value={draft.responseOptions}
                  onChange={(event) => updateDraft('responseOptions', event.target.value)}
                />
              </label>
            </div>
            <div className="divider" />
            <div className="form-grid">
              {serviceDomains.map((domain) => (
                <label className="field checkbox" key={domain}>
                  <input
                    type="checkbox"
                    checked={draft.domains.includes(domain)}
                    onChange={(event) => {
                      updateDomain(domain, event.target.checked)
                      setFormError('')
                    }}
                  />
                  <span>
                    {domain === 'Occupational therapy'
                      ? 'Occupational therapy (OT)'
                      : domain === 'Speech-language pathology'
                        ? 'Speech-language pathology (SLP)'
                        : domain}
                  </span>
                </label>
              ))}
            </div>
            <div className="info-note">
              <Info className="icon" />
              <span>The definition mirrors the source editor. Published instrument age ranges, licensing, and scoring rules must be confirmed by the clinical owner; this prototype does not validate them.</span>
            </div>
            {formError && <p className="validation" role="alert">{formError}</p>}

            <section className="card" aria-labelledby="scale-items-heading">
              <div className="card-head">
                <div className="card-head-title">
                  <span className="card-icon"><FileText className="icon" /></span>
                  <h3 id="scale-items-heading">Items data</h3>
                </div>
                <button type="button" className="link-button" onClick={openAddItem}>
                  <Plus className="icon" /> Add item
                </button>
              </div>

              {draft.items.map((item) => (
                <div className="list-row" key={item.id}>
                  <span className="card-icon" aria-hidden="true"><FileText className="icon" /></span>
                  <div className="row-content">
                    <h3>{item.name}</h3>
                    <p>{item.kind === 'Separator' ? 'Separator' : `Item${item.category ? ` · ${item.category}` : ''}`}</p>
                  </div>
                  <button
                    type="button"
                    className="btn secondary small"
                    aria-label={`Edit item: ${item.name}`}
                    onClick={() => openEditItem(item)}
                  >
                    <Pencil className="icon" /> Edit
                  </button>
                </div>
              ))}
            </section>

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
              {visibleScales.length ? visibleScales.map((scale) => (
                <div className="list-row" key={scale.id}>
                  <span className="card-icon" aria-hidden="true"><ChartColumn className="icon" /></span>
                  <div className="row-content">
                    <h3>{scale.name}</h3>
                    <p>{scale.summary}</p>
                  </div>
                  <span className={`badge${scale.active ? '' : ' neutral'}`}>
                    {scale.active ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    type="button"
                    className="btn secondary small"
                    aria-label={`Edit scale: ${scale.name}`}
                    onClick={() => openEditScale(scale)}
                  >
                    <Pencil className="icon" /> Edit scale
                  </button>
                </div>
              )) : (
                <p className="subheading">No scales for this service domain yet.</p>
              )}
            </div>
          </>
        )}
      </section>
    </>
  )
}
