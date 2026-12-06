import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/AdministrationPortal/Dashboard'
import Page from './pages/Page'
import ServiceHierarchy from './pages/AdministrationPortal/ServiceHierarchy'
import GoalTemplateBuilder from './pages/AdministrationPortal/GoalTemplateBuilder'
import Organization from './pages/AdministrationPortal/Organization'
import ClinicCalendar from './pages/AdministrationPortal/ClinicCalendar'
import Physicians from './pages/AdministrationPortal/Physicians'
import Faqs from './pages/AdministrationPortal/Faqs'
import VideoLibrary from './pages/AdministrationPortal/VideoLibrary'
import EmailTemplates from './pages/AdministrationPortal/EmailTemplates'
import SmsTemplates from './pages/AdministrationPortal/SmsTemplates'
import UserAccounts from './pages/AdministrationPortal/UserAccounts'
import AssessmentSections from './pages/AdministrationPortal/AssessmentSections'
import ScaleLibrary from './pages/AdministrationPortal/ScaleLibrary'
import Rooms from './pages/AdministrationPortal/Rooms'
import FamilyPortalHome from './pages/ParentAndFamilyPortal/FamilyPortalHome'
import FamilyHomeActivities from './pages/ParentAndFamilyPortal/FamilyHomeActivities'
import FamilyMessages from './pages/ParentAndFamilyPortal/FamilyMessages'
import FamilyMilestones from './pages/ParentAndFamilyPortal/FamilyMilestones'
import FamilyProgress from './pages/ParentAndFamilyPortal/FamilyProgress'
import FamilyQuestionnaire from './pages/ParentAndFamilyPortal/FamilyQuestionnaire'
import ScheduleReview from './pages/ParentAndFamilyPortal/ScheduleReview'
import PlanScheduling from './pages/ClinicalTeam/PlanScheduling'
import ClinicalTeamDashboard from './pages/ClinicalTeam/ClinicalTeamDashboard'
import ClinicalTaskInbox from './pages/ClinicalTeam/ClinicalTaskInbox'
import ClinicalPatients from './pages/ClinicalTeam/ClinicalPatients'
import PatientRecord from './pages/ClinicalTeam/AddPatients/PatientRecord'
import EvaluatePatient from './pages/ClinicalTeam/AddPatients/EvaluatePatient'
import AddPatientWizard from './pages/ClinicalTeam/AddPatients/AddPatientWizard'
import TherapistDashboard from './pages/TherapistPortal/TherapistDashboard'
import SessionCalendar from './pages/TherapistPortal/SessionCalendar'
import RecordMeasures from './pages/TherapistPortal/RecordMeasures'
import ExternalPhysicianPortal from './pages/ExternalPhysicianPortal/ExternalPhysicianPortal'
import { externalPhysicianNavItems, familyNavItems, navItems, therapistNavItems } from './navItems'

const pageComponents = {
  '/organization': Organization,
  '/clinic-calendar': ClinicCalendar,
  '/physicians': Physicians,
  '/faqs': Faqs,
  '/video-library': VideoLibrary,
  '/email-templates': EmailTemplates,
  '/sms-templates': SmsTemplates,
  '/user-accounts': UserAccounts,
  '/assessment-sections': AssessmentSections,
  '/scale-library': ScaleLibrary,
  '/rooms': Rooms,
  '/service-hierarchy': ServiceHierarchy,
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="/clinical-team" element={<ClinicalTeamDashboard />} />
        <Route path="/clinical-patients" element={<ClinicalPatients />} />
        <Route path="/clinical-patients/:patientId/evaluate" element={<EvaluatePatient />} />
        <Route path="/clinical-patients/:patientId" element={<PatientRecord />} />
        <Route path="/clinical-task-inbox" element={<ClinicalTaskInbox />} />
        <Route path="/clinical-assessments" element={<EvaluatePatient initialTab="Assessment" />} />
        <Route
          path="/clinical-plans-goals"
          element={<EvaluatePatient initialTab="Assessment" initialWorkspaceMode="Manage tasks" />}
        />
        <Route path="/clinical-scheduling" element={<PlanScheduling />} />
        <Route path="/therapist-portal" element={<TherapistDashboard />} />
        <Route path="/therapist-patients" element={<ClinicalPatients />} />
        <Route path="/therapist-patients/:patientId/evaluate" element={<EvaluatePatient />} />
        <Route path="/therapist-patients/:patientId" element={<PatientRecord />} />
        <Route path="/therapist-session-calendar" element={<SessionCalendar />} />
        <Route path="/therapist-record-measures" element={<RecordMeasures />} />
        <Route path="/therapist-care-plans" element={<EvaluatePatient initialTab="Assessment" />} />
        <Route path="/therapist-messages" element={<FamilyMessages />} />
        <Route path="/external-physician-referral" element={<ExternalPhysicianPortal />} />
        <Route path="/external-physician-medication-records" element={<ExternalPhysicianPortal />} />
        <Route path="/family-portal" element={<FamilyPortalHome />} />
        <Route path="/family-home-activities" element={<FamilyHomeActivities />} />
        <Route path="/family-messages" element={<FamilyMessages />} />
        <Route path="/family-progress" element={<FamilyProgress />} />
        <Route path="/family-milestones" element={<FamilyMilestones />} />
        <Route path="/family-add-child" element={<AddPatientWizard familyPortal />} />
        <Route path="/family-questionnaire" element={<FamilyQuestionnaire />} />
        <Route path="/schedule-review" element={<ScheduleReview />} />
        <Route path="/goal-template-builder" element={<GoalTemplateBuilder />} />
        {familyNavItems
          .filter(({ path }) => !['/family-portal', '/family-home-activities', '/family-messages', '/family-progress', '/family-milestones', '/family-add-child', '/schedule-review', '/family-questionnaire'].includes(path))
          .map(({ path, label }) => (
            <Route key={path} path={path} element={<Page title={label} />} />
          ))}
        {therapistNavItems
          .filter(({ path }) => path.startsWith('/therapist-') && !['/therapist-portal', '/therapist-patients', '/therapist-session-calendar', '/therapist-record-measures', '/therapist-care-plans', '/therapist-messages'].includes(path))
          .map(({ path, label }) => (
            <Route key={path} path={path} element={<Page title={label} />} />
          ))}
        {externalPhysicianNavItems
          .filter(({ path }) => !['/external-physician-referral', '/external-physician-medication-records'].includes(path))
          .map(({ path, label }) => (
            <Route key={path} path={path} element={<Page title={label} />} />
          ))}
        {navItems.slice(1).map(({ path, label }) => {
          const PageComponent = pageComponents[path]
          return (
            <Route
              key={path}
              path={path}
              element={PageComponent ? <PageComponent /> : <Page title={label} />}
            />
          )
        })}
      </Route>
    </Routes>
  )
}