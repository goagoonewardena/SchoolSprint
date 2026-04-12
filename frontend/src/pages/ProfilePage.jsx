import { useMemo, useState } from 'react'

function ProfilePage() {
  const storedUser = useMemo(() => {
    const raw = localStorage.getItem('authUser')
    return raw ? JSON.parse(raw) : null
  }, [])

  const [username, setUsername] = useState(storedUser?.username || '')
  const [email, setEmail] = useState(storedUser?.email || '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!storedUser?.id) {
      setError('Please log in again to edit your profile')
      return
    }

    setIsSaving(true)

    try {
      const response = await fetch(`http://localhost:5000/api/auth/profile/${storedUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Unable to update profile')
        return
      }

      if (data.user) {
        localStorage.setItem('authUser', JSON.stringify(data.user))
      }

      setMessage('Profile updated successfully')
      window.dispatchEvent(new Event('auth-user-updated'))
    } catch (requestError) {
      setError('Network error while updating profile')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="soft-card info-card" style={{ maxWidth: 560 }}>
      <h3>Edit Profile</h3>
      <p>Update your admin account details.</p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10, marginTop: 10 }}>
        <label htmlFor="profile-username">Full Name</label>
        <input
          id="profile-username"
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
          style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #e3e8f3' }}
        />

        <label htmlFor="profile-email">Email</label>
        <input
          id="profile-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #e3e8f3' }}
        />

        {error ? <p style={{ color: '#d92626', margin: 0 }}>{error}</p> : null}
        {message ? <p style={{ color: '#1c8a4a', margin: 0 }}>{message}</p> : null}

        <button
          type="submit"
          disabled={isSaving}
          style={{
            marginTop: 8,
            border: 'none',
            borderRadius: 10,
            padding: '11px 14px',
            fontWeight: 600,
            color: '#fff',
            background: isSaving ? '#9aa3bf' : '#2a63cc',
            cursor: isSaving ? 'not-allowed' : 'pointer',
          }}
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}

export default ProfilePage
