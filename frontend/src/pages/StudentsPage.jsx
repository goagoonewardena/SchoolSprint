function StudentsPage() {
  return (
    <article className="soft-card table-card">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Guardian</th>
            <th>Attendance</th>
            <th>Fee Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aarav Patel</td>
            <td>10A</td>
            <td>Meera Patel</td>
            <td>94%</td>
            <td>Paid</td>
          </tr>
          <tr>
            <td>Diya Sharma</td>
            <td>9B</td>
            <td>Rohit Sharma</td>
            <td>88%</td>
            <td>Due</td>
          </tr>
          <tr>
            <td>Isha Verma</td>
            <td>10C</td>
            <td>Neha Verma</td>
            <td>97%</td>
            <td>Paid</td>
          </tr>
        </tbody>
      </table>
    </article>
  )
}

export default StudentsPage
