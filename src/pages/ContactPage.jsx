import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { companyProfile } from '../data/company.js'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errorMessage) setErrorMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')
    
    // Resolve SheetDB API URL from environment variable or fallback configuration
    const sheetDbApiId = import.meta.env.VITE_SHEETDB_API_ID
    const sheetDbUrlEnv = import.meta.env.VITE_SHEETDB_URL

    let SHEETDB_URL = sheetDbUrlEnv
    if (!SHEETDB_URL && sheetDbApiId) {
      SHEETDB_URL = `https://sheetdb.io/api/v1/${sheetDbApiId}`
    }
    if (!SHEETDB_URL) {
      // Default fallback placeholder - replace 'YOUR_API_ID' with actual SheetDB API ID
      SHEETDB_URL = 'https://sheetdb.io/api/v1/YOUR_API_ID'
    }

    if (SHEETDB_URL.includes('YOUR_API_ID')) {
      setErrorMessage(
        'SheetDB API is not configured yet. Please create a .env file and set VITE_SHEETDB_API_ID or VITE_SHEETDB_URL with your SheetDB API ID or URL.'
      )
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch(SHEETDB_URL, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          data: [
            {
              Name: formData.name,
              Email: formData.email,
              Phone: formData.phone || 'N/A',
              Service: formData.service,
              Message: formData.message,
              Date: new Date().toLocaleString()
            }
          ]
        })
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', service: '', message: '' })
        
        // Reset success notification state after 5 seconds
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        const errorData = await response.json().catch(() => ({}))
        console.error('SheetDB error response:', errorData)
        setErrorMessage('Failed to send message. Please verify your SheetDB API URL and permissions.')
      }
    } catch (error) {
      console.error('Network error during form submission:', error)
      setErrorMessage('Network error occurred. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="page contact-page">
      <section className="surface service-hero">
        <p className="eyebrow">Get in touch</p>
        <h1>Let's build together.</h1>
        <p>Whether you need turnkey execution or specialized support, our team is ready to deliver.</p>
      </section>

      <section className="page-section contact-layout" style={{ marginTop: '4rem', paddingBottom: '4rem' }}>
        <div className="contact-form-container content-card surface">
          <SectionHeading title="Send us a message" description="Fill out the form below and our team will get back to you shortly." />
          
          {errorMessage && (
            <div className="form-error-message">
              <strong>Configuration Notice:</strong> {errorMessage}
            </div>
          )}

          {submitted ? (
            <div className="form-success-message">
              <h3>Thank you for reaching out!</h3>
              <p>We've received your message and saved your request to our sheet. We will be in touch soon.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Jane Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="jane@example.com" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Interested Service *</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange} required>
                    <option value="" disabled>Select a division</option>
                    {companyProfile.services.map((service) => (
                      <option key={service.slug} value={service.title}>{service.title}</option>
                    ))}
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Tell us about your project or requirements..." rows="5"></textarea>
              </div>

              <button type="submit" className="button primary submit-button" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        <div className="contact-info-container">
          <div className="content-card surface" style={{ height: '100%' }}>
            <h3>Direct Contact</h3>
            <p className="muted" style={{ marginBottom: '2rem' }}>Prefer to reach out directly? Use the details below.</p>
            
            <div className="contact-detail-item">
              <strong>Email</strong>
              <a href={`mailto:${companyProfile.contact.email}`} className="text-link" style={{ display: 'inline-block', marginTop: '0.25rem' }}>{companyProfile.contact.email}</a>
            </div>
            
            <div className="contact-detail-item" style={{ marginTop: '1.5rem' }}>
              <strong>Headquarters</strong>
              <p className="muted" style={{ margin: '0.25rem 0 0 0' }}>{companyProfile.contact.address}</p>
            </div>
            
            <div className="contact-detail-item" style={{ marginTop: '1.5rem' }}>
              <strong>Business Hours</strong>
              <p className="muted" style={{ margin: '0.25rem 0 0 0' }}>Monday - Friday, 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
