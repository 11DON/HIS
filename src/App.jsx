import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Page from './pages/Page'
import ServiceHierarchy from './pages/ServiceHierarchy'
import GoalTemplateBuilder from './pages/GoalTemplateBuilder'
import Organization from './pages/Organization'
import ClinicCalendar from './pages/ClinicCalendar'
import Physicians from './pages/Physicians'
import Faqs from './pages/Faqs'
import VideoLibrary from './pages/VideoLibrary'
import EmailTemplates from './pages/EmailTemplates'
import SmsTemplates from './pages/SmsTemplates'
import UserAccounts from './pages/UserAccounts'
import AssessmentSections from './pages/AssessmentSections'
import ScaleLibrary from './pages/ScaleLibrary'
import Rooms from './pages/Rooms'
import FamilyQuestionnaire from './pages/FamilyQuestionnaire'
import ScheduleReview from './pages/ScheduleReview'
import { navItems } from './navItems'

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
        <Route path="/family-questionnaire" element={<FamilyQuestionnaire />} />
        <Route path="/schedule-review" element={<ScheduleReview />} />
        <Route path="/goal-template-builder" element={<GoalTemplateBuilder />} />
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