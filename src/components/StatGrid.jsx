const StatGrid = ({ items }) => (
  <div className="stat-grid">
    {items.map((item) => (
      <article key={item.label} className="stat-card">
        <p className="stat-value">{item.value}</p>
        <p className="stat-label">{item.label}</p>
      </article>
    ))}
  </div>
)

export default StatGrid