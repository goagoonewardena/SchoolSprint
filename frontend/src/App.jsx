import { useMemo, useState } from 'react'
import './App.css'

const initialStudents = [
  {
    id: 1,
    name: 'Aarav Patel',
    grade: 'Grade 10',
    section: 'A',
    guardian: 'Meera Patel',
    attendanceRate: 94,
    feeStatus: 'Paid',
  },
  {
    id: 2,
    name: 'Diya Sharma',
    grade: 'Grade 9',
    section: 'B',
    guardian: 'Rohit Sharma',
    attendanceRate: 88,
    feeStatus: 'Due',
  },
  {
    id: 3,
    name: 'Kabir Khan',
    grade: 'Grade 8',
    section: 'A',
    guardian: 'Farah Khan',
    attendanceRate: 91,
    feeStatus: 'Paid',
  },
  {
    id: 4,
    name: 'Isha Verma',
    grade: 'Grade 10',
    section: 'C',
    guardian: 'Neha Verma',
    attendanceRate: 97,
    feeStatus: 'Paid',
  },
]

const teachers = [
  { id: 1, name: 'Ms. Nair', subject: 'Mathematics', classes: '8A, 9B' },
  { id: 2, name: 'Mr. Dsouza', subject: 'Physics', classes: '10A, 10C' },
  { id: 3, name: 'Ms. Ali', subject: 'English', classes: '8A, 9B, 10A' },
]

const classes = [
  { id: '8A', room: 'B-203', classTeacher: 'Ms. Ali', strength: 32 },
  { id: '9B', room: 'A-108', classTeacher: 'Ms. Nair', strength: 34 },
  { id: '10A', room: 'C-301', classTeacher: 'Mr. Dsouza', strength: 36 },
  { id: '10C', room: 'C-305', classTeacher: 'Mr. Dsouza', strength: 31 },
]

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [students, setStudents] = useState(initialStudents)
  const [query, setQuery] = useState('')
  const [newStudent, setNewStudent] = useState({
    name: '',
    grade: 'Grade 8',
    section: 'A',
    guardian: '',
  })
  const [selectedClass, setSelectedClass] = useState('Grade 10')
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split('T')[0],
  )
  const [dailyAttendance, setDailyAttendance] = useState({})

  const filteredStudents = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return students

    return students.filter((student) => {
      const searchable = [
        student.name,
        student.grade,
        student.section,
        student.guardian,
      ]
        .join(' ')
        .toLowerCase()
      return searchable.includes(normalized)
    })
  }, [students, query])

  const classStudents = useMemo(
    () => students.filter((student) => student.grade === selectedClass),
    [students, selectedClass],
  )

  const stats = useMemo(() => {
    const feeDue = students.filter((student) => student.feeStatus === 'Due').length
    const averageAttendance = students.length
      ? Math.round(
          students.reduce((sum, student) => sum + student.attendanceRate, 0) /
            students.length,
        )
      : 0

    return {
      students: students.length,
      teachers: teachers.length,
      classes: classes.length,
      feeDue,
      averageAttendance,
    }
  }, [students])

  const handleCreateStudent = (event) => {
    event.preventDefault()
    if (!newStudent.name.trim() || !newStudent.guardian.trim()) return

    const next = {
      id: Date.now(),
      ...newStudent,
      name: newStudent.name.trim(),
      guardian: newStudent.guardian.trim(),
      attendanceRate: 100,
      feeStatus: 'Due',
    }

    setStudents((prev) => [next, ...prev])
    setNewStudent({ name: '', grade: 'Grade 8', section: 'A', guardian: '' })
  }

  const markAttendance = (studentId, isPresent) => {
    const dateKey = `${attendanceDate}-${selectedClass}`
    setDailyAttendance((prev) => ({
      ...prev,
      [dateKey]: {
        ...(prev[dateKey] || {}),
        [studentId]: isPresent,
      },
    }))

    setStudents((prev) =>
      prev.map((student) => {
        if (student.id !== studentId) return student
        const delta = isPresent ? 1 : -1
        return {
          ...student,
          attendanceRate: Math.max(70, Math.min(100, student.attendanceRate + delta)),
        }
      }),
    )
  }

  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  const tabs = ['Dashboard', 'Students', 'Teachers', 'Classes', 'Attendance', 'Fees']

  const dueList = students.filter((student) => student.feeStatus === 'Due')

  return (
    <div className="school-app">
      <aside className="sidebar">
        <p className="badge">Spring Term</p>
        <h1>Northfield Public School</h1>
        <p className="muted">Administration Console</p>

        <nav>
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={tab === activeTab ? 'active' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
      </aside>

      <main className="panel">
        <header className="topbar">
          <div>
            <h2>{activeTab}</h2>
            <p>{today}</p>
          </div>
          <div className="topbar-pill">Session 2026-27</div>
        </header>

        <section className="content">
          {activeTab === 'Dashboard' && (
            <>
              <div className="stat-grid">
                <article>
                  <span>Total Students</span>
                  <strong>{stats.students}</strong>
                </article>
                <article>
                  <span>Total Teachers</span>
                  <strong>{stats.teachers}</strong>
                </article>
                <article>
                  <span>Average Attendance</span>
                  <strong>{stats.averageAttendance}%</strong>
                </article>
                <article>
                  <span>Fee Due Count</span>
                  <strong>{stats.feeDue}</strong>
                </article>
              </div>

              <div className="split">
                <article className="card">
                  <h3>Upcoming Priorities</h3>
                  <ul>
                    <li>PTM scheduling for Grade 10 on Friday</li>
                    <li>Science lab inventory check due tomorrow</li>
                    <li>Transport route audit pending for Route 4</li>
                  </ul>
                </article>
                <article className="card">
                  <h3>At-Risk Attendance</h3>
                  <ul>
                    {students
                      .filter((s) => s.attendanceRate < 90)
                      .map((s) => (
                        <li key={s.id}>
                          {s.name} ({s.grade} {s.section}) - {s.attendanceRate}%
                        </li>
                      ))}
                  </ul>
                </article>
              </div>
            </>
          )}

          {activeTab === 'Students' && (
            <>
              <form className="card form-grid" onSubmit={handleCreateStudent}>
                <h3>Add Student</h3>
                <input
                  value={newStudent.name}
                  onChange={(e) =>
                    setNewStudent((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Student name"
                  required
                />
                <input
                  value={newStudent.guardian}
                  onChange={(e) =>
                    setNewStudent((prev) => ({ ...prev, guardian: e.target.value }))
                  }
                  placeholder="Guardian name"
                  required
                />
                <select
                  value={newStudent.grade}
                  onChange={(e) =>
                    setNewStudent((prev) => ({ ...prev, grade: e.target.value }))
                  }
                >
                  <option>Grade 8</option>
                  <option>Grade 9</option>
                  <option>Grade 10</option>
                </select>
                <select
                  value={newStudent.section}
                  onChange={(e) =>
                    setNewStudent((prev) => ({ ...prev, section: e.target.value }))
                  }
                >
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                </select>
                <button type="submit">Create Student</button>
              </form>

              <article className="card">
                <div className="table-header">
                  <h3>Student Directory</h3>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name, class, section"
                  />
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Guardian</th>
                        <th>Attendance</th>
                        <th>Fees</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((student) => (
                        <tr key={student.id}>
                          <td>{student.name}</td>
                          <td>
                            {student.grade} {student.section}
                          </td>
                          <td>{student.guardian}</td>
                          <td>{student.attendanceRate}%</td>
                          <td>
                            <span
                              className={
                                student.feeStatus === 'Paid' ? 'status paid' : 'status due'
                              }
                            >
                              {student.feeStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </>
          )}

          {activeTab === 'Teachers' && (
            <div className="tile-grid">
              {teachers.map((teacher) => (
                <article key={teacher.id} className="card tile">
                  <h3>{teacher.name}</h3>
                  <p>{teacher.subject}</p>
                  <small>Handling: {teacher.classes}</small>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'Classes' && (
            <div className="tile-grid">
              {classes.map((item) => (
                <article key={item.id} className="card tile">
                  <h3>{item.id}</h3>
                  <p>Room: {item.room}</p>
                  <small>Teacher: {item.classTeacher}</small>
                  <small>Strength: {item.strength}</small>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'Attendance' && (
            <article className="card">
              <div className="attendance-controls">
                <h3>Mark Attendance</h3>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                >
                  <option>Grade 8</option>
                  <option>Grade 9</option>
                  <option>Grade 10</option>
                </select>
                <input
                  type="date"
                  value={attendanceDate}
                  onChange={(e) => setAttendanceDate(e.target.value)}
                />
              </div>

              <div className="attendance-list">
                {classStudents.map((student) => (
                  <div key={student.id} className="attendance-row">
                    <span>
                      {student.name} ({student.section})
                    </span>
                    <div>
                      <button type="button" onClick={() => markAttendance(student.id, true)}>
                        Present
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => markAttendance(student.id, false)}
                      >
                        Absent
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {activeTab === 'Fees' && (
            <article className="card">
              <h3>Pending Fee Collection</h3>
              <ul className="fee-list">
                {dueList.length === 0 && <li>All fees are collected for this cycle.</li>}
                {dueList.map((student) => (
                  <li key={student.id}>
                    <span>
                      {student.name} - {student.grade} {student.section}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setStudents((prev) =>
                          prev.map((entry) =>
                            entry.id === student.id
                              ? { ...entry, feeStatus: 'Paid' }
                              : entry,
                          ),
                        )
                      }
                    >
                      Mark as Paid
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
