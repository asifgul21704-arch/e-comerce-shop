import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const navigate = useNavigate()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: About */}
        <div className="footer-column">
          <div className="footer-brand">
            <span className="brand-icon">⭐</span>
            <span className="brand-name">5-Star Store</span>
          </div>
          <p className="footer-description">
            Your trusted online store for premium products. Quality, affordability, and excellence in every purchase.
          </p>
          <div className="social-links">
            <a href="#facebook" className="social-icon" title="Facebook">f</a>
            <a href="#twitter" className="social-icon" title="Twitter">𝕏</a>
            <a href="#instagram" className="social-icon" title="Instagram">📷</a>
            <a href="#linkedin" className="social-icon" title="LinkedIn">in</a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a onClick={() => navigate('/')}>Home</a></li>
            <li><a onClick={() => navigate('/')}>Shop</a></li>
            <li><a onClick={() => navigate('/about')}>About Us</a></li>
            <li><a onClick={() => navigate('/contact')}>Contact</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        {/* Column 3: Support */}
        <div className="footer-column">
          <h4>Support</h4>
          <ul className="footer-links">
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#shipping">Shipping Info</a></li>
            <li><a href="#returns">Returns</a></li>
            <li><a href="#warranty">Warranty</a></li>
            <li><a href="#support">Help Center</a></li>
          </ul>
        </div>

        {/* Column 4: Legal */}
        <div className="footer-column">
          <h4>Legal</h4>
          <ul className="footer-links">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#cookies">Cookie Policy</a></li>
            <li><a href="#disclaimer">Disclaimer</a></li>
            <li><a href="#sitemap">Sitemap</a></li>
          </ul>
        </div>

        {/* Column 5: Newsletter */}
        <div className="footer-column">
          <h4>Newsletter</h4>
          <p>Subscribe to get special offers and updates</p>
          <div className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input"
            />
            <button className="newsletter-btn">Subscribe</button>
          </div>
          <div className="payment-methods">
            <span className="payment-title">We Accept</span>
            <div className="payment-icons">
              <span>💳</span>
              <span>🏦</span>
              <span>📱</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {currentYear} 5-Star Store. All rights reserved.</p>
          <div className="footer-badges">
            <span className="badge">✓ Secure Shopping</span>
            <span className="badge">✓ Free Returns</span>
            <span className="badge">✓ 24/7 Support</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
