import { useState } from 'react'
import { ChartColumn, FileText, Save, Target } from 'lucide-react'

export default function RecordMeasures() {
  const [sessionDuration, setSessionDuration] = useState('30')
  const [previousDuration, setPreviousDuration] = useState('2')
  const [currentDuration, setCurrentDuration] = useState('4')
  const [successTrials, setSuccessTrials] = useState('2')
  const [totalTrials, setTotalTrials] = useState('3')
  const [supportContext, setSupportContext] = useState('')
  const [sessionNotes, setSessionNotes] = useState('')
  const [statusMessage, setStatusMessage] = useState('Changes stay in this open prototype')

  const durationChange = Number(currentDuration) - Number(previousDuration)
  const durationChangeLabel = previousDuration !== '' && currentDuration !== '' && Number.isFinite(durationChange)
    ? `${durationChange > 0 ? '+' : ''}${durationChange} seconds (example)`
    : 'Enter both durations to compare.'

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Therapist workspace</span>
          <h1>Record session measures</h1>
          <p className="subheading">Capture what was observed, with the same conditions and units.</p>
        </div>
      </div>

      <section className="patient-header" aria-label="Patient information">
        <span className="patient-avatar" aria-hidden="true">J</span>
        <div>
          <h2 className="patient-name">Jana Mohamed Ismail</h2>
          <div className="patient-detail">
            <span>GKC-00428</span>
            <span>12/05/2023 · 3y 6m</span>
            <span>Female</span>
            <span className="badge">Active</span>
          </div>
        </div>
        <span className="arabic-name" lang="ar">جنا محمد إسماعيل</span>
      </section>

      <section className="card" aria-labelledby="plan-session-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><Target className="icon" /></span>
            <h2 id="plan-session-heading">Plan &amp; session</h2>
          </div>
        </div>
        <div className="key-values">
          <div className="key-value">
            <small>Session</small>
            <b>09 · Week 2</b>
          </div>
          <div className="key-value">
            <small>Goal</small>
            <b>Static standing balance</b>
          </div>
          <div className="key-value">
            <small>Task</small>
            <b>Incline Board Play</b>
          </div>
          <div className="key-value">
            <small>Therapist</small>
            <b>Amro Mahmoud</b>
          </div>
        </div>
        <div className="divider" />
        <small>Source goal example: standing balance, with the clinician-defined assistance and success criteria.</small>
      </section>

      <section className="card" aria-labelledby="observed-measures-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><ChartColumn className="icon" /></span>
            <h2 id="observed-measures-heading">Observed measures</h2>
          </div>
        </div>
        <div className="form-grid">
          <label className="field">
            <span>Session duration (minutes)</span>
            <input
              type="number"
              min="0"
              value={sessionDuration}
              onChange={(event) => setSessionDuration(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Previous duration (seconds)</span>
            <input
              type="number"
              min="0"
              value={previousDuration}
              onChange={(event) => setPreviousDuration(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Current duration (seconds)</span>
            <input
              type="number"
              min="0"
              value={currentDuration}
              onChange={(event) => setCurrentDuration(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Success trials</span>
            <input
              type="number"
              min="0"
              value={successTrials}
              onChange={(event) => setSuccessTrials(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Total trials</span>
            <input
              type="number"
              min="0"
              value={totalTrials}
              onChange={(event) => setTotalTrials(event.target.value)}
            />
          </label>
          <label className="field wide">
            <span>Support level / observation context</span>
            <textarea rows={3} value={supportContext} onChange={(event) => setSupportContext(event.target.value)} />
          </label>
          <label className="field wide">
            <span>Session notes *</span>
            <textarea required rows={3} value={sessionNotes} onChange={(event) => setSessionNotes(event.target.value)} />
          </label>
        </div>
        <div className="info-note" style={{ marginTop: '14px' }}>
          <ChartColumn className="icon" />
          <span>Change in recorded duration: {durationChangeLabel}</span>
        </div>
      </section>

      <div className="video-info">
        <small role="status">{statusMessage}</small>
        <div className="actions">
          <button type="button" className="btn secondary" onClick={() => setStatusMessage('Note is ready for review.')}>
            <FileText className="icon" /> Review note
          </button>
          <button type="button" className="btn" onClick={() => setStatusMessage('Draft saved locally.')}>
            <Save className="icon" /> Save draft
          </button>
        </div>
      </div>
    </>
  )
}
