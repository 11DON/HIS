import { useEffect, useRef, useState } from 'react'
import { House, Info, Pencil, Plus, Save, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const initialFaqs = [
  {
    id: 'support',
    question: 'How can I get support from the center?',
    answer: "Phone, WhatsApp, or the clinic's official channels.",
    arabicAnswer: 'كيف يمكن الحصول على الدعم من المركز؟',
    enabled: true,
  },
]

const emptyFaq = {
  id: '',
  question: '',
  answer: '',
  arabicAnswer: '',
  enabled: true,
}

export default function Faqs() {
  const [faqs, setFaqs] = useState(initialFaqs)
  const [draft, setDraft] = useState(emptyFaq)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [questionError, setQuestionError] = useState('')
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (dialogOpen && !dialog.open) dialog.showModal()
    if (!dialogOpen && dialog.open) dialog.close()
  }, [dialogOpen])

  function openAddFaq() {
    setDraft({ ...emptyFaq })
    setQuestionError('')
    setDialogOpen(true)
  }

  function openEditFaq(faq) {
    setDraft({ ...faq })
    setQuestionError('')
    setDialogOpen(true)
  }

  function closeDialog() {
    setDialogOpen(false)
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function saveFaq(event) {
    event.preventDefault()
    if (!draft.question.trim()) {
      setQuestionError('Enter a question.')
      return
    }

    if (draft.id) {
      setFaqs((current) => current.map((faq) => faq.id === draft.id ? draft : faq))
    } else {
      setFaqs((current) => [...current, { ...draft, id: `faq-${Date.now()}` }])
    }
    closeDialog()
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>FAQ library</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <section className="card" aria-labelledby="faq-library-heading">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><Info className="icon" /></span>
            <h2 id="faq-library-heading">Frequently asked questions</h2>
          </div>
          <button type="button" className="link-button" onClick={openAddFaq}>
            <Plus className="icon" /> Add question
          </button>
        </div>

        {faqs.map((faq) => (
          <div className="list-row" key={faq.id}>
            <span className="card-icon"><Info className="icon" /></span>
            <div className="row-content">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
              {faq.arabicAnswer && <p dir="rtl">{faq.arabicAnswer}</p>}
            </div>
            <span className={`badge${faq.enabled ? '' : ' neutral'}`}>
              {faq.enabled ? 'Enabled' : 'Disabled'}
            </span>
            <button
              type="button"
              className="btn secondary small"
              aria-label={`Edit: ${faq.question}`}
              onClick={() => openEditFaq(faq)}
            >
              <Pencil className="icon" /> Edit
            </button>
          </div>
        ))}
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="faq-dialog-title"
        onClose={() => setDialogOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog()
        }}
      >
        <form onSubmit={saveFaq}>
          <div className="modal-heading">
            <div className="card-head-title">
              <span className="card-icon"><Info className="icon" /></span>
              <h2 id="faq-dialog-title">{draft.id ? 'Edit question' : 'Add question'}</h2>
            </div>
            <button type="button" className="icon-button" aria-label="Close" onClick={closeDialog}>
              <X className="icon" />
            </button>
          </div>

          <div className="modal-body">
            <div className="form-grid">
              <label className="field wide">
                <span>Question *</span>
                <input
                  required
                  value={draft.question}
                  onChange={(event) => {
                    updateDraft('question', event.target.value)
                    setQuestionError('')
                  }}
                />
                {questionError && <small className="validation" role="alert">{questionError}</small>}
              </label>
              <label className="field wide">
                <span>Answer</span>
                <textarea
                  rows={3}
                  value={draft.answer}
                  onChange={(event) => updateDraft('answer', event.target.value)}
                />
              </label>
              <label className="field wide" dir="rtl">
                <span>الإجابة بالعربية</span>
                <textarea
                  rows={3}
                  dir="rtl"
                  value={draft.arabicAnswer}
                  onChange={(event) => updateDraft('arabicAnswer', event.target.value)}
                />
              </label>
              <label className="field checkbox">
                <input
                  type="checkbox"
                  checked={draft.enabled}
                  onChange={(event) => updateDraft('enabled', event.target.checked)}
                />
                <span>Enabled</span>
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <small>Changes stay in this open prototype</small>
            <div className="actions">
              <button type="button" className="btn secondary" onClick={closeDialog}>Cancel</button>
              <button type="submit" className="btn">
                <Save className="icon" /> Save draft
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </>
  )
}
