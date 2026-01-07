import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/clerk-react'
import { useCart } from '../../context/CartContext'
import './Navbar.css'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { getTotalItems, setIsCartOpen } = useCart()
  const { isSignedIn } = useUser()
  const navigate = useNavigate()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleNavClick = () => {
    setIsOpen(false)
  }

  const handleCartClick = () => {
    setIsCartOpen(true)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-logo">
          <a href="/" className="logo-link" onClick={() => navigate('/')}>
            <span className="logo-icon">⭐</span>
            <span className="logo-text">5-Star Store</span>
          </a>
        </div>

        {/* Hamburger Menu Icon */}
        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Links */}
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="/" className="nav-link" onClick={() => { navigate('/'); handleNavClick(); }}>
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="/shop" className="nav-link" onClick={() => { navigate('/'); handleNavClick(); }}>
              Shop
            </a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-link" onClick={() => { navigate('/about'); handleNavClick(); }}>
              About
            </a>
          </li>
          <li className="nav-item">
            <a href="/contact" className="nav-link" onClick={() => { navigate('/contact'); handleNavClick(); }}>
              Contact
            </a>
          </li>
          <li className="nav-item">
            <button className="nav-link cart-link" onClick={handleCartClick}>
              🛒 Cart {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
            </button>
          </li>

          {/* Auth Section - Mobile */}
          {!isSignedIn && (
            <li className="nav-item auth-mobile">
              <SignInButton mode="modal">
                <button className="nav-link auth-link">Sign In</button>
              </SignInButton>
            </li>
          )}
        </ul>

        {/* Navbar Actions - Desktop */}
        <div className="navbar-actions">
         

          <div className="auth-section">
            {isSignedIn ? (
              <UserButton afterSignOutUrl="/" />
            ) : (
              <div className="auth-buttons">
                <SignInButton mode="modal">
                  <button className="signin-btn">Sign In</button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="signup-btn">Sign Up</button>
                </SignUpButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

