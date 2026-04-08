function TeachersPage() {
  return (
    <article className="soft-card table-card">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th>Homeroom</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ms. Nair</td>
            <td>Mathematics</td>
            <td>9B</td>
            <td>Active</td>
          </tr>
          <tr>
            <td>Mr. Dsouza</td>
            <td>Physics</td>
            <td>10A</td>
            <td>Active</td>
          </tr>
          <tr>
            <td>Ms. Ali</td>
            <td>English</td>
            <td>8A</td>
            <td>On Leave</td>
          </tr>
        </tbody>
      </table>
    </article>
  )
}

export default TeachersPage
