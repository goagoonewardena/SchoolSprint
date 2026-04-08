import { Link, useNavigate } from 'react-router-dom'
import './auth.css'

function SignupPage() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/home')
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
          <input id="signup-name" type="text" placeholder="Aarav Gupta" required />

          <label htmlFor="signup-email">Email</label>
          <input id="signup-email" type="email" placeholder="admin@school.com" required />

          <label htmlFor="signup-password">Password</label>
          <input id="signup-password" type="password" placeholder="Create password" required />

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
