import { useNavigate } from 'react-router-dom'
import { ChartColumn, Check, CircleDot, Target } from 'lucide-react'

const observations = [
  { date: '16 Nov', duration: 2 },
  { date: '19 Nov', duration: 4 },
  { date: '23 Nov', duration: 5 },
  { date: '26 Nov', duration: 5 },
  { date: '30 Nov', duration: 6 },
]

const chartPoints = observations.map(({ duration }, index) => ({
  x: 70 + index * 110,
  y: 240 - duration * 20,
}))

export default function FamilyProgress() {
  const navigate = useNavigate()
  const linePoints = chartPoints.map(({ x, y }) => `${x},${y}`).join(' ')

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Family companion</span>
          <h1>Your child’s progress</h1>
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
        <button type="button" className="active" aria-current="page">Progress</button>
        <button type="button" onClick={() => navigate('/family-milestones')}>Milestones</button>
      </nav>

      <div className="family-grid">
        <section className="card" aria-labelledby="standing-duration-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><ChartColumn className="icon" /></span>
              <h2 id="standing-duration-heading">Standing duration</h2>
            </div>
          </div>
          <figure style={{ margin: 0 }}>
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <svg
                viewBox="0 0 590 285"
                role="img"
                aria-labelledby="standing-chart-title standing-chart-description"
                style={{ display: 'block', width: '100%', minWidth: '440px' }}
              >
                <title id="standing-chart-title">Standing duration over time</title>
                <desc id="standing-chart-description">
                  Illustrative observations increased from 2 seconds on November 16 to 6 seconds on November 30.
                </desc>
                {[10, 8, 6, 4, 2].map((value) => {
                  const y = 240 - value * 20
                  return (
                    <g key={value}>
                      <text x="18" y={y + 4} fill="#668074" fontSize="11">{value}</text>
                      <line x1="50" y1={y} x2="570" y2={y} stroke="#e3eee7" strokeWidth="1" />
                    </g>
                  )
                })}
                <polyline
                  points={linePoints}
                  fill="none"
                  stroke="#208c7b"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {chartPoints.map(({ x, y }, index) => (
                  <g key={observations[index].date}>
                    <circle cx={x} cy={y} r="5" fill="#fff" stroke="#208c7b" strokeWidth="3" />
                    <text x={x} y="265" textAnchor="middle" fill="#4d7467" fontSize="11">
                      {observations[index].date}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <figcaption className="subheading" style={{ fontSize: '10px', marginTop: '3px' }}>
              Illustrative observations through 30 Nov 2026 · Duration in seconds · Same support conditions.
            </figcaption>
          </figure>

          <details style={{ marginTop: '10px' }}>
            <summary style={{ color: 'var(--primary)', fontSize: '12px', cursor: 'pointer' }}>
              View measurements as a table
            </summary>
            <div style={{ overflowX: 'auto', marginTop: '10px' }}>
              <table className="schedule-table">
                <thead>
                  <tr><th>Date</th><th>Standing duration</th></tr>
                </thead>
                <tbody>
                  {observations.map(({ date, duration }) => (
                    <tr key={date}><td>{date}</td><td>{duration} seconds</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <section className="card" aria-labelledby="plan-goals-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Target className="icon" /></span>
              <h2 id="plan-goals-heading">Plan goals</h2>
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
            <details open>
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
