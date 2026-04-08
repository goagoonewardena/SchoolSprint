function AttendancePage() {
  return (
    <div className="simple-grid">
      <article className="soft-card info-card">
        <h3>Today's Summary</h3>
        <p>Present: 431 students</p>
        <p>Absent: 29 students</p>
        <p>Late: 14 students</p>
      </article>
      <article className="soft-card info-card">
        <h3>Class Attention</h3>
        <ul>
          <li>Grade 9B has 6 absentees</li>
          <li>Grade 8A has 5 late arrivals</li>
          <li>Grade 10C improved by 3 percent this week</li>
        </ul>
      </article>
    </div>
  )
}

export default AttendancePage
