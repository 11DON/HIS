export default function WizardStepper({ step, onStepChange }) {
  const labels = ['Main data', 'Guardians', 'Patient history', 'Medical history', 'IEP availability']

  return (
    <nav className="stepper" aria-label="Patient intake steps">
      {labels.map((label, index) => (
        <a
          href="#patient-intake"
          className={index === step ? 'active' : index < step ? 'done' : ''}
          onClick={(event) => {
            event.preventDefault()
            if (index <= step) onStepChange(index)
          }}
          key={label}
        >
          <span className="step-num">{index < step ? '✓' : index + 1}</span>
          {label}
        </a>
      ))}
    </nav>
  )
}
