import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ApiError } from '../api/client'
import { useAuth } from '../hooks/useAuth'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await register({ email, password })
      navigate('/posts', { replace: true })
    } catch (err) {
      if (err instanceof ApiError) setError(err.message)
      else setError('Registration failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="card">
      <h1 className="title">Create account</h1>
      <form onSubmit={onSubmit} className="stack">
        <label className="field">
          <span className="label">Email</span>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label className="field">
          <span className="label">Password</span>
          <input
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
          <span className="hint">Minimum 8 characters.</span>
        </label>

        {error ? <div className="error">{error}</div> : null}

        <button className="button" type="submit" disabled={submitting}>
          {submitting ? 'Creating…' : 'Create account'}
        </button>
      </form>

      <p className="muted">
        Already have an account? <Link to="/login">Log in</Link>.
      </p>
    </div>
  )
}

