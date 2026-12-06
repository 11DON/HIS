import { useState } from 'react'
import { Building2, House, Pencil, Plus, Save } from 'lucide-react'
import { Link } from 'react-router-dom'

const disciplines = [
  'Physiotherapy (PT)',
  'Occupational therapy (OT)',
  'Speech-language pathology (SLP)',
  'Special educational therapy',
]

const initialBranches = [
  {
    id: 'main-office',
    name: 'Green Kiddie Care',
    arabicName: 'جرين كيدي كير',
    clinicType: 'Outpatient',
    branchLabel: 'Main office',
    address: '',
    email: 'clinic@example.test',
    phone: '+20236589874',
    logoUrl: '',
    disciplines: disciplines.slice(0, 3),
    active: true,
  },
  {
    id: 'heliopolis',
    name: 'Heliopolis branch',
    arabicName: '',
    clinicType: 'Outpatient',
    branchLabel: '',
    address: 'Villa 19, El-Moshir Ahmed Ismail street, Sheraton Heliopolis, Cairo, Egypt',
    email: 'heliopolis@example.test',
    phone: '+201080000731',
    logoUrl: '',
    disciplines: disciplines.slice(0, 3),
    active: true,
  },
]

const emptyBranch = {
  id: '',
  name: '',
  arabicName: '',
  clinicType: 'Outpatient',
  branchLabel: '',
  address: '',
  email: '',
  phone: '',
  logoUrl: '',
  disciplines: [],
  active: true,
}

export default function Organization() {
  const [branches, setBranches] = useState(initialBranches)
  const [draft, setDraft] = useState(emptyBranch)
  const [formOpen, setFormOpen] = useState(false)
  const [editingBranchId, setEditingBranchId] = useState(null)
  const [nameError, setNameError] = useState('')

  function openAddBranch() {
    setDraft({ ...emptyBranch, disciplines: disciplines.slice(0, 3) })
    setEditingBranchId(null)
    setNameError('')
    setFormOpen(true)
  }

  function openEditBranch(branch) {
    setDraft({ ...branch, disciplines: [...branch.disciplines] })
    setEditingBranchId(branch.id)
    setNameError('')
    setFormOpen(true)
  }

  function saveBranch(event) {
    event.preventDefault()
    if (!draft.name.trim()) {
      setNameError('Enter a branch name.')
      return
    }

    if (editingBranchId) {
      setBranches((current) => current.map((branch) =>
        branch.id === editingBranchId ? { ...draft, id: editingBranchId } : branch
      ))
    } else {
      setBranches((current) => [...current, { ...draft, id: `branch-${Date.now()}` }])
    }

    setFormOpen(false)
    setEditingBranchId(null)
    setDraft({ ...emptyBranch, disciplines: [] })
  }

  function cancelBranchForm() {
    setFormOpen(false)
    setEditingBranchId(null)
    setDraft({ ...emptyBranch, disciplines: [] })
    setNameError('')
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function updateDiscipline(discipline, checked) {
    setDraft((current) => ({
      ...current,
      disciplines: checked
        ? [...current.disciplines, discipline]
        : current.disciplines.filter((item) => item !== discipline),
    }))
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>Organization &amp; branches</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      {formOpen ? (
        <section className="card" aria-labelledby="branch-details-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Building2 className="icon" /></span>
              <h2 id="branch-details-heading">Branch details</h2>
            </div>
          </div>

          <form onSubmit={saveBranch}>
            <div className="form-grid">
              <label className="field">
                <span>Branch name (English)</span>
                <input
                  required
                  value={draft.name}
                  onChange={(event) => {
                    updateDraft('name', event.target.value)
                    setNameError('')
                  }}
                />
                {nameError && <small className="validation" role="alert">{nameError}</small>}
              </label>
              <label className="field" dir="rtl">
                <span>اسم المؤسسة (العربي)</span>
                <input
                  dir="rtl"
                  value={draft.arabicName}
                  onChange={(event) => updateDraft('arabicName', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Clinic type</span>
                <select
                  value={draft.clinicType}
                  onChange={(event) => updateDraft('clinicType', event.target.value)}
                >
                  <option>Outpatient</option>
                  <option>Inpatient</option>
                  <option>Home-based</option>
                </select>
              </label>
              <label className="field">
                <span>Clinic phone</span>
                <input
                  type="tel"
                  value={draft.phone}
                  onChange={(event) => updateDraft('phone', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Clinic email</span>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(event) => updateDraft('email', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Clinic logo URL</span>
                <input
                  type="url"
                  value={draft.logoUrl}
                  onChange={(event) => updateDraft('logoUrl', event.target.value)}
                />
              </label>
              <label className="field wide">
                <span>Clinic address</span>
                <textarea
                  rows={4}
                  value={draft.address}
                  onChange={(event) => updateDraft('address', event.target.value)}
                />
              </label>
            </div>

            <div className="divider" />
            <fieldset className="form-section">
              <legend>Clinical disciplines</legend>
              <div className="check-grid">
                {disciplines.map((discipline) => (
                  <label className="check-label" key={discipline}>
                    <input
                      type="checkbox"
                      checked={draft.disciplines.includes(discipline)}
                      onChange={(event) => updateDiscipline(discipline, event.target.checked)}
                    />
                    <span>{discipline}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="card-head" style={{ margin: '22px 0 0' }}>
              <small>Changes stay in this open prototype</small>
              <div className="actions" style={{ marginTop: 0 }}>
                <button type="button" className="btn secondary" onClick={cancelBranchForm}>
                  Cancel
                </button>
                <button type="submit" className="btn">
                  <Save className="icon" /> Save draft
                </button>
              </div>
            </div>
          </form>
        </section>
      ) : (
        <section className="card" aria-labelledby="clinic-organization-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Building2 className="icon" /></span>
              <h2 id="clinic-organization-heading">Clinic organization</h2>
            </div>
            <button type="button" className="link-button" onClick={openAddBranch}>
              <Plus className="icon" /> Add new branch
            </button>
          </div>

          <div>
            {branches.map((branch) => (
              <div className="list-row" key={branch.id}>
                <span className="card-icon"><Building2 className="icon" /></span>
                <div className="row-content">
                  <h3>{branch.name}</h3>
                  {(branch.arabicName || branch.clinicType || branch.branchLabel || branch.address) && (
                    <p>
                      {[branch.arabicName, branch.clinicType, branch.branchLabel, branch.address]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                  {(branch.email || branch.phone) && (
                    <div className="row-meta">
                      {branch.email && <span>{branch.email}</span>}
                      {branch.phone && <span>{branch.phone}</span>}
                    </div>
                  )}
                </div>
                <span className={`badge${branch.active ? '' : ' neutral'}`}>
                  {branch.active ? 'Active' : 'Inactive'}
                </span>
                <button
                  type="button"
                  className="btn secondary small"
                  onClick={() => openEditBranch(branch)}
                  aria-label={`Edit ${branch.name}`}
                >
                  <Pencil className="icon" /> Edit
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
