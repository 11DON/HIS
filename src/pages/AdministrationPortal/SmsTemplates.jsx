import MessageTemplateLibrary from './MessageTemplateLibrary'

const initialTemplates = [
  {
    id: 'sms-verification',
    name: 'SMS Verification',
    description: 'Guardian verification notification',
    type: 'Verification',
    body: 'Hi [GUARDIAN_NAME], please verify your phone number: [PHONE]',
    enabled: true,
  },
  {
    id: 'schedule-sms',
    name: 'Schedule SMS Template',
    summary: 'Proposed schedule notification',
    description: 'Notify the guardian about a proposed schedule.',
    type: 'Schedule',
    body: 'Please review the current schedule for [PATIENT_NAME] on [DATE].',
    enabled: true,
  },
]

const placeholders = ['GUARDIAN_NAME', 'PATIENT_NAME', 'DATE', 'PHONE', 'USERNAME']

export default function SmsTemplates() {
  return (
    <MessageTemplateLibrary
      channel="SMS"
      initialTemplates={initialTemplates}
      placeholders={placeholders}
    />
  )
}
