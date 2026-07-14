import { Link } from 'react-router-dom'

const ServiceCard = ({ service }) => (
  <Link className="service-card" to={`/services/${service.slug}`}>
    <span className="service-icon" aria-hidden="true">
      {service.icon}
    </span>
    <h3>{service.title}</h3>
    <p>{service.shortDescription}</p>
    <ul>
      {service.capabilities.slice(0, 3).map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </Link>
)

export default ServiceCard