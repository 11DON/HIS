import { useEffect, useRef, useState } from 'react'
import { House, Info, Lock, Pencil, Plus, Search, Save, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const userTypes = ['Physician', 'Administrator', 'Clinic staff']
const physicians = [
  { id: 'anas-ayman', name: 'Anas Ayman', role: 'Therapist', employment: 'Part time' },
  { id: 'amro-mostafa', name: 'Amro Mostafa', role: 'Specialist', employment: 'Full time' },
  { id: 'zein-elmogy', name: 'Zein Elmogy', role: 'Moderator', employment: 'Full time' },
]

const initialAccounts = [
  {
    id: 'user1',
    email: 'user1@example.test',
    displayName: 'Jana Mohamed Ismail',
    reference: 'GKC-00428',
    userType: 'Physician',
    physicianId: 'amro-mostafa',
    summaryRole: 'Administrator',
    active: true,
  },
]

const emptyAccount = {
  id: '',
  email: '',
  userType: 'Physician',
  physicianId: '',
  active: true,
}

export default function UserAccounts() {
  const [accounts, setAccounts] = useState(initialAccounts)
  const [draft, setDraft] = useState(emptyAccount)
  const [searchValue, setSearchValue] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [formError, setFormError] = useState('')
  const [resetTarget, setResetTarget] = useState(null)
  const [resetOpen, setResetOpen] = useState(false)
  const resetDialogRef = useRef(null)

  const filteredAccounts = accounts.filter((account) =>
    account.email.toLowerCase().includes(searchTerm.trim().toLowerCase())
  )

  useEffect(() => {
    const dialog = resetDialogRef.current
    if (!dialog) return

    if (resetOpen && !dialog.open) dialog.showModal()
    if (!resetOpen && dialog.open) dialog.close()
  }, [resetOpen])

  function openAddUser() {
    setDraft({ ...emptyAccount })
    setFormError('')
    setFormOpen(true)
  }

  function openEditUser(account) {
    setDraft({ ...account })
    setFormError('')
    setFormOpen(true)
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function saveUser(event) {
    event.preventDefault()
    if (!draft.email.trim()) {
      setFormError('Enter a user email.')
      return
    }
    if (draft.userType === 'Physician' && !draft.physicianId) {
      setFormError('Select a physician to link.')
      return
    }

    const savedAccount = {
      ...draft,
      email: draft.email.trim(),
      summaryRole: draft.userType,
    }
    if (draft.id) {
      setAccounts((current) => current.map((account) => account.id === draft.id ? savedAccount : account))
    } else {
      setAccounts((current) => [...current, { ...savedAccount, id: `user-${Date.now()}` }])
    }
    setFormOpen(false)
  }

  function toggleActive(accountId) {
    setAccounts((current) => current.map((account) =>
      account.id === accountId ? { ...account, active: !account.active } : account
    ))
  }

  function previewPasswordReset(account) {
    setResetTarget(account)
    setResetOpen(true)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>
            {formOpen
              ? (draft.id ? 'Edit user & link physician' : 'Add user & link physician')
              : 'User accounts'}
          </h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      {formOpen ? (
        <section className="card" aria-labelledby="user-details-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Lock className="icon" /></span>
              <h2 id="user-details-heading">User account</h2>
            </div>
          </div>
          <form onSubmit={saveUser}>
            <div className="form-grid">
              <label className="field">
                <span>Email *</span>
                <input
                  type="email"
                  required
                  value={draft.email}
                  onChange={(event) => {
                    updateDraft('email', event.target.value)
                    setFormError('')
                  }}
                />
              </label>
              <label className="field">
                <span>User type</span>
                <select
                  value={draft.userType}
                  onChange={(event) => {
                    updateDraft('userType', event.target.value)
                    if (event.target.value !== 'Physician') updateDraft('physicianId', '')
                    setFormError('')
                  }}
                >
                  {userTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </label>
            </div>

            {draft.userType === 'Physician' && (
              <div>
                <div className="divider" />
                <h3>Link physician</h3>
                {physicians.map((physician) => (
                  <label className="option-card" key={physician.id}>
                    <input
                      type="radio"
                      name="linked-physician"
                      value={physician.id}
                      checked={draft.physicianId === physician.id}
                      onChange={(event) => {
                        updateDraft('physicianId', event.target.value)
                        setFormError('')
                      }}
                    />
                    <span>
                      <b>{physician.name}</b>
                      <p>{physician.role} · {physician.employment}</p>
                    </span>
                  </label>
                ))}
              </div>
            )}

            {formError && <p className="validation" role="alert">{formError}</p>}
            <div className="video-info">
              <small>Changes stay in this open prototype</small>
              <button type="submit" className="btn">
                <Save className="icon" /> Save draft
              </button>
            </div>
          </form>
        </section>
      ) : (
        <>
          <form
            className="search-bar"
            onSubmit={(event) => {
              event.preventDefault()
              setSearchTerm(searchValue)
            }}
          >
            <div className="search-input">
              <Search className="icon" />
              <input
                type="search"
                aria-label="Search user email"
                placeholder="Search user email"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
              />
            </div>
            <button type="submit" className="btn">Search</button>
          </form>

          <section className="card" aria-labelledby="user-accounts-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><Lock className="icon" /></span>
                <h2 id="user-accounts-heading">User accounts</h2>
              </div>
              <button type="button" className="link-button" onClick={openAddUser}>
                <Plus className="icon" /> Add user
              </button>
            </div>

            {filteredAccounts.length ? filteredAccounts.map((account) => (
              <div className="list-row" key={account.id}>
                <span className="card-icon" aria-hidden="true"><Lock className="icon" /></span>
                <div className="row-content">
                  <h3>{account.email}</h3>
                  <p>{account.summaryRole || account.userType} · {account.active ? 'Active' : 'Inactive'}</p>
                </div>
                <div className="actions">
                  <button
                    type="button"
                    className="btn secondary small"
                    onClick={() => openEditUser(account)}
                  >
                    <Pencil className="icon" /> Edit
                  </button>
                  <button
                    type="button"
                    className="btn secondary small"
                    onClick={() => previewPasswordReset(account)}
                  >
                    Reset password
                  </button>
                  <button
                    type="button"
                    className="btn secondary small"
                    onClick={() => toggleActive(account.id)}
                  >
                    Toggle active
                  </button>
                </div>
              </div>
            )) : (
              <p className="subheading">No user accounts match that email.</p>
            )}
          </section>
        </>
      )}

      <dialog
        ref={resetDialogRef}
        aria-labelledby="password-reset-preview-heading"
        onClose={() => setResetOpen(false)}
      >
        <div className="modal-heading">
          <div>
            <h2 id="password-reset-preview-heading">Password reset preview</h2>
            <p>
              {resetTarget?.displayName || resetTarget?.email}
              {resetTarget?.reference ? ` · ${resetTarget.reference}` : ''}
              {' · Design preview'}
            </p>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Close preview"
            onClick={() => setResetOpen(false)}
          >
            <X className="icon" />
          </button>
        </div>
        <div className="modal-body">
          <div className="info-note">
            <Info className="icon" />
            <span>No reset email was sent. Production account actions require server-side identity and permission checks.</span>
          </div>
          <p>A reset action would target the selected user only and be recorded in the audit log.</p>
        </div>
        <div className="modal-footer">
          <small>No information is sent to a server.</small>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={() => setResetOpen(false)}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
