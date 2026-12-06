import { useState } from 'react'
import { MessageCircle, Plus, Save } from 'lucide-react'

export default function FamilyMessages() {
  const [composing, setComposing] = useState(false)
  const [viewingConversation, setViewingConversation] = useState(false)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Administration')
  const [message, setMessage] = useState('')
  const [reply, setReply] = useState('')
  const [conversationMessages, setConversationMessages] = useState([
    {
      text: 'Could you help me review the next invoice?',
      meta: 'Guardian · 17 Nov 2026, 8:00 PM',
      mine: true,
    },
    {
      text: 'We can review it with you at the reception desk.',
      meta: 'Clinic administration · 18 Nov 2026, 10:00 AM',
      mine: false,
    },
    {
      text: 'sample message',
      meta: 'Local draft · Not sent',
      mine: true,
    },
  ])
  const [statusMessage, setStatusMessage] = useState('Changes stay in this open prototype')

  function saveReplyDraft() {
    const text = reply.trim()
    if (!text) return

    setConversationMessages((current) => [...current, {
      text,
      meta: `Guardian · ${new Date().toLocaleString('en-GB')} · Local draft · Not sent`,
      mine: true,
    }])
    setReply('')
    setStatusMessage('Reply draft saved locally.')
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Family companion</span>
          <h1>
            {composing
              ? 'A message to your care team'
              : viewingConversation ? 'Your conversation' : 'Stay connected'}
          </h1>
          <p className="subheading">
            {composing
              ? 'Write your question and attach a file if helpful.'
              : viewingConversation
                ? 'Payment inquiry · Administration'
                : 'Messages linked to the selected child and care team.'}
          </p>
        </div>
        {!composing && !viewingConversation && (
          <div className="heading-actions">
            <button type="button" className="btn" onClick={() => setComposing(true)}>
              <Plus className="icon" /> New message
            </button>
          </div>
        )}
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

      {composing ? (
        <section className="card" aria-labelledby="new-conversation-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><MessageCircle className="icon" /></span>
              <h2 id="new-conversation-heading">New conversation</h2>
            </div>
          </div>
          <div className="form-grid">
            <label className="field">
              <span>Title *</span>
              <input required value={title} onChange={(event) => setTitle(event.target.value)} />
            </label>
            <label className="field">
              <span>Category</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option>Administration</option>
                <option>Clinical team</option>
                <option>Scheduling</option>
              </select>
            </label>
          </div>
          <label className="field" style={{ marginTop: '17px' }}>
            <span>Message *</span>
            <textarea required rows={6} value={message} onChange={(event) => setMessage(event.target.value)} />
          </label>
          <label className="field" style={{ marginTop: '17px' }}>
            <span>Attachment</span>
            <input type="file" />
            <small>File is selected locally; no upload occurs.</small>
          </label>
          <div className="video-info">
            <small role="status">{statusMessage}</small>
            <div className="actions">
              <button
                type="button"
                className="btn"
                onClick={() => setStatusMessage('Message draft saved locally.')}
              >
                <MessageCircle className="icon" /> Save message draft
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setStatusMessage('Draft saved locally.')}
              >
                <Save className="icon" /> Save draft
              </button>
            </div>
          </div>
        </section>
      ) : viewingConversation ? (
        <section className="card" aria-labelledby="payment-inquiry-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><MessageCircle className="icon" /></span>
              <h2 id="payment-inquiry-heading">Payment inquiry</h2>
            </div>
            <button type="button" className="link-button" onClick={() => setViewingConversation(false)}>
              Back to conversations
            </button>
          </div>
          {conversationMessages.map((chatMessage, index) => (
            <div
              className={`chat-bubble${chatMessage.mine ? ' mine' : ''}`}
              key={`${chatMessage.meta}-${index}`}
              style={{ marginTop: index === 0 ? 0 : '14px' }}
            >
              {chatMessage.text}
              <div className="chat-meta">{chatMessage.meta}</div>
            </div>
          ))}
          <label className="field" style={{ marginTop: '20px' }}>
            <span>Reply</span>
            <textarea rows={4} value={reply} onChange={(event) => setReply(event.target.value)} />
          </label>
          <div className="actions" style={{ justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn"
              disabled={!reply.trim()}
              onClick={saveReplyDraft}
            >
              <MessageCircle className="icon" /> Save reply draft
            </button>
          </div>
          {statusMessage !== 'Changes stay in this open prototype' && (
            <small role="status">{statusMessage}</small>
          )}
        </section>
      ) : (
        <section className="card" aria-labelledby="family-conversations-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><MessageCircle className="icon" /></span>
              <h2 id="family-conversations-heading">Conversations</h2>
            </div>
          </div>
          <div className="list-row">
            <span className="card-icon"><MessageCircle className="icon" /></span>
            <div className="row-content">
              <h3>Payment inquiry</h3>
              <p>Administration · Opened 17 Nov · Closed 18 Nov</p>
            </div>
            <span className="badge neutral">Closed</span>
            <button type="button" className="btn secondary small" onClick={() => setViewingConversation(true)}>
              View
            </button>
          </div>
        </section>
      )}
    </>
  )
}
