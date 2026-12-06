import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { House, Save, Target } from 'lucide-react'

const availableParameters = [
  { token: '[STAIRS_NUMBER]', label: 'Stairs number', options: ['1', '2', '4', '6', '8', '10'] },
  { token: '[ASSISTANCE]', label: 'Assistance', options: ['no assistance', 'verbal cues', 'minimal assistance', 'moderate assistance', 'maximal assistance'] },
  { token: '[TIMEFRAME]', label: 'Timeframe', options: ['2', '4', '6', '8', '12'] },
  { token: '[SUCCESS_TRIALS]', label: 'Success trials', options: ['1', '2', '3', '4', '5'] },
  { token: '[TOTAL_TRIALS]', label: 'Total trials', options: ['5', '6', '8', '10'] },
  { token: '[SURFACE_TYPE]', label: 'Surface type', options: ['level surface', 'uneven surface', 'carpeted surface', 'grass'] },
  { token: '[DISTANCE_VALUE]', label: 'Distance', options: ['10', '25', '50', '100'] },
  { token: '[DISTANCE_UNIT]', label: 'Distance unit', options: ['feet', 'meters'] },
  { token: '[POSTURE]', label: 'Posture', options: ['standing', 'sitting', 'kneeling', 'half-kneeling'] },
  { token: '[CONDITION]', label: 'Condition', options: ['stable surface', 'level surface', 'compliant surface'] },
  { token: '[DURATION]', label: 'Duration', options: ['5', '10', '15', '30', '60'] },
]

export default function GoalTemplateBuilder() {
  const { state } = useLocation()
  const goal = state?.goal
  const parent = state?.parent || 'Stair navigation · Skill'
  const [itemName, setItemName] = useState(goal?.name || 'Ascending')
  const [arabicName, setArabicName] = useState(goal?.arabicName || 'صعود الدرج')
  const [itemType, setItemType] = useState(goal?.type || 'Goal')
  const [active, setActive] = useState(true)
  const [template, setTemplate] = useState(
    'Child will ascend [STAIRS_NUMBER] stairs using [ASSISTANCE] with alternating feet in [SUCCESS_TRIALS]/[TOTAL_TRIALS] trials within [TIMEFRAME] weeks.'
  )
  const [parameterValues, setParameterValues] = useState(() =>
    Object.fromEntries(availableParameters.map(({ token }) => [token, token]))
  )
  const preview = availableParameters.reduce(
    (currentTemplate, { token }) => currentTemplate.split(token).join(parameterValues[token]),
    template
  )

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>Goal template builder</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><Target className="icon" /></span>
            <h2>Goal template builder</h2>
          </div>
        </div>

        <p style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 22 }}>
          Parent: {parent}
        </p>

        <div className="form-grid">
          <label className="field">
            <span>Item name *</span>
            <input value={itemName} onChange={(event) => setItemName(event.target.value)} />
          </label>

          <label className="field" dir="rtl">
            <span>إسم البند (العربي)</span>
            <input value={arabicName} dir="rtl" onChange={(event) => setArabicName(event.target.value)} />
          </label>

          <label className="field">
            <span>Item type</span>
            <select value={itemType} onChange={(event) => setItemType(event.target.value)}>
              <option>Service domain</option>
              <option>Subdomain</option>
              <option>Skill</option>
              <option>Goal</option>
            </select>
          </label>

          <label className="field checkbox">
            <input
              type="checkbox"
              checked={active}
              onChange={(event) => setActive(event.target.checked)}
            />
            <span>Active</span>
          </label>

          <label className="field wide">
            <span>Template</span>
            <textarea
              value={template}
              onChange={(event) => setTemplate(event.target.value)}
              rows={4}
            />
          </label>
        </div>

        <section aria-labelledby="template-preview-heading">
          <h3 id="template-preview-heading">Live preview</h3>
          <div className="template-preview" aria-live="polite">
            {preview || 'Your template preview will appear here.'}
          </div>
        </section>

        <div style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 14 }}>Parameters</h3>

          <div className="form-grid">
            {availableParameters
              .filter(({ token }) => template.includes(token))
              .map(({ token, label, options }) => (
                <label className="field" key={token}>
                  <span>{label}</span>
                  <select
                    value={parameterValues[token]}
                    onChange={(event) =>
                      setParameterValues((current) => ({ ...current, [token]: event.target.value }))
                    }
                  >
                    <option value={token}>{token.slice(1, -1)}</option>
                    {options.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </label>
              ))}
          </div>
        </div>

        <div className="card-head">
          <small>Changes stay in this open prototype</small>
          <button type="button" className="btn">
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>
    </>
  )
}
