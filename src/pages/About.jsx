import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About 5-Star Store</h1>
          <p>Leading the way in e-commerce excellence</p>
        </div>
      </section>

      {/* About Content */}
      <div className="about-container">
        {/* Mission & Vision */}
        <section className="about-section">
          <h2>Our Mission & Vision</h2>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To provide customers with high-quality products at affordable prices while delivering exceptional customer service.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>
                To become the most trusted online store globally, known for excellence, innovation, and customer satisfaction.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">💡</div>
              <h3>Our Values</h3>
              <p>
                Quality, integrity, innovation, and customer-centricity are the core values that guide everything we do.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="about-section story-section">
          <h2>Our Story</h2>
          <div className="story-content">
            <p>
              Founded in 2020, 5-Star Store began as a small startup with a big dream: to revolutionize online shopping. What started with a handful of dedicated team members in a small garage has grown into a thriving e-commerce platform serving thousands of customers worldwide.
            </p>
            <p>
              We believe that great customer experiences are built on trust, quality, and reliability. Every product we offer is carefully curated to ensure it meets our high standards. Every interaction with our team is designed to exceed your expectations.
            </p>
            <p>
              Today, we're proud to serve customers across multiple continents with a diverse range of products, from electronics and fashion to home goods and more. Our commitment to excellence remains unwavering.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="about-section stats-section">
          <h2>By The Numbers</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>50K+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-card">
              <h3>10K+</h3>
              <p>Products</p>
            </div>
            <div className="stat-card">
              <h3>150+</h3>
              <p>Countries</p>
            </div>
            <div className="stat-card">
              <h3>4.8★</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="about-section team-section">
          <h2>Our Team</h2>
          <p className="team-intro">
            We have a dedicated team of professionals committed to delivering excellence.
          </p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h3>John Smith</h3>
              <p>Chief Executive Officer</p>
              <span className="member-bio">Visionary leader with 15+ years of e-commerce experience</span>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💼</div>
              <h3>Sarah Johnson</h3>
              <p>Chief Technology Officer</p>
              <span className="member-bio">Tech innovator passionate about building seamless platforms</span>
            </div>
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h3>Michael Chen</h3>
              <p>Head of Customer Service</p>
              <span className="member-bio">Dedicated to creating outstanding customer experiences</span>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💼</div>
              <h3>Emma Williams</h3>
              <p>Marketing Director</p>
              <span className="member-bio">Creative strategist driving brand growth and awareness</span>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="about-section why-section">
          <h2>Why Choose 5-Star Store?</h2>
          <div className="why-grid">
            <div className="why-card">
              <span className="why-icon">🚚</span>
              <h3>Fast Shipping</h3>
              <p>Free shipping on orders over $50</p>
            </div>
            <div className="why-card">
              <span className="why-icon">🔒</span>
              <h3>Secure Payment</h3>
              <p>SSL encrypted transactions</p>
            </div>
            <div className="why-card">
              <span className="why-icon">↩️</span>
              <h3>Easy Returns</h3>
              <p>30-day money back guarantee</p>
            </div>
            <div className="why-card">
              <span className="why-icon">💬</span>
              <h3>24/7 Support</h3>
              <p>Always here to help you</p>
            </div>
            <div className="why-card">
              <span className="why-icon">⭐</span>
              <h3>Quality Assured</h3>
              <p>All products thoroughly vetted</p>
            </div>
            <div className="why-card">
              <span className="why-icon">🎁</span>
              <h3>Loyalty Rewards</h3>
              <p>Earn points on every purchase</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta">
          <h2>Ready to Shop?</h2>
          <p>Join thousands of satisfied customers and discover the best deals online</p>
          <button className="cta-button">Start Shopping</button>
        </section>
      </div>
    </div>
  )
}

export default About
