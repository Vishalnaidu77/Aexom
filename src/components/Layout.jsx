import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { companyProfile } from '../data/company.js'
import Footer from './Footer.jsx'

const Layout = () => {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="site-shell">
      <header className="page">
        <div className="topbar">
          <NavLink to="/" className="brand">
            <img src="/src/assets/logo.png" alt="AEXOM Logo" className="brand-logo" />
            <div className="brand-text">
              <strong>{companyProfile.name}</strong>
              <span className="muted">{companyProfile.tagline}</span>
            </div>
          </NavLink>
          <nav className="nav" aria-label="Primary navigation">
            <NavLink to="/">Home</NavLink>
            {companyProfile.services.map((service) => (
              <NavLink key={service.slug} to={`/services/${service.slug}`}>
                {service.title}
              </NavLink>
            ))}
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default Layout