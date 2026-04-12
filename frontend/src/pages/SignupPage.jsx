
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './auth.css'

function SignupPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: name, email, password })
      })
      const data = await response.json()
      if (response.ok) {
        navigate('/login')
      } else {
        setError(data.error || 'Signup failed')
      }
    } catch (err) {
      setError('Network error')
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-hero">
        <p className="auth-chip">Get Started</p>
        <h1>Create your school workspace in minutes.</h1>
        <p>
          Set up admins, teachers, and classes now, then invite parents and
          students to a connected learning experience.
        </p>
      </section>

      <section className="auth-card-wrap">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Sign Up</h2>
          <p>Create your admin account.</p>

          <label htmlFor="signup-name">Full Name</label>
          <input
            id="signup-name"
            type="text"
            placeholder="Aarav Gupta"
            required
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            type="email"
            placeholder="admin@school.com"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            type="password"
            placeholder="Create password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

          <button type="submit">Create Account</button>

          <span className="auth-note">
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </form>
      </section>
    </main>
  )
}

export default SignupPage
