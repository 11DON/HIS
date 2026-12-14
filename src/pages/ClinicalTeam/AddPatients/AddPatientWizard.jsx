import { useState } from 'react'
import WizardStepper from './WizardStepper'
import WizardFooter from './WizardFooter'
import MainData from './MainData'
import Guardians from './Guardians'
import PatientHistory from './PatientHistory'
import MedicalHistory from './MedicalHistory'
import IepAvailability from './IepAvailability'

const API_BASE_URL = 'http://localhost:8080'

export const initialMainData = {
  patientName: 'Jana Mohamed Ismail',
  arabicName: 'جنا محمد إسماعيل',
  nationality: 'Egypt',
  nationalId: '1234567890123',
  birthDate: '2023-05-12',
  gender: 'Female',
  country: 'Egypt',
  governorate: 'Alexandria',
  area: 'Elmontazah',
  address: '',
  onboardingDate: '2026-12-01',
  schoolName: 'My School',
  grade: 'Year 7',
}

export const initialGuardians = [{
  englishName: 'Mohamed Ismail Sayed',
  arabicName: 'محمد إسماعيل سيد',
  nationality: 'Egypt',
  nationalId: '318241024010514',
  birthDate: '1995-12-15',
  relationship: 'Father',
  phone: '+201211223344',
  email: 'guardian@example.test',
  canAccess: true,
}]

export const initialPatientHistory = {
  reasonForReferral: '', chiefComplaint: '', history: '', consanguinity: true,
  similarConditions: false, hereditaryDisease: '', numberOfSiblings: '2',
  orderOfPatient: '2', prenatal: '', perinatal: '', cesarean: false,
  assistance: 'None', presentation: 'Head', cesareanReason: '',
  laborDuration: '8', deliveryTerm: 'Full term', weekOfDelivery: '32',
  birthWeight: '2', hospitalization: false, convulsions: false,
  convulsionControlled: false, hospitalizationDuration: '0', hospitalizationReason: '',
}

export const initialMedicalConditions = {
  frequentColds: false, frequentStrep: false, hormonalProblem: false,
  frequentEarInfections: false, allergiesAsthma: false, heartCondition: false,
  anemia: false, musculoskeletal: false, skinDisorder: false, stomachPain: false,
  communicableDiseases: false, headInjuries: false, kidneyProblems: false,
  childhoodIllness: false,
}

export const initialSurgeries = [{ name: '', reason: '' }]

export const initialAssociatedDisorders = {
  intellectualDisability: false,
  otherDisorders: ['Vision', 'Hearing', 'Speech', 'Cerebral palsy'],
}

export const initialLabs = {
  xRay: false, ctScan: false, eeg: false, vep: false, cbc: false,
  fecalAnalysis: false, mri: false, emgNcv: false, ctScaneogram: false,
  abr: false, erg: false, geneticInvestigations: false, urineAnalysis: false,
}

export const initialIepAvailability = {
  Sunday: { enabled: true, from: '08:30', to: '14:00' },
  Monday: { enabled: true, from: '09:00', to: '13:30' },
  Tuesday: { enabled: false, from: '10:00', to: '15:00' },
  Wednesday: { enabled: true, from: '10:00', to: '15:00' },
  Thursday: { enabled: false, from: '10:00', to: '15:00' },
  Friday: { enabled: false, from: '10:00', to: '15:00' },
  Saturday: { enabled: false, from: '10:00', to: '15:00' },
}

export default function AddPatientWizard({ onCancel, familyPortal = false }) {
  const [step, setStep] = useState(0)
  const [mainData, setMainData] = useState(initialMainData)
  const [backendTestLoading, setBackendTestLoading] = useState(false)
  const [backendTestSucceeded, setBackendTestSucceeded] = useState(false)
  const [backendTestMessage, setBackendTestMessage] = useState('')
  const [backendTestError, setBackendTestError] = useState(false)
  const [guardians, setGuardians] = useState([{
    englishName: 'Mohamed Ismail Sayed',
    arabicName: 'محمد إسماعيل سيد',
    nationality: 'Egypt',
    nationalId: '318241024010514',
    birthDate: '1995-12-15',
    relationship: 'Father',
    phone: '+201211223344',
    email: 'guardian@example.test',
    canAccess: true,
  }])
  const [patientHistory, setPatientHistory] = useState({
    reasonForReferral: '',
    chiefComplaint: '',
    history: '',
    consanguinity: true,
    similarConditions: false,
    hereditaryDisease: '',
    numberOfSiblings: '2',
    orderOfPatient: '2',
    prenatal: '',
    perinatal: '',
    cesarean: false,
    assistance: 'None',
    presentation: 'Head',
    cesareanReason: '',
    laborDuration: '8',
    deliveryTerm: 'Full term',
    weekOfDelivery: '32',
    birthWeight: '2',
    hospitalization: false,
    convulsions: false,
    convulsionControlled: false,
    hospitalizationDuration: '0',
    hospitalizationReason: '',
  })
  const [medicalConditions, setMedicalConditions] = useState({
    frequentColds: false,
    frequentStrep: false,
    hormonalProblem: false,
    frequentEarInfections: false,
    allergiesAsthma: false,
    heartCondition: false,
    anemia: false,
    musculoskeletal: false,
    skinDisorder: false,
    stomachPain: false,
    communicableDiseases: false,
    headInjuries: false,
    kidneyProblems: false,
    childhoodIllness: false,
  })
  const [surgeries, setSurgeries] = useState([{ name: '', reason: '' }])
  const [associatedDisorders, setAssociatedDisorders] = useState({
    intellectualDisability: false,
    otherDisorders: ['Vision', 'Hearing', 'Speech', 'Cerebral palsy'],
  })
  const [labs, setLabs] = useState({
    xRay: true,
    ctScan: false,
    eeg: true,
    vep: true,
    cbc: true,
    fecalAnalysis: false,
    mri: false,
    emgNcv: false,
    ctScaneogram: false,
    abr: true,
    erg: false,
    geneticInvestigations: false,
    urineAnalysis: false,
  })
  const [iepAvailability, setIepAvailability] = useState({
    Sunday: { enabled: true, from: '08:30', to: '14:00' },
    Monday: { enabled: true, from: '09:00', to: '13:30' },
    Tuesday: { enabled: false, from: '10:00', to: '15:00' },
    Wednesday: { enabled: true, from: '10:00', to: '15:00' },
    Thursday: { enabled: false, from: '10:00', to: '15:00' },
    Friday: { enabled: false, from: '10:00', to: '15:00' },
    Saturday: { enabled: false, from: '10:00', to: '15:00' },
  })

  function goToStep(nextStep) {
    setStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function updateMainData(field, value) {
    setMainData((current) => ({ ...current, [field]: value }))
  }

  function updateGuardian(index, field, value) {
    setGuardians((current) => current.map((guardian, guardianIndex) =>
      guardianIndex === index ? { ...guardian, [field]: value } : guardian
    ))
  }

  function addGuardian() {
    setGuardians((current) => [
      ...current,
      {
        englishName: '',
        arabicName: '',
        nationality: 'Egypt',
        nationalId: '',
        birthDate: '',
        relationship: 'Mother',
        phone: '',
        email: '',
        canAccess: false,
      },
    ])
  }

  function updatePatientHistory(field, value) {
    setPatientHistory((current) => ({ ...current, [field]: value }))
  }

  function updateMedicalCondition(field, value) {
    setMedicalConditions((current) => ({ ...current, [field]: value }))
  }

  function updateSurgery(index, field, value) {
    setSurgeries((current) => current.map((surgery, surgeryIndex) =>
      surgeryIndex === index ? { ...surgery, [field]: value } : surgery
    ))
  }

  function updateDisorder(field, value) {
    setAssociatedDisorders((current) => ({ ...current, [field]: value }))
  }

  function updateLab(field, value) {
    setLabs((current) => ({ ...current, [field]: value }))
  }

  function updateIepDay(day, field, value) {
    setIepAvailability((current) => ({
      ...current,
      [day]: { ...current[day], [field]: value },
    }))
  }

  async function testBackend() {
    setBackendTestLoading(true)
    setBackendTestMessage('')
    setBackendTestError(false)

    try {
      const response = await fetch(`${API_BASE_URL}/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nationalId: mainData.nationalId,
          arabicName: mainData.arabicName,
          englishName: mainData.patientName,
          phone: guardians[0]?.phone || '',
          city: mainData.governorate,
          birthDate: mainData.birthDate,
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const patient = await response.json()
      setBackendTestSucceeded(true)
      setBackendTestMessage(
        `Patient created successfully${patient.id ? ` (ID: ${patient.id})` : ''}. Close the wizard to see it in the patients list.`
      )
    } catch (error) {
      console.error('Could not create patient through the backend:', error)
      setBackendTestError(true)
      setBackendTestMessage('Could not create the patient. Check the backend connection and try again.')
    } finally {
      setBackendTestLoading(false)
    }
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">{familyPortal ? 'Family companion' : 'Clinical workspace'}</span>
          <h1>{familyPortal ? 'Add a child' : 'Add a new patient'}</h1>
          <p className="subheading">
            {familyPortal
              ? 'Add a child to your family profile using the guided intake.'
              : 'A guided intake that keeps your progress as you move between steps.'}
          </p>
        </div>
      </div>

      <WizardStepper step={step} onStepChange={goToStep} />

      {step === 0 && <MainData data={mainData} onChange={updateMainData} />}
      {step === 1 && (
        <Guardians guardians={guardians} onChange={updateGuardian} onAdd={addGuardian} />
      )}
      {step === 2 && (
        <PatientHistory data={patientHistory} onChange={updatePatientHistory} />
      )}
      {step === 3 && (
        <MedicalHistory
          conditions={medicalConditions}
          onConditionChange={updateMedicalCondition}
          surgeries={surgeries}
          onSurgeryChange={updateSurgery}
          onAddSurgery={() => setSurgeries((current) => [...current, { name: '', reason: '' }])}
          disorders={associatedDisorders}
          onDisorderChange={updateDisorder}
          labs={labs}
          onLabChange={updateLab}
        />
      )}
      {step === 4 && (
        <IepAvailability availability={iepAvailability} onChange={updateIepDay} />
      )}

      {backendTestMessage && (
        <p
          role={backendTestError ? 'alert' : 'status'}
          style={{ color: backendTestError ? 'var(--danger)' : 'var(--primary)', marginTop: '12px' }}
        >
          {backendTestMessage}
        </p>
      )}

      <WizardFooter
        step={step}
        onCancel={onCancel}
        onPrevious={() => goToStep(step - 1)}
        onNext={() => goToStep(Math.min(step + 1, 4))}
        onTestBackend={!familyPortal ? testBackend : undefined}
        backendTestLoading={backendTestLoading}
        backendTestSucceeded={backendTestSucceeded}
      />
    </>
  )
}
