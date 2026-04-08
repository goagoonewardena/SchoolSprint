import { Link, useNavigate } from 'react-router-dom'
import './auth.css'

function LoginPage() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/home')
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
          <input id="login-email" type="email" placeholder="admin@school.com" required />

          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" placeholder="Enter password" required />

          <button type="submit">Sign In</button>

          <span className="auth-note">
            New here? <Link to="/signup">Create an account</Link>
          </span>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
