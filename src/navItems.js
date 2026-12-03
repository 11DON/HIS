import {
  House, Building2, Calendar, UserPlus, Info, Play,
  Mail, MessageCircle, Lock, Target, FileText, ChartColumn, DoorClosed,GraphHub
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