import { ChevronRight } from 'lucide-react'

export default function WizardFooter({ step, onCancel, onPrevious, onNext }) {
  return (
    <div className="modal-footer">
      <small>Step {step + 1} of 5 · Draft retained during this session</small>
      <div className="actions">
        <button type="button" className="btn secondary" onClick={onCancel}>
          Cancel
        </button>
        {step > 0 && (
          <button type="button" className="btn secondary" onClick={onPrevious}>
            Previous
          </button>
        )}
        <button type="button" className="btn" onClick={onNext}>
          <ChevronRight className="icon" />
          {step === 4 ? 'Create demo patient' : 'Next step'}
        </button>
      </div>
    </div>
  )
}
