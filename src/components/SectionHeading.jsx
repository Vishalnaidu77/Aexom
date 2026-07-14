const SectionHeading = ({ eyebrow, title, description, action }) => (
  <div className="section-heading">
    <div>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
    </div>
    <div className="muted" style={{ maxWidth: '42rem' }}>
      <p style={{ margin: 0, lineHeight: 1.65 }}>{description}</p>
      {action}
    </div>
  </div>
)

export default SectionHeading