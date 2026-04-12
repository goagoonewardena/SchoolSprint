import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'

const menuGroup = [
  {
    title: 'Menu',
    items: [
      { to: '/home', label: 'Home' },
      { to: '/teachers', label: 'Teachers' },
      { to: '/students', label: 'Students' },
      { to: '/parents', label: 'Parents' },
      { to: '/subjects', label: 'Subjects' },
      { to: '/classes', label: 'Classes' },
      { to: '/lessons', label: 'Lessons' },
      { to: '/exams', label: 'Exams' },
      { to: '/assignments', label: 'Assignments' },
      { to: '/results', label: 'Results' },
      { to: '/attendance', label: 'Attendance' },
      { to: '/events', label: 'Events' },
      { to: '/messages', label: 'Messages' },
      { to: '/announcements', label: 'Announcements' },
    ],
  },
  {
    title: 'Other',
    items: [
      { to: '/profile', label: 'Profile' },
      { to: '/settings', label: 'Settings' },
    ],
  },
]

const pageTitles = {
  '/home': 'School Dashboard',
  '/teachers': 'Teachers',
  '/students': 'Students',
  '/parents': 'Parents',
  '/subjects': 'Subjects',
  '/classes': 'Classes',
  '/lessons': 'Lessons',
  '/exams': 'Exams',
  '/assignments': 'Assignments',
  '/results': 'Results',
  '/attendance': 'Attendance',
  '/events': 'Events',
  '/messages': 'Messages',
  '/announcements': 'Announcements',
  '/profile': 'Profile',
  '/settings': 'Settings',
}

function App() {
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'School Dashboard'
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const syncUser = () => {
      const raw = localStorage.getItem('authUser')
      setCurrentUser(raw ? JSON.parse(raw) : null)
    }

    syncUser()
    window.addEventListener('storage', syncUser)
    window.addEventListener('auth-user-updated', syncUser)

    return () => {
      window.removeEventListener('storage', syncUser)
      window.removeEventListener('auth-user-updated', syncUser)
    }
  }, [])

  const displayName = currentUser?.username || 'Admin User'
  const displayRole = currentUser?.role || 'admin'
  const avatarLetter = displayName.charAt(0).toUpperCase()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('authUser')
    window.dispatchEvent(new Event('auth-user-updated'))
    window.location.href = '/login'
  }

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <h1 className="brand">SchoolLama</h1>

        {menuGroup.map((group) => (
          <div key={group.title} className="menu-group">
            <h2>{group.title}</h2>
            <nav>
              {group.items.map((item) => (
                <NavLink key={item.to} to={item.to} className="menu-link">
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
        <button style={{marginTop: '2rem', width: '90%', padding: '0.5rem', background: '#f44336', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer'}} onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="main-header">
          <div className="search-box">
            <input type="search" placeholder="Search..." />
          </div>
          <div className="header-profile">
            <span className="badge-dot">1</span>
            <div className="avatar">{avatarLetter}</div>
            <div>
              <strong>{displayName}</strong>
              <p>{displayRole}</p>
            </div>
          </div>
        </header>

        <section className="page-shell">
          <div className="page-header">
            <h2>{title}</h2>
            <span>September 2026</span>
          </div>
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default App
