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

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Replace this URL with your actual SheetDB API URL
      const SHEETDB_URL = 'https://sheetdb.io/api/v1/YOUR_API_ID'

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
              Phone: formData.phone,
              Service: formData.service,
              Message: formData.message,
              Date: new Date().toLocaleDateString()
            }
          ]
        })
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', service: '', message: '' })
        
        // Reset success message after 4 seconds
        setTimeout(() => setSubmitted(false), 4000)
      } else {
        console.error('Error submitting form')
        alert('There was a problem submitting your request. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Network error. Please try again later.')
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
          
          {submitted ? (
            <div className="form-success-message">
              <h3>Thank you for reaching out!</h3>
              <p>We've received your message and will be in touch soon.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Jane Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="jane@example.com" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Interested Service</label>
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
                <label htmlFor="message">Your Message</label>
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
