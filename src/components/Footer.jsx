import { companyProfile } from '../data/company.js'

const Footer = () => (
  <footer className="footer">
    <div className="page footer-inner">
      <div>
        <strong>{companyProfile.name}</strong>
        <p>{companyProfile.tagline}</p>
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