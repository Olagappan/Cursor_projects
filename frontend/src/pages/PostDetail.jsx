import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ApiError } from '../api/client'
import * as postsApi from '../api/posts'
import { useAuth } from '../hooks/useAuth'

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { token } = useAuth()

  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const data = await postsApi.getPost({ id, token })
        if (!cancelled) setPost(data)
      } catch (err) {
        if (!cancelled) setError(err instanceof ApiError ? err.message : 'Failed to load post')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id, token])

  async function onDelete() {
    if (!id) return
    if (!confirm('Delete this post?')) return
    setDeleting(true)
    try {
      await postsApi.deletePost({ id, token })
      navigate('/posts', { replace: true })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to delete post')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return <div className="muted">Loading…</div>
  if (error) return <div className="error">{error}</div>
  if (!post) return <div className="muted">Post not found.</div>

  return (
    <div className="stack">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="title" style={{ margin: 0 }}>
            {post.title}
          </h1>
          <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
            {formatDate(post.created_at)}
          </div>
        </div>

        <div className="row">
          <Link className="button buttonSecondary" to={`/posts/${post.id}/edit`}>
            Edit
          </Link>
          <button className="button" type="button" onClick={onDelete} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>

      <div className="card" style={{ whiteSpace: 'pre-wrap' }}>
        {post.content}
      </div>

      <div className="row">
        <Link className="button buttonSecondary" to="/posts">
          Back to posts
        </Link>
      </div>
    </div>
  )
}

