import { useState } from 'react'
import { Check, Frown, Home, Meh, Play, Plus, Save, Smile } from 'lucide-react'
import HomeActivityDialog from '../../components/HomeActivityDialog'

const activities = [
  { title: 'Frog Jumps & Duck Walks', goal: 'STG 1.1 · Ankle flexibility', goalPath: 'Independent mobility → Ankle flexibility' },
  { title: 'Incline Marble Run', goal: 'STG 1.1 · Ankle flexibility', goalPath: 'Independent mobility → Ankle flexibility' },
  { title: 'Balloon Tap Play', goal: 'STG 1.2 · Static standing balance', goalPath: 'Independent mobility → Static standing balance' },
  { title: 'High-Low Puzzle Sort', goal: 'STG 1.2 · Static standing balance', goalPath: 'Independent mobility → Static standing balance' },
  { title: 'The Knight’s Treasure Hunt', goal: 'STG 2.1 · Transitional strength', goalPath: 'Floor-to-stand transitions → Transitional strength' },
]

export default function FamilyHomeActivities() {
  const [selectedActivity, setSelectedActivity] = useState(activities[0])
  const [viewingActivity, setViewingActivity] = useState(false)
  const [activityDate, setActivityDate] = useState('2026-12-01')
  const [feeling, setFeeling] = useState('manageable')
  const [notes, setNotes] = useState('')
  const [completed, setCompleted] = useState(false)
  const [statusMessage, setStatusMessage] = useState('Changes stay in this open prototype')
  const [addActivityOpen, setAddActivityOpen] = useState(false)

  function openActivity(activity) {
    setSelectedActivity(activity)
    setViewingActivity(true)
    setActivityDate('2026-12-01')
    setFeeling('manageable')
    setNotes('')
    setCompleted(false)
    setStatusMessage('Changes stay in this open prototype')
  }

  function saveObservation(message) {
    setStatusMessage(message)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Family companion</span>
          <h1>{viewingActivity ? 'A little feedback goes a long way.' : 'Your home activity plan'}</h1>
          <p className="subheading">
            {viewingActivity
              ? 'Tell the care team how today’s assigned activity went.'
              : 'Activities assigned by your care team.'}
          </p>
        </div>
      </div>

      <section className="patient-header" aria-label="Active child">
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

      {viewingActivity ? (
        <section className="card" aria-labelledby="assigned-activity-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Home className="icon" /></span>
              <h2 id="assigned-activity-heading">Assigned activity</h2>
            </div>
            <button type="button" className="link-button" onClick={() => setViewingActivity(false)}>
              Back to activities
            </button>
          </div>
          <div className="video-placeholder">
            <button type="button" className="play" aria-label="Play activity video">
              <Play className="icon" />
            </button>
            <p>Approved activity video placeholder</p>
          </div>
          <div className="video-info">
            <div>
              <h3>{selectedActivity.title}</h3>
              <small>{selectedActivity.goalPath}</small>
            </div>
            <span className="badge neutral">Revision 02</span>
          </div>
          <div className="divider" />
          <label className="field">
            <span>Activity date</span>
            <input
              type="date"
              value={activityDate}
              onChange={(event) => setActivityDate(event.target.value)}
            />
          </label>

          <h3 style={{ marginTop: '22px' }}>How did the activity feel?</h3>
          <div className="feeling-group">
            {[
              { value: 'manageable', label: 'Manageable', Icon: Smile },
              { value: 'needed-support', label: 'Needed support', Icon: Meh },
              { value: 'difficult', label: 'Difficult', Icon: Frown },
            ].map(({ value, label, Icon }) => (
              <label key={value} style={{ display: 'grid', justifyItems: 'center', alignContent: 'center' }}>
                <input
                  type="radio"
                  name="activity-feeling"
                  value={value}
                  checked={feeling === value}
                  onChange={() => setFeeling(value)}
                />
                <Icon
                  className="face"
                  aria-hidden="true"
                  style={{
                    width: '30px',
                    height: '30px',
                    margin: '6px auto 8px',
                    strokeWidth: 2.2,
                    color: value === 'manageable' ? '#208c7b' : value === 'needed-support' ? '#a97925' : '#b04b3d',
                  }}
                />
                {label}
              </label>
            ))}
          </div>

          <label className="field">
            <span>Wins, concerns, or barriers</span>
            <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
          </label>

          <label className="field checkbox" style={{ marginTop: '14px' }}>
            <input
              type="checkbox"
              checked={completed}
              onChange={(event) => setCompleted(event.target.checked)}
            />
            <span>We completed the assigned activity</span>
          </label>
          <div className="video-info">
            <small role="status">{statusMessage}</small>
            <div className="actions">
              <button type="button" className="btn" onClick={() => saveObservation('Observation saved locally.')}>
                <Check className="icon" /> Save observation
              </button>
              <button type="button" className="btn secondary" onClick={() => saveObservation('Draft saved locally.')}>
                <Save className="icon" /> Save draft
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className="family-grid">
          <section className="card" aria-labelledby="assigned-activities-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><Home className="icon" /></span>
                <h2 id="assigned-activities-heading">Assigned activities</h2>
              </div>
              <button type="button" className="link-button" onClick={() => setAddActivityOpen(true)}>
                <Plus className="icon" /> Add activity
              </button>
            </div>
            <div className="tree" style={{ gap: '8px' }}>
              {activities.map((activity) => (
                <div
                  className="tree-leaf"
                  key={activity.title}
                  style={{ marginTop: 0, padding: '12px', borderRadius: '8px' }}
                >
                  <Play className="icon" />
                  <span>{activity.title}</span>
                  <button type="button" className="link-button" onClick={() => openActivity(activity)}>
                    View
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="card" aria-labelledby="selected-activity-heading">
            <div className="card-head">
              <div className="card-head-title">
                <span className="card-icon"><Play className="icon" /></span>
                <h2 id="selected-activity-heading">Selected activity</h2>
              </div>
            </div>
            <div className="video-placeholder">
              <button type="button" className="play" aria-label="Play activity video">
                <Play className="icon" />
              </button>
              <p>Therapist-approved video placeholder</p>
            </div>
            <div className="video-info">
              <div>
                <h3>{selectedActivity.title}</h3>
                <small>{selectedActivity.goal}</small>
              </div>
            </div>
            <div
              style={{
                marginTop: '14px',
                padding: '14px',
                background: '#f7faf5',
                borderInlineStart: '2px solid #b8d88a',
                fontSize: '12px',
              }}
            >
              Instructions, dosage, safety reminders, and caregiver tips are authored by the care team. This screen demonstrates the layout without prescribing activity.
            </div>
          </section>
        </div>
      )}
      <HomeActivityDialog
        open={addActivityOpen}
        activity={null}
        onClose={() => setAddActivityOpen(false)}
        onSave={() => setAddActivityOpen(false)}
      />
    </>
  )
}
