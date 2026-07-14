import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import StatGrid from '../components/StatGrid.jsx'
import { companyProfile } from '../data/company.js'

const HomePage = () => (
  <div className="page">
    <section className="hero">
      <div className="surface hero-card">
        <p className="eyebrow">AEXOM PRIVATE LIMITED</p>
        <h1 className="hero-title">Beyond Business Solutions.</h1>
        <p className="hero-copy">{companyProfile.summary}</p>
        <div className="hero-actions">
          <Link className="button primary" to="/services/solar">
            Explore services
          </Link>
          <a className="button secondary" href={`mailto:${companyProfile.contact.email}`}>
            Talk to AEXOM
          </a>
        </div>
      </div>

      <div className="content-stack">
        <article className="stat-card surface">
          <p className="eyebrow">At a Glance</p>
          <p className="muted" style={{ margin: 0, lineHeight: 1.7 }}>
            Serving Government, Corporate, Industrial, and PSU sectors with integrated delivery across India.
          </p>
        </article>
        <article className="stat-card surface">
          <p className="eyebrow">Our Core Values</p>
          <div className="tag-row">
            {['Integrity', 'Innovation', 'Quality', 'Partnership', 'Reliability'].map((value) => (
              <span key={value} className="chip">
                {value}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>

    <section className="page-section">
      <StatGrid items={companyProfile.stats} />
    </section>

    <section className="page-section">
      <SectionHeading
        eyebrow="Company Overview"
        title="Four divisions, one delivery mindset."
        description="AEXOM combines domain expertise across Solar, Trading, Construction, and Management Services to deliver end-to-end execution for multi-sector clients."
      />
      <div className="dual-grid">
        <article className="info-card surface">
          <h3>Vision</h3>
          <p>{companyProfile.vision}</p>
        </article>
        <article className="info-card surface">
          <h3>Mission</h3>
          <p>{companyProfile.mission}</p>
        </article>
      </div>
    </section>

    <section className="page-section">
      <SectionHeading
        eyebrow="Business Divisions"
        title="Services built for operational scale."
        description="Tap any card below to open a dedicated page with the full service overview, strengths, workflow, and client use cases."
      />
      <div className="service-grid">
        {companyProfile.services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </section>

    <section className="page-section">
      <SectionHeading
        eyebrow="Why Choose AEXOM"
        title="A practical partner for multi-sector delivery."
        description="The company brief highlights strong project execution, compliance-led processes, and a pan-India operating network."
      />
      <div className="dual-grid">
        <article className="content-card surface">
          <h3>Key strengths</h3>
          <ul>
            {companyProfile.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="content-card surface">
          <h3>Audience</h3>
          <div className="tag-row">
            {companyProfile.audiences.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <p style={{ marginTop: '1rem' }}>
            AEXOM works across government programs, corporate infrastructure needs, industrial development, and PSU procurement environments.
          </p>
        </article>
      </div>
    </section>

    <section className="page-section">
      <SectionHeading
        eyebrow="Growth Roadmap"
        title="Expansion with a measured plan."
        description="The company’s roadmap focuses on new energy, technology adoption, new verticals, and stronger sector partnerships."
      />
      <div className="roadmap-grid">
        {companyProfile.roadmap.map((item) => (
          <article className="roadmap-card surface" key={item.year}>
            <p className="roadmap-year">{item.year}</p>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="page-section" style={{ paddingBottom: '2rem' }}>
      <div className="contact-card surface">
        <p className="eyebrow">Contact</p>
        <h3>Let’s build together.</h3>
        <p>{companyProfile.contact.phone}</p>
        <p>{companyProfile.contact.email}</p>
      </div>
    </section>
  </div>
)

export default HomePage