import { useState } from 'react'
import {
  ChevronRight,
  FileText,
  UserRoundCheck,
} from 'lucide-react'

const tasks = [
  {
    id: 'jana',
    title: 'Evaluate patient',
    patient: 'Jana Mohamed Ismail',
    idLabel: 'GKC-00428',
    initials: 'J',
    age: '3y 6m',
    type: 'Physiotherapy',
    subtitle: 'Referral · Assigned to your care team',
    dateOfBirth: '12 May 2023',
    nationality: 'Egypt',
  },
  {
    id: 'ahmed',
    title: 'Assess patient',
    patient: 'Ahmed Mostafa Nagy',
    idLabel: 'GKC-00429',
    initials: 'A',
    age: '6y 3m',
    type: 'Occupational therapy',
    subtitle: 'Assessment requested',
    dateOfBirth: '4 September 2020',
    nationality: 'Egypt',
  },
  {
    id: 'omar',
    title: 'Manage care tasks',
    patient: 'Omar Ali Abo Elkheir',
    idLabel: 'GKC-00430',
    initials: 'O',
    age: '4y 2m',
    type: 'Care planning',
    subtitle: 'Plan schedule · Awaiting family review',
    dateOfBirth: '18 October 2022',
    nationality: 'Egypt',
  },
]

export default function ClinicalTaskInbox() {
  const [selectedTaskId, setSelectedTaskId] = useState('jana')
  const selectedTask = tasks.find((task) => task.id === selectedTaskId) || tasks[0]

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinical workspace</span>
          <h1>Your care-team inbox</h1>
          <p className="subheading">A single queue for evaluations, assessments, and plan tasks.</p>
        </div>
      </div>

      <div className="grid two">
        <section className="card" aria-labelledby="assigned-tasks-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><FileText className="icon" /></span>
              <h2 id="assigned-tasks-heading">Assigned tasks</h2>
            </div>
          </div>

          {tasks.map((task) => (
            <div className="list-row" key={task.id}>
              <span className="patient-avatar" aria-hidden="true">{task.initials}</span>
              <div className="row-content">
                <h3>{task.title}</h3>
                <p>{task.patient}</p>
                <p>{task.idLabel} · {task.age}</p>
              </div>
              <button
                type="button"
                className="btn secondary small"
                onClick={() => setSelectedTaskId(task.id)}
              >
                Open
              </button>
            </div>
          ))}
        </section>

        <section className="card" aria-labelledby="task-detail-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><UserRoundCheck className="icon" /></span>
              <h2 id="task-detail-heading">Task detail</h2>
            </div>
          </div>

          <h3>{selectedTask.title} {selectedTask.patient}</h3>
          <p className="subheading">{selectedTask.type} · {selectedTask.subtitle}</p>

          <div className="divider" />

          <div className="grid two">
            <div>
              <small>Date of birth</small>
              <p><strong>{selectedTask.dateOfBirth}</strong></p>
            </div>
            <div>
              <small>Patient ID</small>
              <p><strong>{selectedTask.idLabel}</strong></p>
            </div>
            <div>
              <small>Nationality</small>
              <p><strong>{selectedTask.nationality}</strong></p>
            </div>
            <div>
              <small>Record status</small>
              <p><strong>Active</strong></p>
            </div>
          </div>

          <div className="actions">
            <button type="button" className="btn secondary">Patient details</button>
            <button type="button" className="btn">
              <ChevronRight className="icon" />
              {selectedTask.id === 'ahmed' ? 'Open assessment' : 'Open evaluation'}
            </button>
          </div>
        </section>
      </div>
    </>
  )
}
