import { Navigate, useParams } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import { companyProfile } from '../data/company.js'

const ServiceDetailPage = () => {
  const { serviceSlug } = useParams()
  const service = companyProfile.services.find((entry) => entry.slug === serviceSlug)

  if (!service) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="page service-detail">
      <section className="surface service-hero">
        <p className="eyebrow">Service Detail</p>
        <h1>{service.title}</h1>
        <p>{service.overview}</p>
        <div className="chip-grid" style={{ marginTop: '1.25rem' }}>
          {service.sectors.map((sector) => (
            <span key={sector} className="chip">
              {sector}
            </span>
          ))}
        </div>
      </section>

      <section className="service-image-slot" aria-label={`${service.title} image placeholder`}>
        <div>
          <p className="slot-kicker">Service visual</p>
          <strong>{service.title} project image</strong>
          <small>Add a high-quality project, team, or on-site execution image here</small>
        </div>
        <span className="service-image-caption">AEXOM / {service.title}</span>
      </section>

      <section className="detail-grid">
        <article className="content-card surface">
          <SectionHeading title="What AEXOM delivers" description="The service scope is organized to support real project and operational delivery." />
          <ul className="list-block">
            {service.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="content-card surface">
          <SectionHeading title="Why it matters" description="These are the practical advantages clients get when this division is engaged." />
          <ul className="list-block">
            {service.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="page-section">
        <SectionHeading title="Execution workflow" description="A simple view of how the service is typically delivered." />
        <div className="process-grid">
          {service.process.map((step, index) => (
            <article className="step" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3 style={{ margin: '0 0 0.4rem' }}>{step}</h3>
              <p className="muted" style={{ margin: 0, lineHeight: 1.6 }}>
                Structured execution keeps the work predictable, compliant, and easy to track.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" style={{ paddingBottom: '2rem' }}>
        <div className="content-card surface">
          <h3>Client fit</h3>
          <p>
            {service.title} is designed for organizations that need dependable delivery, strong documentation, and a partner that can handle
            execution across multiple states and sectors.
          </p>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetailPage
