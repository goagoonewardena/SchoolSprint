const attendance = [
  { day: 'Mon', present: 58, absent: 44 },
  { day: 'Tue', present: 68, absent: 53 },
  { day: 'Wed', present: 90, absent: 72 },
  { day: 'Thu', present: 66, absent: 70 },
  { day: 'Fri', present: 61, absent: 55 },
]

const calendarDays = [
  '',
  '',
  '',
  '',
  '',
  '',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
]

function HomePage() {
  return (
    <div className="page-home">
      <section className="stats-row">
        <article className="soft-card metric-card purple">
          <h3>2</h3>
          <p>Admins</p>
        </article>
        <article className="soft-card metric-card yellow">
          <h3>24</h3>
          <p>Teachers</p>
        </article>
        <article className="soft-card metric-card purple">
          <h3>460</h3>
          <p>Students</p>
        </article>
        <article className="soft-card metric-card yellow">
          <h3>382</h3>
          <p>Parents</p>
        </article>
      </section>

      <section className="main-grid">
        <div className="left-stack">
          <div className="split-panels">
            <article className="soft-card panel-card">
              <h3 className="panel-title">Students</h3>
              <div className="donut"></div>
              <div className="legend-row">
                <span>
                  <i className="dot blue"></i>207 boys
                </span>
                <span>
                  <i className="dot yellow"></i>253 girls
                </span>
              </div>
            </article>

            <article className="soft-card panel-card">
              <h3 className="panel-title">Attendance</h3>
              <div className="bars">
                {attendance.map((item) => (
                  <div className="bar-col" key={item.day}>
                    <div className="bar present" style={{ height: `${item.present}%` }}></div>
                    <div className="bar absent" style={{ height: `${item.absent}%` }}></div>
                    <span className="bar-label">{item.day}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <article className="soft-card panel-card">
            <h3 className="panel-title">Finance</h3>
            <svg viewBox="0 0 700 180" width="100%" height="180" role="img" aria-label="Finance line chart">
              <polyline
                fill="none"
                stroke="#a4dceb"
                strokeWidth="4"
                points="0,140 80,70 160,120 240,60 320,135 400,40 480,92 560,52 640,90 700,82"
              />
              <polyline
                fill="none"
                stroke="#c9c2ff"
                strokeWidth="4"
                points="0,90 80,112 160,96 240,110 320,150 400,80 480,160 560,95 640,130 700,145"
              />
            </svg>
          </article>
        </div>

        <div>
          <article className="soft-card calendar-grid">
            <h3 className="calendar-title">September 2026</h3>
            <div className="weekdays">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
            <div className="calendar-days">
              {calendarDays.map((day, idx) => (
                <span key={`${day}-${idx}`} className={day === '16' ? 'active-day' : ''}>
                  {day}
                </span>
              ))}
            </div>
          </article>

          <article className="soft-card list-card">
            <h4>Events</h4>
            <ul>
              <li>
                <strong>Book Fair</strong>
                <p>Browse and purchase books for all grades.</p>
              </li>
              <li>
                <strong>Sports Day</strong>
                <p>Annual athletic meet and team competitions.</p>
              </li>
              <li>
                <strong>Art Exhibition</strong>
                <p>Display student artwork in the main hall.</p>
              </li>
            </ul>
          </article>

          <article className="soft-card list-card">
            <h4>Announcements</h4>
            <ul>
              <li>
                <strong>Picture Day Reminder</strong>
                <p>Uniform required for tomorrow's photos.</p>
              </li>
              <li>
                <strong>Book Fair Opening</strong>
                <p>Parents are welcome from Thursday.</p>
              </li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}

export default HomePage
