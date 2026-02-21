import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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

export default function PostList() {
  const { token } = useAuth()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const data = await postsApi.listPosts({ token })
        if (!cancelled) setPosts(Array.isArray(data) ? data : [])
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : 'Failed to load posts')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [token])

  return (
    <div className="stack">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="title" style={{ margin: 0 }}>
          Posts
        </h1>
        <Link className="button" to="/posts/new">
          New post
        </Link>
      </div>

      {loading ? <div className="muted">Loading…</div> : null}
      {error ? <div className="error">{error}</div> : null}

      {!loading && !error && posts.length === 0 ? (
        <div className="card">
          <div className="muted">No posts yet.</div>
        </div>
      ) : null}

      {!loading && !error
        ? posts.map((p) => (
            <Link key={p.id} to={`/posts/${p.id}`} className="card" style={{ display: 'block' }}>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontWeight: 700, color: 'var(--text)' }}>{p.title}</div>
                <div className="muted" style={{ fontSize: 12 }}>
                  {formatDate(p.created_at)}
                </div>
              </div>
              <div className="muted" style={{ marginTop: 8 }}>
                {p.content.length > 140 ? `${p.content.slice(0, 140)}…` : p.content}
              </div>
            </Link>
          ))
        : null}
    </div>
  )
}

