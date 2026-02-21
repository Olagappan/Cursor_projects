import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="stack">
      <h1 className="title">Not found</h1>
      <p className="muted">That page doesn’t exist.</p>
      <Link className="button buttonSecondary" to="/">
        Go home
      </Link>
    </div>
  )
}

