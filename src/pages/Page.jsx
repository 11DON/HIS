export default function Page({ title }) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">Clinic operations</span>
        <h1>{title}</h1>
      </div>
    </div>
  )
}