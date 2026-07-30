import { Link } from 'react-router-dom'

const ServiceCard = ({ service, number }) => (
  <Link className="service-card" to={`/services/${service.slug}`}>
    <div className="service-card-top"><span className="service-number">{number}</span><span className="service-arrow" aria-hidden="true">↗</span></div>
    <h3>{service.title}</h3>
    <p>{service.shortDescription}</p>
    <span className="service-read">View capability</span>
  </Link>
)

export default ServiceCard
