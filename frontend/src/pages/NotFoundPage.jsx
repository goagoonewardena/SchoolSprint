import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
      <section style={{ textAlign: 'center' }}>
        <h1 style={{ marginBottom: '8px' }}>Page not found</h1>
        <p style={{ marginBottom: '16px' }}>The page you requested does not exist.</p>
        <Link to="/">Go to Home</Link>
      </section>
    </main>
  )
}

export default NotFoundPage
