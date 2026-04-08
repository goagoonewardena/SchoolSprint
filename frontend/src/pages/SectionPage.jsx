function SectionPage({ title, description, items }) {
  return (
    <div className="simple-grid">
      <article className="soft-card info-card">
        <h3>{title}</h3>
        <p>{description}</p>
      </article>
      <article className="soft-card info-card">
        <h3>Quick Actions</h3>
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </div>
  )
}

export default SectionPage
