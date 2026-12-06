import { useState } from 'react'
import { DoorClosed, House, Pencil, Plus, Save } from 'lucide-react'
import { Link } from 'react-router-dom'

const clinics = ['6th October clinic', 'Heliopolis clinic']
const serviceDomains = [
  { value: 'Physiotherapy (PT)', label: 'Physiotherapy (PT)' },
  { value: 'Occupational therapy', label: 'Occupational therapy (OT)' },
  { value: 'Speech-language pathology', label: 'Speech-language pathology (SLP)' },
  { value: 'Special educational therapy', label: 'Special educational therapy' },
]

const initialRooms = [
  {
    id: 'room-1',
    name: 'Room No. 1',
    arabicName: '',
    clinic: '6th October clinic',
    serviceDomain: 'Physiotherapy (PT)',
    active: true,
    maintenanceStart: '',
    maintenanceEnd: '',
  },
  {
    id: 'room-2',
    name: 'Room No. 2',
    arabicName: '',
    clinic: '6th October clinic',
    serviceDomain: 'Physiotherapy (PT)',
    active: true,
    maintenanceStart: '',
    maintenanceEnd: '',
  },
  {
    id: 'room-3',
    name: 'Room 3',
    arabicName: 'غرفة ٣',
    clinic: '6th October clinic',
    serviceDomain: 'Occupational therapy',
    active: true,
    maintenanceStart: '2026-12-01',
    maintenanceEnd: '2027-01-31',
  },
]

const emptyRoom = {
  id: '',
  name: '',
  arabicName: '',
  clinic: '6th October clinic',
  serviceDomain: 'Physiotherapy (PT)',
  active: true,
  maintenanceStart: '',
  maintenanceEnd: '',
}

function formatMaintenanceDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' })
    .format(new Date(`${value}T00:00:00`))
}

export default function Rooms() {
  const [rooms, setRooms] = useState(initialRooms)
  const [selectedClinic, setSelectedClinic] = useState('6th October clinic')
  const [draft, setDraft] = useState(emptyRoom)
  const [formOpen, setFormOpen] = useState(false)
  const [formError, setFormError] = useState('')

  const visibleRooms = rooms.filter((room) => room.clinic === selectedClinic)

  function openAddRoom() {
    setDraft({ ...emptyRoom, clinic: selectedClinic })
    setFormError('')
    setFormOpen(true)
  }

  function openEditRoom(room) {
    setSelectedClinic(room.clinic)
    setDraft({ ...room })
    setFormError('')
    setFormOpen(true)
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function saveRoom(event) {
    event.preventDefault()
    if (!draft.name.trim()) {
      setFormError('Enter a room name.')
      return
    }

    if (Boolean(draft.maintenanceStart) !== Boolean(draft.maintenanceEnd)) {
      setFormError('Enter both maintenance dates.')
      return
    }
    if (draft.maintenanceStart && draft.maintenanceStart > draft.maintenanceEnd) {
      setFormError('The maintenance end date must be after the start date.')
      return
    }

    const savedRoom = { ...draft, name: draft.name.trim() }
    if (draft.id) {
      setRooms((current) => current.map((room) => room.id === draft.id ? savedRoom : room))
    } else {
      setRooms((current) => [...current, { ...savedRoom, id: `room-${Date.now()}` }])
    }
    setSelectedClinic(draft.clinic)
    setFormOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>{formOpen ? `${draft.id ? 'Edit' : 'Add'} room & maintenance` : 'Clinic rooms'}</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <section className="card" aria-labelledby="rooms-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><DoorClosed className="icon" /></span>
            <h2 id="rooms-heading">{formOpen ? 'Room details' : 'Rooms by clinic'}</h2>
          </div>
          {!formOpen && (
            <button type="button" className="link-button" onClick={openAddRoom}>
              <Plus className="icon" /> Add room
            </button>
          )}
        </div>

        {formOpen ? (
          <form onSubmit={saveRoom}>
            <div className="form-grid">
              <label className="field">
                <span>Room name *</span>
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
                <span dir="rtl">اسم الغرفة (العربي)</span>
                <input
                  dir="rtl"
                  value={draft.arabicName}
                  onChange={(event) => updateDraft('arabicName', event.target.value)}
                />
              </label>
              <label className="field">
                <span>Service domain</span>
                <select
                  value={draft.serviceDomain}
                  onChange={(event) => updateDraft('serviceDomain', event.target.value)}
                >
                  {serviceDomains.map((domain) => (
                    <option key={domain.value} value={domain.value}>{domain.label}</option>
                  ))}
                </select>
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
            <div className="divider" />
            <h3>Maintenance period</h3>
            <div className="form-grid">
              <label className="field">
                <span>From date</span>
                <input
                  type="date"
                  value={draft.maintenanceStart}
                  onChange={(event) => updateDraft('maintenanceStart', event.target.value)}
                />
              </label>
              <label className="field">
                <span>To date</span>
                <input
                  type="date"
                  value={draft.maintenanceEnd}
                  onChange={(event) => updateDraft('maintenanceEnd', event.target.value)}
                />
              </label>
            </div>
            {(draft.maintenanceStart || draft.maintenanceEnd) && (
              <div className="maintenance">Room unavailable for new bookings during this period.</div>
            )}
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
                <span>Clinic</span>
                <select value={selectedClinic} onChange={(event) => setSelectedClinic(event.target.value)}>
                  {clinics.map((clinic) => <option key={clinic}>{clinic}</option>)}
                </select>
              </label>
            </div>

            <div className="divider" />
            {visibleRooms.length ? visibleRooms.map((room) => (
              <div className="list-row" key={room.id}>
                <span className="card-icon" aria-hidden="true"><DoorClosed className="icon" /></span>
                <div className="row-content">
                  <h3>{room.name}</h3>
                  <p>
                    {room.serviceDomain} · {room.maintenanceStart && room.maintenanceEnd
                      ? `Maintenance ${formatMaintenanceDate(room.maintenanceStart)} – ${formatMaintenanceDate(room.maintenanceEnd)}`
                      : room.active ? 'Active' : 'Inactive'}
                  </p>
                </div>
                <span className={`badge${room.maintenanceStart && room.maintenanceEnd ? ' amber' : room.active ? '' : ' neutral'}`}>
                  {room.maintenanceStart && room.maintenanceEnd ? 'Maintenance' : room.active ? 'Available' : 'Unavailable'}
                </span>
                <button
                  type="button"
                  className="btn secondary small"
                  aria-label={`Edit ${room.name}`}
                  onClick={() => openEditRoom(room)}
                >
                  <Pencil className="icon" /> Edit
                </button>
              </div>
            )) : (
              <p className="subheading">No rooms are configured for this clinic yet.</p>
            )}
          </>
        )}
      </section>
    </>
  )
}
