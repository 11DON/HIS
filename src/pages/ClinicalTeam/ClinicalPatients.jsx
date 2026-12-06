import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronRight, Plus, Search } from 'lucide-react'
import AddPatientWizard from './AddPatients/AddPatientWizard'

const patients = [
  {
    id: 'GKC-00428',
    name: 'Jana Mohamed Ismail',
    arabicName: 'جنا محمد إسماعيل',
    city: 'Alexandria',
    birthDate: '2023-05-12',
    initials: 'J',
    status: 'Active',
  },
  {
    id: 'GKC-00429',
    name: 'Ahmed Mostafa Nagy',
    arabicName: 'أحمد مصطفى ناجي',
    city: 'Cairo',
    birthDate: '2020-08-15',
    initials: 'A',
    status: 'Active',
  },
  {
    id: 'GKC-00430',
    name: 'Omar Ali Abo Elkheir',
    arabicName: 'عمر علي أبو الخير',
    city: 'Giza',
    birthDate: '2022-09-28',
    initials: 'O',
    status: 'On hold',
  },
]

export default function ClinicalPatients() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isTherapistPortal = pathname.startsWith('/therapist-patients')
  const patientBasePath = isTherapistPortal ? '/therapist-patients' : '/clinical-patients'
  const [searchValue, setSearchValue] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [wizardOpen, setWizardOpen] = useState(false)

  const filteredPatients = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return patients
    return patients.filter((patient) =>
      `${patient.name} ${patient.id} ${patient.birthDate}`
        .toLowerCase()
        .includes(term)
    )
  }, [searchTerm])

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

      <div className="card-head">
        <h3>{filteredPatients.length} patient{filteredPatients.length === 1 ? '' : 's'}</h3>
        <small>Sample directory</small>
      </div>

      {filteredPatients.map((patient) => (
        <article className="patient-result" key={patient.id}>
          <span className="patient-avatar" aria-hidden="true">{patient.initials}</span>
          <div className="row-content">
            <h3>{patient.name}</h3>
            <p>{patient.id} · {patient.city}</p>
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
