import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would normally send the data to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })

    // Reset success message after 5 seconds
    setTimeout(() => {
      setSubmitted(false)
    }, 5000)
  }

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </section>

      {/* Contact Container */}
      <div className="contact-container">
        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p className="info-intro">
              Have questions? Our team is here to help. Reach out to us using any of the methods below.
            </p>

            <div className="info-items">
              {/* Phone */}
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div className="info-content">
                  <h3>Phone</h3>
                  <p>+1 (555) 123-4567</p>
                  <p className="info-detail">Available 24/7</p>
                </div>
              </div>

              {/* Email */}
              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div className="info-content">
                  <h3>Email</h3>
                  <p>support@5starstore.com</p>
                  <p className="info-detail">We respond within 24 hours</p>
                </div>
              </div>

              {/* Location */}
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <h3>Location</h3>
                  <p>123 Commerce Street</p>
                  <p>New York, NY 10001</p>
                </div>
              </div>

              {/* Hours */}
              <div className="info-item">
                <div className="info-icon">⏰</div>
                <div className="info-content">
                  <h3>Business Hours</h3>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p>Sat - Sun: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="social-section">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#facebook" className="social-link" title="Facebook">f</a>
                <a href="#twitter" className="social-link" title="Twitter">𝕏</a>
                <a href="#instagram" className="social-link" title="Instagram">📷</a>
                <a href="#linkedin" className="social-link" title="LinkedIn">in</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <h2>Send us a Message</h2>
            {submitted && (
              <div className="success-message">
                <span className="success-icon">✓</span>
                <p>Thank you for your message! We'll get back to you soon.</p>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your message here..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What are your shipping times?</h3>
              <p>Standard shipping takes 3-5 business days. Express shipping is available for 1-2 day delivery.</p>
            </div>
            <div className="faq-item">
              <h3>Do you accept returns?</h3>
              <p>Yes! We offer 30-day returns on most items. No questions asked.</p>
            </div>
            <div className="faq-item">
              <h3>How can I track my order?</h3>
              <p>You'll receive a tracking number via email once your order ships.</p>
            </div>
            <div className="faq-item">
              <h3>Is my payment secure?</h3>
              <p>Yes, we use SSL encryption and PCI-compliant payment processing.</p>
            </div>
            <div className="faq-item">
              <h3>Can I cancel my order?</h3>
              <p>Orders can be cancelled within 24 hours of placement. Contact us immediately.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer international shipping?</h3>
              <p>Yes! We ship to over 150 countries worldwide.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Contact
