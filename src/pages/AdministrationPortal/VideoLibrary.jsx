import { useState } from 'react'
import { House, Pencil, Play, Plus, Save } from 'lucide-react'
import { Link } from 'react-router-dom'

const initialVideos = [
  {
    id: 'frog-jump',
    title: 'Frog Jump Practice',
    description: 'Clinician-reviewed video guide',
    url: '',
    enabled: true,
  },
  {
    id: 'duck-walk',
    title: 'Duck Walk Practice',
    summary: 'Home activity guide',
    description: 'Video description entered by the clinical content owner.',
    url: '',
    enabled: true,
  },
]

const emptyVideo = {
  id: '',
  title: '',
  description: '',
  url: '',
  enabled: true,
}

function getSafeVideoUrl(value) {
  if (!value) return ''

  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

export default function VideoLibrary() {
  const [videos, setVideos] = useState(initialVideos)
  const [draft, setDraft] = useState(emptyVideo)
  const [formOpen, setFormOpen] = useState(false)
  const [formError, setFormError] = useState('')

  function openAddVideo() {
    setDraft({ ...emptyVideo })
    setFormError('')
    setFormOpen(true)
  }

  function openEditVideo(video) {
    setDraft({ ...video })
    setFormError('')
    setFormOpen(true)
  }

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function saveVideo(event) {
    event.preventDefault()
    if (!draft.title.trim()) {
      setFormError('Enter a video title.')
      return
    }
    if (draft.url && !getSafeVideoUrl(draft.url)) {
      setFormError('Enter a valid HTTP or HTTPS video URL.')
      return
    }

    if (draft.id) {
      setVideos((current) => current.map((video) =>
        video.id === draft.id ? { ...draft, summary: draft.description } : video
      ))
    } else {
      setVideos((current) => [...current, {
        ...draft,
        id: `video-${Date.now()}`,
        summary: draft.description,
      }])
    }
    setFormOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>{formOpen ? (draft.id ? 'Edit video' : 'Add video') : 'Video library'}</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      {formOpen ? (
        <section className="card" aria-labelledby="video-details-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Play className="icon" /></span>
              <h2 id="video-details-heading">Video details</h2>
            </div>
          </div>

          <form onSubmit={saveVideo}>
            <div className="form-grid">
              <label className="field">
                <span>Title *</span>
                <input
                  required
                  value={draft.title}
                  onChange={(event) => {
                    updateDraft('title', event.target.value)
                    setFormError('')
                  }}
                />
              </label>
              <label className="field">
                <span>URL</span>
                <input
                  type="url"
                  value={draft.url}
                  onChange={(event) => {
                    updateDraft('url', event.target.value)
                    setFormError('')
                  }}
                />
                <small>Use an approved video location; no remote media loads in this prototype.</small>
              </label>
              <label className="field wide">
                <span>Description</span>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(event) => updateDraft('description', event.target.value)}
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

            {formError && <p className="validation" role="alert">{formError}</p>}

            <div className="divider" />
            <div className="video-placeholder" aria-label="No video asset supplied">
              <span className="play"><Play className="icon" /></span>
              <p>No video asset supplied</p>
            </div>

            <div className="video-info">
              <small>Changes stay in this open prototype</small>
              <button type="submit" className="btn">
                <Save className="icon" /> Save draft
              </button>
            </div>
          </form>
        </section>
      ) : (
        <section className="card" aria-labelledby="video-library-heading">
          <div className="card-head">
            <div className="card-head-title">
              <span className="card-icon"><Play className="icon" /></span>
              <h2 id="video-library-heading">Video library</h2>
            </div>
            <button type="button" className="link-button" onClick={openAddVideo}>
              <Plus className="icon" /> Add video
            </button>
          </div>

          {videos.map((video) => {
            return (
              <div className="list-row" key={video.id}>
                <span className="card-icon" aria-hidden="true">
                    <Play className="icon" />
                </span>
                <div className="row-content">
                  <h3>{video.title}</h3>
                  <p>{video.summary || video.description || 'Video guide'} · {video.url ? 'Video URL added' : 'Placeholder URL'}</p>
                </div>
                <span className={`badge${video.enabled ? '' : ' neutral'}`}>
                  {video.enabled ? 'Enabled' : 'Disabled'}
                </span>
                <button
                  type="button"
                  className="btn secondary small"
                  aria-label={`Edit: ${video.title}`}
                  onClick={() => openEditVideo(video)}
                >
                  <Pencil className="icon" /> Edit
                </button>
              </div>
            )
          })}
        </section>
      )}
    </>
  )
}
