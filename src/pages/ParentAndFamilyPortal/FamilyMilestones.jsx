import { useNavigate } from 'react-router-dom'
import { ChartColumn, Check, CircleDot, Info, Target } from 'lucide-react'

export default function FamilyMilestones() {
  const navigate = useNavigate()

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Family companion</span>
          <h1>A journey worth noticing</h1>
          <p className="subheading">Dated observations, with clear measures and context.</p>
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

      <nav className="tabs-small" aria-label="Family progress sections">
        <button type="button" onClick={() => navigate('/family-progress')}>Progress</button>
        <button type="button" className="active" aria-current="page">Milestones</button>
      </nav>

      <div className="family-grid">
        <section className="card" aria-labelledby="milestone-one-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><ChartColumn className="icon" /></span>
              <h2 id="milestone-one-heading">Milestone 1</h2>
            </div>
          </div>
          <label className="field">
            <span>Milestone</span>
            <select defaultValue="milestone-1">
              <option value="milestone-1">Milestone 1 · 15 Nov 2026 – 10 Feb 2027</option>
              <option value="milestone-2">Milestone 2 · 11 Feb 2027 – 10 May 2027</option>
            </select>
          </label>
          <div className="divider" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '13px' }}>Goals marked achieved</strong>
            <span style={{ color: 'var(--primary)', fontSize: '12px' }}>2 / 5</span>
          </div>
          <small style={{ display: 'block', marginTop: '7px', color: 'var(--muted)' }}>
            Clinician-reviewed goals · Example
          </small>
          <div
            role="progressbar"
            aria-label="Goals marked achieved"
            aria-valuenow="2"
            aria-valuemin="0"
            aria-valuemax="5"
            style={{ height: '5px', borderRadius: '4px', background: '#e5eee2', marginTop: '11px' }}
          >
            <div style={{ width: '40%', height: '100%', borderRadius: 'inherit', background: 'var(--primary)' }} />
          </div>
          <div className="info-note" style={{ marginTop: '17px' }}>
            <Info className="icon" />
            <span>This count describes goals, not an overall clinical recovery percentage.</span>
          </div>
        </section>

        <section className="card" aria-labelledby="milestone-plan-goals-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Target className="icon" /></span>
              <h2 id="milestone-plan-goals-heading">Plan goals</h2>
            </div>
          </div>
          <div className="tree">
            <details open>
              <summary>
                LTG 1 · Independent mobility <span className="badge neutral">12 weeks</span>
              </summary>
              <details open>
                <summary>STG 1.1 · Ankle flexibility · 4 weeks</summary>
                <div className="tree-leaf"><Check className="icon" /> Animal Walks</div>
                <div className="tree-leaf"><Check className="icon" /> Incline Board Play</div>
              </details>
              <details open>
                <summary>STG 1.2 · Static standing balance · 8 weeks</summary>
                <div className="tree-leaf"><CircleDot className="icon" /> Balloon Tap</div>
                <div className="tree-leaf"><CircleDot className="icon" /> High-Low Toy Sorting</div>
              </details>
            </details>
            <details>
              <summary>LTG 2 · Floor-to-stand transitions · 6 weeks</summary>
              <details open>
                <summary>STG 2.1 · Transitional strength</summary>
                <div className="tree-leaf"><CircleDot className="icon" /> Knight&apos;s Treasure Hunt</div>
                <div className="tree-leaf"><CircleDot className="icon" /> Bench Push-to-Stand</div>
              </details>
            </details>
          </div>
        </section>
      </div>
    </>
  )
}
