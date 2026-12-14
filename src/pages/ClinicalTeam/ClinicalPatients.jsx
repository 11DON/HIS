import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronRight, Plus, Search } from 'lucide-react'
import AddPatientWizard from './AddPatients/AddPatientWizard'


export default function ClinicalPatients() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isTherapistPortal = pathname.startsWith('/therapist-patients')
  const patientBasePath = isTherapistPortal ? '/therapist-patients' : '/clinical-patients'
  const [searchValue, setSearchValue] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [wizardOpen, setWizardOpen] = useState(false)

  const [patients, setPatients] = useState([])
  const [patientsLoading, setPatientsLoading] = useState(true)
  const [patientsError, setPatientsError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)


  useEffect(() => {
    if (wizardOpen) return

    let ignore = false

    async function loadPatients() {
      try {
        const response = await fetch('http://localhost:8080/patients')
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        const mappedPatients = data.map((patient) => ({
          id: patient.id,
          displayId: `GKC-${String(patient.id).padStart(5, '0')}`,
          name: patient.englishName,
          arabicName: patient.arabicName,
          city: patient.city,
          birthDate: patient.birthDate,
          initials: patient.englishName
            ? patient.englishName.trim().charAt(0).toUpperCase()
            : '',
          status: patient.status,
        }))
        if (!ignore) {
          setPatients(mappedPatients)
        }

      } catch (error) {
        console.error('Could not load patients:', error)
        if (!ignore) {
          setPatientsError('Could not load patients. Please try again.')
        }

      } finally {
        if (!ignore) {
          setPatientsLoading(false)
        }
      }
    }
    loadPatients()

    return () => {
      ignore = true
    }
  }, [wizardOpen, refreshKey])
  const filteredPatients = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return patients
    return patients.filter((patient) =>
      `${patient.name} ${patient.displayId} ${patient.birthDate}`
        .toLowerCase()
        .includes(term)
    )
  }, [searchTerm,patients])

  if (wizardOpen) {
    return <AddPatientWizard onCancel={() => setWizardOpen(false)} />
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">{isTherapistPortal ? 'Therapist workspace' : 'Clinical workspace'}</span>
          <h1>Patients</h1>
          <p className="subheading">Find the right record before you begin.</p>
        </div>
        <div className="heading-actions">
          <button type="button" className="btn" onClick={() => setWizardOpen(true)}>
            <Plus className="icon" />
            Add new patient
          </button>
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
            aria-label="Search patients"
            placeholder="Search name, patient ID, or date of birth"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
          />
        </div>
        <button type="submit" className="btn">Search</button>
        <button
          type="button"
          className="btn secondary"
          onClick={() => {
            setSearchValue('')
            setSearchTerm('')
          }}
        >
          Reset
        </button>
      </form>

      <button
        type="button"
        className="btn secondary"
        onClick={() => {
          setPatientsError('')
          setPatientsLoading(true)
          setRefreshKey((current) => current + 1)
        }}
        disabled={patientsLoading}
      >
        {patientsLoading ? 'Loading patients...' : 'Get patients'}
      </button>

      <div className="card-head">
        <h3>{filteredPatients.length} patient{filteredPatients.length === 1 ? '' : 's'}</h3>
        <small>Patient directory</small>
      </div>
      {patientsLoading && <p>Loading patients...</p>}
      {patientsError && <p role="alert">{patientsError}</p>}
      {filteredPatients.map((patient) => (
        <article className="patient-result" key={patient.id}>
          <span className="patient-avatar" aria-hidden="true">{patient.initials}</span>
          <div className="row-content">
            <h3>{patient.name}</h3>
            <p>{patient.displayId} · {patient.city}</p>
          </div>
          <span className="arabic-name">{patient.arabicName}</span>
          <small>{patient.birthDate}</small>
          <span className={`badge${patient.status === 'On hold' ? ' amber' : ''}`}>
            {patient.status}
          </span>
          <button type="button" className="icon-button" aria-label={`Open ${patient.name}`} onClick={() => navigate(`${patientBasePath}/${patient.id}`)}>
            <ChevronRight className="icon" />
          </button>
        </article>
      ))}
    </>
  )
}
