import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ApiError } from '../api/client'
import * as postsApi from '../api/posts'
import { useAuth } from '../hooks/useAuth'

export default function PostForm({ mode }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { token } = useAuth()

  const isEdit = useMemo(() => mode === 'edit', [mode])

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(Boolean(isEdit))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    if (!id) return
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const post = await postsApi.getPost({ id, token })
        if (!cancelled) {
          setTitle(post.title || '')
          setContent(post.content || '')
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof ApiError ? err.message : 'Failed to load post')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [isEdit, id, token])

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      if (isEdit) {
        const updated = await postsApi.updatePost({ id, title, content, token })
        navigate(`/posts/${updated.id}`)
      } else {
        const created = await postsApi.createPost({ title, content, token })
        navigate(`/posts/${created.id}`)
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="card stack">
      <h1 className="title">{isEdit ? 'Edit post' : 'New post'}</h1>

      {loading ? <div className="muted">Loading…</div> : null}
      {error ? <div className="error">{error}</div> : null}

      <form onSubmit={onSubmit} className="stack">
        <label className="field">
          <span className="label">Title</span>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={200}
          />
        </label>

        <label className="field">
          <span className="label">Content</span>
          <textarea
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            style={{ resize: 'vertical' }}
          />
        </label>

        <div className="row">
          <button className="button" type="submit" disabled={saving || loading}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <Link className="button buttonSecondary" to={isEdit && id ? `/posts/${id}` : '/posts'}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

