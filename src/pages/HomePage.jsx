import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import StatGrid from '../components/StatGrid.jsx'
import { companyProfile } from '../data/company.js'

const HomePage = () => (
  <div className="portfolio-home">
    <section className="portfolio-hero">
      <div className="hero-intro">
        <p className="eyebrow">AEXOM PRIVATE LIMITED</p>
        <h1>One partner. <em>Real-world</em> delivery.</h1>
        <p className="hero-lead">{companyProfile.summary}</p>
        <div className="hero-actions">
          <a className="button primary" href="#capabilities">Explore our work <span>→</span></a>
          <a className="text-link" href={`mailto:${companyProfile.contact.email}`}>Start a conversation <span>↗</span></a>
        </div>
        <div className="hero-sectors">
          {companyProfile.audiences.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>

      <div className="hero-media-slot has-image" aria-label="Hero image visual">
        <img src="/src/assets/solar_cap_1.png" alt="AEXOM hero visual" />
        <div className="media-corner-note"><strong>Since 2025</strong><span>Built for scale</span></div>
      </div>
    </section>

    <section className="portfolio-stats">
      <p>Built around accountable execution across India.</p>
      <StatGrid items={companyProfile.stats} />
    </section>

    <section className="portfolio-section statement-section">
      <div className="section-marker"><span>01</span><p>What we do</p></div>
      <div className="statement-copy">
        <p className="eyebrow">An integrated approach</p>
        <h2>Complex work needs more than a vendor.</h2>
        <p>We combine technical expertise, operational planning, and a practical on-ground presence to help organizations deliver with confidence.</p>
        <div className="statement-values">
          {['Integrity', 'Innovation', 'Quality', 'Partnership', 'Reliability'].map((value) => <span key={value}>{value}</span>)}
        </div>
      </div>
    </section>

    <section id="capabilities" className="portfolio-section services-section">
      <SectionHeading eyebrow="Our capabilities" title="Business solutions with a delivery mindset." description="Five specialist divisions, aligned to help your project move from planning to execution and ongoing support." />
      <div className="service-grid">
        {companyProfile.services.map((service, index) => <ServiceCard key={service.slug} service={service} number={`0${index + 1}`} />)}
      </div>
    </section>

    <section className="portfolio-section project-feature">
      <div className="feature-image-slot has-image" aria-label="Educational Infrastructure visual">
        <img src="/src/assets/edu_infrastructure.png" alt="Modern Educational Building" />
      </div>
      <div className="feature-copy">
        <p className="eyebrow">Why AEXOM</p>
        <h2>Dependable where it matters most.</h2>
        <ul>
          {companyProfile.strengths.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Link className="text-link" to="/services/education">Explore Educational Infrastructure <span>→</span></Link>
      </div>
    </section>

    <section className="portfolio-section roadmap-section">
      <SectionHeading eyebrow="Looking ahead" title="A plan for sustained growth." description="Our roadmap stays focused on the sectors, technology, and partnerships that create long-term value." />
      <div className="roadmap-grid">
        {companyProfile.roadmap.map((item) => (
          <article className="roadmap-card" key={item.year}><p className="roadmap-year">{item.year}</p><p>{item.detail}</p></article>
        ))}
      </div>
    </section>

    <section className="portfolio-cta">
      <p className="eyebrow">Let’s build together</p>
      <h2>Ready when your next project is.</h2>
      <a className="button light-button" href={`mailto:${companyProfile.contact.email}`}>Talk to AEXOM <span>→</span></a>
    </section>
  </div>
)

export default HomePage
