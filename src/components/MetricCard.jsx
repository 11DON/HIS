export default function MetricCard({ label, value, note, icon: Icon }) {
  return (
    <div className="metric">
      <div className="metric-top">
        <span>{label}</span>
        <span className="card-icon"><Icon className="icon" /></span>
      </div>
      <strong>{value}</strong>
      <p>{note}</p>
    </div>
  )
}