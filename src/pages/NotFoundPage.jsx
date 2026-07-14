import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <div className="page not-found">
    <div className="surface not-found-card">
      <p className="eyebrow">Not Found</p>
      <h1>That page does not exist.</h1>
      <p className="muted">Return to the AEXOM home page to browse the services and company profile.</p>
      <div className="hero-actions" style={{ justifyContent: 'center' }}>
        <Link className="button primary" to="/">
          Go home
        </Link>
      </div>
    </div>
  </div>
)

export default NotFoundPage