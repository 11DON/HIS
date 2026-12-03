import MessageTemplateLibrary from './MessageTemplateLibrary'

const initialTemplates = [
  {
    id: 'email-verification',
    name: 'Email Verification',
    description: 'Guardian verification notification',
    type: 'Verification',
    body: 'Hi [GUARDIAN_NAME],\n\nPlease verify your email address.\n\nThanks,\nGKC Administrator',
    enabled: true,
  },
  {
    id: 'schedule-email',
    name: 'Schedule Email Template',
    summary: 'Proposed schedule notification',
    description: 'Notify the guardian about a proposed schedule.',
    type: 'Schedule',
    body: 'Hi [GUARDIAN_NAME],\nPlease review the current schedule for [PATIENT_NAME] on [DATE].\n\nThanks,\nGKC Administrator',
    enabled: true,
  },
]

const placeholders = ['GUARDIAN_NAME', 'PATIENT_NAME', 'DATE', 'EMAIL', 'USERNAME']

export default function EmailTemplates() {
  return (
    <MessageTemplateLibrary
      channel="Email"
      initialTemplates={initialTemplates}
      placeholders={placeholders}
    />
  )
}
