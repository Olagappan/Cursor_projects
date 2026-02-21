import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Home() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="stack">
      <h1 className="title">Simple Blog</h1>
      <p className="muted">
        Full-stack demo with FastAPI, JWT auth, PostgreSQL, SQLAlchemy, and a React frontend.
      </p>

      {isAuthenticated ? (
        <div className="row">
          <Link className="button" to="/posts">
            View posts
          </Link>
          <Link className="button buttonSecondary" to="/posts/new">
            Write a post
          </Link>
        </div>
      ) : (
        <div className="row">
          <Link className="button" to="/login">
            Log in
          </Link>
          <Link className="button buttonSecondary" to="/register">
            Create account
          </Link>
        </div>
      )}
    </div>
  )
}

