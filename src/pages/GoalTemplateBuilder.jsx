import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { House, Save, Target } from 'lucide-react'

const availableParameters = [
  '[STAIRS_NUMBER]',
  '[ASSISTANCE]',
  '[TIMEFRAME]',
  '[SUCCESS_TRIALS]',
  '[TOTAL_TRIALS]',
  '[SURFACE_TYPE]',
  '[DISTANCE_VALUE]',
  '[DISTANCE_UNIT]',
  '[POSTURE]',
  '[CONDITION]',
  '[DURATION]',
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

        <div style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 14 }}>Available parameters</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {availableParameters.map((parameter) => (
              <button
                type="button"
                className="badge"
                key={parameter}
                onClick={() => setTemplate((current) => `${current} ${parameter}`)}
              >
                {parameter}
              </button>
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
