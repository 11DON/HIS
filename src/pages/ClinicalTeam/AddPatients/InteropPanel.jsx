import { useState } from 'react'
import './InteropPanel.css'

const API_BASE_URL = 'http://localhost:8080'

export default function InteropPanel({ patientId }) {
  const [loading, setLoading] = useState(false)
  const [hl7Message, setHl7Message] = useState('')
  const [fhirPatient, setFhirPatient] = useState('')
  const [error, setError] = useState('')

  async function convertPatient() {
    setHl7Message('')
    setFhirPatient('')
    setError('')
    setLoading(true)

    try {
      const hl7Response = await fetch(`${API_BASE_URL}/patients/${patientId}/hl7`)
      if (!hl7Response.ok) {
        throw new Error(`HL7 request failed with status ${hl7Response.status}`)
      }

      const message = await hl7Response.text()
      setHl7Message(message)
    } catch (requestError) {
      console.error('Could not build the HL7 message:', requestError)
      setError('The HL7 message could not be built.')
      setLoading(false)
      return
    }

    try {
      const fhirResponse = await fetch(`${API_BASE_URL}/patients/${patientId}/send-to-mirth`, {
        method: 'POST',
      })
      if (!fhirResponse.ok) {
        throw new Error(`Integration request failed with status ${fhirResponse.status}`)
      }

      const data = await fhirResponse.json()
      setFhirPatient(JSON.stringify(data, null, 2))
    } catch (requestError) {
      console.error('Integration engine request failed:', requestError)
      setError('The integration engine did not respond and the channel may be stopped.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="card interop-panel" aria-labelledby="interop-heading">
      <div className="card-head">
        <div>
          <h2 id="interop-heading">HL7 → FHIR</h2>
          <p>
            HL7 v2 is the older pipe-separated format; the integration engine converts it
            to a FHIR Patient resource in JSON.
          </p>
        </div>
      </div>

      <button type="button" className="btn" onClick={convertPatient} disabled={loading}>
        {loading ? 'Converting...' : 'Send to integration engine'}
      </button>

      {error && <p className="interop-error" role="alert">{error}</p>}

      {(hl7Message || fhirPatient) && (
        <div className="interop-results">
          {hl7Message && (
            <section className="interop-result" aria-labelledby="hl7-result-heading">
              <h3 id="hl7-result-heading">HL7 v2 (input)</h3>
              <pre>{hl7Message}</pre>
            </section>
          )}
          {fhirPatient && (
            <section className="interop-result" aria-labelledby="fhir-result-heading">
              <h3 id="fhir-result-heading">FHIR Patient (output)</h3>
              <pre>{fhirPatient}</pre>
            </section>
          )}
        </div>
      )}
    </section>
  )
}
