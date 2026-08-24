import { companyProfile } from '../data/company.js'

const Footer = () => (
  <footer className="footer">
    <div className="page footer-inner">
      <div className="footer-brand">
        <img src="/src/assets/logo.png" alt="AEXOM Logo" className="footer-logo" />
        <div className='company-tag'>
          <strong>{companyProfile.name}</strong>
          <span>{companyProfile.tagline}</span>
        </div>
      </div>
      <div>
        <p>{companyProfile.contact.phone}</p>
        <p>{companyProfile.contact.email}</p>
      </div>
      <div>
        <p>{companyProfile.contact.sectors}</p>
        <p>{companyProfile.contact.operations}</p>
      </div>
    </div>
  </footer>
)

export default Footer