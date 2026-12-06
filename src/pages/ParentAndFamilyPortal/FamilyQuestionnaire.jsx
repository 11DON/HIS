import { useState } from 'react'
import { Check, FileText, Info, Save } from 'lucide-react'

const questionnaireSections = [
  {
    id: 'inattention-executive-functioning',
    title: 'A. Inattention & Executive Functioning',
    questions: [
      { id: 'sustaining-attention', number: 1, text: 'Difficulty sustaining attention during play or homework tasks.' },
      { id: 'easily-distracted', number: 2, text: 'Easily distracted by external noises or unrelated thoughts.' },
      { id: 'fails-to-finish', number: 3, text: 'Fails to finish tasks, chores, or schoolwork once started.' },
      { id: 'avoids-effort', number: 4, text: 'Avoids or dislikes activities that require sustained mental effort.' },
    ],
  },
  {
    id: 'hyperactivity-impulsivity',
    title: 'B. Hyperactivity & Impulsivity',
    questions: [
      { id: 'restless-fidgets', number: 7, text: 'Restless in the “squirmy” sense; fidgets with hands or feet.' },
      { id: 'leaves-seat', number: 8, text: 'Leaves seat in situations where remaining seated is expected.' },
      { id: 'runs-climbs', number: 9, text: 'Runs about or climbs excessively in inappropriate situations.' },
      { id: 'driven-by-motor', number: 10, text: 'Acts as if “driven by a motor” or is always “on the go.”' },
    ],
  },
  {
    id: 'defiance-aggression',
    title: 'C. Defiance & Aggression (Oppositional)',
    questions: [
      { id: 'actively-defies', number: 13, text: 'Actively defies or refuses to comply with adult requests or rules.' },
      { id: 'loses-temper', number: 14, text: 'Loses temper easily or experiences frequent emotional outbursts.' },
      { id: 'argues-authority', number: 15, text: 'Argues with adults or authority figures.' },
      { id: 'deliberately-annoys', number: 16, text: 'Deliberately annoys other people.' },
    ],
  },
]

const responseOptions = ['Not assessed', 'Never or rarely', 'Sometimes', 'Often', 'Very often']

export default function FamilyQuestionnaire() {
  const [responses, setResponses] = useState({})
  const [comment, setComment] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  function updateResponse(questionId, value) {
    setResponses((current) => ({ ...current, [questionId]: value }))
    setStatusMessage('')
  }

  function saveQuestionnaire(status) {
    setStatusMessage(status)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Family Companion</span>
          <h1>A questionnaire for your care team</h1>
          <p className="subheading">Complete the requested example items. You can leave an item unassessed.</p>
        </div>
      </div>

      <section className="patient-header" aria-label="Patient information">
        <div className="patient-avatar" aria-hidden="true">J</div>
        <div>
          <div className="patient-name">Jana Mohamed Ismail</div>
          <div className="patient-detail">
            <span>GKC-00428</span>
            <span>12/05/2023 · 3y 6m</span>
            <span>Female</span>
            <span className="badge">Active</span>
          </div>
        </div>
        <div className="patient-ar" lang="ar">جنى محمد إسماعيل</div>
      </section>

      <section className="card" aria-labelledby="requested-questionnaire-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><FileText className="icon" /></span>
            <h2 id="requested-questionnaire-heading">Requested questionnaire</h2>
          </div>
        </div>

        <div className="info-note">
          <Info className="icon" />
          <span>Only the 12 example questions printed in the source are included. This is not a complete or scored instrument.</span>
        </div>

        {questionnaireSections.map((section) => (
          <div className="rating-group" key={section.id}>
            <h3>{section.title}</h3>
              {section.questions.map((question) => {
                const questionNumber = question.number
              return (
                <div className="rating-row" key={question.id}>
                  <div>{questionNumber}. {question.text}</div>
                  <label className="field">
                    <span>Response · {questionNumber}. {question.text}</span>
                    <select
                      value={responses[question.id] || 'Not assessed'}
                      onChange={(event) => updateResponse(question.id, event.target.value)}
                    >
                      {responseOptions.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                </div>
              )
            })}
          </div>
        ))}

        <div className="divider" />
        <label className="field wide">
          <span>Comment</span>
          <textarea
            rows={4}
            value={comment}
            onChange={(event) => {
              setComment(event.target.value)
              setStatusMessage('')
            }}
          />
        </label>
      </section>

      <div className="video-info">
        <small>{statusMessage || 'Changes stay in this open prototype'}</small>
        <div className="heading-actions">
          <button
            type="button"
            className="btn"
            onClick={() => saveQuestionnaire('Marked ready for review locally.')}
          >
            <Check className="icon" /> Mark ready for review
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => saveQuestionnaire('Draft saved locally.')}
          >
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>
    </>
  )
}
