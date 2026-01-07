import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar/Navbar'
import HeroSection from './components/Hero/HeroSection'
import Cart from './components/Cart/Cart'
import Checkout from './components/Checkout/Checkout'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer/Footer'
import Shop from './pages/Shop'

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || ''

const AppContent = () => (
  <Router>
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <Cart />
    </CartProvider>
  </Router>
)

const App = () => {
  if (!CLERK_PUBLISHABLE_KEY) {
    // Prevent ClerkProvider from throwing a runtime error and show a helpful message.
    return (
      <div style={{ padding: 24, fontFamily: 'system-ui, Arial', color: '#111' }}>
        <h2 style={{ marginBottom: 12 }}>Missing Clerk publishable key</h2>
        <p style={{ marginBottom: 8 }}>
          The Clerk publishable key is not set. To enable authentication, create a <strong>.env</strong> file at the
          project root with the following content:
        </p>
        <pre style={{ background: '#f4f4f5', padding: 12, borderRadius: 6 }}>
          VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
        </pre>
        <p style={{ marginTop: 8 }}>
          Get your key from <a href="https://dashboard.clerk.com/last-active?path=api-keys" target="_blank" rel="noreferrer">Clerk Dashboard</a>.
        </p>
        <p style={{ marginTop: 12 }}><em>After adding the key, restart the dev server.</em></p>
      </div>
    )
  }

  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <AppContent />
    </ClerkProvider>
  )
}

export default App
