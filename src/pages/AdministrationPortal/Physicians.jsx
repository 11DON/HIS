import { useEffect, useRef, useState } from 'react'
import { House, Pencil, Plus, Save, Search, UserPlus, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import PhysicianRoles from './PhysicianRoles'
import PhysicianSchedule from './PhysicianSchedule'

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const standardSchedule = weekdays.map((day) => ({
  day,
  available: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(day),
  from: '09:00',
  to: '17:00',
}))

const amroSchedule = [
  { day: 'Sunday', available: true, from: '14:00', to: '16:00' },
  { day: 'Monday', available: true, from: '17:00', to: '20:30' },
  { day: 'Tuesday', available: false, from: '10:00', to: '15:00' },
  { day: 'Wednesday', available: false, from: '10:00', to: '15:00' },
  { day: 'Thursday', available: false, from: '10:00', to: '15:00' },
  { day: 'Friday', available: false, from: '10:00', to: '15:00' },
  { day: 'Saturday', available: false, from: '10:00', to: '15:00' },
]

const initialPhysicians = [
  {
    id: 'amro-mostafa',
    name: 'Amro Mostafa',
    arabicName: 'عمرو مصطفى',
    employment: 'Part time',
    phone: '02289898989',
    active: true,
    clinicRoles: [
      {
        clinic: '6th October',
        role: 'Therapist',
        active: true,
        schedule: amroSchedule.map((day) => ({ ...day })),
      },
      {
        clinic: 'Heliopolis',
        role: 'Therapist',
        active: true,
        schedule: standardSchedule.map((day) => ({ ...day })),
      },
    ],
  },
  {
    id: 'ashraf-mansour',
    name: 'Ashraf Mansour',
    employment: 'Full time',
    phone: '+202358358358',
    active: true,
    clinicRoles: [{
      clinic: 'Heliopolis',
      role: 'Therapist',
      active: true,
      schedule: standardSchedule.map((day) => ({ ...day })),
    }],
  },
  {
    id: 'ayman-medhat',
    name: 'Ayman Medhat',
    employment: 'Full time',
    phone: '+202358358358',
    active: true,
    clinicRoles: [{
      clinic: '6th October',
      role: 'Therapist',
      active: true,
      schedule: standardSchedule.map((day) => ({ ...day })),
    }],
  },
]

const emptyPhysician = {
  id: '',
  name: '',
  arabicName: '',
  employment: 'Full time',
  phone: '',
  active: true,
  clinicRoles: [{
    clinic: '6th October',
    role: 'Therapist',
    active: true,
    schedule: standardSchedule.map((day) => ({ ...day })),
  }],
}

export default function Physicians() {
  const [physicians, setPhysicians] = useState(initialPhysicians)
  const [searchValue, setSearchValue] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [dialogType, setDialogType] = useState(null)
  const [rolesPhysicianId, setRolesPhysicianId] = useState(null)
  const [rolesDraft, setRolesDraft] = useState(null)
  const [scheduleSelection, setScheduleSelection] = useState(null)
  const [physicianDraft, setPhysicianDraft] = useState(emptyPhysician)
  const [nameError, setNameError] = useState('')
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (dialogType && !dialog.open) dialog.showModal()
    if (!dialogType && dialog.open) dialog.close()
  }, [dialogType])

  const filteredPhysicians = physicians.filter(({ name }) =>
    name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  )

  function openPhysicianForm(physician = emptyPhysician) {
    setPhysicianDraft({
      ...physician,
      clinicRoles: physician.clinicRoles.map((assignment) => ({
        ...assignment,
        schedule: assignment.schedule.map((day) => ({ ...day })),
      })),
    })
    setNameError('')
    setDialogType('physician')
  }

  function openRoles(physician) {
    setRolesPhysicianId(physician.id)
    setRolesDraft(physician.clinicRoles.map((assignment) => ({
      ...assignment,
      schedule: assignment.schedule.map((day) => ({ ...day })),
    })))
  }

  function openSchedule(physician, roleIndex = 0) {
    setScheduleSelection({ physicianId: physician.id, roleIndex })
  }

  function closeDialog() {
    setDialogType(null)
  }

  function savePhysician(event) {
    event.preventDefault()
    if (!physicianDraft.name.trim()) {
      setNameError('Enter a physician name.')
      return
    }

    if (physicianDraft.id) {
      setPhysicians((current) => current.map((physician) =>
        physician.id === physicianDraft.id ? physicianDraft : physician
      ))
    } else {
      setPhysicians((current) => [
        ...current,
        { ...physicianDraft, id: `physician-${Date.now()}` },
      ])
    }
    closeDialog()
  }

  function saveRoles(clinicRoles) {
    setPhysicians((current) => current.map((physician) =>
      physician.id === rolesPhysicianId ? { ...physician, clinicRoles } : physician
    ))
    setRolesPhysicianId(null)
    setRolesDraft(null)
  }

  function cancelRoles() {
    setRolesPhysicianId(null)
    setRolesDraft(null)
  }

  function saveSchedule(roleAssignment) {
    const { physicianId, roleIndex } = scheduleSelection
    setPhysicians((current) => current.map((physician) =>
      physician.id === physicianId
        ? {
          ...physician,
          clinicRoles: physician.clinicRoles.map((assignment, index) =>
            index === roleIndex ? roleAssignment : assignment
          ),
        }
        : physician
    ))
    if (rolesPhysicianId === physicianId) {
      setRolesDraft((current) => current?.map((assignment, index) =>
        index === roleIndex ? roleAssignment : assignment
      ))
    }
    setScheduleSelection(null)
  }

  const rolesPhysician = physicians.find(({ id }) => id === rolesPhysicianId)
  const schedulePhysician = physicians.find(({ id }) => id === scheduleSelection?.physicianId)
  const scheduleRole = rolesPhysicianId === scheduleSelection?.physicianId && rolesDraft
    ? rolesDraft[scheduleSelection.roleIndex]
    : schedulePhysician?.clinicRoles[scheduleSelection?.roleIndex]

  if (schedulePhysician && scheduleRole) {
    return (
      <PhysicianSchedule
        physician={schedulePhysician}
        roleAssignment={scheduleRole}
        onSave={saveSchedule}
        onCancel={() => setScheduleSelection(null)}
        returnLabel={rolesPhysician ? 'Back to roles' : 'Back to physicians'}
      />
    )
  }

  if (rolesPhysician) {
    return (
      <PhysicianRoles
        physician={rolesPhysician}
        clinicRoles={rolesDraft || rolesPhysician.clinicRoles}
        onChange={setRolesDraft}
        onSave={saveRoles}
        onCancel={cancelRoles}
        onOpenSchedule={(roleIndex) => openSchedule(rolesPhysician, roleIndex)}
      />
    )
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>Physicians</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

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
            aria-label="Search physician name"
            placeholder="Search physician name"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
          />
        </div>
        <button type="submit" className="btn">Search</button>
      </form>

      <section className="card" aria-labelledby="physicians-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><UserPlus className="icon" /></span>
            <h2 id="physicians-heading">Physicians</h2>
          </div>
          <button type="button" className="link-button" onClick={() => openPhysicianForm()}>
            <Plus className="icon" /> Add physician
          </button>
        </div>

        {filteredPhysicians.length ? filteredPhysicians.map((physician) => (
          <div className="list-row" key={physician.id}>
            <span className="card-icon"><UserPlus className="icon" /></span>
            <div className="row-content">
              <h3>{physician.name}</h3>
              <p>{physician.employment} · {physician.phone || 'Phone not provided'}</p>
            </div>
            <span className={`badge${physician.active ? '' : ' neutral'}`}>
              {physician.active ? 'Active' : 'Inactive'}
            </span>
            <div className="actions">
              <button
                type="button"
                className="btn secondary small"
                onClick={() => openPhysicianForm(physician)}
              >
                <Pencil className="icon" /> Edit
              </button>
              <button type="button" className="btn secondary small" onClick={() => openRoles(physician)}>
                Roles
              </button>
              <button type="button" className="btn secondary small" onClick={() => openSchedule(physician)}>
                Schedule
              </button>
            </div>
          </div>
        )) : (
          <div className="empty">
            <h3>No physicians found</h3>
            <p>Try a different name or add a physician.</p>
          </div>
        )}
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="physician-dialog-title"
        onClose={() => setDialogType(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog()
        }}
      >
        {dialogType && (
          <form onSubmit={savePhysician}>
            <div className="modal-heading">
              <div className="card-head-title">
                <span className="card-icon"><UserPlus className="icon" /></span>
                <h2 id="physician-dialog-title">
                  {`${physicianDraft.id ? 'Edit' : 'Add'} physician`}
                </h2>
              </div>
              <button type="button" className="icon-button" aria-label="Close" onClick={closeDialog}>
                <X className="icon" />
              </button>
            </div>

            <div className="modal-body">
              {dialogType === 'physician' && (
                <div className="form-grid">
                  <label className="field">
                    <span>Physician name *</span>
                    <input
                      required
                      value={physicianDraft.name}
                      onChange={(event) => {
                        setPhysicianDraft((current) => ({ ...current, name: event.target.value }))
                        setNameError('')
                      }}
                    />
                    {nameError && <small className="validation" role="alert">{nameError}</small>}
                  </label>
                  <label className="field">
                    <span>Phone</span>
                    <input
                      type="tel"
                      value={physicianDraft.phone}
                      onChange={(event) => setPhysicianDraft((current) => ({ ...current, phone: event.target.value }))}
                    />
                  </label>
                  <label className="field">
                    <span>Employment</span>
                    <select
                      value={physicianDraft.employment}
                      onChange={(event) => setPhysicianDraft((current) => ({ ...current, employment: event.target.value }))}
                    >
                      <option>Full time</option>
                      <option>Part time</option>
                    </select>
                  </label>
                  <label className="field checkbox">
                    <input
                      type="checkbox"
                      checked={physicianDraft.active}
                      onChange={(event) => setPhysicianDraft((current) => ({ ...current, active: event.target.checked }))}
                    />
                    <span>Active</span>
                  </label>
                </div>
              )}

            </div>

            <div className="modal-footer">
              <small>Changes stay in this open prototype</small>
              <div className="actions">
                <button type="button" className="btn secondary" onClick={closeDialog}>Cancel</button>
                <button type="submit" className="btn">
                  <Save className="icon" /> Save draft
                </button>
              </div>
            </div>
          </form>
        )}
      </dialog>
    </>
  )
}
