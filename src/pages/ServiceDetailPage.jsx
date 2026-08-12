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

      <section className="service-image-slot has-image" aria-label={`${service.title} image placeholder`}>
        <img src={`/src/assets/service_${service.slug}.png`} alt={`${service.title} project representation`} />
        <span className="service-image-caption">AEXOM / {service.title}</span>
      </section>

      <section className="page-section" style={{ paddingTop: '4rem' }}>
        <SectionHeading title="What AEXOM delivers" description="The service scope is organized to support real project and operational delivery." />
        <div className="feature-cards-grid">
          {service.capabilities.map((cap) => (
            <article className="feature-card" key={cap.title}>
              <img src={`/src/assets/${cap.image}`} alt={cap.title} />
              <div className="feature-card-content">
                <h4>{cap.title}</h4>
                <p>{cap.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" style={{ marginTop: '4rem' }}>
        <article className="content-card surface">
          <SectionHeading title="Why it matters" description="These are the practical advantages clients get when this division is engaged." />
          <ul className="list-block">
            {service.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="page-section" style={{ marginTop: '4rem' }}>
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

      <section className="page-section" style={{ marginTop: '4rem', paddingBottom: '4rem' }}>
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
