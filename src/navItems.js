import {
  House, Building2, Calendar, UserPlus, Info, Play,
  Mail, MessageCircle, Lock, Target, FileText, ChartColumn, DoorClosed, GraphHub,
  Users, ClipboardCheck, ListTodo
} from 'lucide-react'

export const navItems = [
  { path: '/',                label: 'Dashboard',           icon: House },
  { path: '/organization',    label: 'Organization',        icon: Building2 },
  { path: '/clinic-calendar', label: 'Clinic calendar',     icon: Calendar },
  { path: '/physicians',      label: 'Physicians',          icon: UserPlus },
  { path: '/faqs',            label: 'FAQs',                icon: Info },
  { path: '/video-library',   label: 'Video library',       icon: Play },
  { path: '/email-templates', label: 'Email templates',     icon: Mail },
  { path: '/sms-templates',   label: 'SMS templates',       icon: MessageCircle },
  { path: '/user-accounts',   label: 'User accounts',       icon: Lock },
  { path: '/service-hierarchy', label: 'Service hierarchy', icon: GraphHub },
  { path: '/assessment-sections', label: 'Assessment sections', icon: FileText },
  { path: '/scale-library',   label: 'Scale library',       icon: ChartColumn },
  { path: '/rooms',           label: 'Rooms',               icon: DoorClosed },
]

export const clinicalNavItems = [
  { path: '/clinical-team', label: 'Dashboard', icon: House },
  { path: '/clinical-patients', label: 'Patients', icon: Users },
  { path: '/clinical-task-inbox', label: 'Task inbox', icon: ListTodo },
  { path: '/clinical-assessments', label: 'Assessments', icon: ChartColumn },
  { path: '/clinical-plans-goals', label: 'Plans & goals', icon: Target },
  { path: '/clinical-scheduling', label: 'Scheduling', icon: Calendar },
  { path: '/family-portal', label: 'Family portal', icon: Building2 },
  { path: '/', label: 'Administration', icon: Lock },
]

export const familyNavItems = [
  { path: '/family-portal', label: 'Today', icon: House },
  { path: '/schedule-review', label: 'Appointments', icon: Calendar },
  { path: '/family-progress', label: 'Progress', icon: ChartColumn },
  { path: '/family-milestones', label: 'Milestones', icon: Target },
  { path: '/family-home-activities', label: 'Home activities', icon: Play },
  { path: '/family-messages', label: 'Messages', icon: MessageCircle },
  { path: '/family-questionnaire', label: 'Questionnaires', icon: FileText },
  { path: '/family-active-child', label: 'Active child', icon: Users },
  { path: '/family-add-child', label: 'Add child', icon: UserPlus },
  { path: '/family-faqs', label: 'FAQs', icon: Info },
]

export const therapistNavItems = [
  { path: '/therapist-portal', label: 'My day', icon: House },
  { path: '/therapist-patients', label: 'Patients', icon: Users },
  { path: '/therapist-session-calendar', label: 'Session calendar', icon: Calendar },
  { path: '/therapist-record-measures', label: 'Record measures', icon: ChartColumn },
  { path: '/therapist-care-plans', label: 'Care plans', icon: Target },
  { path: '/therapist-messages', label: 'Messages', icon: MessageCircle },
]

export const externalPhysicianNavItems = [
  { path: '/external-physician-referral', label: 'New referral', icon: UserPlus },
  { path: '/external-physician-medication-records', label: 'Medication records', icon: FileText },
]