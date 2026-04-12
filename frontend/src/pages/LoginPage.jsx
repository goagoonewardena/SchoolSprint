import { Link, useNavigate } from 'react-router-dom'
import './auth.css'


import { useState } from 'react'

function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      if (response.ok) {
        if (data.user) {
          localStorage.setItem('authUser', JSON.stringify(data.user))
          window.dispatchEvent(new Event('auth-user-updated'))
        }
        navigate('/home')
      } else {
        setError(data.error || 'Login failed')
      }
    } catch (err) {
      setError('Network error')
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-hero">
        <p className="auth-chip">School Sprint Platform</p>
        <h1>Welcome back to your campus control center.</h1>
        <p>
          Track attendance, manage classes, publish announcements, and keep every
          stakeholder in sync from one dashboard.
        </p>
      </section>

      <section className="auth-card-wrap">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Login</h2>
          <p>Use your school admin account to continue.</p>

          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="admin@school.com"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

          <button type="submit">Log In</button>

          <span className="auth-note">
            New here? <Link to="/signup">Create an account</Link>
          </span>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
